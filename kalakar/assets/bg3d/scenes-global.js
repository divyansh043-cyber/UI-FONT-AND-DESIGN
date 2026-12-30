import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { THREE, TAU, ease, flat, darker, mixHex, many, painted, inked, isoCamera, layered, ownColors, toShape } from './engine.js';

const snap = (t, hold = 1.6, move = 0.45) => { // still, then a quick overshooting jump, then still
  const n = Math.floor(t / hold), f = Math.min(1, (t - n * hold) / move);
  const k = f - 1;
  return n + 1 + 2.7 * k * k * k + 1.7 * k * k;
};

/** Neobrutalism: chunky ink-outlined toys with hard shadows that move in snaps. */
export function brutalBlocks({ colors: c, small }) {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5, 5, 5, -5, 0.1, 100);
  camera.position.z = 30;
  const starShape = new THREE.Shape();
  for (let i = 0; i <= 10; i++) { const a = (i / 10) * TAU + TAU / 4, r = i % 2 ? 0.5 : 1.15; starShape[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const star = new THREE.ExtrudeGeometry(starShape, { depth: 0.6, bevelEnabled: false }); star.translate(0, 0, -0.3);
  const arch = new THREE.Shape();
  arch.moveTo(-1, -0.9); arch.lineTo(-1, 0.1); arch.absarc(0, 0.1, 1, Math.PI, 0, true); arch.lineTo(1, -0.9); arch.lineTo(0.42, -0.9);
  arch.lineTo(0.42, 0.1); arch.absarc(0, 0.1, 0.42, 0, Math.PI, false); arch.lineTo(-0.42, -0.9);
  const archG = new THREE.ExtrudeGeometry(arch, { depth: 0.8, bevelEnabled: false, curveSegments: 14 }); archG.translate(0, 0, -0.4);
  const bits = [
    [new THREE.BoxGeometry(1.7, 1.7, 1.7), c.primary, 2.9, 1.5, [0.5, 0.6, 0]],
    [new THREE.CylinderGeometry(0.85, 0.85, 1.5, 28), c.secondary, -2.9, 2.1, [0.7, 0, 0.5]],
    [star, c.accent, 0.1, -0.3, [0.3, -0.5, 0.1]],
    [new THREE.ConeGeometry(1, 1.8, 4), c.primary, -3.3, -1.9, [0.35, 0.3, -0.2]],
    [archG, c.secondary, 3.5, -2.1, [0.2, -0.6, 0.15]],
    [new THREE.OctahedronGeometry(1), c.accent, 6.4, 0.2, [0.3, 0.4, 0]],
    [new THREE.BoxGeometry(2.4, 0.7, 1), c.accent, -6.3, 0.2, [0.5, 0.7, 0.2]],
  ].slice(0, small ? 5 : 7);
  const items = bits.map(([geo, col, x, y, r], i) => {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const body = inked(painted(g, col, c.ink, 0.3, 0.14), c.ink, 0.055);
    const shade = new THREE.Mesh(g, flat(darker(c.ink, c.bg))); // same shape in solid ink, pushed down-right: a hard 3D shadow
    const pos = small ? [x * 0.62, y * 1.35] : [x, y];
    scene.add(body, shade);
    return { body, shade, pos, r, i };
  });
  return {
    scene, camera, view: small ? 9 : 8,
    update(t, p) {
      items.forEach(({ body, shade, pos, r, i }) => {
        const k = snap(t + i * 0.37, 2.4);
        body.rotation.set(r[0] + (i % 2 ? (k * TAU) / 8 : 0), r[1] + (i % 2 ? 0 : (k * TAU) / 8), r[2]);
        const lift = 0.16 + 0.1 * Math.max(0, Math.sin((t + i * 0.37) * (TAU / 2.4)));
        body.position.set(pos[0] + p.x * 0.15, pos[1] + lift + p.y * 0.1, 0);
        shade.rotation.copy(body.rotation);
        shade.position.set(pos[0] + 0.26, pos[1] - 0.2, -8);
      });
    },
  };
}

/** Clay: soft toys that squash when they land. */
export function clayToys({ colors: c, small, rand }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  scene.add(new THREE.HemisphereLight('#ffffff', c.bg, 2.2));
  const key = new THREE.DirectionalLight('#ffffff', 1.9); key.position.set(-4, 7, 6); scene.add(key);
  const heart = new THREE.Shape();
  heart.moveTo(0, -0.8); heart.bezierCurveTo(-1.5, 0.25, -0.75, 1.25, 0, 0.5); heart.bezierCurveTo(0.75, 1.25, 1.5, 0.25, 0, -0.8);
  let puffy = new THREE.ExtrudeGeometry(heart, { depth: 0.25, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.22, bevelSegments: 10, curveSegments: 20 });
  puffy.center(); puffy.deleteAttribute('normal'); puffy.deleteAttribute('uv');
  puffy = mergeVertices(puffy, 1e-3); puffy.computeVertexNormals(); // joined vertices shade smoothly
  const shapes = [
    () => new THREE.SphereGeometry(0.95, 40, 28), () => new THREE.TorusGeometry(0.72, 0.36, 22, 44),
    () => new THREE.CapsuleGeometry(0.48, 0.95, 14, 28), () => puffy, () => new THREE.SphereGeometry(0.62, 32, 22),
    () => new THREE.CapsuleGeometry(0.34, 0.6, 12, 24), () => new THREE.TorusGeometry(0.5, 0.25, 18, 36), () => new THREE.SphereGeometry(0.4, 28, 20),
  ];
  const tones = [c.primary, c.accent, c.secondary, c.secondary, c.surface, c.primary, c.accent, c.secondary];
  const spots = small
    ? [[0.2, 0.4, 0], [1.6, 1.9, -1], [-1.6, 1.5, -0.6], [-1.3, -1.2, 0], [1.5, -1.1, -0.8]]
    : [[1.0, 0.5, 0], [3.4, 1.5, -1.2], [-1.4, 1.5, -1], [-2.9, -0.7, 0], [3.2, -1.3, 0.2], [-4.9, 1.3, -1.6], [0.6, -1.8, 0.4], [5.6, 0.2, -2]];
  const toys = spots.map((s, i) => {
    const m = new THREE.Mesh(shapes[i](), new THREE.MeshStandardMaterial({ color: tones[i], roughness: 0.78 }));
    m.rotation.set(rand() * 0.8, rand() * 0.8, rand() * 1.2 - 0.6);
    scene.add(m);
    return { m, s, r: m.rotation.clone(), ph: rand() * TAU };
  });
  return {
    scene, camera,
    update(t, p) {
      camera.position.set(p.x * 0.9, p.y * 0.6, camera.aspect < 1 ? 13 : 10.5);
      camera.lookAt(0, 0, 0);
      for (const { m, s, r, ph } of toys) {
        const b = Math.sin(t * 0.9 + ph), squash = 1 - Math.max(0, -b) ** 4 * 0.14;
        m.position.set(s[0], s[1] + b * 0.22, s[2]);
        m.rotation.set(r.x + Math.sin(t * 0.5 + ph) * 0.25, r.y + Math.sin(t * 0.35 + ph) * 0.4, r.z);
        m.scale.set(1 / Math.sqrt(squash), squash, 1 / Math.sqrt(squash));
      }
    },
  };
}

/** Paper cut: a layered diorama with soft stacked shadows. */
export function paperLayers({ colors: c, small }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const W = 34, layers = 6;
  const shadow = darker(c.ink, c.bg), hue = (h) => new THREE.Color(h).getHSL({}).h;
  const gap = (h) => { const d = Math.abs(hue(h) - hue(c.primary)); return Math.min(d, 1 - d); };
  const mid = gap(c.secondary) < gap(c.accent) ? c.secondary : c.accent; // pass through a neighbouring hue so the ramp never turns to mud
  const ramp = (k) => (k < 0.6 ? mixHex(c.surface, mid, k / 0.6 * 0.9) : mixHex(mixHex(c.surface, mid, 0.9), c.primary, (k - 0.6) / 0.4));
  const groups = [];
  for (let i = 0; i < layers; i++) {
    const s = new THREE.Shape();
    const top = (x) => 1.9 - i * 0.92 + Math.sin(x * (0.42 + i * 0.05) + i * 1.9) * 0.62 + Math.sin(x * 1.1 + i * 3.1) * 0.17;
    s.moveTo(-W / 2, -12);
    for (let x = -W / 2; x <= W / 2; x += 0.25) s.lineTo(x, top(x));
    s.lineTo(W / 2, -12);
    const geo = new THREE.ShapeGeometry(s);
    const g = new THREE.Group(), z = i * 0.75;
    for (let j = 0; j < 9; j++) { // faint stacked copies read as one soft shadow, far cheaper than a shadow map
      const sh = new THREE.Mesh(geo, flat(shadow, { transparent: true, opacity: 0.022, depthWrite: false }));
      sh.position.set(j * 0.008, 0.02 + j * 0.03, z - 0.04 + j * 0.003); sh.renderOrder = i * 2;
      g.add(sh);
    }
    const face = new THREE.Mesh(geo, flat(ramp((i + 1) / layers)));
    face.position.z = z; face.renderOrder = i * 2 + 1;
    g.add(face);
    scene.add(g);
    groups.push(g);
  }
  const moon = new THREE.Group();
  [[1.9, c.surface], [1.45, c.accent]].forEach(([r, col], i) => {
    const sh = new THREE.Mesh(new THREE.CircleGeometry(r, 56), flat(shadow, { transparent: true, opacity: 0.12, depthWrite: false }));
    sh.position.set(0.07, -0.1, i * 0.1 - 0.02);
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 56), flat(col)); m.position.z = i * 0.1;
    moon.add(sh, m);
  });
  scene.add(moon);
  const bird = new THREE.Shape();
  bird.moveTo(0, 0); bird.quadraticCurveTo(0.3, 0.42, 0.85, 0.34); bird.quadraticCurveTo(0.42, 0.2, 0, -0.14);
  const wing = new THREE.ShapeGeometry(bird, 8);
  const flock = Array.from({ length: small ? 3 : 6 }, (_, i) => {
    const b = new THREE.Group(), mat = flat(c.secondary, { side: THREE.DoubleSide });
    const l = new THREE.Mesh(wing, mat), r = new THREE.Mesh(wing, mat); l.scale.x = -1;
    b.add(l, r); b.userData = { l, r, i }; scene.add(b);
    return b;
  });
  return {
    scene, camera,
    update(t, p) {
      camera.position.set(p.x * 1.5, p.y * 0.6, camera.aspect < 1 ? 20 : 15);
      camera.lookAt(0, 0, 0);
      groups.forEach((g, i) => { g.position.x = Math.sin(t * 0.16 + i * 0.9) * (0.35 + i * 0.16); g.position.y = Math.sin(t * 0.3 + i) * 0.06; });
      moon.position.set(small ? 0.9 : 3, 2.5 + Math.sin(t * 0.12) * 0.25, -1);
      flock.forEach((b) => {
        const { l, r, i } = b.userData, x = ((t * 0.35 + i * 2.1) % 16) - 8, f = Math.sin(t * 3.2 + i * 1.3) * 0.6;
        b.position.set(x, 2.3 + Math.sin(i * 2.4) * 0.8 + Math.sin(t * 0.5 + i) * 0.15, 0.2);
        b.scale.setScalar(0.42 + (i % 3) * 0.1);
        l.rotation.y = -f; r.rotation.y = f;
      });
    },
  };
}

