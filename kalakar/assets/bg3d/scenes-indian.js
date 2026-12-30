import { THREE, TAU, ease, flat, darker, mixHex, many, painted, inked, layered, ownColors, doubleLined, toShape } from './engine.js';

/** Mandala: rings of petals that open and close like a breathing lotus. */
export function mandalaBloom({ colors: c, small }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const group = new THREE.Group();
  scene.add(group);

  const petal = (w, h) => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(w, h * 0.25, w, h * 0.7, 0, h);
    s.bezierCurveTo(-w, h * 0.7, -w, h * 0.25, 0, 0);
    return new THREE.ShapeGeometry(s, 10);
  };
  const fills = [c.accent, c.primary, c.secondary, c.primary, c.surface, c.secondary, c.accent];
  const rings = [8, 12, 16, 16, 24, 32, 48].slice(0, small ? 6 : 7).map((count, i) => {
    const r = 0.35 + i * 0.62, h = 1.05 + i * 0.06, w = (TAU * (r + 0.55)) / count * 0.42;
    const layers = [[1, fills[i], 0], [0.62, i % 2 ? c.bg : c.surface, 0.012], [0.3, fills[(i + 2) % 7], 0.024]].map(([k, col, z]) => {
      const m = many(petal(w * k, h * k), flat(col, { side: THREE.DoubleSide }), count, () => {});
      group.add(m);
      return { m, z, off: (1 - k) * h * 0.42 };
    });
    const beads = many(new THREE.SphereGeometry(0.045, 10, 8), flat(c.ink), count, () => {});
    group.add(beads);
    return { count, r, h, layers, beads, dir: i % 2 ? 1 : -1, i };
  });
  const core = many(new THREE.SphereGeometry(0.3, 24, 16), flat(c.ink), 1, () => {});
  group.add(core);

  const hinge = new THREE.Vector3();
  return {
    scene, camera,
    update(t, p) {
      const pull = camera.aspect < 1 ? 1.35 : 1;
      camera.position.set(p.x * 1.2, -5.2 * pull + p.y, 11.5 * pull);
      camera.lookAt(0, 0, 0);
      for (const ring of rings) {
        const open = 0.42 + 0.3 * Math.sin(t * 0.45 - ring.i * 0.55); // wave travels centre to edge
        const turn = t * 0.05 * ring.dir;
        const angle = (i) => (i / ring.count) * TAU + turn;
        for (const { m, z, off } of ring.layers) {
          m.place((i, d) => {
            const a = angle(i);
            hinge.set(0, off, z).applyAxisAngle(X, open);
            d.rotation.set(open, 0, a - Math.PI / 2, 'ZXY');
            const rad = ring.r + hinge.y;
            d.position.set(Math.cos(a) * rad, Math.sin(a) * rad, hinge.z - ring.i * 0.16);
          });
        }
        hinge.set(0, ring.h * 1.04, 0).applyAxisAngle(X, open);
        const tip = { r: ring.r + hinge.y, z: hinge.z };
        ring.beads.place((i, d) => {
          const a = angle(i);
          d.position.set(Math.cos(a) * tip.r, Math.sin(a) * tip.r, tip.z - ring.i * 0.16);
        });
      }
    },
  };
}
const X = new THREE.Vector3(1, 0, 0);

/**
 * Kolam: a single rice-flour line that loops round every dot and draws itself.
 * Follows the sikku rules: every dot is enclosed, lines only cross at points, no loose ends.
 * The line also weaves over and under itself, which is what makes it work in 3D.
 */
