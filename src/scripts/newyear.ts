// New Year theme: gold confetti drifting down and quiet fireworks over the first screen of the homepage.
// Fireworks use the page accent, so they follow the event type a visitor picks.

type Foil = { x: number; y: number; w: number; h: number; speed: number; sway: number; phase: number; flip: number; angle: number; turn: number; alpha: number; color: string; spark: boolean };
type Spark = { x: number; y: number; vx: number; vy: number; drag: number; age: number; life: number; width: number; color: string };
type Rocket = { x: number; y: number; from: number; to: number; age: number; time: number; color: string };

const GOLDS = ['#e3a81c', '#c98a0c', '#f0c04a', '#dba23a'];
const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const between = (a: number, b: number) => a + Math.random() * (b - a);

export function startNewYear() {
  const canvas = document.createElement('canvas');
  canvas.className = 'newyear-sky';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d')!;
  const card = document.querySelector<HTMLElement>('.tile-text');

  let w = 0;
  let h = 0;
  let foils: Foil[] = [];
  let sparks: Spark[] = [];
  let rockets: Rocket[] = [];

  const makeFoil = (y: number): Foil => {
    const depth = Math.random(); // nearer pieces are larger and a little faster
    const spark = Math.random() < 0.38;
    const size = 5 + depth * 6;
    return {
      x: between(0, w), y, w: spark ? size * 1.15 : size * 0.62, h: spark ? size * 1.15 : size * 1.35,
      speed: 15 + depth * 24, sway: between(8, 30), phase: between(0, Math.PI * 2), flip: between(1.1, 2.4),
      angle: between(0, Math.PI * 2), turn: between(-0.7, 0.7), alpha: 0.55 + depth * 0.4, color: pick(GOLDS), spark,
    };
  };

  const resize = () => {
    const width = canvas.clientWidth;
    // Phone address bars change the height while scrolling; only a new width needs a fresh sky.
    if (width === w && foils.length) return;
    w = width;
    h = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(120, Math.max(36, (w * h) / 10_500)));
    foils = Array.from({ length: count }, () => makeFoil(between(-30, h)));
    sparks = [];
    rockets = [];
  };

  // Aims for the photos, never the headline card.
  const launch = () => {
    const box = card?.getBoundingClientRect();
    const top = canvas.getBoundingClientRect().top;
    for (let i = 0; i < 12; i++) {
      const x = between(w * 0.06, w * 0.94);
      const y = between(h * 0.14, h * 0.62);
      const pad = 40;
      if (box && x > box.left - pad && x < box.right + pad && y > box.top - top - pad && y < box.bottom - top + pad) continue;
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      rockets.push({ x, y: 0, from: Math.min(h, y + between(150, 260)), to: y, age: 0, time: between(0.7, 0.95), color: Math.random() < 0.6 && accent ? accent : pick(GOLDS) });
      return;
    }
  };

  const burst = (r: Rocket) => {
    const reach = Math.min(1, 0.62 + w / 3200) * between(0.8, 1.15);
    const rings = [{ n: 40, v: 270 }, { n: 28, v: 185 }, { n: 16, v: 95 }];
    rings.forEach(({ n, v }, ring) => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + between(-0.05, 0.05);
        const speed = v * reach * between(0.9, 1.06);
        sparks.push({
          x: r.x, y: r.to, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, drag: 2.1, age: 0,
          life: between(1.4, 2.1), width: ring ? 2 : 2.6, color: ring === 1 ? pick(GOLDS) : r.color,
        });
      }
    });
  };

  const star = (r: number) => {
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.quadraticCurveTo(0, 0, 0, r);
    ctx.quadraticCurveTo(0, 0, -r, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r);
    ctx.fill();
  };

  let raf = 0;
  let last = 0;
  let time = 0;
  let next = 1.2;
  let shown = 0;
  let inView = true;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    ctx.clearRect(0, 0, w, h);

    foils.forEach((f, i) => {
      f.y += f.speed * dt;
      f.angle += f.turn * dt;
      if (f.y > h + 20) foils[i] = f = makeFoil(-20);
      const wave = Math.sin(time * f.flip + f.phase);
      ctx.save();
      ctx.translate(f.x + Math.sin(time * 0.5 + f.phase) * f.sway, f.y);
      ctx.fillStyle = f.color;
      if (f.spark) {
        ctx.globalAlpha = f.alpha * (0.55 + 0.45 * wave); // twinkles
        star(f.w);
      } else {
        ctx.globalAlpha = f.alpha;
        ctx.rotate(f.angle);
        ctx.scale(1, 0.18 + 0.82 * Math.abs(wave)); // tumbles like foil
        ctx.fillRect(-f.w / 2, -f.h / 2, f.w, f.h);
      }
      ctx.restore();
    });

    // A short welcome of three, then one every few seconds.
    if (time > next) {
      launch();
      shown++;
      next = time + (shown < 3 ? 0.45 : between(1.5, 2.8));
    }

    ctx.lineCap = 'round';
    rockets = rockets.filter((r) => {
      r.age += dt;
      const t = Math.min(1, r.age / r.time);
      const y = r.from + (r.to - r.from) * (1 - (1 - t) ** 2.4);
      ctx.globalAlpha = 0.75 * (1 - t * 0.6);
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r.x, Math.min(r.from, y + 26 * (1 - t) + 4));
      ctx.lineTo(r.x, y);
      ctx.stroke();
      if (t < 1) return true;
      burst(r);
      return false;
    });

    sparks = sparks.filter((s) => {
      s.age += dt;
      if (s.age >= s.life) return false;
      const slow = Math.exp(-s.drag * dt);
      s.vx *= slow;
      s.vy = s.vy * slow + 42 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      const left = 1 - s.age / s.life;
      const tail = 0.17; // seconds of travel left glowing behind each spark
      ctx.globalAlpha = Math.min(1, left * 1.7);
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width * (0.5 + left * 0.6);
      ctx.beginPath();
      ctx.moveTo(s.x - s.vx * tail, s.y - s.vy * tail);
      ctx.lineTo(s.x, s.y);
      ctx.stroke();
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.width * (0.5 + left * 0.5), 0, Math.PI * 2);
      ctx.fill();
      return true;
    });
    ctx.globalAlpha = 1;
  };

  // Stops drawing when the first screen is scrolled away or the tab is hidden.
  const sync = () => {
    cancelAnimationFrame(raf);
    if (!inView || document.hidden) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  };
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', sync);
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }).observe(canvas);
}
