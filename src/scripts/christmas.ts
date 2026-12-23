// Slow snowflakes and gold stars over the first screen of the homepage. They fade out towards the bottom.

type Flake = { x: number; y: number; size: number; speed: number; sway: number; phase: number; turn: number; angle: number; alpha: number; sprite: HTMLCanvasElement };

const SPRITE = 64;

function sprite(draw: (c: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas');
  el.width = el.height = SPRITE;
  const c = el.getContext('2d')!;
  c.translate(SPRITE / 2, SPRITE / 2);
  draw(c);
  return el;
}

// Icy blue rather than white, so the flakes show on the pale page as well as on dark photos.
const crystal = (color: string, branches: number[]) => sprite((c) => {
  c.strokeStyle = color;
  c.lineWidth = 3.4;
  c.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, -27);
    branches.forEach((b) => { c.moveTo(-7, -b - 6); c.lineTo(0, -b); c.lineTo(7, -b - 6); });
    c.stroke();
    c.rotate(Math.PI / 3);
  }
});
const dot = () => sprite((c) => {
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 26);
  g.addColorStop(0, 'rgb(160 192 222 / 1)');
  g.addColorStop(0.55, 'rgb(176 204 230 / 0.75)');
  g.addColorStop(1, 'rgb(190 214 236 / 0)');
  c.fillStyle = g;
  c.fillRect(-32, -32, 64, 64);
});
const star = (color: string) => sprite((c) => {
  c.fillStyle = c.strokeStyle = color;
  c.lineWidth = 5;
  c.lineJoin = 'round';
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? 11 : 26;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  c.closePath();
  c.fill();
  c.stroke();
});

export function startChristmas() {
  const canvas = document.createElement('canvas');
  canvas.className = 'christmas-sky';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d')!;

  const flakes = [crystal('#8fb6d9', [12]), crystal('#a4c4e0', [9, 18]), crystal('#7fa9d0', [15])];
  const soft = dot();
  const stars = [star('#e3a81c'), star('#f0c04a')];
  const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];
  const between = (a: number, b: number) => a + Math.random() * (b - a);

  let w = 0;
  let h = 0;
  let sky: Flake[] = [];

  const make = (y: number): Flake => {
    const kind = Math.random();
    const depth = Math.random(); // nearer ones are larger and a little faster
    const isStar = kind < 0.28;
    const isDot = kind > 0.72;
    return {
      x: between(0, w), y,
      size: isDot ? 5 + depth * 6 : isStar ? 10 + depth * 11 : 12 + depth * 17,
      speed: 16 + depth * 22, sway: between(8, 26), phase: between(0, Math.PI * 2),
      turn: between(-0.35, 0.35), angle: between(0, Math.PI * 2), alpha: 0.55 + depth * 0.4,
      sprite: isStar ? pick(stars) : isDot ? soft : pick(flakes),
    };
  };

  const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    // Phone address bars change the height while scrolling; only a new width needs a fresh sky.
    if (width === w && sky.length) return;
    w = width;
    h = height;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(180, Math.max(48, (w * h) / 7_000)));
    sky = Array.from({ length: count }, () => make(between(-30, h)));
  };

  let raf = 0;
  let last = 0;
  let time = 0;
  let inView = true;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    ctx.clearRect(0, 0, w, h);
    sky.forEach((f, i) => {
      f.y += f.speed * dt;
      f.angle += f.turn * dt;
      if (f.y > h + 30) sky[i] = f = make(-30);
      ctx.save();
      ctx.globalAlpha = f.alpha;
      ctx.translate(f.x + Math.sin(time * 0.5 + f.phase) * f.sway, f.y);
      ctx.rotate(f.angle);
      ctx.drawImage(f.sprite, -f.size / 2, -f.size / 2, f.size, f.size);
      ctx.restore();
    });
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