export function kolamLoop({ colors: c, small, rand }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  const N = small ? 3 : 4; // half-width of the diamond of dots
  const list = [];
  for (let y = -N; y <= N; y++) for (let x = -N; x <= N; x++) if (Math.abs(x) + Math.abs(y) <= N) list.push([x, y]);
  const has = new Set(list.map(String));
  const D = [[1, 0], [0, 1], [-1, 0], [0, -1]];

  // Walk the line: circle a dot until a side is open, cross there, then circle the next dot the other way round.
  function walk(closed) {
    const seen = new Set(), pts = [];
    let [x, y, s, w] = [-N, 0, 0, 1];
    while (!seen.has(`${x},${y},${s},${w}`)) {
      seen.add(`${x},${y},${s},${w}`);
      const diag = ((s + w * 0.5) * Math.PI) / 2;
      pts.push(new THREE.Vector3(x + Math.cos(diag) * 0.47, y + Math.sin(diag) * 0.47, 0));
      s = (s + w + 4) % 4;
      const [dx, dy] = D[s];
      if (has.has(`${x + dx},${y + dy}`) && !closed.has(`${2 * x + dx},${2 * y + dy}`)) {
        pts.push(new THREE.Vector3(x + dx / 2, y + dy / 2, (w > 0) === (s % 2 === 0) ? 0.13 : -0.13));
        x += dx; y += dy; s = (s + 2) % 4; w = -w;
      } else pts.push(new THREE.Vector3(x + dx * 0.4, y + dy * 0.4, 0));
    }
    return { pts, steps: seen.size };
  }
  // Close a few crossings in four-fold symmetry until one line visits all four sides of every dot.
  const links = [];
  for (const [x, y] of list) for (const [dx, dy] of [D[0], D[1]]) if (has.has(`${x + dx},${y + dy}`)) links.push([2 * x + dx, 2 * y + dy]);
  let line = walk(new Set());
  for (let tries = 0; tries < 4000 && line.steps !== list.length * 4; tries++) {
    const closed = new Set();
    for (let k = 0; k < 2 + Math.floor(rand() * 4); k++) {
      let [u, v] = links[Math.floor(rand() * links.length)];
      for (let q = 0; q < 4; q++) { closed.add(`${u},${v}`); [u, v] = [-v, u]; }
    }
    line = walk(closed);
  }

  const group = new THREE.Group();
  scene.add(group);
  const curve = new THREE.CatmullRomCurve3(line.pts, true, 'centripetal');
  const geo = new THREE.TubeGeometry(curve, line.pts.length * 6, 0.068, 7, true);
  const tints = [c.ink, c.accent, c.primary, c.secondary].map((h) => new THREE.Color(h));
  const n = geo.attributes.position.count, col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { // the one line slowly changes colour along its length
    const u = (Math.floor(i / 8) / (n / 8)) * 4, a = tints[Math.floor(u) % 4], b = tints[(Math.floor(u) + 1) % 4];
    const m = a.clone().lerp(b, Math.max(0, (u % 1) * 4 - 3)); col.set([m.r, m.g, m.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  group.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true })));
  const pulli = many(new THREE.SphereGeometry(0.1, 14, 10), flat(c.primary), list.length, () => {});
  group.add(pulli);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 12), flat(c.ink));
  group.add(tip);

  return {
    scene, camera,
    update(t, p) {
      const pull = (camera.aspect < 1 ? 1.5 : 1.12) * (small ? 0.85 : 1);
      camera.position.set(p.x * 1.5, (-6.2 + p.y) * pull, 10 * pull);
      camera.lookAt(0, 0, 0);
      group.rotation.z = t * 0.03;
      const cycle = (t + 5) % 44; // starts part-drawn so a still frame is never empty
      const drawn = cycle < 40 ? ease(cycle / 24) : 1 - (cycle - 40) / 4;
      geo.setDrawRange(0, Math.floor((geo.index.count * drawn) / 6) * 6);
      tip.visible = drawn > 0.001 && drawn < 0.999;
      if (tip.visible) curve.getPoint(drawn, tip.position);
      pulli.place((i, d) => {
        const [x, y] = list[i];
        d.position.set(x, y, 0);
        d.scale.setScalar(1 + 0.25 * Math.sin(t * 1.2 - Math.hypot(x, y)));
      });
    },
  };
}

/** Warli: the tarpa dance. A hand-in-hand chain winding round the musician. */
export function warliSpiral({ colors: c, small }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const ground = new THREE.Group();
  scene.add(ground);

  const tri = (x1, y1, x2, y2, x3, y3) => [x1, y1, 0, x2, y2, 0, x3, y3, 0];
  const stroke = (x1, y1, x2, y2, w = 0.028) => {
    const l = Math.hypot(x2 - x1, y2 - y1), nx = (-(y2 - y1) / l) * w, ny = ((x2 - x1) / l) * w;
    return [...tri(x1 + nx, y1 + ny, x1 - nx, y1 - ny, x2 - nx, y2 - ny), ...tri(x1 + nx, y1 + ny, x2 - nx, y2 - ny, x2 + nx, y2 + ny)];
  };
  const disc = (x, y, r, n = 14) => Array.from({ length: n }, (_, i) => tri(x, y,
    x + Math.cos((i / n) * TAU) * r, y + Math.sin((i / n) * TAU) * r,
    x + Math.cos(((i + 1) / n) * TAU) * r, y + Math.sin(((i + 1) / n) * TAU) * r)).flat();
  const figure = (kick, bun) => {
    const v = [
      ...tri(-0.2, 0.86, 0.2, 0.86, 0, 0.56),          // chest triangle
      ...tri(0, 0.6, -0.17, 0.34, 0.17, 0.34),         // hip triangle
      ...stroke(0, 0.84, 0, 0.98), ...disc(0, 1.06, 0.1),
      ...stroke(-0.1, 0.36, -0.12 - kick, 0.02), ...stroke(0.1, 0.36, 0.12 + kick * 0.4, 0.02),
      ...stroke(-0.12 - kick, 0.02, -0.2 - kick, 0.02), ...stroke(0.12 + kick * 0.4, 0.02, 0.04 + kick * 0.4, 0.02),
      ...stroke(-0.19, 0.84, -0.31, 0.62), ...stroke(-0.31, 0.62, -0.43, 0.72), // arms reach the neighbour's
      ...stroke(0.19, 0.84, 0.31, 0.62), ...stroke(0.31, 0.62, 0.43, 0.72),
      ...(bun ? disc(0.12, 1.12, 0.05, 8) : []),
    ];
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    return g;
  };

  const spacing = 0.84, count = small ? 48 : 92;
  const spots = []; // equal steps along an Archimedean spiral
  let a = TAU * 0.62;
  const radius = (ang) => 0.95 + (ang / TAU) * 1.32 - 0.6;
  for (let i = 0; i < count + 2; i++) { spots.push(a); a += spacing / radius(a); }
  const at = (u) => { const i = Math.floor(u), f = u - i; return spots[i] + (spots[i + 1] - spots[i]) * f; };

  const mat = () => flat(c.ink, { side: THREE.DoubleSide });
  const half = Math.ceil(count / 2);
  const rows = [many(figure(0.02, true), mat(), half, () => {}), many(figure(0.14, false), mat(), half, () => {})];
  ground.add(...rows);

  const player = new THREE.Mesh(figure(0.05, false), flat(c.primary, { side: THREE.DoubleSide }));
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.62, 18, 1, true), flat(c.secondary, { side: THREE.DoubleSide }));
  horn.position.set(0.3, 0.72, 0.02); horn.rotation.z = 0.7;
  player.add(horn); player.position.y = -0.85; player.scale.setScalar(1.5);
  ground.add(player);

  return {
    scene, camera,
    update(t, p) {
      const pull = camera.aspect < 1 ? 1.5 : 1;
      camera.position.set(p.x * 1.4, (-6.6 + p.y) * pull, 12.5 * pull);
      camera.lookAt(0, 0, 0);
      ground.rotation.z = -t * 0.06;
      const beat = t * 2.1;
      rows.forEach((row, k) => row.place((i, d) => {
        const n = i * 2 + k;
        const ang = at(Math.min(n, count));
        const r = radius(ang), hop = Math.max(0, Math.sin(beat - n * 0.45));
        d.position.set(Math.cos(ang) * r, Math.sin(ang) * r, 0.05 + hop * 0.2);
        d.rotation.set(0.35 * hop, 0, ang - Math.PI / 2, 'ZXY');
        if (n >= count) d.scale.setScalar(0);
      }));
      player.rotation.z = t * 0.06 + 0.08 * Math.sin(beat);
    },
  };
}

