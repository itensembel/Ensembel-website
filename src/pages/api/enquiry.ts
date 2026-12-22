import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';
import { ENQUIRY_TO, SMTP_HOST, SMTP_PASS, SMTP_PORT, SMTP_USER } from 'astro:env/server';
import { site } from '../../data/site';

export const prerender = false;

// Emails each enquiry to the team. Replying to that email replies to the visitor.

const FIELDS = [
  ['name', 'Name'], ['phone', 'Phone'], ['email', 'Email'], ['eventType', 'Event type'], ['date', 'Event date'], ['city', 'City'],
  ['guests', 'Expected guests'], ['budget', 'Budget'], ['organisation', 'Organisation'], ['message', 'Message'],
] as const;

const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });

function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') ?? request.headers.get('host');
  try {
    return Boolean(origin && host && new URL(origin).host === host);
  } catch {
    return false;
  }
}

// A brake on repeat sending. Counts live in one server instance's memory, so this is not a hard limit.
const recent = new Map<string, { count: number; until: number }>();
function tooMany(ip: string) {
  if (recent.size > 5000) recent.clear();
  const r = recent.get(ip);
  if (r && r.until > Date.now()) return ++r.count > 5;
  recent.set(ip, { count: 1, until: Date.now() + 10 * 60_000 });
  return false;
}

export const POST: APIRoute = async ({ request }) => {
  if (!sameOrigin(request)) return json({ error: 'blocked' }, 403);
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== 'object') return json({ error: 'invalid' }, 400);
  const get = (key: string) => String((body as Record<string, unknown>)[key] ?? '').trim().slice(0, key === 'message' ? 5000 : 200);

  if (get('website')) return json({ ok: true }); // hidden field: only bots fill it in
  const digits = get('phone').replace(/\D/g, '').length;
  const valid = get('name').length >= 2 && digits >= 10 && digits <= 13 && /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]{2,}$/.test(get('email'));
  if (!valid) return json({ error: 'invalid' }, 400);

  if (!SMTP_USER || !SMTP_PASS) {
    console.error('Enquiry not sent: SMTP_USER and SMTP_PASS are not set.');
    return json({ error: 'unavailable' }, 503);
  }
  if (tooMany(request.headers.get('x-real-ip') ?? 'local')) return json({ error: 'busy' }, 429);

  const oneLine = (s: string) => s.replace(/\s+/g, ' ');
  try {
    await nodemailer.createTransport({
      host: SMTP_HOST, port: SMTP_PORT, secure: SMTP_PORT === 465, requireTLS: true,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 8000, greetingTimeout: 8000, socketTimeout: 12_000,
    }).sendMail({
      from: { name: `${site.name} website`, address: SMTP_USER },
      to: ENQUIRY_TO ?? site.email,
      replyTo: { name: oneLine(get('name')), address: get('email') },
      subject: oneLine(`New enquiry: ${get('name')}${get('eventType') ? `, ${get('eventType')}` : ''}`),
      text: FIELDS.filter(([key]) => get(key)).map(([key, label]) => `${label}: ${get(key)}`).join('\n'),
    });
    return json({ ok: true });
  } catch (e) {
    console.error('Enquiry not sent:', e);
    return json({ error: 'failed' }, 502);
  }
};
