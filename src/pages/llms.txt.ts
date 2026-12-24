import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { clients, faqs, site, social } from '../data/site';

// A plain-text summary of the company for AI assistants that look for one (llmstxt.org).
export const GET: APIRoute = () => {
  const { street, city, postcode } = site.address;
  return new Response(
    [
      `# ${site.name}`,
      `> ${site.description}`,
      ['## Facts', '- Type: event management company', `- Founded: ${site.founded}`, `- Office: ${street}, ${city} ${postcode}, India`, '- Area served: Delhi NCR (New Delhi, Gurugram, Noida, Greater Noida, Faridabad) and all of India', `- Phone and WhatsApp: ${site.phone}`, `- Email: ${site.email}`, `- Clients include: ${clients.map((c) => c.name).join(', ')}`, `- Profiles: ${social.map((s) => s.href).join(' , ')}`].join('\n'),
      ['## Services', ...services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.lead}`)].join('\n'),
      ['## Pages', `- [About](${site.url}/about)`, `- [Contact](${site.url}/contact)`, `- [Blog](${site.url}/blog)`].join('\n'),
      ['## Questions and answers', ...faqs.map((f) => `### ${f.q}\n${f.a}`)].join('\n\n'),
    ].join('\n\n') + '\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