/** Isometric: a small town where cars pull into marked bays. */
export function isoTown({ colors: c, small, rand }) {
  const scene = new THREE.Scene();
  const camera = isoCamera();
  const town = new THREE.Group(); scene.add(town);
  const shade = darker(c.ink, c.bg);
  const block = (w, h, d, col, x, y, z, parent = town, lift = 0.22) => { const m = painted(new THREE.BoxGeometry(w, h, d), col, shade, lift); m.position.set(x, y + h / 2, z); parent.add(m); return m; };
  const R = small ? 5 : 9, road = mixHex(c.bg, c.ink, 0.28).getStyle(), kerb = mixHex(c.bg, c.surface, 0.6).getStyle();
  block(R * 2, 0.3, R * 2, kerb, 0, -0.3, 0, town, 0);
  block(R * 2, 0.02, 2.4, road, 0, 0, 0, town, 0);
  const dashes = many(new THREE.BoxGeometry(0.7, 0.02, 0.08), flat(c.surface), R, (i, d) => d.position.set((i - (R - 1) / 2) * 2, 0.04, 0));
  town.add(dashes);

  const cols = [c.primary, c.secondary, c.accent, c.surface];
  for (let i = 0; i < (small ? 9 : 26); i++) { // buildings behind the road, low ones in front
    const back = i % 2 === 0, slot = Math.floor(i / 2);
    const x = -R + 1.2 + (slot % Math.floor(R - 0.5)) * 2, row = Math.floor(slot / Math.floor(R - 0.5));
    const z = back ? -4.3 - row * 2.1 : 5.6 + row * 2.1, h = back ? 0.9 + rand() * 2.6 : 0.5 + rand() * 0.7;
    if (Math.abs(z) > R - 0.6 || (!back && x > R - 1)) continue;
    block(1.5, h, 1.4, cols[Math.floor(rand() * 4)], x, 0, z);
    block(0.5, 0.18, 0.5, mixHex(c.surface, c.ink, 0.12).getStyle(), x + 0.2, h, z);
    const nx = Math.max(1, Math.floor(h / 0.55));
    town.add(many(new THREE.BoxGeometry(0.22, 0.24, 0.02), flat(mixHex(c.accent, c.surface, 0.6)), nx * 3, (k, d) => d.position.set(x - 0.45 + (k % 3) * 0.45, 0.32 + Math.floor(k / 3) * 0.52, z + 0.71)));
  }
  const bays = small ? 4 : 8, bx = (i) => (i - (bays - 1) / 2) * 1.5;
  const lines = many(new THREE.BoxGeometry(0.06, 0.02, 2), flat(c.surface), bays + 1, (i, d) => d.position.set(bx(i) - 0.75, 0.03, 2.5));
  town.add(lines);

  const car = (col) => {
    const g = new THREE.Group();
    block(1.35, 0.34, 0.72, col, 0, 0.13, 0, g); block(0.72, 0.28, 0.6, c.surface, -0.06, 0.47, 0, g);
    g.add(many(new THREE.CylinderGeometry(0.15, 0.15, 0.78, 14), flat(c.ink), 2, (i, d) => { d.rotation.x = Math.PI / 2; d.position.set(i ? 0.42 : -0.42, 0.15, 0); }));
    town.add(g); return g;
  };
  const parked = Array.from({ length: bays }, (_, i) => i).filter((i) => i % 3 !== 1);
  parked.forEach((i) => { const g = car(cols[i % 3]); g.position.set(bx(i), 0, 2.5); g.rotation.y = Math.PI / 2; });
  const free = Array.from({ length: bays }, (_, i) => i).filter((i) => i % 3 === 1);
  const pins = free.map((i) => {
    const g = new THREE.Group();
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 16), flat(c.primary)), tip = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.55, 20), flat(c.primary)), dot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), flat(c.surface));
    tip.rotation.x = Math.PI; tip.position.y = -0.38; dot.position.set(0.2, 0.06, 0.2); g.add(ball, tip, dot); g.position.set(bx(i), 1.2, 2.5); town.add(g); return g;
  });
  const guest = car(c.accent), through = car(c.secondary);
  const L = R - 0.7;
  return {
    scene, camera, view: small ? 11 : 12,
    update(t, p) {
      town.rotation.y = p.x * 0.05;
      through.position.set(L - ((t * 1.1) % (2 * L)), 0, -0.6);
      const T = 14, n = Math.floor(t / T), f = t - n * T, bay = bx(free[n % free.length]); // drive in, turn, park, leave
      const a = ease(f / 4), b = ease((f - 3.6) / 1.8), out = ease((f - 11) / 1.6), away = Math.max(0, f - 12.2) / 1.8;
      const inBay = b * (1 - out);
      guest.position.set(-L + (bay + L) * a + away * away * (L - bay), 0, 0.6 + inBay * 1.9);
      guest.rotation.y = -inBay * Math.PI / 2;
      guest.visible = f > 0.05;
      pins.forEach((g, i) => {
        const taken = i === n % free.length ? inBay : 0;
        g.position.y = 1.35 + Math.sin(t * 1.6 + i) * 0.14; g.scale.setScalar(Math.max(0.001, 1 - taken)); g.rotation.y = t * 0.6;
      });
    },
  };
}

