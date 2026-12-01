// The altarpiece on the home page: the predella's scenes go up into the main panel, and the gold around them is laid,
// punched and burnished in code.
const dark = matchMedia('(prefers-color-scheme: dark)');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const $ = id => document.getElementById(id);
const main = $('main'), mainDark = $('mainDark'), label = $('label'), panel = $('panel'), strip = $('strip');
const scenes = [...strip.querySelectorAll('button')];
const set = (s, t) => `shots/${s}-${t}-1440.webp 1440w, shots/${s}-${t}-2880.webp 2880w`;

function show(b, focus) {
  if (b.getAttribute('aria-pressed') === 'true') return focus && b.focus();
  for (const x of scenes) x.setAttribute('aria-pressed', x === b);
  const s = b.dataset.s, swap = () => {
    $('phoneDark').srcset = `shots/${s}-dark-phone.webp`; $('phone').srcset = `shots/${s}-light-phone.webp`;
    mainDark.srcset = set(s, 'dark'); main.srcset = set(s, 'light'); main.src = `shots/${s}-light-1440.webp`;
    main.alt = `Predella, ${b.textContent}`; label.textContent = b.dataset.t;
  };
  if (focus) b.focus();
  if (still.matches) return swap();
  main.style.opacity = .12;
  setTimeout(() => { swap(); const back = () => { main.style.opacity = 1; }; main.decode().then(back, back); }, 150);
}
scenes.forEach((b, i) => {
  b.addEventListener('click', () => show(b));
  b.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    show(scenes[(i + step + scenes.length) % scenes.length], true);
  });
});
const ahead = () => {  // the big pictures load once a hand or the keyboard reaches the predella (a phone shows the crops)
  if (matchMedia('(max-width: 600px)').matches) return;
  strip.removeEventListener('pointerenter', ahead); strip.removeEventListener('focusin', ahead);
  for (const s of scenes.slice(1)) { const i = new Image(); i.sizes = main.sizes; i.srcset = set(s.dataset.s, dark.matches ? 'dark' : 'light'); }
};
strip.addEventListener('pointerenter', ahead); strip.addEventListener('focusin', ahead);

// ------------------------------------------------------------------ the gold ground
// Gold leaf laid in squares over red bole, burnished, then punched with small tools in rows round each picture: as the
// Sienese workshops did it. Drawn once for each size; the pointer moves the burnish's light across it.
function rng(seed) {
  return () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
function dot(g, x, y, r) {
  g.fillStyle = 'rgba(255,238,170,.55)'; g.beginPath(); g.arc(x + r * .45, y + r * .45, r, 0, 7); g.fill();
  g.fillStyle = 'rgba(92,58,12,.62)'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
}
function rosette(g, x, y, r) {
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; dot(g, x + Math.cos(a) * r, y + Math.sin(a) * r, r * .32); }
  dot(g, x, y, r * .38);
}
function punchRow(g, x, y, w, h, step, r) {  // rosettes and single dots, in turn, round a rectangle
  const per = 2 * (w + h), n = Math.max(4, Math.round(per / step)), d = per / n;
  for (let i = 0; i < n; i++) {
    let t = i * d, px, py;
    if (t < w) { px = x + t; py = y; } else if ((t -= w) < h) { px = x + w; py = y + t; } else if ((t -= h) < w) { px = x + w - t; py = y + h; } else { px = x; py = y + h - (t - w); }
    if (i % 2) dot(g, px, py, r * .42); else rosette(g, px, py, r);
  }
}
function roundel(g, W, a, r) {  // the mark, in the gable: four tiles, one of them yellow, in a ring of punches
  const cx = W / 2, cy = a * .6, R = Math.min(a * .4, 58);
  if (R < 11) return;
  for (let k = 0; k < 20; k++) { const t = k / 20 * Math.PI * 2; dot(g, cx + Math.cos(t) * R, cy + Math.sin(t) * R, r * .42); }
  const s = R * .44, gap = R * .1;
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const x = cx + (dx < 0 ? -s - gap / 2 : gap / 2), y = cy + (dy < 0 ? -s - gap / 2 : gap / 2);
    g.fillStyle = 'rgba(70,44,8,.35)'; g.fillRect(x + 1, y + 1, s, s);
    g.fillStyle = dx < 0 && dy < 0 ? '#ffd866' : '#23407a'; g.fillRect(x, y, s, s);
  }
}
function arched(top) {  // a low pointed arch between two pinnacles
  return (g, W, H) => {
    const a = top, pin = Math.min(W * .035, 40);
    g.beginPath(); g.moveTo(0, H); g.lineTo(0, a);
    g.lineTo(pin * .5, a - pin * .9); g.lineTo(pin, a);
    g.bezierCurveTo(pin + W * .015, a * .18, W * .3, a * .04, W / 2, 0);
    g.bezierCurveTo(W * .7, a * .04, W - pin - W * .015, a * .18, W - pin, a);
    g.lineTo(W - pin * .5, a - pin * .9); g.lineTo(W, a); g.lineTo(W, H); g.closePath();
  };
}
const box = (g, W, H) => { g.beginPath(); g.rect(0, 0, W, H); };

