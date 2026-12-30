// Motion parts with no dependencies. Each one answers something a person did, or runs a quiet loop that can be paused.
// Three rules are built in: loops stop when hidden, paused or reduced; springs jump straight to the end for people who
// asked for reduced motion; and every gesture returns a handle, so a button or a key can do the same thing.

const still = matchMedia('(prefers-reduced-motion: reduce)');
export const reduced = () => still.matches;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- loops and the pause button ---------- */

let paused = false;
const loops = new Set();
const sync = () => loops.forEach((l) => l());

/** Runs fn(seconds since last frame, total seconds) while el is on screen and motion is allowed. Returns a stop function. */
export function loop(el, fn) {
  let raf = 0, last = 0, total = 0, seen = true;
  const frame = (now) => { raf = requestAnimationFrame(frame); const dt = Math.min(0.05, (now - last) / 1000); last = now; total += dt; fn(dt, total); };
  const check = () => {
    const run = seen && !paused && !document.hidden && !still.matches;
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; check(); });
  io.observe(el); loops.add(check); check();
  return () => { seen = false; check(); io.disconnect(); loops.delete(check); };
}
document.addEventListener('visibilitychange', sync); still.addEventListener('change', sync);

/** Turns a button into the page's pause button. Stops every loop, and CSS animations through [data-motion="paused"]. */
export function motionToggle(button, { pause = 'Pause motion', play = 'Play motion' } = {}) {
  const show = () => { button.textContent = paused ? play : pause; button.hidden = still.matches; };
  button.addEventListener('click', () => { paused = !paused; document.documentElement.dataset.motion = paused ? 'paused' : 'on'; show(); sync(); });
  still.addEventListener('change', show); show();
}

/* ---------- the spring that everything else moves on ---------- */

/** const s = spring((v) => ..., { stiffness, damping, value }); s.to(1); s.to(0, { velocity: 900 }); s.set(5)
 *  Snappy: 520 / 26. Bouncy: 260 / 12. Soft: 90 / 18. */
export function spring(update, { stiffness = 300, damping = 22, value = 0, rest = 0.01, done } = {}) {
  let x = value, v = 0, goal = value, raf = 0, last = 0;
  const frame = (now) => {
    let dt = Math.min(0.032, (now - last) / 1000); last = now;
    for (; dt > 0; dt -= 0.004) { const h = Math.min(dt, 0.004); v += ((goal - x) * stiffness - v * damping) * h; x += v * h; }
    if (Math.abs(v) < rest * 10 && Math.abs(goal - x) < rest) { x = goal; v = 0; raf = 0; update(x, v); done?.(x); return; }
    update(x, v); raf = requestAnimationFrame(frame);
  };
  return {
    get value() { return x; }, get velocity() { return v; }, get goal() { return goal; },
    to(g, { velocity = v } = {}) { goal = g; v = velocity; if (still.matches) return this.set(g); if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } },
    set(g) { cancelAnimationFrame(raf); raf = 0; x = goal = g; v = 0; update(x, 0); done?.(x); },
  };
}

/* ---------- gestures ---------- */

/** Follows a pointer and measures its speed. move and end get { x, y, vx, vy, event }: pixels from where it started, pixels per second. */
export function drag(el, { start, move, end, axis } = {}) {
  el.style.touchAction = axis === 'x' ? 'pan-y' : axis === 'y' ? 'pan-x' : 'none';
  el.addEventListener('pointerdown', (e) => {
    if (e.button || (e.target !== el && e.target.closest('button, a, input, select, textarea'))) return;
    if (start?.(e) === false) return;
    const x0 = e.clientX, y0 = e.clientY; let px = x0, py = y0, pt = e.timeStamp, vx = 0, vy = 0;
    el.setPointerCapture(e.pointerId);
    const info = (event) => ({ x: event.clientX - x0, y: event.clientY - y0, vx, vy, event });
    const onMove = (m) => {
      const dt = Math.max(1, m.timeStamp - pt) / 1000, k = 0.6;
      vx = vx * (1 - k) + ((m.clientX - px) / dt) * k; vy = vy * (1 - k) + ((m.clientY - py) / dt) * k;
      px = m.clientX; py = m.clientY; pt = m.timeStamp; move?.(info(m));
    };
    const onEnd = (u) => {
      if (u.timeStamp - pt > 90) vx = vy = 0; // held still before letting go
      for (const [n, f] of Object.entries(on)) el.removeEventListener(n, f);
      end?.({ ...info(u), x: px - x0, y: py - y0, cancelled: u.type === 'pointercancel' });
    };
    const on = { pointermove: onMove, pointerup: onEnd, pointercancel: onEnd };
    for (const [n, f] of Object.entries(on)) el.addEventListener(n, f);
  });
}