/** Risograph: two ink screens of halftone dots, printed slightly out of register. */
export function risoDots({ colors: c, small }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  const nx = small ? 64 : 120, ny = small ? 64 : 70, gap = 0.2;
  const pos = new Float32Array(nx * ny * 3);
  for (let i = 0; i < nx * ny; i++) pos.set([((i % nx) - nx / 2) * gap, (Math.floor(i / nx) - ny / 2) * gap, 0], i * 3);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dark = new THREE.Color(c.bg).getHSL({}).l < 0.4;
  if (!dark) scene.background = new THREE.Color(c.bg); // multiply needs paper to print on
  const layer = (col, phase, angle) => {
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthTest: false, depthWrite: false,
      uniforms: { t: { value: 0 }, ph: { value: phase }, col: { value: new THREE.Color(col) }, h: { value: 1 } },
      vertexShader: `uniform float t, ph, h; varying float v;
        void main() {
          vec3 p = position;
          float w = sin(p.x * .55 + t * .5 + ph) + sin(p.y * .8 - t * .38 + ph * 1.7) + sin((p.x + p.y) * .35 + t * .27);
          p.z = w * .55; v = clamp((w + 2.4) / 5.2, 0., 1.);
          vec4 m = modelViewMatrix * vec4(p, 1.);
          gl_Position = projectionMatrix * m;
          gl_PointSize = v * h * ${(gap * 1.05).toFixed(3)} / -m.z;
        }`,
      fragmentShader: `uniform vec3 col; varying float v;
        void main() {
          float d = length(gl_PointCoord - .5), e = fwidth(d);
          float a = 1. - smoothstep(.5 - e, .5, d);
          if (a < .01 || v < .04) discard;
          gl_FragColor = vec4(col, a * .88);
          #include <colorspace_fragment>
        }`,
    });
    if (!dark) { mat.blending = THREE.MultiplyBlending; mat.premultipliedAlpha = true; mat.fragmentShader = mat.fragmentShader.replace('vec4(col, a * .88)', 'vec4(mix(vec3(1.), col, a * .9), 1.)'); }
    const m = new THREE.Points(geo, mat); m.rotation.z = angle; m.frustumCulled = false; scene.add(m);
    m.onBeforeRender = (r) => { const s = r.getDrawingBufferSize(new THREE.Vector2()); mat.uniforms.h.value = s.y / (2 * Math.tan((camera.fov * Math.PI) / 360)) ; };
    return mat;
  };
  const inks = [layer(c.secondary, 0, 0.26), layer(c.primary, 2.2, -0.26)]; // screens turned apart so dots form rosettes
  return {
    scene, camera,
    update(t, p) {
      camera.position.set(p.x * 0.8, -5.5 + p.y * 0.6, 7.5); camera.lookAt(0, 0.4, 0);
      inks.forEach((m) => (m.uniforms.t.value = t));
    },
  };
}