/** Gond: fish built only from dots and dashes that ripple as they swim. */
export function dotFish({ colors: c, small, rand }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  const half = (u) => Math.sin(Math.PI * Math.pow(u, 0.72)) * 0.62 + 0.05; // body height from nose (0) to tail (1)
  const marks = [];
  for (let k = 0; k <= 30; k++) {
    const u = 0.02 + (k / 30) * 0.93, h = half(u);
    const n = Math.max(2, Math.round(h * 16));
    for (let j = 0; j <= n; j++) {
      const v = (j / n) * 2 - 1;
      marks.push({ u, y: v * h, edge: Math.abs(v) > 0.93, band: Math.floor(k / 3) % 3, slope: v * 0.5 });
    }
  }
  const tailR = 0.3;
  for (let j = -8; j <= 8; j++) for (let k = 1; k < 8; k++) { // tail fan, dashes pointing outward
    const f = k / 7, a = (j / 8) * 0.8;
    marks.push({ u: 0.93 + Math.cos(a) * f * tailR, y: Math.sin(a) * f * tailR * 3.2, edge: k === 7, band: (k >> 1) % 3, slope: (a - Math.PI / 2) / 0.8 });
  }
  for (let k = 0; k < 14; k++) for (let j = 0; j < 4; j++) { // back fin
    const u = 0.28 + (k / 13) * 0.4;
    marks.push({ u: u + j * 0.02, y: half(u) + 0.07 + j * 0.075 * Math.sin((k / 13) * Math.PI), edge: j === 3, band: 1, slope: 0.6 });
  }

  const tint = { edge: new THREE.Color(c.ink), 0: new THREE.Color(c.primary), 1: new THREE.Color(c.secondary), 2: new THREE.Color(c.accent) };
  const dash = new THREE.CapsuleGeometry(0.02, 0.066, 3, 6);
  // Solid silhouette behind the marks: a strip for the body, a fan for the tail, bent every frame.
  const outline = [];
  for (let k = 0; k < 30; k++) {
    const u0 = k / 31, u1 = (k + 1) / 31, a = half(u0) + 0.03, b = half(u1) + 0.03;
    outline.push([u0, a], [u0, -a], [u1, b], [u0, -a], [u1, -b], [u1, b]);
  }
  for (let j = -8; j < 8; j++) {
    const a = (j / 8) * 0.82, b = ((j + 1) / 8) * 0.82, q = tailR * 1.06;
    outline.push([0.92, 0], [0.93 + Math.cos(a) * q, Math.sin(a) * q * 3.2], [0.93 + Math.cos(b) * q, Math.sin(b) * q * 3.2]);
  }
  const skin = mixHex(c.surface, c.ink, 0.1);
  const shoal = (small ? [[-0.3, 0, 0, 1.12]] : [[-0.4, 1.3, -1.5, 1.25], [1.4, -0.5, 0, 1.75], [-2.4, -1.7, -0.6, 1.05]]).map(([x, y, z, size], f) => {
    const m = many(dash, flat('#ffffff'), marks.length, () => {});
    marks.forEach((k, i) => m.setColorAt(i, k.edge ? tint.edge : tint[(k.band + f) % 3]));
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 12), flat(c.ink));
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.022, 8, 24), flat(c.primary));
    const hide = new THREE.BufferGeometry();
    hide.setAttribute('position', new THREE.BufferAttribute(new Float32Array(outline.length * 3), 3));
    const body = new THREE.Mesh(hide, flat(skin, { side: THREE.DoubleSide })); body.frustumCulled = false;
    const fish = new THREE.Group();
    fish.add(body, m, eye, ring);
    fish.scale.setScalar(size);
    scene.add(fish);
    return { fish, m, hide, eye, ring, x, y, z, phase: f * 2.1 };
  });
  const bubbles = Array.from({ length: small ? 24 : 60 }, () => [rand() * 14 - 7, rand() * 9, -2.5 - rand() * 3, 0.02 + rand() * 0.05]);
  const water = many(new THREE.SphereGeometry(1, 10, 8), flat(mixHex(c.ink, c.bg, 0.45)), bubbles.length, () => {});
  scene.add(water);

  const L = 3.2;
  return {
    scene, camera,
    update(t, p) {
      camera.position.set(p.x * 1.2, p.y * 0.7, camera.aspect < 1 ? 13 : 8.6);
      camera.lookAt(0, 0, 0);
      for (const s of shoal) {
        const bend = (u) => Math.sin(t * 1.9 + s.phase - u * 4.2) * 0.34 * u * u;
        s.m.place((i, d) => {
          const k = marks[i], x = (k.u - 0.5) * L;
          const round = Math.sqrt(Math.max(0, 1 - (k.y / (half(Math.min(k.u, 0.95)) + 0.02)) ** 2)) * 0.3 * (k.u < 0.95 ? 1 : 0);
          d.position.set(x, k.y, bend(k.u) + round);
          d.rotation.set(0, 0, Math.PI / 2 + k.slope * 0.8);
          d.scale.setScalar(0.85 + 0.3 * Math.sin(t * 2.4 + k.u * 9 + k.y * 4));
        });
        const hp = s.hide.attributes.position;
        outline.forEach(([u, y], i) => hp.setXYZ(i, (u - 0.5) * L, y, bend(u) - 0.03));
        hp.needsUpdate = true;
        s.eye.position.set(-0.36 * L, 0.1, bend(0.14) + 0.28);
        s.ring.position.copy(s.eye.position);
        s.fish.position.set(s.x + Math.sin(t * 0.22 + s.phase) * 0.9, s.y + Math.sin(t * 0.5 + s.phase) * 0.18, s.z);
        s.fish.rotation.y = 0.35 + Math.sin(t * 0.22 + s.phase + 1.5) * 0.25;
      }
      water.place((i, d) => {
        const b = bubbles[i];
        d.position.set(b[0] + Math.sin(t * 0.6 + i) * 0.12, ((b[1] + t * (0.12 + b[3] * 3)) % 9) - 4.5, b[2]);
        d.scale.setScalar(b[3]);
      });
    },
  };
}