/** A card that can be thrown left or right. onMove(share from -1 to 1), onThrow(-1 or 1).
 *  Always offer two buttons as well, and call handle.throw(-1 or 1) from them. */
export function throwable(el, { reach = 110, tilt = 14, onMove, onThrow } = {}) {
  let gone = false;
  const paint = (x) => { el.style.transform = `translateX(${x}px) rotate(${clamp(x / reach, -2, 2) * tilt * 0.5}deg)`; onMove?.(clamp(x / reach, -1, 1)); };
  const s = spring(paint, { stiffness: 420, damping: 24, rest: 0.2 });
  const go = (dir, speed = 1500) => {
    if (gone) return; gone = true; onMove?.(dir);
    const from = s.value; s.set(from);
    const fly = el.animate([{ transform: el.style.transform || 'none' }, { transform: `translateX(${dir * (innerWidth * 0.6 + 300)}px) rotate(${dir * tilt * 2.2}deg)` }],
      { duration: still.matches ? 1 : clamp(520000 / Math.max(900, Math.abs(speed)), 220, 520), easing: 'cubic-bezier(.3, 0, .8, .6)', fill: 'forwards' });
    fly.finished.then(() => onThrow?.(dir), () => {});
  };
  drag(el, { axis: 'x', start: () => !gone, move: ({ x }) => s.set(x), end: ({ x, vx, cancelled }) => {
    const aim = x + vx * 0.16;
    if (!cancelled && Math.abs(aim) > reach && Math.sign(aim) === Math.sign(x)) go(Math.sign(aim), vx); else s.to(0, { velocity: vx });
  } });
  return { throw: go };
}

/** A round knob. Turn it with a pointer, the arrow keys, Page Up and Down, Home and End. Gives el the slider role.
 *  turn: [first, last] angle in degrees, 0 = straight up. onChange(value, angle). */
export function dial(el, { min = 0, max = 100, step = 1, value = min, label, format = String, turn = [-140, 140], onChange } = {}) {
  let now = value;
  const angle = (v) => turn[0] + ((v - min) / (max - min)) * (turn[1] - turn[0]);
  const s = spring((a) => el.style.setProperty('--turn', `${a}deg`), { stiffness: 380, damping: 26, value: angle(now), rest: 0.05 });
  const set = (v, tell = true) => {
    now = clamp(Math.round((v - min) / step) * step + min, min, max);
    el.setAttribute('aria-valuenow', now); el.setAttribute('aria-valuetext', format(now)); s.to(angle(now)); if (tell) onChange?.(now, angle(now));
  };
  Object.entries({ role: 'slider', tabindex: 0, 'aria-valuemin': min, 'aria-valuemax': max, ...(label && { 'aria-label': label }) }).forEach(([k, v]) => el.setAttribute(k, v));
  let held = 0, raw = 0;
  const at = (e) => { const r = el.getBoundingClientRect(); return (Math.atan2(e.clientX - r.left - r.width / 2, -(e.clientY - r.top - r.height / 2)) * 180) / Math.PI; };
  drag(el, { start: (e) => { held = at(e); raw = now; }, move: ({ event }) => {
    const a = at(event); let d = a - held; if (d > 180) d -= 360; if (d < -180) d += 360; held = a;
    raw = clamp(raw + (d / (turn[1] - turn[0])) * (max - min), min, max); set(raw);
  } });
  el.addEventListener('keydown', (e) => {
    const big = Math.max(step, (max - min) / 10), by = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: big, PageDown: -big }[e.key];
    if (by) set(now + by); else if (e.key === 'Home') set(min); else if (e.key === 'End') set(max); else return;
    e.preventDefault();
  });
  set(value, false);
  return { set, get value() { return now; } };
}