/** Bauhaus: a wall of quarter-circle tiles that flip in a travelling wave. */
export function quarterTurns({ colors: c, small, rand }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const cols = small ? 6 : 14, rows = small ? 10 : 8, S = 1.25;
  const pie = (r, from, to) => { const s = new THREE.Shape(); s.moveTo(-0.5, -0.5); s.absarc(-0.5, -0.5, r, from, to, false); s.lineTo(-0.5, -0.5); return s; };
  const half = new THREE.Shape(); half.absarc(0, -0.5, 0.5, 0, Math.PI, false);
  const ring = new THREE.Shape(); ring.absarc(0, 0, 0.5, 0, TAU, false);
  const tri = new THREE.Shape(); tri.moveTo(-0.5, -0.5); tri.lineTo(0.5, -0.5); tri.lineTo(-0.5, 0.5);
  const kinds = [pie(1, 0, TAU / 4), half, ring, tri].map((s) => { const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: false, curveSegments: 22 }); g.scale(S, S, 1); return g; });
  const tones = [c.primary, c.secondary, c.accent, c.ink];
  const cells = Array.from({ length: cols * rows }, (_, i) => ({ x: ((i % cols) - (cols - 1) / 2) * S, y: (Math.floor(i / cols) - (rows - 1) / 2) * S, kind: [0, 0, 0, 1, 1, 2, 3][Math.floor(rand() * 7)], tone: Math.floor(rand() * 3.35), turn: Math.floor(rand() * 4), empty: rand() < 0.16 }));
  const sets = kinds.map((g, k) => {
    const mine = cells.filter((x) => x.kind === k && !x.empty);
    const m = many(g, [flat('#ffffff'), flat(mixHex(c.ink, c.bg, 0.25))], mine.length, () => {});
    mine.forEach((x, i) => m.setColorAt(i, new THREE.Color(tones[x.tone]))); scene.add(m);
    return { m, mine };
  });
  return {
    scene, camera,
    update(t, p) {
      camera.position.set(3.2 + p.x * 1.4, -3 + p.y, camera.aspect < 1 ? 16 : 12); camera.lookAt(0, 0, 0);
      sets.forEach(({ m, mine }) => m.place((i, d) => {
        const q = mine[i], k = snap(Math.max(0, t * 0.8 - (q.x - q.y) * 0.16 + 4), 4.5, 1.1);
        d.position.set(q.x, q.y, Math.sin((k % 1) * Math.PI) * 0.5);
        d.rotation.z = (q.turn + k) * TAU / 4;
      }));
    },
  };
}