/** Jali: a carved stone screen with the sun crossing behind it. */
export function jaliLight({ colors: c, small }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  const S = 1.5, cell = new THREE.Shape();
  cell.moveTo(-S / 2, -S / 2); cell.lineTo(S / 2, -S / 2); cell.lineTo(S / 2, S / 2); cell.lineTo(-S / 2, S / 2);
  const star = new THREE.Path();
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * TAU, r = (i % 2 ? 0.385 : 0.49) * S * 0.94;
    star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  cell.holes.push(star);
  for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    const gem = new THREE.Path();
    gem.absarc(x * S * 0.405, y * S * 0.405, S * 0.055, 0, TAU, true);
    cell.holes.push(gem);
  }
  const geo = new THREE.ExtrudeGeometry(cell, { depth: 0.34, bevelEnabled: false, curveSegments: 6 });
  const cols = small ? 9 : 13, rows = small ? 11 : 9;
  const place = (z) => (i, d) => d.position.set(((i % cols) - (cols - 1) / 2) * S, (Math.floor(i / cols) - (rows - 1) / 2) * S, z);
  const stone = many(geo, [flat(c.surface), flat(mixHex(c.surface, c.primary, 0.45))], cols * rows, place(0));
  scene.add(stone);
  // A small eight-point flower hangs in the middle of each star.
  const bud = new THREE.Shape();
  for (let i = 0; i <= 16; i++) { const a = (i / 16) * TAU + TAU / 32, r = (i % 2 ? 0.1 : 0.2) * S; bud[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
  const buds = many(new THREE.ExtrudeGeometry(bud, { depth: 0.2, bevelEnabled: false }), [flat(c.surface), flat(mixHex(c.surface, c.secondary, 0.6))], cols * rows, place(0.07));
  scene.add(buds);

  const sun = new THREE.Group();
  [[6.4, 0.16], [4.6, 0.32], [3.1, 1]].forEach(([r, k], i) => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 64), flat(i === 2 ? c.accent : mixHex(c.bg, c.accent, k)));
    m.position.z = i * 0.02;
    sun.add(m);
  });
  sun.position.z = -5;
  scene.add(sun);
  const at = place(0.07);
  return {
    scene, camera,
    update(t, p) {
      const sway = Math.sin(t * 0.1);
      camera.position.set(sway * 3.4 + p.x * 1.4, 1.2 + p.y, 12.5);
      camera.lookAt(0, 0, 0);
      sun.position.x = -sway * 5; sun.position.y = 1.6 + Math.cos(t * 0.1) * 1.2;
      buds.place((i, d) => { at(i, d); d.rotation.z = Math.sin(t * 0.3 + i * 0.7) * 0.4; });
    },
  };
}

/**
 * Truck art: spinning painted wheels and swinging tassels from the back of a lorry.
 * options.wheels  [{ at: [x, y], r, petals }]: your own wheels. x and y go from -1 to 1 across the canvas, so they stay put at
 *                 any shape. Wheels left and right of the middle turn in opposite directions. r is about 0.8 to 2, petals an even number.
 */
