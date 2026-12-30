// 3D parts people move with their own hands, built on three.js: a turntable to spin, a lid to open, a machine to
// pull apart, a die to throw, an object that leans toward the pointer, a card to flip.
//
// The rules from motion.js hold here too:
// - The HTML controls are the real controls. Every part has methods for buttons and keys, and calls onChange with
//   the new state at once, before the animation ends, so a role="status" line can say what happened.
// - three.js loads when the stage mounts. If it cannot (blocked CDN, no WebGL, the GPU lost later), the stage has
//   ok: false, its wrapper gets data-stage="off", and every part still keeps its state and calls onChange.
//   Build models inside if (stage.ok), with stage.THREE.
// - Nothing is drawn while nothing moves. A still object costs no frames, and a hidden or off-screen stage stops.
// - Reduced motion lands every movement at once. The pause button (html[data-motion="paused"]) stops idle hints.
// - An idle hint stops for good at the first touch, click or key.
// Read references/motion-3d.md before using it.

let T3 = null;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const lim = (v, a, b) => Math.min(b, Math.max(a, v));
const motionOff = () => document.documentElement.dataset.motion === 'paused';
const TURN = Math.PI * 2;

/* ---------- the stage: renderer, camera, light, frames on demand, pointer, pins ---------- */

/**
 * const stage = await mountStage(canvas, { view: [0, 0.4, 1], fit: 1.6 })
 * canvas  <canvas aria-label="what it shows, and that the buttons below do the same">, alone in a wrapper with
 *         position: relative. The wrapper gets data-stage="on" or "off" (show a still picture for "off").
 * view    the direction the camera looks from, toward target
 * fit     radius in world units that must stay in frame, at any shape of canvas. stage.fit(r) changes it
 * light   'studio': a soft room that real materials reflect (MeshStandardMaterial). 'flat': no light, page colours exact
 * sky, ground  colours of the studio room. They tint reflections, so take them from the palette
 * swipe   which finger swipes the stage uses on touch screens: 'x' (default, vertical swipes still scroll the page),
 *         'y' (keep the stage under half the screen height, so there is room to scroll past), or 'any'
 * shift   [x, y] moves the picture by a fraction of the canvas, to leave room for text beside it
 */