/** Ukiyo-e and art deco: rows of overlapping scale waves that roll like a sea. */
export function waveScales({ colors: c, small }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const cols = small ? 9 : 17, rows = small ? 16 : 15, R = 0.86;
  const bands = [[1, c.ink], [0.93, c.surface], [0.76, c.primary], [0.6, c.surface], [0.46, mixHex(c.primary, c.secondary, 0.35)], [0.3, c.surface], [0.17, c.accent]];
  const n = cols * rows, layers = bands.map(([k, col], b) => {
    const m = many(new THREE.CircleGeometry(R * k, k > 0.5 ? 40 : 24), flat(col), n, () => {});
    scene.add(m); return { m, z: b * 0.006 };
  });
  return {
    scene, camera,
    update(t, p) {
      camera.position.set(p.x * 1.2, -4.6 + p.y * 0.6, camera.aspect < 1 ? 13 : 10); camera.lookAt(0, -0.4, 0);
      layers.forEach(({ m, z }) => m.place((i, d) => {
        const row = Math.floor(i / cols), x = ((i % cols) - (cols - 1) / 2 + (row % 2) * 0.5) * R * 1.96;
        const y = (small ? 3.6 : 2.2) - row * R * 0.58; // runs off the bottom edge, open sky on top
        const swell = Math.sin(t * 0.8 + x * 0.55 - row * 0.45), roll = Math.cos(t * 0.8 + x * 0.55 - row * 0.45);
        d.position.set(x + roll * 0.06, y + swell * 0.16, row * 0.14 + swell * 0.16 + z);
        d.rotation.z = roll * 0.05;
      }));
    },
  };
}

/** Blueprint: a machine that drifts apart into an exploded drawing and back together. */
export function blueprintExplode({ colors: c, small }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  const gear = (r, teeth, depth, hole) => {
    const s = new THREE.Shape();
    for (let i = 0; i <= teeth * 4; i++) { const a = (i / (teeth * 4)) * TAU, q = i % 4 < 2 ? r : r * 0.86; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); }
    const h = new THREE.Path(); h.absarc(0, 0, hole, 0, TAU, true); s.holes.push(h);
    const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 20 }); g.translate(0, 0, -depth / 2); return g;
  };
  const rod = new THREE.CylinderGeometry(0.2, 0.2, 4.4, 24); rod.rotateX(Math.PI / 2);
  const cup = new THREE.CylinderGeometry(1.35, 1.35, 0.5, 36); cup.rotateX(Math.PI / 2);
  const nut = new THREE.CylinderGeometry(0.46, 0.46, 0.3, 6); nut.rotateX(Math.PI / 2);
  const parts = [[cup, -1.1, -3], [gear(1.6, 18, 0.4, 0.5), -0.5, -1.5], [gear(1.05, 12, 0.5, 0.35), 0.05, 0], [gear(1.6, 24, 0.25, 0.8), 0.5, 1.5], [nut, 0.9, 3]];
  const machine = new THREE.Group(); scene.add(machine);
  const pieces = parts.map(([g, z, out], i) => {
    const m = new THREE.Group();
    m.add(new THREE.Mesh(g, flat(c.bg, { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }))); // hides back lines, like a drafted part
    m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 25), new THREE.LineBasicMaterial({ color: i === 2 ? c.primary : c.ink })));
    machine.add(m); return { m, z, out, i };
  });
  const axis = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, -6.2), new THREE.Vector3(0, 0, 6.2)]), new THREE.LineDashedMaterial({ color: c.secondary, dashSize: 0.35, gapSize: 0.16 }));
  axis.computeLineDistances(); machine.add(axis);
  const fine = [], bold = [], G = 20;
  for (let i = -G * 2; i <= G * 2; i++) { const v = i / 2, to = i % 5 ? fine : bold; to.push(v * 2, -G, 0, v * 2, G, 0, -G * 2, v, 0, G * 2, v, 0); }
  [[fine, 0.14], [bold, 0.32]].forEach(([v, k]) => {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: mixHex(c.bg, c.secondary, k) })); l.position.z = -9; scene.add(l);
  });
  return {
    scene, camera,
    update(t, p) {
      camera.position.set(0, 0, camera.aspect < 1 ? 33 : 17); camera.lookAt(0, 0, 0);
      const k = 0.5 - 0.5 * Math.cos(t * 0.32), open = k * k * (3 - 2 * k);
      machine.rotation.set(0.42 + p.y * 0.12, 0.95 + Math.sin(t * 0.12) * 0.25 + p.x * 0.2, 0);
      pieces.forEach(({ m, z, out, i }) => { m.position.z = z + out * open; m.rotation.z = t * (i % 2 ? 0.22 : -0.3) * (i === 0 ? 0 : 1); });
    },
  };
}

