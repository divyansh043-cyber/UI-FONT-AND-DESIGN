// Shared runtime for every background scene. Handles the parts that go wrong in
// production: phone heat, hidden tabs, reduced motion, lost GPU, cleanup.
import * as THREE from 'three';
export { THREE };

const IDLE = { ok: false, speed: 1, play() {}, pause() {}, cue() {}, renderAt() {}, info() {}, destroy() {}, get playing() { return false; } };

/**
 * @param canvas  <canvas aria-hidden="true"> placed behind the content
 * @param make    a scene function: (ctx) => ({ scene, camera, update(t, pointer), view? })
 * @param opts    colors  { bg, surface, ink, primary, 'on-primary', secondary, accent } hex strings (required)
 *                speed   1 = calm default
 *                focus   [x, y] shifts the composition by a fraction of the canvas, to keep text clear
 *                focusSmall  same, for canvases under 700px wide
 *                autoplay  false = draw one frame and wait for play()
 *                options   passed to the scene untouched: what to swap (see references/3d-scenes.md)
 */
export function mountBackground(canvas, make, opts) {
  const { colors, focus = [0, 0], focusSmall = [0, 0.22], autoplay = true, seed = 7, options = {} } = opts;
  let speed = opts.speed ?? 1;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    canvas.hidden = true; // the page background colour underneath is the fallback
    return IDLE;
  }

  const small = canvas.clientWidth < 700;
  let s = seed;
  const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; // same layout on every load
  const world = make({ colors, small, rand, options });
  const { scene, camera, update, view = 10 } = world;

  const pointer = { x: 0, y: 0 }, aim = { x: 0, y: 0 };
  const onPointer = (e) => {
    const r = canvas.getBoundingClientRect();
    aim.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    aim.y = 1 - ((e.clientY - r.top) / r.height) * 2;
  };

  function resize() {
    const w = canvas.clientWidth || 1, h = canvas.clientHeight || 1;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); // 3x phones would draw 4x the pixels for no visible gain
    renderer.setSize(w, h, false);
    const a = w / h;
    if (camera.isOrthographicCamera) {
      const half = (view / 2) * Math.max(1, 1.1 / a);
      Object.assign(camera, { left: -half * a, right: half * a, top: half, bottom: -half });
    } else {
      camera.aspect = a;
    }
    const [fx, fy] = w < 700 ? focusSmall : focus;
    camera.setViewOffset(w, h, -fx * w, -fy * h, w, h); // also updates the projection matrix
    draw();
  }

  let t = 0, last = 0, raf = 0, wanted = autoplay, visible = true;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const step = small ? 1000 / 30 : 0; // half rate on small screens keeps phones cool

  function draw() {
    update(t, pointer);
    renderer.render(scene, camera);
  }
  function loop(now) {
    raf = requestAnimationFrame(loop);
    const ms = now - last;
    if (ms < step - 2) return;
    last = now;
    t += Math.min(ms, 60) / 1000 * speed;
    pointer.x += (aim.x - pointer.x) * 0.05;
    pointer.y += (aim.y - pointer.y) * 0.05;
    draw();
  }
  function sync() {
    const run = wanted && visible && !document.hidden && !reduced.matches;
    if (run && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  }

  const ro = new ResizeObserver(resize);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
  const onLost = (e) => { e.preventDefault(); wanted = false; sync(); canvas.hidden = true; };
  ro.observe(canvas);
  io.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', sync);
  addEventListener('pointermove', onPointer, { passive: true });
  canvas.addEventListener('webglcontextlost', onLost);
  resize();
  sync();

  return {
    ok: true,
    get playing() { return raf !== 0; },
    play() { wanted = true; sync(); },
    pause() { wanted = false; sync(); },
    renderAt(time) { t = time; draw(); }, // stills: posters, tests, scroll-driven use
    get speed() { return speed; },
    set speed(v) { speed = v; }, // safe to change while it runs
    /** Tell the scene something happened on the page. Each scene documents what it accepts. */
    cue(value) { world.cue?.(value, t, raf !== 0); if (!raf) draw(); },
    info: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles }),
    destroy() {
      wanted = false; sync();
      ro.disconnect(); io.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
      removeEventListener('pointermove', onPointer);
      canvas.removeEventListener('webglcontextlost', onLost);
      scene.traverse((o) => {
        o.geometry?.dispose();
        [o.material].flat().forEach((m) => m?.dispose());
        if (o.isInstancedMesh) o.dispose();
      });
      renderer.dispose();
    },
  };
}

/* ---------- helpers shared by the scenes ---------- */

export const TAU = Math.PI * 2;
export const ease = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
export const flat = (color, extra) => new THREE.MeshBasicMaterial({ color, ...extra }); // exact page colours, no lights
export const darker = (a, b) => (new THREE.Color(a).getHSL({}).l < new THREE.Color(b).getHSL({}).l ? a : b); // shadows stay dark in dark palettes
export const mixHex = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k);