export async function mountStage(canvas, opts = {}) {
  const host = canvas.parentElement;
  const { view = [0, 0.35, 1], target = [0, 0, 0], fov = 30, light = 'studio', sky = '#ffffff', ground = '#8a8a8a',
    swipe = 'x', shift = [0, 0], maxRatio = 2, exposure = 1 } = opts;
  let radius = opts.fit ?? 1.5, renderer;
  try {
    T3 ??= await import('three');
    renderer = new T3.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return offStage(canvas, host, swipe);
  }
  host.dataset.stage = 'on';
  let ok = true;
  const scene = new T3.Scene(), camera = new T3.PerspectiveCamera(fov, 1, 0.05, 200);
  const aim = new T3.Vector3(...target), dir = new T3.Vector3(...view).normalize();
  if (light === 'studio') {
    renderer.toneMapping = T3.NeutralToneMapping; renderer.toneMappingExposure = exposure;
    scene.environment = studioRoom(renderer, sky, ground);
    const key = new T3.DirectionalLight('#ffffff', 1.2);
    key.position.set(-3, 6, 4); scene.add(key);
  }

  function place() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1, a = w / h;
    const v = T3.MathUtils.degToRad(fov) / 2, side = Math.atan(Math.tan(v) * a);
    camera.aspect = a;
    camera.position.copy(dir).multiplyScalar(radius / Math.sin(Math.min(v, side))).add(aim);
    camera.lookAt(aim);
    camera.setViewOffset(w, h, -shift[0] * w, -shift[1] * h, w, h); // also updates the projection
  }
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, maxRatio));
    renderer.setSize(canvas.clientWidth || 1, canvas.clientHeight || 1, false);
    place(); wake();
  }

  // Frames only while a part asks for them.
  const tickers = new Set();
  let raf = 0, last = 0, seen = true, dirty = true;
  const can = () => ok && seen && !document.hidden;
  function frame(now) {
    raf = 0;
    const dt = lim((now - last) / 1000, 0.001, 0.05); last = now;
    for (const f of [...tickers]) if (!f(dt)) tickers.delete(f);
    draw();
    if (tickers.size) schedule();
  }
  function schedule() {
    if (raf) return;
    if (!can()) { dirty = true; return; }
    last = performance.now(); raf = requestAnimationFrame(frame);
  }
  function draw() { dirty = false; renderer.render(scene, camera); placePins(); }
  function wake() { schedule(); }
  function tick(fn) { tickers.add(fn); schedule(); return () => tickers.delete(fn); }
  const resume = () => { if (dirty || tickers.size) schedule(); };

  // First touch ends hints.
  let touched = false;
  const touchers = new Set();
  function touch() { if (touched) return; touched = true; touchers.forEach((f) => f()); }

  /** Every few seconds, until the first touch, run(): start a small nudge that shows what can be moved. */
  function hint(run, { every = 4200, first = 1400 } = {}) {
    let timer = 0;
    const go = () => {
      timer = 0; if (touched) return;
      if (!calm.matches && !motionOff() && seen && !document.hidden) run();
      timer = setTimeout(go, every);
    };
    if (!calm.matches) timer = setTimeout(go, first);
    const stop = () => clearTimeout(timer);
    touchers.add(stop);
    return stop;
  }

  /** A spring stepped by the stage's own frames. Same numbers as motion.js: snappy 520/26, bouncy 260/12, soft 90/18. */
  function spring({ value = 0, stiffness = 170, damping = 20, rest = 0.001, onUpdate, done } = {}) {
    let x = value, v = 0, goal = value, run = null;
    const end = () => { run = null; x = goal; v = 0; onUpdate?.(x, 0); done?.(x); };
    return {
      get value() { return x; }, get goal() { return goal; }, get velocity() { return v; }, get moving() { return !!run; },
      to(g, { velocity } = {}) {
        goal = g; if (velocity !== undefined) v = velocity;
        if (instant()) { if (run) run.off = true; end(); wake(); return; }
        if (run) return;
        const me = run = { off: false };
        tick((dt) => {
          if (me.off) return false;
          for (let t = dt; t > 1e-6; t -= 1 / 240) { const h = Math.min(t, 1 / 240); v += ((goal - x) * stiffness - v * damping) * h; x += v * h; }
          if (Math.abs(v) < rest * 20 && Math.abs(goal - x) < rest) { end(); return false; }
          onUpdate?.(x, v); return true;
        });
      },
      set(g) { if (run) run.off = true; run = null; x = goal = g; v = 0; onUpdate?.(x, 0); wake(); },
    };
  }
  const instant = () => calm.matches || !ok;

  // Pointer: a drag goes to the first gesture that accepts it, a short press with no drag is a tap.
  const gestures = [], pickers = [];
  const ray = new T3.Raycaster(), ndc = new T3.Vector2();
  ray.params.Line.threshold = 0.02;
  canvas.style.touchAction = swipe === 'y' ? 'pan-x' : swipe === 'any' ? 'none' : 'pan-y';
  function raycast(cx, cy, objects) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((cx - r.left) / r.width) * 2 - 1, 1 - ((cy - r.top) / r.height) * 2);
    ray.setFromCamera(ndc, camera);
    return ray.intersectObjects([objects].flat().filter(Boolean), true).find((h) => h.object.visible && !h.object.userData.noPick) ?? null;
  }
  const owner = (hit, list) => { for (let o = hit?.object; o; o = o.parent) { const i = list.indexOf(o); if (i >= 0) return i; } return -1; };
  function findPick(e) {
    for (const p of pickers) {
      const hit = raycast(e.clientX, e.clientY, p.objects), i = owner(hit, p.objects);
      if (i >= 0) return { p, i };
    }
    return null;
  }
  let down = null, active = null, hovered = null;
  const info = (e) => ({ x: e.clientX - down.x0, y: e.clientY - down.y0, vx: down.vx, vy: down.vy, x0: down.x0, y0: down.y0,
    type: down.type, width: canvas.clientWidth, height: canvas.clientHeight, event: e });
  const on = {
    pointerdown(e) {
      if (e.button > 0 || down) return;
      touch();
      down = { id: e.pointerId, x0: e.clientX, y0: e.clientY, px: e.clientX, py: e.clientY, t: e.timeStamp, pt: e.timeStamp, vx: 0, vy: 0, type: e.pointerType };
      canvas.setPointerCapture?.(e.pointerId);
    },
    pointermove(e) {
      if (!down) { if (e.pointerType === 'mouse') hover(e); return; }
      if (e.pointerId !== down.id) return;
      const dt = Math.max(1, e.timeStamp - down.pt) / 1000;
      down.vx = down.vx * 0.4 + ((e.clientX - down.px) / dt) * 0.6; down.vy = down.vy * 0.4 + ((e.clientY - down.py) / dt) * 0.6;
      down.px = e.clientX; down.py = e.clientY; down.pt = e.timeStamp;
      const i = info(e);
      if (!active && Math.hypot(i.x, i.y) > 6) {
        active = gestures.find((g) => g.start?.(i) !== false) ?? 'none';
        if (active !== 'none') canvas.style.cursor = 'grabbing';
      }
      if (active && active !== 'none') active.move?.(i);
    },
    pointerup(e) {
      if (!down || e.pointerId !== down.id) return;
      if (e.timeStamp - down.pt > 90) down.vx = down.vy = 0; // held still before letting go
      const i = info(e); i.cancelled = e.type === 'pointercancel';
      if (active && active !== 'none') active.end?.(i);
      else if (!active && !i.cancelled && e.timeStamp - down.t < 600) { const f = findPick(e); f?.p.onPick(f.i, e); }
      down = null; active = null; canvas.style.cursor = '';
    },
  };
  on.pointercancel = on.pointerup;
  function hover(e) {
    const f = findPick(e), key = f ? f.p.objects[f.i] : null;
    canvas.style.cursor = f ? 'pointer' : gestures.length ? 'grab' : '';
    if (key === hovered) return;
    for (const p of pickers) p.onHover?.(f?.p === p ? f.i : -1);
    hovered = key;
  }
  const leave = () => { if (hovered) { hovered = null; for (const p of pickers) p.onHover?.(-1); } };
  for (const [n, f] of Object.entries(on)) canvas.addEventListener(n, f);
  canvas.addEventListener('pointerleave', leave);

  // Pins: HTML elements that follow a point on an object. The page styles them with --x and --y.
  const pins = new Set(), v3 = new T3.Vector3();
  function placePins() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    for (const p of pins) {
      p.obj.updateWorldMatrix(true, false);
      v3.set(...p.offset); p.obj.localToWorld(v3); v3.project(camera);
      p.el.style.setProperty('--x', (((v3.x + 1) / 2) * w).toFixed(1) + 'px');
      p.el.style.setProperty('--y', (((1 - v3.y) / 2) * h).toFixed(1) + 'px');
      p.el.toggleAttribute('data-off', !(v3.z < 1 && (p.when?.() ?? true)));
    }
  }

  const ro = new ResizeObserver(resize);
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; resume(); });
  const mo = new MutationObserver(() => { if (!motionOff()) resume(); });
  const lost = (e) => { e.preventDefault(); ok = false; tickers.clear(); cancelAnimationFrame(raf); raf = 0; host.dataset.stage = 'off'; };
  ro.observe(canvas); io.observe(canvas);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
  document.addEventListener('visibilitychange', resume);
  canvas.addEventListener('webglcontextlost', lost);
  resize();

  return {
    get ok() { return ok; }, THREE: T3, scene, camera, renderer, canvas, host, swipe,
    get touched() { return touched; },
    add(...o) { scene.add(...o); wake(); },
    wake, tick, hint, spring, touch, instant, raycast,
    onTouch(f) { touchers.add(f); },
    /** Reframe: radius to keep in view, and optionally a new point to look at. Cheap enough to call every frame. */
    fit(r, to) { radius = r; if (to) aim.set(...to); place(); wake(); },
    /** { start(info) => false to refuse, move(info), end(info) }. info: x, y (pixels from the start), vx, vy (pixels a second), type */
    gesture(g) { gestures.push(g); return () => gestures.splice(gestures.indexOf(g), 1); },
    /** Tap or click on one of objects calls onPick(index). onHover(index or -1) for a mouse. */
    pickable(objects, onPick, { onHover } = {}) { const p = { objects, onPick, onHover }; pickers.push(p); return () => pickers.splice(pickers.indexOf(p), 1); },
    pin(el, obj, { offset = [0, 0, 0], when } = {}) { const p = { el, obj, offset, when }; pins.add(p); wake(); return () => pins.delete(p); },
    keys: (el, map) => keysOn(el, map, touch),
    info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, frames: renderer.info.render.frame }),
    destroy() {
      tickers.clear(); cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); mo.disconnect();
      document.removeEventListener('visibilitychange', resume);
      canvas.removeEventListener('webglcontextlost', lost); canvas.removeEventListener('pointerleave', leave);
      for (const [n, f] of Object.entries(on)) canvas.removeEventListener(n, f);
      scene.traverse((o) => { o.geometry?.dispose(); [o.material].flat().forEach((m) => { m?.map?.dispose(); m?.alphaMap?.dispose(); m?.dispose(); }); });
      scene.environment?.dispose(); renderer.dispose();
    },
  };
}