/* ---------- things that happen once ---------- */

/** Comes down hard, like a stamp. */
export const slam = (el, { turn = -8, from = 2.6 } = {}) => el.animate(
  [{ transform: `rotate(${turn * 2}deg) scale(${from})`, opacity: 0 }, { transform: `rotate(${turn}deg) scale(.92)`, opacity: 1, offset: 0.55 }, { transform: `rotate(${turn}deg) scale(1.05)`, offset: 0.75 }, { transform: `rotate(${turn}deg) scale(1)`, opacity: 1 }],
  { duration: still.matches ? 1 : 300, easing: 'cubic-bezier(.3, 0, .6, 1)', fill: 'forwards' });

/** A short knock. Keep it for moments that matter. */
export const shake = (el, size = 5) => still.matches || el.animate([0, -1, 0.8, -0.5, 0.3, 0].map((k) => ({ transform: `translate(${k * size}px, ${Math.abs(k) * size * 0.6}px)` })), { duration: 260 });

/** Squashes while pressed and springs back. Volume is kept: wider means shorter. */
export function squash(el, { by = 0.12, stiffness = 320, damping = 11 } = {}) {
  const s = spring((k) => { el.style.scale = `${1 + k * by} ${1 - k * by}`; }, { stiffness, damping, rest: 0.002 });
  el.addEventListener('pointerdown', () => s.to(1)); ['pointerup', 'pointerleave', 'pointercancel'].forEach((n) => el.addEventListener(n, () => s.goal && s.to(0)));
  el.addEventListener('keydown', (e) => (e.key === 'Enter' || e.key === ' ') && !e.repeat && s.to(0, { velocity: 14 }));
  return { hit: (v = 14) => s.to(0, { velocity: v }) };
}

/** Moves children to new places. Change the page inside change(), and everything glides from where it was. */
export function glide(parent, change, { duration = 380, easing = 'cubic-bezier(.3, 1.45, .5, 1)' } = {}) {
  const was = new Map([...parent.querySelectorAll('[data-glide]')].map((e) => [e, e.getBoundingClientRect()]));
  change();
  if (still.matches) return;
  parent.querySelectorAll('[data-glide]').forEach((e) => {
    const a = was.get(e), b = e.getBoundingClientRect();
    if (a && (a.left !== b.left || a.top !== b.top)) e.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }], { duration, easing });
  });
}

/** Rolls a number to its new value. The real value goes in at once for screen readers through aria-label. */
export function count(el, to, { format = (n) => Math.round(n).toLocaleString(), ms = 500 } = {}) {
  const from = Number(el.dataset.n ?? to), t0 = performance.now(); el.dataset.n = to; cancelAnimationFrame(el._roll);
  if (still.matches || from === to) { el.textContent = format(to); return; }
  const frame = (t) => { const k = Math.min(1, (t - t0) / ms); el.textContent = format(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1) el._roll = requestAnimationFrame(frame); };
  el._roll = requestAnimationFrame(frame);
}

/* ---------- surfaces ---------- */