function gild(cv, shape, holes, seed, deco) {
  const b = cv.getBoundingClientRect(), W = Math.round(b.width), H = Math.round(b.height);
  if (!W || !H) return null;
  const dpr = Math.min(devicePixelRatio || 1, 2), off = document.createElement('canvas');
  off.width = W * dpr; off.height = H * dpr;
  const g = off.getContext('2d'); g.scale(dpr, dpr);
  g.save(); shape(g, W, H); g.clip();
  const base = g.createLinearGradient(0, 0, W, H * .7);  // one gold in both schemes: the strip's names stay legible on it
  base.addColorStop(0, '#c39237'); base.addColorStop(.45, '#e6c46e'); base.addColorStop(1, '#b5862f');
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  const R = rng(seed), L = Math.max(30, Math.round(W / 22));
  for (let y = -L * R(); y < H; y += L) for (let x = -L * R(); x < W; x += L * (.9 + R() * .2)) {
    const v = R();
    g.fillStyle = v > .5 ? `rgba(255,244,205,${(v - .5) * .12})` : `rgba(88,56,12,${(.5 - v) * .09})`; g.fillRect(x, y, L, L);
    g.fillStyle = 'rgba(110,72,18,.08)'; g.fillRect(x, y, L, 1); g.fillRect(x, y, 1, L);
  }
  for (let i = 0, n = W * H / 90; i < n; i++) { g.fillStyle = R() > .5 ? 'rgba(255,246,214,.22)' : 'rgba(80,50,10,.18)'; g.fillRect(R() * W, R() * H, 1, 1); }
  g.globalAlpha = .07; g.strokeStyle = '#fff6d6'; g.lineWidth = Math.max(6, W / 120);
  for (let i = 0; i < 9; i++) { const x = R() * W * 1.4; g.beginPath(); g.moveTo(x, 0); g.lineTo(x - H * .5, H); g.stroke(); }
  g.globalAlpha = 1;
  const r = Math.max(2.4, Math.min(4.2, W / 380));
  for (const h of holes) punchRow(g, h.x - r * 2.6, h.y - r * 2.6, h.w + r * 5.2, h.h + r * 5.2, r * 4.6, r);
  if (deco) deco(g, W, r);
  g.restore();
  g.save(); shape(g, W, H); g.lineWidth = 2; g.strokeStyle = 'rgba(70,44,8,.55)'; g.stroke(); g.restore();
  return { off, W, H, dpr, shape };
}
function burnish(cv, art, x, y) {
  if (!art) return;
  if (cv.width !== art.off.width || cv.height !== art.off.height) { cv.width = art.off.width; cv.height = art.off.height; }
  const g = cv.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.drawImage(art.off, 0, 0);
  g.save(); g.scale(art.dpr, art.dpr); art.shape(g, art.W, art.H); g.clip();
  const R = Math.max(art.W, art.H) * .55, light = g.createRadialGradient(x, y, 0, x, y, R);
  light.addColorStop(0, 'rgba(255,250,225,.55)'); light.addColorStop(.35, 'rgba(255,240,190,.18)'); light.addColorStop(1, 'rgba(255,240,190,0)');
  g.globalCompositeOperation = 'soft-light'; g.fillStyle = light; g.fillRect(0, 0, art.W, art.H);
  g.restore();
}
const pCv = panel.querySelector('canvas'), sCv = strip.querySelector('canvas'), rail = strip.querySelector('ol');
let pArt = null, sArt = null, at = null;
const rel = (r, o) => ({ x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height });
function lay() {
  const pb = panel.getBoundingClientRect(), sb = strip.getBoundingClientRect(), pic = rel(main.getBoundingClientRect(), pb);
  pArt = gild(pCv, arched(pic.y - (pic.x || 0)), [pic], 7, (g, W, r) => roundel(g, W, pic.y - pic.x, r));
  const holes = scenes.map(b => rel(b.querySelector('img').getBoundingClientRect(), sb)).filter(h => h.x + h.w > 0 && h.x < sb.width);
  sArt = gild(sCv, box, holes, 11);
  light();
}
function light() {
  const pb = panel.getBoundingClientRect(), sb = strip.getBoundingClientRect();
  const x = at ? at.x : pb.left + pb.width * .28, y = at ? at.y : pb.top + pb.height * .2;
  burnish(pCv, pArt, x - pb.left, y - pb.top); burnish(sCv, sArt, x - sb.left, y - sb.top);
}
let frame = 0;
const soon = fn => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; fn(); }); };
addEventListener('pointermove', e => {
  if (still.matches || e.pointerType !== 'mouse') return;
  at = { x: e.clientX, y: e.clientY }; soon(light);
}, { passive: true });
new ResizeObserver(() => soon(lay)).observe(panel);
rail.addEventListener('scroll', () => soon(lay), { passive: true });
dark.addEventListener('change', lay);
main.addEventListener('load', lay);
document.fonts?.ready.then(lay);
lay();

// ------------------------------------------------------------------ copy buttons
for (const b of document.querySelectorAll('[data-copy]')) b.addEventListener('click', async () => {
  const pre = $(b.dataset.copy);
  try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren(pre); b.textContent = 'Press Ctrl+C'; }
  $('said').textContent = b.textContent;
  setTimeout(() => { b.textContent = 'Copy'; $('said').textContent = ''; }, 1800);
});