export function truckWheels({ colors: c, small, options: o }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const wedge = (n, r, depth) => {
    const s = new THREE.Shape(), a = (TAU / n) * 0.5;
    s.moveTo(0, 0); s.lineTo(Math.cos(-a) * r * 0.9, Math.sin(-a) * r * 0.9);
    s.quadraticCurveTo(r * 1.18, 0, Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9);
    return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 6 });
  };
  const dark = darker(c.ink, c.bg);
  const wheel = (r, n, tones) => {
    const g = new THREE.Group();
    const back = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.2, r * 1.2, 0.12, 48), flat(dark));
    back.rotation.x = Math.PI / 2; back.position.z = -0.1; g.add(back);
    [[1.06, 0, 0], [0.72, 0.14, 0.5], [0.42, 0.28, 0]].forEach(([k, z, shift], layer) => {
      const geo = wedge(n, r * k, 0.12);
      for (let half = 0; half < 2; half++) {
        g.add(many(geo, [flat(tones[(layer + half) % tones.length]), flat(dark)], n / 2, (i, d) => {
          d.rotation.z = ((i * 2 + half + shift) / n) * TAU; d.position.z = z;
        }));
      }
    });
    const hub = new THREE.Mesh(new THREE.SphereGeometry(r * 0.16, 20, 14), flat(dark)); hub.position.z = 0.38; g.add(hub);
    scene.add(g);
    return g;
  };
  const white = '#ffffff';
  const tones = [[c.primary, white, c.secondary], [c.secondary, white, c.accent], [c.accent, white, c.primary]];
  const wheels = (o.wheels ?? [{ r: 1.9, petals: 16 }, { r: 1.15, petals: 12 }, { r: 0.95, petals: 12 }]).map((w, i) => wheel(w.r, w.petals ?? 12, tones[(o.wheels ? Math.floor(i / 2) : i) % 3])); // your own come in pairs
  const spots = small ? [[0, 0.3, 0], [1.9, 2.5, -1], [-1.9, -2.2, -0.5]] : [[0.4, 0.1, 0], [3.4, 1.5, -1], [-2.7, -1.4, -0.4]];
  if (!o.wheels) wheels.forEach((w, i) => w.position.set(...spots[i]));

  const strings = small && !o.wheels ? 9 : 23, beads = 7, hues = [c.primary, c.secondary, c.accent].map((h) => new THREE.Color(h));
  const tassel = many(new THREE.OctahedronGeometry(0.13), flat(white), strings * beads, () => {});
  for (let i = 0; i < strings * beads; i++) tassel.setColorAt(i, hues[(Math.floor(i / beads) + i % beads) % 3]);
  scene.add(tassel);
  return {
    scene, camera,
    update(t, p) {
      camera.position.set(p.x * 1.5, p.y, camera.aspect < 1 ? 12.5 : 9.5);
      camera.lookAt(0, 0, 0);
      const tall = Math.tan(THREE.MathUtils.degToRad(19)) * camera.position.z;
      wheels.forEach((w, i) => {
        if (!o.wheels) { w.rotation.z = t * [0.16, -0.26, 0.3][i]; w.rotation.y = -0.45 + Math.sin(t * 0.4 + i) * 0.18; return; }
        const { at: [x, y], r } = o.wheels[i], side = x < 0 ? 1 : -1;
        w.position.set(x * tall * camera.aspect, y * tall, 0); w.rotation.z = side * t * 0.3 / r; w.rotation.y = side * (0.3 + Math.sin(t * 0.4) * 0.12);
      });
      tassel.place((i, d) => {
        const s = Math.floor(i / beads), b = i % beads;
        const sw = Math.sin(t * 1.3 + s * 0.5) * 0.13 * b;
        d.position.set((s - (strings - 1) / 2) * 0.72 + sw * 0.6, (camera.aspect < 1 ? 7.1 : 3.75) - b * 0.21 - Math.abs(Math.sin(s * 0.5)) * 0.3, -2 + sw);
        d.scale.setScalar(b === beads - 1 ? 1.7 : 1);
      });
    },
  };
}

/**
 * Madhubani: lotuses that open one after another. Everything is drawn the Madhubani way:
 * two lines with a gap between them, flat colour, and hatching in every space.
 * options.visitor  (colors) => parts for layered(): what moves between the flowers. Faces left, about 2 wide. Default: fish.
 * options.visitors how many. options.hover: true makes them fly among the flowers instead of swimming below.
 * cue(0..1)        how many of the flowers are open. cue(null) hands the flowers back to their own rhythm.
 */