/** One draw call for many copies. place(i, dummy) positions each copy. */
export function many(geo, mat, count, place) {
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  const d = new THREE.Object3D();
  mesh.frustumCulled = false;
  mesh.place = (fn) => {
    for (let i = 0; i < count; i++) {
      d.position.set(0, 0, 0); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      fn(i, d);
      d.updateMatrix();
      mesh.setMatrixAt(i, d.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  mesh.place(place);
  return mesh;
}

/** Paints faces in three flat tones by direction, like a screen print. No lights needed. */
export function painted(geo, color, dark, lift = 0.12, drop = 0.35) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.computeVertexNormals();
  const n = g.attributes.normal, out = new Float32Array(n.count * 3);
  const tones = [mixHex(color, '#ffffff', lift), new THREE.Color(color), mixHex(color, dark, drop)];
  for (let i = 0; i < n.count; i++) {
    const c = n.getY(i) > 0.5 ? tones[0] : n.getX(i) + n.getZ(i) * 0.4 > 0.35 ? tones[1] : tones[2];
    out.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(out, 3));
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true }));
}

/** Thick ink outlines. WebGL lines are stuck at 1px, so edges are drawn as thin rods. */
export function inked(mesh, ink, width = 0.05, angle = 30) {
  const e = new THREE.EdgesGeometry(mesh.geometry, angle).attributes.position;
  const a = new THREE.Vector3(), b = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3();
  const rods = many(new THREE.CapsuleGeometry(width, 1, 2, 6), flat(ink), e.count / 2, (i, d) => {
    a.fromBufferAttribute(e, i * 2); b.fromBufferAttribute(e, i * 2 + 1);
    dir.subVectors(b, a);
    d.position.copy(a).add(b).multiplyScalar(0.5);
    d.quaternion.setFromUnitVectors(up, dir.clone().normalize());
    d.scale.set(1, dir.length(), 1);
  });
  mesh.add(rods);
  return mesh;
}

export function isoCamera() {
  const c = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 200);
  c.position.set(30, 26, 30);
  c.lookAt(0, 0, 0);
  return c;
}

/* ---------- drawn shapes: outlines, gaps and hatching in one geometry ---------- */

/** Merges flat parts into one geometry with its own colours, so a whole motif is one draw call with many().
 *  parts: [{ shape | tris, color, z }]. Use with flat('#ffffff', { vertexColors: true, side: THREE.DoubleSide }). */
export function layered(parts, segments = 10) {
  const pos = [], col = [];
  for (const { shape, tris, color, z = 0 } of parts) {
    const c = new THREE.Color(color);
    const v = tris ?? (() => {
      const g = new THREE.ShapeGeometry(shape, segments), a = g.toNonIndexed().attributes.position, out = [];
      for (let i = 0; i < a.count; i++) out.push(a.getX(i), a.getY(i));
      return out;
    })();
    for (let i = 0; i < v.length; i += 2) { pos.push(v[i], v[i + 1], z); col.push(c.r, c.g, c.b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
}
export const ownColors = () => flat('#ffffff', { vertexColors: true, side: THREE.DoubleSide });

/** Moves an outline inwards by d. pts: closed loop of [x, y], any direction. */
export function inset(pts, d) {
  const n = pts.length, area = pts.reduce((s, [x, y], i) => { const [u, v] = pts[(i + 1) % n]; return s + x * v - u * y; }, 0);
  const side = area > 0 ? 1 : -1;
  return pts.map(([x, y], i) => {
    const [ax, ay] = pts[(i + n - 1) % n], [bx, by] = pts[(i + 1) % n];
    const l1 = Math.hypot(x - ax, y - ay) || 1, l2 = Math.hypot(bx - x, by - y) || 1;
    let nx = -(y - ay) / l1 - (by - y) / l2, ny = (x - ax) / l1 + (bx - x) / l2;
    const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
    const miter = Math.min(2.5, 1 / Math.max(0.3, (-(y - ay) / l1) * nx + ((x - ax) / l1) * ny));
    return [x + nx * d * miter * side, y + ny * d * miter * side];
  });
}
export const toShape = (pts) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));

/** Parallel strokes that fill an outline and stop at its edge. Returns flat triangles for layered(). */
export function hatch(pts, gap, width, angle = 0) {
  const co = Math.cos(-angle), si = Math.sin(-angle), n = pts.length, tris = [];
  const p = pts.map(([x, y]) => [x * co - y * si, x * si + y * co]);
  const back = (x, y) => [x * co + y * si, -x * si + y * co];
  const ys = p.map((q) => q[1]), top = Math.max(...ys);
  for (let y = Math.min(...ys) + gap * 0.5; y < top; y += gap) {
    const hits = [];
    for (let i = 0; i < n; i++) {
      const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % n];
      if ((y1 <= y) !== (y2 <= y)) hits.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1));
    }
    hits.sort((a, b) => a - b);
    for (let k = 0; k + 1 < hits.length; k += 2) {
      const a = hits[k], b = hits[k + 1], w = width / 2;
      tris.push(...back(a, y - w), ...back(b, y - w), ...back(b, y + w), ...back(a, y - w), ...back(b, y + w), ...back(a, y + w));
    }
  }
  return tris;
}

/** The Madhubani way of drawing anything: line, gap, line, colour, hatching. */
export function doubleLined(pts, { line, gap, fill, width = 0.03, every = 0.1, angle = 0, z = 0 }) {
  const inner = inset(pts, width * 2.6), body = inset(pts, width * 3.5);
  return [
    { shape: toShape(pts), color: line, z },
    { shape: toShape(inset(pts, width)), color: gap, z: z + 0.003 },
    { shape: toShape(inner), color: line, z: z + 0.006 },
    { shape: toShape(body), color: fill, z: z + 0.009 },
    ...(every ? [{ tris: hatch(body, every, width * 0.55, angle), color: line, z: z + 0.012 }] : []),
  ];
}
