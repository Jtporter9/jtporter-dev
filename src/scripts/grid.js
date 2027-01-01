// Cursor-lit room grid drawn behind every page.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- cursor-lit room grid ---------- */
const cv = document.getElementById('grid'), ctx = cv.getContext('2d');
const S = 32; let W = 0, H = 0, mx = -999, my = -999, dpr = 1, raf = 0, wave = null;
let c = '', l = '';
const colors = () => { const st = getComputedStyle(document.documentElement); c = st.getPropertyValue('--cell').trim(); l = st.getPropertyValue('--line').trim(); };
function size() { dpr = devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; draw(); }
/* The glow follows the mouse. When the mouse leaves the window it glides home, to the corner of the photo (or of the page), and waits there. */
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce, photo = document.getElementById('portrait');
let away = true, chase = false, tx = 0, ty = 0, last = 0;
function home() {
  const r = photo?.getBoundingClientRect();
  return r && r.bottom > 0 && r.top < H ? [Math.max(S / 2, r.left - S * 1.25), Math.max(S / 2, r.top - S * 0.75)] : [S, S]; // just outside the photo, so the picture doesn't cover the brightest rooms
}
function glide(now) {
  if (!chase) return;
  if (away) [tx, ty] = home();
  const k = 1 - Math.exp(-(last ? Math.min(now - last, 40) : 16) / (away ? 190 : 55)); last = now;
  mx += (tx - mx) * k; my += (ty - my) * k;
  if (Math.hypot(tx - mx, ty - my) < 1) { mx = tx; my = ty; chase = false; last = 0; }
}
const redraw = () => { if (!raf) raf = requestAnimationFrame(draw); };
function rest(snap) { if (!mouse) return; away = true; if (snap) { [mx, my] = home(); chase = false; } else { chase = true; last = 0; } redraw(); }
function draw() {
  raf = 0; glide(performance.now()); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  const R = 150;
  ctx.strokeStyle = l; ctx.globalAlpha = 0.35; ctx.lineWidth = 1; ctx.beginPath();
  for (let x = 0; x <= W; x += S) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); }
  for (let y = 0; y <= H; y += S) { ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); }
  ctx.stroke(); ctx.globalAlpha = 1;
  if (window.__foot) {
    const f = window.__foot, fx0 = Math.floor(f.left / S), fx1 = Math.ceil(f.right / S), fy0 = Math.floor(f.top / S), fy1 = Math.ceil(f.bottom / S);
    ctx.fillStyle = `rgba(${c}, 0.14)`;
    for (let gx = fx0; gx < fx1; gx++) for (let gy = fy0; gy < fy1; gy++) ctx.fillRect(gx * S + 2, gy * S + 2, S - 3, S - 3);
  }
  if (wave) {
    // opening wave: a ring of rooms lights outward from the mark, then fades
    const p = (performance.now() - wave.t) / 650, far = Math.min(Math.hypot(W, H), 1100), r = p * far, band = 150;
    if (p >= 1) wave = null; else {
      const x0 = Math.floor((wave.x - r - band) / S), x1 = Math.ceil((wave.x + r + band) / S), y0 = Math.floor((wave.y - r - band) / S), y1 = Math.ceil((wave.y + r + band) / S);
      for (let gx = Math.max(0, x0); gx <= Math.min(W / S, x1); gx++) for (let gy = Math.max(0, y0); gy <= Math.min(H / S, y1); gy++) {
        const d = Math.abs(Math.hypot(gx * S + S / 2 - wave.x, gy * S + S / 2 - wave.y) - r);
        if (d > band) continue;
        const booked = ((gx * 73856093) ^ (gy * 19349663)) % 5 === 0;
        ctx.fillStyle = `rgba(${c}, ${(1 - d / band) * (1 - p) * (booked ? 0.6 : 0.1)})`; ctx.fillRect(gx * S + 2, gy * S + 2, S - 3, S - 3);
      }
      redraw();
    }
  }
  if (chase) redraw();
  if (mx < -100) return;
  const x0 = Math.floor((mx - R) / S), x1 = Math.ceil((mx + R) / S), y0 = Math.floor((my - R) / S), y1 = Math.ceil((my + R) / S);
  for (let gx = x0; gx <= x1; gx++) for (let gy = y0; gy <= y1; gy++) {
    const cx = gx * S + S / 2, cy = gy * S + S / 2, d = Math.hypot(cx - mx, cy - my);
    if (d > R) continue;
    // deterministic "occupancy" so some cells read as booked
    const booked = ((gx * 73856093) ^ (gy * 19349663)) % 7 === 0;
    const a = (1 - d / R) * (booked ? 0.5 : 0.12);
    ctx.fillStyle = `rgba(${c}, ${a})`; ctx.fillRect(gx * S + 2, gy * S + 2, S - 3, S - 3);
  }
}
addEventListener('resize', () => { size(); if (away) rest(true); });
if (mouse) {
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    if (away) { away = false; chase = true; last = 0; } // coming back: catch up with the mouse instead of jumping to it
    tx = e.clientX; ty = e.clientY; if (!chase) { mx = tx; my = ty; }
    redraw();
  });
  document.documentElement.addEventListener('mouseleave', () => rest(false));
  addEventListener('scroll', () => { if (away && !chase) rest(true); }, { passive: true });
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { colors(); draw(); });
colors();
size();
rest(true);
window.__wave = (x, y) => { if (reduce) return; wave = { x, y, t: performance.now() }; if (!raf) raf = requestAnimationFrame(draw); };
window.__recolor = () => { colors(); redraw(); };
window.__redraw = () => { if (!raf) raf = requestAnimationFrame(draw); };
export const CELL = S;