export function lotusPond({ colors: c, small, rand, options: o }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const loop = (n, f) => Array.from({ length: n }, (_, i) => f(i / n));
  const petal = (w, h) => [...loop(13, (u) => [Math.sin(u * Math.PI) ** 0.8 * w * (0.35 + 0.9 * u), u * h]), ...loop(13, (u) => [-(Math.sin((1 - u) * Math.PI) ** 0.8) * w * (0.35 + 0.9 * (1 - u)), (1 - u) * h])];
  const draw = (pts, fill, extra) => doubleLined(pts, { line: c.ink, gap: c.bg, fill, width: 0.022, ...extra });
  const front = layered(draw(petal(0.3, 1.35), c.primary, { every: 0.1 }));
  const back = layered(draw(petal(0.32, 1.5), c.accent, { every: 0.075, angle: 0.6 }));
  const padPts = loop(44, (u) => { const a = 0.25 + u * (TAU - 0.5); return [Math.cos(a), Math.sin(a) * 0.42]; }).concat([[0.12, 0]]);
  const pad = layered([...draw(padPts, c.secondary, { every: 0 }), ...loop(17, (u) => { // veins run out from the notch
    const a = 0.42 + u * (TAU - 0.5), x = Math.cos(a) * 0.84, y = Math.sin(a) * 0.34, l = Math.hypot(x, y) / 0.011;
    return { tris: [0.1 - y / l, x / l, 0.1 + y / l, -x / l, x, y], color: c.ink, z: 0.013 };
  })]);
  const fish = () => {
    const body = [...loop(16, (u) => [-1 + u * 1.5, Math.max(u > 0.5 ? 0.14 : 0, Math.sin(Math.PI * u ** 0.75) * 0.42)]), [0.5, 0.14], [1, 0.44], [0.84, 0], [1, -0.44], [0.5, -0.14], ...loop(16, (u) => [0.5 - u * 1.5, -Math.max(u < 0.5 ? 0.14 : 0, Math.sin(Math.PI * (1 - u) ** 0.75) * 0.36)])];
    const eye = (r) => toShape(loop(18, (u) => [-0.68 + Math.cos(u * TAU) * r, 0.06 + Math.sin(u * TAU) * r]));
    return [...draw(body, c.accent, { every: 0.11, angle: 1.2 }), { shape: eye(0.12), color: c.bg, z: 0.016 }, { shape: eye(0.065), color: c.ink, z: 0.02 }];
  };
  const guest = layered((o.visitor ?? fish)(c));

  const spots = small ? [[-1.5, 2.5, 0.2, 1], [0.3, 3.5, 0, 1.2], [1.8, 2.1, 0.5, 0.95]]
    : [[-5.6, 2.5, -1, 1.1], [-3.2, 3.9, -1.6, 1.15], [-0.9, 2.3, 0.4, 1.1], [1.4, 4.2, -0.4, 1.4], [3.7, 2.7, 0.5, 1.2], [5.9, 3.7, -1.2, 1.15]];
  const base = small ? -3.6 : -3.4, per = { front: 7, back: 8 };
  const flowers = spots.map(([x, stem, z, size], i) => {
    const lean = rand() * 0.3 - 0.15;
    const at = (u, w) => [Math.sin(u * 2.4) * lean + w, u * stem];
    const side = (w) => loop(16, (u) => at(u / 0.94 * 1.5 - 0.5, w)), strip = (w) => [...side(-w), ...side(w).reverse()];
    const mesh = new THREE.Mesh(layered([{ shape: toShape(strip(0.075)), color: c.ink }, { shape: toShape(strip(0.048)), color: c.secondary, z: 0.004 }]), ownColors());
    const ring = new THREE.Group(); ring.position.set(x, base, z); ring.add(mesh); scene.add(ring);
    return { x, z, stem, size, ring, tip: at(1, 0), i, ph: rand() * TAU };
  });
  const petals = { back: many(back, ownColors(), flowers.length * per.back, () => {}), front: many(front, ownColors(), flowers.length * per.front, () => {}) };
  const pads = many(pad, ownColors(), small ? 5 : 9, () => {});
  const swim = many(guest, ownColors(), o.visitors ?? (small ? 2 : 4), () => {});
  const waves = many(new THREE.CapsuleGeometry(0.016, 0.5, 2, 5), flat(mixHex(c.bg, c.ink, 0.34)), small ? 40 : 110, () => {});
  scene.add(petals.back, petals.front, pads, swim, waves);
  const lilies = loop(pads.count, () => [rand(), rand(), 0.7 + rand() * 0.6]);
  const ripples = loop(waves.count, () => [rand(), rand()]);
  const W = small ? 5 : 15;
  let set = null, was = null, since = -9;

  const openness = (f, t) => {
    const own = 0.5 + 0.62 * Math.sin(t * 0.32 - f.i * 0.85 + 1.2); // a wave of opening, left to right
    const goal = (v) => (v === null ? own : v * flowers.length - f.i);
    const k = ease((t - since) / 1.4), lim = (v) => Math.min(1, Math.max(0, v));
    return lim(goal(was)) * (1 - k) + lim(goal(set)) * k;
  };
  const d2 = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  return {
    scene, camera,
    cue(v, t, playing) { was = playing ? set : v; set = v; since = playing ? t : t - 9; },
    update(t, p) {
      camera.position.set(p.x * 1.1, 0.2 + p.y * 0.5, camera.aspect < 1 ? 15.5 : 13);
      camera.lookAt(0, 0, 0);
      for (const f of flowers) { f.sway = Math.sin(t * 0.6 + f.ph) * 0.045; f.ring.rotation.z = f.sway; f.open = openness(f, t); }
      for (const [name, n] of Object.entries(per)) petals[name].place((i, d) => {
        const f = flowers[Math.floor(i / n)], k = (i % n) - (n - 1) / 2, spread = name === 'front' ? 0.46 : 0.42;
        d2.set(f.tip[0], f.tip[1], 0).applyAxisAngle(Z, f.sway);
        d.position.set(f.x + d2.x, base + d2.y, f.z + (name === 'front' ? 0.16 : 0.03) - Math.abs(k) * 0.018 + k * 0.002);
        d.rotation.z = f.sway - k * (0.07 + spread * 0.9 * f.open);
        d.scale.setScalar(f.size * (0.82 + 0.18 * f.open) * (name === 'front' ? 0.82 : 1) * (1 - Math.abs(k) * 0.035));
      });
      pads.place((i, d) => {
        const [u, v, s] = lilies[i];
        d.position.set((((i + u * 0.7) / pads.count) - 0.5) * W + Math.sin(t * 0.3 + i) * 0.1, base + 0.15 + v * 0.8, 0.7 + (1 - v) * 1.4);
        d.rotation.z = Math.sin(t * 0.5 + i * 2) * 0.04; d.scale.setScalar(s * 0.85);
      });
      swim.place((i, d) => {
        const run = W + 5, dir = i % 2 ? -1 : 1, x = run / 2 - ((t * (0.42 + i * 0.07) + i * run * 0.37) % run);
        if (o.hover) { // figure-of-eight visits from flower to flower
          const u = t * 0.16 + i * 1.7, n = Math.floor(u), f = ease((u - n) * 1.7), a = flowers[(n * 2 + i) % flowers.length], b = flowers[(n * 2 + i + 2) % flowers.length];
          d.position.set(a.x + (b.x - a.x) * f + Math.sin(t * 1.1 + i) * 0.3, base + a.stem + (b.stem - a.stem) * f + 1.25 + Math.sin(t * 2.2 + i * 2) * 0.2 + Math.sin(f * Math.PI) * 0.7, 1.1 + i * 0.04);
          d.scale.set((b.x > a.x ? -1 : 1) * 0.5, 0.5, 0.5); d.rotation.z = Math.sin(t * 2.2 + i) * 0.14;
        } else {
          d.position.set(x * dir, base + 0.75 + (i % 3) * 0.62, 1.3 + i * 0.04);
          d.scale.set(dir * 0.62, 0.62, 0.62); d.rotation.z = Math.sin(t * 1.4 + i) * 0.07;
        }
      });
      waves.place((i, d) => {
        const [u, v] = ripples[i];
        d.position.set((u - 0.5) * (W + 4) + Math.sin(t * 0.4 + i) * 0.25, base - 1.2 + v * 2.6, -2.4 + v);
        d.rotation.z = Math.PI / 2 + Math.sin(t * 0.9 + u * 9) * 0.16;
      });
    },
  };
}