/** Pixel: voxel hills that tick along at a low frame rate, like an old console. */
export function voxelHills({ colors: c, small }) {
  const scene = new THREE.Scene();
  const camera = isoCamera();
  const n = small ? 18 : 34;
  const tones = [c.surface, mixHex(c.surface, c.primary, 0.3), mixHex(c.surface, c.primary, 0.62), c.primary, c.accent].map((h) => new THREE.Color(h));
  const cube = painted(new THREE.BoxGeometry(1, 1, 1), mixHex('#ffffff', c.bg, 0.3), c.bg, 1, 0.4);
  const m = many(cube.geometry, new THREE.MeshBasicMaterial({ vertexColors: true }), n * n, () => {});
  scene.add(m);
  let last = -1;
  return {
    scene, camera, view: small ? 12 : 15,
    update(t, p) {
      scene.rotation.y = p.x * 0.06;
      const tick = Math.floor(t * 6); // redraws the hills six times a second on purpose
      if (tick === last) return;
      last = tick;
      const s = tick / 6;
      m.place((i, d) => {
        const x = i % n, z = Math.floor(i / n), u = x - s * 1.2;
        const h = Math.round((Math.sin(u * 0.33) + Math.sin(z * 0.41 + 1) + Math.sin((u + z) * 0.21)) * 1.6 + 5) / 2;
        d.position.set(x - n / 2, h / 2 - 3, z - n / 2); d.scale.y = Math.max(0.5, h);
        m.setColorAt(i, tones[Math.min(4, Math.max(0, Math.floor(h * 1.15 - 0.4)))]);
      });
      m.instanceColor.needsUpdate = true;
    },
  };
}

/**
 * Swiss: a strict grid of slabs, all aligned but one. The odd one finds its place, waits, and leaves again.
 * cue(0..1)  holds the odd slab anywhere between out (0) and home (1). cue(null) lets it run.
 */
export function oneOut({ colors: c, small, options: o }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);
  const cols = small ? 4 : 9, rows = small ? 6 : 6, W = 1, H = 1.4, G = 0.22;
  const at = (i) => [((i % cols) - (cols - 1) / 2) * (W + G), ((rows - 1) / 2 - Math.floor(i / cols)) * (H + G)];
  const homes = (o.homes ?? (small ? [9, 14, 6] : [23, 30, 13, 41])).map((i) => Math.min(i, cols * rows - 1));
  const slab = new THREE.BoxGeometry(W, H, 0.16);
  const side = mixHex(c.ink, c.bg, 0.38), tops = (top, edge) => [edge, edge, edge, edge, top, edge].map((h) => flat(h));
  const grid = many(slab, tops(c.ink, side), cols * rows, () => {});
  const loud = c.primary.toLowerCase() === c.ink.toLowerCase() ? c.secondary : c.primary; // some Swiss palettes have a black primary
  const odd = new THREE.Mesh(slab, tops(loud, mixHex(loud, darker(c.ink, c.bg), 0.35)));
  const shade = new THREE.Mesh(new THREE.PlaneGeometry(W, H), flat(mixHex(c.bg, darker(c.ink, c.bg), 0.3), { transparent: true, depthWrite: false }));
  const frame = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(W, H)), new THREE.LineBasicMaterial({ color: c.ink })); // the empty place
  scene.add(grid, shade, frame, odd);
  let held = null, from = 0, since = -9;
  const T = 11;
  return {
    scene, camera,
    cue(v, t, playing) { from = held ?? 0; held = v; since = playing ? t : t - 9; },
    update(t, p) {
      const pull = camera.aspect < 1 ? 27 : 21;
      camera.position.set(-5 + p.x * 1.2, -4.5 + p.y * 0.8, pull); camera.lookAt(0, 0, 0);
      const n = Math.floor((t + 1) / T), f = t + 1 - n * T; // out at first, home from second 5, away again at second 9.5
      const free = held !== null, home = free ? homes[0] : homes[n % homes.length], next = homes[(n + 1) % homes.length];
      const k = free ? from + (held - from) * ease((t - since) / 1.1) : ease((f - 2.4) / 2.2), leave = free ? 0 : ease((f - 9.4) / 1.6);
      const [hx, hy] = at(home), [nx, ny] = at(next), out = 1 - k;
      grid.place((i, d) => {
        const [x, y] = at(i); d.position.set(x, y, 0);
        const gone = i === home ? (leave > 0.6 ? ease((leave - 0.6) / 0.4) : 0) : i === next && !free ? 1 - ease((f - 9) / 0.5) * 1 : 1;
        d.scale.set(1, 1, Math.max(0.001, gone)); if (gone < 0.01) d.scale.setScalar(0);
      });
      const x = hx + (nx - hx) * leave + out * 1.05, y = hy + (ny - hy) * leave + out * 0.55, z = out * 1.5 + Math.sin(leave * Math.PI) * 1.4;
      odd.position.set(x, y, z + 0.02); odd.rotation.set(0, out * -0.2, out * -0.32 - Math.sin(leave * Math.PI) * 0.12);
      shade.position.set(x + z * 0.16, y - z * 0.2, 0.1); shade.rotation.z = odd.rotation.z; shade.material.opacity = Math.min(0.5, z * 0.5);
      frame.position.set(hx, hy, -0.06); frame.visible = out > 0.02;
    },
  };
}

/**
 * Art deco: tiers of fans that open like a theatre curtain.
 * options.blades  blades in each fan (default 11). cue(0..1) holds every fan that far open, cue(null) lets them breathe.
 */
