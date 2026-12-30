// Flat SVG kolam for forms, steps and any screen where moving 3D does not belong. No dependencies.
//
//   import { kolamSteps, kolamFigure } from './kolam-line.js';
//   const line = kolamSteps(el, { total: 5, done: 2, label: 'Application' });
//   line.set(3);        // the line goes round the third dot. At 5 it closes.
//   kolamFigure(el, { n: 2, seed: 41, done: .6 });   // a full kolam from one unbroken line
//
// kolamSteps shows the number to screen readers. Write "Step 3 of 5" beside it for everyone else.

const NS = 'http://www.w3.org/2000/svg';
const add = (svg, tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); svg.append(e); return e; };
const f = (n) => +n.toFixed(2);

/** A row of dots. Two strands run along it, crossing between dots, and meet only when every step is done. */
export function kolamSteps(el, { total, done = 0, label = 'Progress' }) {
  const S = 60, M = 10, H = 48, y = H / 2;
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${total * S + M * 2} ${H}`); svg.setAttribute('class', 'k-kolam');
  svg.style.maxWidth = `${(total * S + M * 2) * 1.6}px`;
  const strand = (side) => {
    let d = `M${M} ${y}`;
    for (let i = 0; i < total; i++) { // the strand swaps sides at every crossing
      const x = M + i * S, up = (i % 2 ? -1 : 1) * side * H * 0.6, last = i === total - 1, first = i === 0;
      d += `C${x + (first ? 0 : S * 0.2)} ${f(y - up * (first ? 0.85 : 0.8))} ${x + S * (last ? 1 : 0.8)} ${f(y - up * (last ? 0.85 : 0.8))} ${x + S} ${y}`;
    }
    return d;
  };
  const ds = [strand(1), strand(-1)];
  ds.forEach((d) => add(svg, 'path', { d, class: 'rest' }));
  const lines = ds.map((d) => add(svg, 'path', { d, class: 'done', pathLength: total, 'stroke-dasharray': `${total} ${total}` }));
  for (let i = 0; i < total; i++) add(svg, 'circle', { cx: M + (i + 0.5) * S, cy: y, r: 4.5, class: 'dot' });
  svg.setAttribute('role', 'progressbar'); svg.setAttribute('aria-valuemin', 0); svg.setAttribute('aria-valuemax', total); svg.setAttribute('aria-label', label);
  const set = (n) => {
    const v = Math.max(0, Math.min(total, n));
    lines.forEach((l) => { l.style.strokeDashoffset = total - v; l.style.visibility = v ? 'visible' : 'hidden'; });
    svg.setAttribute('aria-valuenow', v); svg.classList.toggle('closed', v === total);
  };
  set(done); el.replaceChildren(svg);
  return { svg, set };
}

/** One unbroken line round a diamond of dots, by the sikku rules: every dot enclosed, crossings only at points, no loose ends.
 *  n: half-width of the diamond (1 to 4). seed: a different kolam. done: 0 to 1, how much is drawn. */
export function kolamFigure(el, { n = 2, seed = 7, done = 1, label = '' } = {}) {
  let s = seed; const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  const D = [[1, 0], [0, 1], [-1, 0], [0, -1]], dots = [];
  for (let y = -n; y <= n; y++) for (let x = -n; x <= n; x++) if (Math.abs(x) + Math.abs(y) <= n) dots.push([x, y]);
  const has = new Set(dots.map(String));
  const walk = (closed) => { // circle a dot until a side is open, cross there, circle the next dot the other way round
    const seen = new Set(), pts = []; let [x, y, k, w] = [-n, 0, 0, 1];
    while (!seen.has(`${x},${y},${k},${w}`)) {
      seen.add(`${x},${y},${k},${w}`);
      const a = ((k + w * 0.5) * Math.PI) / 2; pts.push([x + Math.cos(a) * 0.47, y + Math.sin(a) * 0.47]);
      k = (k + w + 4) % 4; const [dx, dy] = D[k];
      if (has.has(`${x + dx},${y + dy}`) && !closed.has(`${2 * x + dx},${2 * y + dy}`)) { pts.push([x + dx / 2, y + dy / 2]); x += dx; y += dy; k = (k + 2) % 4; w = -w; }
      else pts.push([x + dx * 0.4, y + dy * 0.4]);
    }
    return { pts, steps: seen.size };
  };
  const links = dots.flatMap(([x, y]) => [D[0], D[1]].filter(([dx, dy]) => has.has(`${x + dx},${y + dy}`)).map(([dx, dy]) => [2 * x + dx, 2 * y + dy]));
  let line = walk(new Set());
  for (let i = 0; i < 4000 && line.steps !== dots.length * 4; i++) {
    const closed = new Set();
    for (let k = 0; k < 1 + Math.floor(rand() * 4); k++) { let [u, v] = links[Math.floor(rand() * links.length)]; for (let q = 0; q < 4; q++) { closed.add(`${u},${v}`); [u, v] = [-v, u]; } }
    line = walk(closed);
  }
  const S = 40, c = (n + 0.8) * S, p = line.pts.map(([x, y]) => [c + x * S, c + y * S]), m = p.length;
  const d = `M${f(p[0][0])} ${f(p[0][1])}` + p.map((_, i) => { // smooth curve through every point
    const [a, b, e, g] = [p[(i + m - 1) % m], p[i], p[(i + 1) % m], p[(i + 2) % m]];
    return `C${f(b[0] + (e[0] - a[0]) / 6)} ${f(b[1] + (e[1] - a[1]) / 6)} ${f(e[0] - (g[0] - b[0]) / 6)} ${f(e[1] - (g[1] - b[1]) / 6)} ${f(e[0])} ${f(e[1])}`;
  }).join('') + 'Z';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${c * 2} ${c * 2}`); svg.setAttribute('class', 'k-kolam');
  label ? (svg.setAttribute('role', 'img'), svg.setAttribute('aria-label', label)) : svg.setAttribute('aria-hidden', 'true');
  add(svg, 'path', { d, class: 'rest' });
  const ink = add(svg, 'path', { d, class: 'done', pathLength: 1, 'stroke-dasharray': '1 1' });
  dots.forEach(([x, y]) => add(svg, 'circle', { cx: c + x * S, cy: c + y * S, r: 3.6, class: 'dot' }));
  const set = (v) => { ink.style.strokeDashoffset = 1 - Math.max(0, Math.min(1, v)); ink.style.visibility = v > 0 ? 'visible' : 'hidden'; };
  set(done); el.replaceChildren(svg);
  return { svg, set, path: d };
}