/** An endless strip. el holds one row of items. Scrolling the page pushes it faster. Returns { refresh } for when the items change. */
export function marquee(el, { speed = 50, push = 0.25 } = {}) {
  const row = el.firstElementChild; let x = 0, width = 1, boost = 0, lastY = scrollY;
  const refresh = () => {
    [...el.children].slice(1).forEach((c) => c.remove());
    width = Math.max(1, row.getBoundingClientRect().width);
    for (let n = Math.ceil(el.clientWidth / width) + 1; n > 0; n--) { const c = row.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.removeAttribute('id'); el.append(c); }
  };
  addEventListener('scroll', () => { boost = clamp(boost + Math.abs(scrollY - lastY) * push, 0, 14); lastY = scrollY; }, { passive: true });
  addEventListener('resize', refresh); document.fonts?.ready.then(refresh); refresh();
  loop(el, (dt) => { boost *= 0.94; x = (x + speed * (1 + boost) * dt) % width; for (const c of el.children) c.style.transform = `translateX(${-x}px)`; });
  return { refresh };
}

/** A layer that can be wiped away: fog, dust, scratch film. paint(ctx, w, h) draws the full layer.
 *  grow: how much comes back each second, 0 to 1. Handle: wipe(x, y) in shares of the size, amount(0..1) sets its strength, reset(). */
export function wipe(canvas, { paint, radius = 46, grow = 0, onWipe } = {}) {
  const ctx = canvas.getContext('2d'), layer = document.createElement('canvas'), mask = document.createElement('canvas'), m = mask.getContext('2d');
  let w = 1, h = 1, strength = 1, dirty = true, back = grow;
  const size = () => {
    const d = Math.min(devicePixelRatio, 1.5); w = canvas.clientWidth || 1; h = canvas.clientHeight || 1;
    for (const c of [canvas, layer, mask]) { c.width = w * d; c.height = h * d; c.getContext('2d').setTransform(d, 0, 0, d, 0, 0); }
    paint(layer.getContext('2d'), w, h); dirty = true; draw();
  };
  const draw = () => {
    if (!dirty) return; dirty = false; ctx.clearRect(0, 0, w, h); ctx.globalAlpha = strength; ctx.drawImage(layer, 0, 0, w, h);
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'destination-out'; ctx.drawImage(mask, 0, 0, w, h); ctx.globalCompositeOperation = 'source-over';
  };
  const rub = (x, y, r = radius) => { const g = m.createRadialGradient(x, y, r * 0.3, x, y, r); g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent'); m.fillStyle = g; m.beginPath(); m.arc(x, y, r, 0, 7); m.fill(); dirty = true; };
  let from = null;
  const along = (x, y) => { if (from) { const n = Math.ceil(Math.hypot(x - from[0], y - from[1]) / (radius * 0.35)); for (let i = 1; i <= n; i++) rub(from[0] + ((x - from[0]) * i) / n, from[1] + ((y - from[1]) * i) / n); } else rub(x, y); from = [x, y]; draw(); onWipe?.(x / w, y / h); };
  canvas.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const r = canvas.getBoundingClientRect(); along(e.clientX - r.left, e.clientY - r.top); });
  canvas.addEventListener('pointerleave', () => { from = null; });
  canvas.addEventListener('touchmove', (e) => { const r = canvas.getBoundingClientRect(), t = e.touches[0]; along(t.clientX - r.left, t.clientY - r.top); }, { passive: true });
  canvas.addEventListener('touchend', () => { from = null; });
  let wait = 0;
  loop(canvas, (dt) => { // the layer creeps back
    if ((wait += dt) < 0.1) return; const k = back * wait; wait = 0; if (!k) return;
    m.save(); m.globalCompositeOperation = 'destination-out'; m.globalAlpha = clamp(k, 0.004, 1); m.fillRect(0, 0, w, h); m.restore(); dirty = true; draw();
  });
  new ResizeObserver(size).observe(canvas);
  return { wipe: (x, y, r) => { rub(x * w, y * h, r); draw(); }, amount(v) { strength = v; dirty = true; draw(); }, grow(v) { back = v; }, reset() { m.clearRect(0, 0, w, h); dirty = true; draw(); } };
}