export function fanRise({ colors: c, small, options: o }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const n = o.blades ?? 11, spread = 1.42, w = (spread / (n - 1)) * 1.04;
  const wedge = (r0, r1, k, cap) => { // one blade between two radii, with a round or stepped tip
    const a = w * k, p = [[-Math.sin(a) * r0, Math.cos(a) * r0], [Math.sin(a) * r0, Math.cos(a) * r0], [Math.sin(a) * r1, Math.cos(a) * r1]];
    const tip = cap ? Array.from({ length: 9 }, (_, i) => { const u = (i / 8) * Math.PI; return [Math.cos(u) * Math.sin(a) * r1, Math.cos(a) * r1 + Math.sin(u) * Math.sin(a) * r1]; }) : [];
    return toShape([...p, ...tip, [-Math.sin(a) * r1, Math.cos(a) * r1]]);
  };
  const gold = c.primary, night = mixHex(c.surface, c.bg, 0.35).getStyle();
  const blade = layered([
    { shape: wedge(0.2, 2.0, 1, true), color: gold }, { shape: wedge(0.24, 1.98, 0.86, true), color: c.surface, z: 0.004 },
    { shape: wedge(1.74, 1.9, 0.62, true), color: gold, z: 0.008 }, { shape: wedge(0.3, 1.62, 0.6), color: gold, z: 0.008 },
    { shape: wedge(0.34, 1.6, 0.48), color: night, z: 0.012 }, { shape: wedge(1.12, 1.42, 0.3, true), color: c.secondary, z: 0.016 },
    { shape: wedge(0.5, 0.98, 0.16), color: gold, z: 0.016 },
  ]);
  const hub = layered([0.34, 0.29, 0.2, 0.15].map((r, i) => ({ shape: toShape(Array.from({ length: 28 }, (_, k) => [Math.cos((k / 28) * TAU) * r, Math.sin((k / 28) * TAU) * r])), color: [gold, c.bg, gold, c.accent][i], z: i * 0.004 })));
  const tiers = small ? [[2, 1.9, -2], [3, 0.1, -1], [2, -1.7, 0], [3, -3.5, 1]] : [[6, 1.35, -2], [5, -0.35, -1], [4, -2.05, 0], [3, -3.75, 1]];
  const fans = tiers.flatMap(([count, y, z], r) => Array.from({ length: count }, (_, i) => ({ x: (i - (count - 1) / 2) * 3.7, y, z, r, i: i - (count - 1) / 2 })));
  const rays = many(new THREE.PlaneGeometry(0.035, 30), flat(mixHex(c.bg, gold, 0.3)), 25, (i, d) => { const a = ((i - 12) / 12) * 1.45; d.position.set(Math.sin(a) * 15, -6 + Math.cos(a) * 15, -5); d.rotation.z = -a; });
  const blades = many(blade, ownColors(), fans.length * n, () => {}), hubs = many(hub, ownColors(), fans.length, () => {});
  scene.add(rays, blades, hubs);
  let held = null, from = 1, since = -9;
  return {
    scene, camera,
    cue(v, t, playing) { from = held ?? 1; held = v; since = playing ? t : t - 9; },
    update(t, p) {
      camera.position.set(p.x * 1.4, 0.4 + p.y * 0.6, camera.aspect < 1 ? 17 : 14); camera.lookAt(0, -0.2, 0);
      const open = fans.map((f) => {
        if (held !== null) return from + (held - from) * ease((t - since) / 1.2);
        const u = (((t * 0.085 - f.r * 0.07 - Math.abs(f.i) * 0.045 + 0.35) % 1) + 1) % 1; // holds open, folds, opens again
        return u < 0.72 ? ease(u / 0.22) : 1 - ease((u - 0.72) / 0.28) * 0.86;
      });
      blades.place((i, d) => {
        const k = Math.floor(i / n), f = fans[k], j = (i % n) - (n - 1) / 2;
        d.position.set(f.x, f.y - 0.1 + open[k] * 0.1, f.z + j * 0.012); d.rotation.z = (-j / ((n - 1) / 2)) * spread * (0.06 + 0.94 * open[k]);
      });
      hubs.place((i, d) => { const f = fans[i]; d.position.set(f.x, f.y - 0.1 + open[i] * 0.1, f.z + 0.12); });
      rays.rotation.z = Math.sin(t * 0.1) * 0.02;
    },
  };
}

/**
 * Memphis: squiggles, checks and confetti, each keeping its own rhythm.
 * options.squiggle  (u) => height from -1 to 1, for u from 0 to 1, ending where it starts: redraw the squiggle from something in the product.
 */