/** The stand-in when three.js or WebGL is missing: same methods, no drawing, every movement lands at once. */
function offStage(canvas, host, swipe) {
  if (host) host.dataset.stage = 'off';
  const none = () => () => {};
  return {
    ok: false, THREE: null, scene: null, camera: null, renderer: null, canvas, host, swipe, touched: true,
    add() {}, wake() {}, tick: none, hint: none, touch() {}, instant: () => true, raycast: () => null, onTouch() {}, fit() {},
    gesture: none, pickable: none, pin: none, keys: (el, map) => keysOn(el, map, () => {}), info: () => ({}), destroy() {},
    spring({ value = 0, onUpdate, done } = {}) {
      let x = value;
      return { get value() { return x; }, get goal() { return x; }, velocity: 0, moving: false,
        to(g) { x = g; onUpdate?.(x, 0); done?.(x); }, set(g) { x = g; onUpdate?.(x, 0); } };
    },
  };
}

/** stage.keys(el, { ArrowLeft: () => part.prev(), ' ': () => part.toggle() }). Counts as a touch. */
function keysOn(el, map, touch) {
  el.addEventListener('keydown', (e) => {
    const f = map[e.key];
    if (!f || e.altKey || e.ctrlKey || e.metaKey) return;
    e.preventDefault(); touch(); f(e);
  });
}