/**
 * Ajrakh: carved blocks walk across a cloth and leave the repeat behind them.
 * options.motif  (colors) => parts for layered(): the flower in the middle of each tile, inside a circle of radius 0.2.
 * cue()          a large block drops and prints one medallion. Use it when the visitor has done something.
 */
export function blockPrint({ colors: c, small, options: o }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  const dark = darker(c.ink, c.bg), white = c.ink;
  const ring = (n, f) => toShape(Array.from({ length: n }, (_, i) => f((i / n) * TAU, i)));
  const star = (r, q, n = 8) => ring(n * 2, (a, i) => { const k = i % 2 ? q : r; return [Math.cos(a) * k, Math.sin(a) * k]; });
  const dot = (x, y, r) => ring(10, (a) => [x + Math.cos(a) * r, y + Math.sin(a) * r]);
  const box = (s) => toShape([[-s, -s], [s, -s], [s, s], [-s, s]]);
  const flower = () => Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * TAU; return { shape: dot(Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0.048), color: white, z: 0.02 }; })
    .concat({ shape: dot(0, 0, 0.055), color: c.accent, z: 0.02 });
  const corners = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const deep = mixHex(c.bg, dark, c.bg === dark ? 0 : 0.5).getStyle();
  const tile = (ground, band, core) => layered([
    { shape: box(0.5), color: ground },
    ...corners.flatMap(([x, y]) => [[0.29, white], [0.255, c.secondary], [0.16, white], [0.125, deep]].map(([r, color], k) => { // quarter rounds join up across tiles
      const s = new THREE.Shape(), from = Math.atan2(-y, -x) - TAU / 8; s.moveTo(x * 0.5, y * 0.5); s.absarc(x * 0.5, y * 0.5, r, from, from + TAU / 4, false);
      return { shape: s, color, z: 0.024 + k * 0.003 };
    })),
    { shape: star(0.47, 0.335), color: white, z: 0.006 }, { shape: star(0.43, 0.3), color: band, z: 0.009 },
    { shape: star(0.31, 0.225), color: white, z: 0.012 }, { shape: star(0.28, 0.2), color: core, z: 0.015 },
    ...(o.motif ?? flower)(c),
  ], 6);
  const cols = small ? 8 : 14, rows = small ? 13 : 12, S = small ? 1.05 : 1, lanes = small ? 1 : 2;
  const beat = 1.15, rowTime = (beat * cols) / lanes, done = 3; // rows already printed when the scene starts, counted from the front
  const cloth = new THREE.Group(); scene.add(cloth);
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(cols * S + 0.5, 60), flat(c.surface)); sheet.position.z = -0.02;
  const hem = new THREE.Mesh(new THREE.PlaneGeometry(cols * S + 0.7, 60), flat(white)); hem.position.z = -0.03;
  const guides = many(new THREE.PlaneGeometry(0.09, 0.09), flat(mixHex(c.surface, white, 0.4)), cols * 9, () => {}); // chalk marks on bare cloth
  const sets = [tile(deep, c.secondary, deep), tile(deep, mixHex(c.surface, white, 0.14).getStyle(), c.secondary)] // indigo leads, madder answers
   .map((g) => many(g, ownColors(), Math.ceil((cols * rows) / 2), () => {}));
  const medal = many(layered([
    { shape: star(1.0, 0.86, 16), color: white }, { shape: star(0.94, 0.8, 16), color: c.primary, z: 0.004 }, { shape: star(0.74, 0.5), color: white, z: 0.008 },
    { shape: star(0.68, 0.45), color: deep, z: 0.012 }, ...(o.motif ?? flower)(c).map((q) => q),
  ]), ownColors(), 8, () => {});
  cloth.add(hem, sheet, guides, ...sets, medal);

  const wood = mixHex(c.primary, dark, 0.3).getStyle();
  const tool = (w) => {
    const g = new THREE.Group(), body = inked(painted(new THREE.BoxGeometry(w, 0.34, w), wood, dark, 0.2, 0.35), dark, 0.018);
    body.position.y = 0.17;
    const grip = painted(new THREE.CylinderGeometry(w * 0.13, w * 0.17, 0.42, 14), mixHex(wood, '#ffffff', 0.15).getStyle(), dark, 0.2, 0.35); grip.position.y = 0.52;
    const knob = painted(new THREE.SphereGeometry(w * 0.2, 16, 12), wood, dark, 0.25, 0.3); knob.position.y = 0.78;
    const shade = new THREE.Mesh(new THREE.PlaneGeometry(w * 1.1, w * 1.1), flat(dark, { transparent: true, opacity: 0.35, depthWrite: false }));
    g.add(body, grip, knob); g.rotation.x = Math.PI / 2; // stands on the cloth
    cloth.add(g, shade);
    return { g, shade };
  };
  const tools = Array.from({ length: lanes }, () => tool(S * 0.98)), big = tool(S * 2);
  const prints = []; // { at: when it lands, row, col }
  const spots = small ? [[0, 0], [-1, 2], [1, 2], [0, 4]] : [[-2, 0], [2, 0], [0, 2], [-4, 2], [4, 2]]; let landed = 0; // [across, back]: near the middle, so a narrow canvas never cuts a print in half
  const per = cols / lanes, xOf = (n) => (n - (cols - 1) / 2) * S;
  return {
    scene, camera,
    cue(_, t, playing) { const [across, back] = spots[landed++ % spots.length]; prints.push({ at: playing ? t + 0.45 : t - 2, row: t / rowTime + done - 0.1 - back, col: Math.floor(cols / 2) - 1 + across }); if (prints.length > 8) prints.shift(); },
    update(t, p) {
      const pull = camera.aspect < 1 ? 1.28 : 1;
      camera.position.set(p.x * 0.8, (-6.4 + p.y * 0.4) * pull, 6.4 * pull); camera.lookAt(0, 0.3, 0);
      cloth.rotation.z = small ? 0.12 : 0.2;
      const now = t / rowTime, row = Math.floor(now), yOf = (r) => (now + done - r) * S - (small ? 1.5 : 1.9); // printed rows travel away from the viewer
      const step = Math.floor((t - row * rowTime) / beat), f = (t - row * rowTime) / beat - step;
      const inked_ = (r, n) => { const cur = row + done; if (r !== cur) return r < cur; const k = n % per; return k < step || (k === step && f > 0.34); };
      sets.forEach((m, s) => m.place((i, d) => { // two colourings in a checker
        const r = row + done - rows + 1 + Math.floor((i * 2) / cols), n = ((i * 2) % cols) + ((r + s) & 1 ? 1 : 0);
        d.position.set(xOf(n), yOf(r), 0.002 * s); d.rotation.z = ((r * 3 + n) % 4) * (TAU / 4); d.scale.setScalar(inked_(r, n) ? S : 0);
      }));
      guides.place((i, d) => { const r = row + done + Math.floor(i / cols); d.position.set(xOf(i % cols) + S / 2, yOf(r) + S / 2, 0); d.rotation.z = TAU / 8; });
      tools.forEach(({ g, shade }, k) => {
        const next = step + 1 >= per ? 0 : step + 1, go = ease((f - 0.55) / 0.45), n = k * per + step + (next - step) * go, hop = next ? 0 : go;
        const lift = f < 0.3 ? 1 - ease(f / 0.3) : ease((f - 0.4) / 0.25), h = 0.02 + lift * 0.95;
        g.position.set(xOf(n), yOf(row + done + hop), h);
        shade.position.set(xOf(n) + h * 0.5, yOf(row + done + hop) - h * 0.35, 0.03); shade.scale.setScalar(1 + h * 0.15); shade.material.opacity = 0.42 - h * 0.18;
      });
      medal.place((i, d) => { const q = prints[i]; d.position.set(q ? xOf(q.col + 0.5) : 0, q ? yOf(q.row - 0.5) : 0, 0.035); d.scale.setScalar(q && t >= q.at ? S * 0.98 : 0); });
      const q = prints.at(-1), a = q ? t - q.at : 9, up = a < 0 ? ease(-a / 0.45) * 5 : ease((a - 0.25) / 0.9) * 6;
      big.g.visible = big.shade.visible = a < 1.2;
      if (a < 1.2) { big.g.position.set(xOf(q.col + 0.5), yOf(q.row - 0.5), 0.05 + up); big.shade.position.set(big.g.position.x + up * 0.3, big.g.position.y - up * 0.2, 0.04); big.shade.material.opacity = Math.max(0, 0.4 - up * 0.08); }
    },
  };
}