export function squiggleParade({ colors: c, small, rand, options: o }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const dark = darker(c.ink, c.bg), line = c.ink;
  const zig = (u) => { const k = (u * 4) % 1; return (k < 0.5 ? k * 2 : 2 - k * 2) * 2 - 1; };
  const waves = [o.squiggle ?? ((u) => Math.sin(u * TAU * 3)), zig, (u) => Math.sin(u * TAU * 2)]; // whole waves only, or the loop shows a kink
  const tones = [c.primary, c.secondary, c.accent];
  const N = 90, spots = small ? [[0.1, 1.5, 0, 2.6, 0.5], [-0.3, -2.6, 0.4, 2.4, -0.35]] : [[1.2, 1.3, 0, 4.2, 0.32], [-3.6, -1.5, 0.4, 3.2, -0.4], [4.6, -1.7, -0.5, 2.8, 0.7]];
  const snakes = spots.map(([x, y, z, len, tilt], k) => {
    const g = new THREE.Group(), ball = new THREE.SphereGeometry(1, 12, 8);
    const edge = many(ball, flat(line, { side: THREE.BackSide }), N, () => {}), body = many(ball, flat(tones[k]), N, () => {}); // a back-facing shell is the outline
    g.add(edge, body); g.position.set(x, y, z); g.rotation.z = tilt; scene.add(g);
    return { g, edge, body, len, wave: waves[k], k };
  });
  const sq = (x, y, s) => toShape([[x, y], [x + s, y], [x + s, y + s], [x, y + s]]), q = 0.4;
  const check = layered([{ shape: sq(-0.86, -0.86, 1.72), color: line }, { shape: sq(-0.8, -0.8, 1.6), color: c.surface, z: 0.004 },
    ...Array.from({ length: 8 }, (_, i) => ({ shape: sq(-0.8 + ((i % 2) * 2 + (Math.floor(i / 2) % 2)) * q, -0.8 + Math.floor(i / 2) * q, q), color: line, z: 0.008 }))]);
  const arc = (r) => { const s = new THREE.Shape(); s.absarc(0, -0.4, r, 0, Math.PI, false); return s; };
  const half = layered([{ shape: arc(1.06), color: line }, { shape: arc(0.98), color: c.accent, z: 0.004 }, { shape: arc(0.68), color: line, z: 0.008 }, { shape: arc(0.62), color: c.primary, z: 0.012 }, { shape: arc(0.32), color: line, z: 0.016 }, { shape: arc(0.27), color: c.surface, z: 0.02 }], 24);
  const tri = layered([{ shape: toShape([[-0.95, -0.7], [0.95, -0.7], [0, 0.95]]), color: line }, { shape: toShape([[-0.8, -0.61], [0.8, -0.61], [0, 0.78]]), color: c.secondary, z: 0.004 },
    ...Array.from({ length: 9 }, (_, i) => { const row = i < 4 ? 0 : i < 7 ? 1 : 2, at = [i, i - 4, i - 7][row], x = (at - (3 - row) / 2) * 0.36, y = -0.4 + row * 0.36; return { shape: toShape(Array.from({ length: 10 }, (_, k) => [x + Math.cos((k / 10) * TAU) * 0.06, y + Math.sin((k / 10) * TAU) * 0.06])), color: c.surface, z: 0.008 }; })]);
  const props = (small ? [[check, 1.3, -0.5, -0.6, 0.8], [half, -1.2, 3.4, -0.4, 0.75], [tri, 1.3, 3.7, -0.8, 0.65]]
    : [[check, -1.1, 2.5, -0.8, 0.95], [half, 4.9, 1.9, -0.4, 1.05], [tri, 0.7, -1.8, 0, 0.95], [check, 7, -0.3, -1.4, 0.8], [half, -6.1, 1.5, -1, 0.9], [tri, -6.7, -2.6, -1, 0.8]])
    .map(([g, x, y, z, s], i) => { const m = new THREE.Mesh(g, ownColors()); m.position.set(x, y, z); m.scale.setScalar(s); scene.add(m); return { m, y, i }; });
  const bits = small ? 34 : 110, H = small ? 12 : 10, W = small ? 7 : 19;
  const confetti = [new THREE.CapsuleGeometry(0.045, 0.26, 3, 8), new THREE.CircleGeometry(0.1, 16), new THREE.CircleGeometry(0.15, 3)].map((g, k) => {
    const count = Math.ceil(bits / 3), m = many(g, flat('#ffffff', { side: THREE.DoubleSide }), count, () => {});
    const list = Array.from({ length: count }, (_, i) => { m.setColorAt(i, new THREE.Color([...tones, line][(i + k) % 4])); return [rand() * W - W / 2, rand() * H, -2.4 - rand(), rand() * TAU]; });
    scene.add(m); return { m, list, k };
  });
  const v = new THREE.Vector3();
  return {
    scene, camera,
    update(t, p) {
      camera.position.set(p.x * 1.1, p.y * 0.7, camera.aspect < 1 ? 15.5 : 12.5); camera.lookAt(0, 0, 0);
      for (const { edge, body, g, len, wave, k } of snakes) {
        const run = t * [0.11, 0.16, 0.08][k], put = (i, d, r) => { const u = i / (N - 1); v.set((u - 0.5) * len, wave((u + run) % 1) * 0.44, 0); d.position.copy(v); d.scale.setScalar(r); };
        body.place((i, d) => put(i, d, 0.2)); edge.place((i, d) => put(i, d, 0.26));
        g.position.y = spots[k][1] + Math.sin(t * 0.7 + k * 2) * 0.12;
      }
      for (const { m, y, i } of props) { // some snap, some rock, some hop
        if (i % 3 === 0) m.rotation.z = 0.2 + snap(t + i * 0.5, 2.2) * (TAU / 8);
        else if (i % 3 === 1) m.rotation.z = 0.3 + Math.sin(t * 1.1 + i) * 0.35;
        else { m.rotation.z = -0.15 + Math.sin(t * 0.8 + i) * 0.1; m.position.y = y + Math.abs(Math.sin(t * 1.6 + i)) * 0.35; }
      }
      for (const { m, list, k } of confetti) m.place((i, d) => {
        const [x, y, z, a] = list[i];
        d.position.set(x + Math.sin(t * 0.5 + a) * 0.2, ((y - t * (0.14 + k * 0.05)) % H + H) % H - H / 2, z); d.rotation.z = a + t * (k - 1) * 0.35;
      });
    },
  };
}