/** A small out-and-back movement for hints: fn(k) gets 0 > 1 > 0. Stops at once on a touch or the pause button. */
function nudge(stage, seconds, fn) {
  let t = 0;
  stage.tick((dt) => {
    t += dt;
    if (stage.touched || motionOff() || t >= seconds) { fn(0); return false; }
    fn(Math.sin((Math.PI * t) / seconds)); return true;
  });
}

/** A soft room rendered into an environment map, so metal, glaze and plastic have something to reflect. */
function studioRoom(renderer, sky, ground) {
  const room = new T3.Scene(), geo = new T3.SphereGeometry(10, 32, 16), pos = geo.attributes.position, col = [];
  const a = new T3.Color(sky), b = new T3.Color(ground), c = new T3.Color();
  for (let i = 0; i < pos.count; i++) { c.copy(b).lerp(a, lim(pos.getY(i) / 10 + 0.55, 0, 1)); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new T3.Float32BufferAttribute(col, 3));
  room.add(new T3.Mesh(geo, new T3.MeshBasicMaterial({ side: T3.BackSide, vertexColors: true })));
  for (const [x, y, z, w, h, k] of [[-5, 6, 4, 6, 4, 3], [6, 3, 3, 3, 6, 1.6], [0, 1, -7, 9, 2, 0.9]]) {
    const box = new T3.Mesh(new T3.PlaneGeometry(w, h), new T3.MeshBasicMaterial({ color: new T3.Color(k, k, k), side: T3.DoubleSide }));
    box.position.set(x, y, z); box.lookAt(0, 0, 0); room.add(box);
  }
  const pm = new T3.PMREMGenerator(renderer), map = pm.fromScene(room, 0.04).texture;
  pm.dispose(); room.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return map;
}

/* ---------- shapes for modelling ---------- */

/** A box with rounded edges and corners, centred. For dice, cases, buttons, phones. */
export function roundedBox(w, h, d, r = 0.08, smooth = 3) {
  const s = new T3.Shape(), e = 1e-5, q = r - e, x = w - r * 2, y = h - r * 2;
  s.absarc(e, e, e, -Math.PI / 2, -Math.PI, true);
  s.absarc(e, y, e, Math.PI, Math.PI / 2, true);
  s.absarc(x, y, e, Math.PI / 2, 0, true);
  s.absarc(x, e, e, 0, -Math.PI / 2, true);
  const g = new T3.ExtrudeGeometry(s, { depth: d - r * 2, bevelEnabled: true, bevelSegments: smooth * 2, steps: 1, bevelSize: q, bevelThickness: r, curveSegments: smooth });
  g.center();
  return g;
}

/** Turns a side profile [[radius, height], ...] into a round object: jars, bowls, knobs, bottles. */
export const lathe = (profile, segments = 48) => new T3.LatheGeometry(profile.map(([r, y]) => new T3.Vector2(r, y)), segments);

/** Draws on a 2D canvas and returns a texture. For labels as pictures, patterns, die faces. Keep words in HTML. */
export function canvasTexture(w, h, draw, { srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T3.CanvasTexture(c);
  t.colorSpace = srgb ? T3.SRGBColorSpace : T3.NoColorSpace; t.anisotropy = 4;
  return t;
}

/** A soft round shadow on the floor. Cheaper and calmer than real shadows. */
export function blobShadow(radius = 1, { opacity = 0.3, color = '#000000' } = {}) {
  const alpha = canvasTexture(128, 128, (c, w) => {
    const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, '#fff'); g.addColorStop(0.45, '#777'); g.addColorStop(1, '#000');
    c.fillStyle = g; c.fillRect(0, 0, w, w);
  }, { srgb: false });
  const m = new T3.Mesh(new T3.PlaneGeometry(radius * 2, radius * 2), new T3.MeshBasicMaterial({ color, alphaMap: alpha, transparent: true, opacity, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.002; m.userData.noPick = true; m.renderOrder = -1;
  return m;
}

/** Thin lines on every hard edge inside object: technical drawings, blueprints. */
export function edges(object, color, { angle = 25, opacity = 1 } = {}) {
  const list = [];
  object.traverse((o) => o.isMesh && !o.userData.noPick && list.push(o));
  for (const m of list) {
    const l = new T3.LineSegments(new T3.EdgesGeometry(m.geometry, angle), new T3.LineBasicMaterial({ color, transparent: opacity < 1, opacity }));
    l.userData.noPick = true; m.add(l);
  }
  return object;
}

/** A thick outline drawn behind a smooth mesh, like an ink line around a sticker. width in world units. */
export function outline(mesh, color, width = 0.03) {
  const m = new T3.MeshBasicMaterial({ color, side: T3.BackSide });
  m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\ntransformed += normalize(normal) * ${width.toFixed(4)};`); };
  const shell = new T3.Mesh(mesh.geometry, m);
  shell.userData.noPick = true; mesh.add(shell);
  return mesh;
}

/* ---------- the parts ---------- */

/**
 * Turn an object round its axis by dragging, with weight, and stop facing one of `steps` sides.
 * const t = turntable(stage, tray, { steps: 6, onChange: (i) => ..., onFront: (i) => ... })
 * t.next(), t.prev(), t.turnTo(i), t.index. onFront follows the drag live (for highlights); onChange is the settled choice.
 * Item i of the object should sit at angle i * 360 / steps round the axis, so turnTo(i) brings it to the front.
 */
export function turntable(stage, obj, { steps = 6, start = 0, axis = 'y', drag = true, sway = 0.32, onChange, onFront } = {}) {
  const step = TURN / steps, wrap = (i) => ((i % steps) + steps) % steps, frontOf = (a) => wrap(Math.round(-a / step));
  let index = wrap(start), front = index, off = 0;
  const apply = () => { if (obj) obj.rotation[axis] = s.value + off; const f = frontOf(s.value); if (f !== front) { front = f; onFront?.(f); } };
  const s = stage.spring({ value: -index * step, stiffness: 90, damping: 15, rest: 0.0005, onUpdate: apply });
  const near = (g) => g + Math.round((s.value - g) / TURN) * TURN;
  function turnTo(i, velocity) {
    i = wrap(i); const changed = i !== index; index = i;
    if (changed) onChange?.(i);
    s.to(near(-i * step), { velocity });
  }
  if (drag) {
    let a0 = 0;
    const k = () => (Math.PI * 1.1) / Math.max(320, stage.canvas.clientWidth);
    stage.gesture({
      start: (i) => Math.abs(i.x) >= Math.abs(i.y) * 0.8 && ((a0 = s.value), true),
      move: (i) => s.set(a0 + i.x * k()),
      end: (i) => {
        const v = i.vx * k(), land = s.value + v * 0.3;
        const n = Math.round(-land / step), cur = Math.round(-s.value / step);
        turnTo(lim(n, cur - steps, cur + steps), v);
      },
    });
  }
  if (sway) stage.hint(() => nudge(stage, 1.4, (k) => { off = k * sway; apply(); }));
  apply();
  return {
    get index() { return index; }, get front() { return front; },
    turnTo: (i) => { stage.touch(); turnTo(i); }, next: () => { stage.touch(); turnTo(index + 1); }, prev: () => { stage.touch(); turnTo(index - 1); },
  };
}

/**
 * A lid, door or cover on a hinge. Drag it up (or sideways on a phone) to open; it bounces as it lands.
 * Put the lid inside a pivot group whose origin is the hinge line.
 * const h = hinge(stage, pivot, { axis: 'x', open: -1.9, grab: lidMesh, onChange: (isOpen) => ... })
 * h.open(), h.close(), h.toggle(), h.isOpen. onMove(p) gets 0 (shut) to 1 (open) while it moves.
 */
export function hinge(stage, pivot, { axis = 'x', shut = 0, open = -1.9, grab, peek = 0.14, onChange, onMove } = {}) {
  let isOpen = false, off = 0;
  const apply = (p) => { const q = Math.max(0, p + off); if (pivot) pivot.rotation[axis] = shut + (open - shut) * q; onMove?.(q); };
  const s = stage.spring({ value: 0, stiffness: 150, damping: 12, rest: 0.001, onUpdate: apply });
  const set = (o, velocity) => { const changed = o !== isOpen; isOpen = o; if (changed) onChange?.(o); s.to(o ? 1 : 0, { velocity }); };
  let p0 = 0;
  const along = (i) => (i.type === 'touch' && stage.swipe === 'x' ? i.x / (i.width * 0.45) : -i.y / (i.height * 0.45));
  stage.gesture({
    start: (i) => (!grab || !!stage.raycast(i.x0, i.y0, grab)) && ((p0 = s.value), true),
    move: (i) => s.set(lim(p0 + along(i), 0, 1.08)),
    end: (i) => {
      const v = along({ ...i, x: i.vx, y: i.vy }); // the same mapping turns pixels a second into opening a second
      set(s.value + v * 0.15 > 0.5, v);
    },
  });
  if (peek) stage.hint(() => nudge(stage, 1.1, (k) => { off = k * peek; apply(s.value); }));
  return {
    get isOpen() { return isOpen; }, get value() { return s.value; },
    open: () => { stage.touch(); set(true); }, close: () => { stage.touch(); set(false); }, toggle: () => { stage.touch(); set(!isOpen); },
  };
}

/**
 * An exploded view: parts slide apart along their own paths, one after another, and back together.
 * const x = explode(stage, [{ object: lid, move: [0, 1.2, 0] }, { object: blade, move: [0, 0.6, 0], turn: [0, 1, 0] }], { onChange, onMove })
 * x.open(), x.close(), x.toggle(), x.set(0..1) for a slider, x.focus(i or [i, j]) dims every other part (-1 for none).
 * Drag on the stage pulls it apart: up with a mouse, and on a phone along stage.swipe.
 */
export function explode(stage, parts, { stagger = 0.5, drag = true, peek = 0.1, onChange, onMove } = {}) {
  const n = parts.length, base = parts.map(({ object }) => object && { p: object.position.clone(), r: object.rotation.clone() });
  let isOpen = false, off = 0, focused = -1;
  const apply = (v) => {
    const t = Math.max(0, v + off);
    parts.forEach(({ object, move = [0, 0, 0], turn = [0, 0, 0] }, i) => {
      if (!object) return;
      const d = n > 1 ? (i / (n - 1)) * stagger : 0, q = lim(t * (1 + stagger) - d, 0, Math.max(1, t));
      object.position.set(base[i].p.x + move[0] * q, base[i].p.y + move[1] * q, base[i].p.z + move[2] * q);
      object.rotation.set(base[i].r.x + turn[0] * q, base[i].r.y + turn[1] * q, base[i].r.z + turn[2] * q);
    });
    onMove?.(t);
  };
  const s = stage.spring({ value: 0, stiffness: 120, damping: 14, rest: 0.001, onUpdate: apply });
  const snap = (o, velocity) => { const changed = o !== isOpen; isOpen = o; if (changed) onChange?.(o); s.to(o ? 1 : 0, { velocity }); };

  // Each part fades on its own when another is in focus.
  const looks = parts.map(({ object }) => {
    const mats = [];
    object?.traverse((o) => { if (o.material && !o.userData.noFade) { o.material = o.material.clone(); o.material.transparent = true; mats.push([o.material, o.material.opacity, o.material.depthWrite]); } });
    return stage.spring({ value: 1, stiffness: 260, damping: 26, onUpdate: (k) => mats.forEach(([m, a, w]) => { m.opacity = a * k; m.depthWrite = w && k > 0.6; }) });
  });

  if (drag) {
    let v0 = 0;
    const along = (i) => (i.type === 'touch' && stage.swipe === 'x' ? Math.abs(i.x) / (i.width * 0.5) : -i.y / (i.height * 0.5));
    stage.gesture({
      start: (i) => ((v0 = s.value), true),
      move: (i) => { const v = lim(v0 + along(i), 0, 1.05); s.set(v); const o = v > 0.5; if (o !== isOpen) { isOpen = o; onChange?.(o); } },
      end: (i) => { const v = i.type === 'touch' && stage.swipe === 'x' ? 0 : -i.vy / (i.height * 0.5); snap(s.value + v * 0.12 > 0.5, v); },
    });
  }
  if (peek) stage.hint(() => nudge(stage, 1.2, (k) => { off = k * peek; apply(s.value); }));
  apply(0);
  return {
    get isOpen() { return isOpen; }, get value() { return s.value; }, get focused() { return focused; },
    open: () => { stage.touch(); snap(true); }, close: () => { stage.touch(); snap(false); }, toggle: () => { stage.touch(); snap(!isOpen); },
    set: (v) => { stage.touch(); const o = v > 0.5; if (o !== isOpen) { isOpen = o; onChange?.(o); } s.to(lim(v, 0, 1)); },
    focus: (i) => { const keep = [i].flat(); focused = i; looks.forEach((l, k) => l.to(keep[0] < 0 || keep.includes(k) ? 1 : 0.16)); },
  };
}

/**
 * A die (or any block with six faces) thrown onto the floor: it tumbles, bounces and settles with a chosen face up.
 * The result is picked first, so a test, a button and a screen reader all know it straight away.
 * const r = roll(stage, die, { labels: ['A', 'B', 'C', 'D', 'E', 'F'], onThrow: (label) => ..., onRest: (label) => ... })
 * labels follow BoxGeometry's face order: +x, -x, +y, -y, +z, -z. r.toss() or r.toss({ face: 2, power: 1.2 }).
 * Flick the stage or tap the die to throw. The die's position when roll() is called is where it lands.
 * onMove(die) runs on every frame of a throw, for a shadow or a sound that follows the die.
 * hop is the height of the first bounce. It is cut short when the canvas has no room above the die, so the die never leaves the picture.
 */
export function roll(stage, die, { labels = ['1', '6', '2', '5', '3', '4'], ups, size = 1, hop = 2.2, onThrow, onRest, onMove } = {}) {
  const T = stage.THREE, N = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
  const U = ups ?? [[0, 1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1], [0, 1, 0], [0, 1, 0]]; // which way is "up" on each face's picture
  let face = 2, rolling = false, lastFace = -1;
  const home = die?.position.clone();
  // The turn that puts face f on top, with its picture upright for a camera in front.
  function rest(f, jitter = 0) {
    const up = new T.Vector3(0, 1, 0), q = new T.Quaternion().setFromUnitVectors(new T.Vector3(...N[f]), up);
    const u = new T.Vector3(...U[f]).applyQuaternion(q);
    return new T.Quaternion().setFromAxisAngle(up, Math.PI - Math.atan2(u.x, u.z) + jitter).multiply(q);
  }
  if (die) die.quaternion.copy(rest(face));

  // how high the die may hop before its top corner leaves the picture: a short canvas gets a short hop
  const probe = new T.Vector3();
  function headroom(d, wander) {
    const r = size * 0.87; let lo = 0, hi = hop * 1.5;
    for (let i = 0; i < 18; i++) {
      const m = (lo + hi) / 2;
      probe.set(home.x + d.x * wander, home.y + m + r, home.z + d.z * wander).project(stage.camera);
      if (probe.y < 0.9) lo = m; else hi = m;
    }
    return lo;
  }

  function toss({ face: f, power = 1, dir = [Math.random() - 0.5, 1] } = {}) {
    if (rolling) return;
    stage.touch();
    if (f == null) f = Math.floor(Math.random() * 6);
    face = f; lastFace = f;
    onThrow?.(labels[f], f);
    if (!die || stage.instant()) { if (die) { die.quaternion.copy(rest(f)); stage.wake(); } onRest?.(labels[f], f); return; }
    rolling = true;
    const p = lim(power, 0.5, 1.5), d = new T.Vector3(dir[0], 0, -dir[1]).normalize();
    const h = Math.min(hop * p, headroom(d, 0.45 * p * size)), heights = [h, h * 0.32, h * 0.1];
    const durs = heights.map((x) => 0.42 * Math.sqrt(Math.max(x, 0.05) / size)), D = durs.reduce((a, b) => a + b, 0) + 0.12;
    const axis = new T.Vector3(0, 1, 0).cross(d).normalize().negate();
    const end = rest(f, (Math.random() - 0.5) * 0.4), from = die.quaternion.clone(), spins = TURN * (2 + Math.round(p * 1.5));
    const q = new T.Quaternion(), turn = new T.Quaternion();
    let t = 0;
    stage.tick((dt) => {
      t += dt;
      const u = Math.min(1, t / D);
      let k = t, y = 0, squash = 0;
      for (let i = 0; i < 3; i++) { // which hop are we in
        if (k < durs[i]) { const s = k / durs[i]; y = heights[i] * 4 * s * (1 - s); break; }
        k -= durs[i];
        if (i === 2) y = 0;
      }
      let c = 0; for (const x of durs) { c += x; squash = Math.max(squash, Math.exp(-(((t - c) / 0.05) ** 2))); }
      const wander = Math.sin(Math.PI * u) * 0.45 * p * size;
      die.position.set(home.x + d.x * wander, home.y + y, home.z + d.z * wander);
      die.scale.set(1 + squash * 0.06, 1 - squash * 0.1, 1 + squash * 0.06);
      turn.setFromAxisAngle(axis, spins * Math.pow(1 - u, 2.2));
      q.copy(turn).multiply(end);
      die.quaternion.slerpQuaternions(from, q, Math.min(1, t / (D * 0.12)) ** 0.5);
      if (u >= 1) { die.position.copy(home); die.scale.set(1, 1, 1); die.quaternion.copy(end); rolling = false; onMove?.(die); onRest?.(labels[f], f); return false; }
      onMove?.(die);
      return true;
    });
  }

  if (die) {
    stage.pickable([die], () => toss());
    stage.gesture({
      start: () => !rolling,
      move: () => {},
      end: (i) => { const sp = Math.hypot(i.vx, i.vy); if (sp > 250) toss({ power: sp / 1400, dir: [i.vx / sp, -i.vy / sp || 1] }); },
    });
    stage.hint(() => {
      let y = home.y;
      nudge(stage, 0.5, (k) => { die.position.y = y + k * 0.18 * size; });
    }, { every: 5200, first: 1800 });
  }
  return { toss, get face() { return labels[face]; }, get index() { return face; }, get rolling() { return rolling; }, get thrown() { return lastFace >= 0; } };
}

/**
 * Leans an object toward a mouse pointer over the stage, and back when it leaves. Touch and reduced motion leave it still.
 * Give tilt its own group around the object, so it does not fight a turntable or a hinge.
 */
export function tilt(stage, group, { max = 0.22, el = stage.canvas } = {}) {
  const rx = stage.spring({ stiffness: 120, damping: 16, onUpdate: (v) => { if (group) group.rotation.x = v; } });
  const ry = stage.spring({ stiffness: 120, damping: 16, onUpdate: (v) => { if (group) group.rotation.y = v; } });
  const onMove = (e) => {
    if (e.pointerType !== 'mouse' || e.buttons || calm.matches || !group) return;
    const r = el.getBoundingClientRect();
    ry.to((((e.clientX - r.left) / r.width) * 2 - 1) * max);
    rx.to((((e.clientY - r.top) / r.height) * 2 - 1) * max * 0.6);
  };
  const back = () => { rx.to(0); ry.to(0); };
  el.addEventListener('pointermove', onMove); el.addEventListener('pointerleave', back);
  return { reset: back, destroy() { el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', back); } };
}

/**
 * A card, tile or coin with two sides. Drag sideways to turn it over, or call flip().
 * const f = flip(stage, card, { onChange: (side) => ... }). f.flip(), f.show(0 or 1), f.side. The back faces away at side 0.
 */
export function flip(stage, obj, { axis = 'y', drag = true, wobble = 0.3, onChange } = {}) {
  let turns = 0, off = 0;
  const side = () => ((turns % 2) + 2) % 2;
  const apply = (a) => { if (obj) obj.rotation[axis] = a + off; };
  const s = stage.spring({ value: 0, stiffness: 160, damping: 15, rest: 0.0008, onUpdate: apply });
  const go = (n, velocity) => { const was = side(); turns = n; if (side() !== was) onChange?.(side()); s.to(turns * Math.PI, { velocity }); };
  if (drag) {
    let a0 = 0;
    const k = () => Math.PI / Math.max(240, stage.canvas.clientWidth * 0.6);
    stage.gesture({
      start: (i) => Math.abs(i.x) >= Math.abs(i.y) * 0.8 && ((a0 = s.value), true),
      move: (i) => s.set(a0 + i.x * k()),
      end: (i) => go(Math.round((s.value + i.vx * k() * 0.15) / Math.PI), i.vx * k()),
    });
  }
  if (wobble) stage.hint(() => nudge(stage, 1, (k) => { off = k * wobble; apply(s.value); }));
  return {
    get side() { return side(); },
    flip: () => { stage.touch(); go(turns + 1); },
    show: (n) => { stage.touch(); if (side() !== n) go(turns + 1); },
  };
}
