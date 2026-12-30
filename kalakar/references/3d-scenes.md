# 3D background scenes

Twenty scenes that share one small engine. The code is in `assets/bg3d/`. Copy the files, do not retype them. Written and tested against three.js 0.187.

1. [Scene list](#scene-list) 2. [Set up](#set-up) 3. [Options](#options) 4. [Placing text](#placing-text-beside-a-scene) 5. [Tie motion to the product](#tie-motion-to-the-product) 6. [Check stills](#check-stills) 7. [Write a new scene](#write-a-new-scene)

Neumorphism and Glass have no scene of their own, because there the light or the view does the moving. Every other style has at least one drawn for it. When the movement itself is the product, skip the background: read `motion-components.md` for flat things people move, or `motion-3d.md` for a 3D object they handle.

## Scene list

Weight is draw calls and triangles on desktop. Phone versions are lighter. `isoTown` is the heaviest to draw, so use it alone. **cue** marks scenes that react to your page. "Busy" is how hard it is to place text nearby: 1 is easy, 3 needs its own half of the screen.

**`scenes-indian.js`**

| Scene | What you see | Good meaning | Busy | Weight |
|---|---|---|---|---|
| `mandalaBloom` | Rings of petals opening and closing, a wave from centre to edge | Breathing, growth, many parts around one centre | 3 | 29 / 31k |
| `kolamLoop` | One line drawing itself round every dot, weaving over and under | A process that completes, everything connected | 2 | 3 / 38k |
| `lotusPond` **cue** | Hatched lotuses on tall stems open one after another, with fish between them | Seasons, things becoming ready | 2 | 11 / 19k |
| `blockPrint` **cue** | Carved blocks walk across a cloth and leave a printed repeat | Steady work, each action leaving a mark | 3 | 14 / 55k |
| `warliSpiral` | A chain of dancers winding round a musician | Community, people moving together | 2 | 4 / 4k |
| `dotFish` | Fish made of dots and dashes that ripple as they swim | Many small inputs forming one living thing | 1 | 13 / 122k |
| `jaliLight` | A carved stone screen, the sun passing behind | Filtering, privacy, the time of day | 3 | 7 / 41k |
| `truckWheels` | Painted flower wheels spinning under swinging tassels | Journeys, energy, celebration | 2 | 43 / 7k |

**`scenes-global.js`**

| Scene | What you see | Good meaning | Busy | Weight |
|---|---|---|---|---|
| `brutalBlocks` | Ink-outlined toys with hard shadows, moving in snaps | Building, parts, play | 2 | 21 / 16k |
| `clayToys` | Soft toys that bob and squash | Friendly, easy to start | 1 | 8 / 12k |
| `paperLayers` | Paper hills sliding in layers, sun and birds | Depth, a story, a day passing | 1 | 76 / 9k |
| `isoTown` | A small town where a car finds a free bay | Places, live systems, matching | 2 | 109 / 8k |
| `risoDots` | Two halftone screens rolling like hills | Data, sound, print | 2 | 2 / points |
| `quarterTurns` | Tiles flipping by exact quarter turns in a wave | Modules, things falling into place | 3 | 8 / 13k |
| `oneOut` **cue** | A strict grid of slabs. One coloured slab is out of place, then finds it | The one thing that is missing or matters | 2 | 14 / 1k |
| `fanRise` **cue** | Tiers of gold-lined fans opening and folding | An opening, an evening out | 3 | 3 / 10k |
| `squiggleParade` | Squiggles, checks and confetti, each with its own rhythm | Many odd characters getting along | 1 | 15 / 96k |
| `waveScales` | A sea of overlapping scales | Flow, travel, rhythm | 3 | 7 / 59k |
| `blueprintExplode` | A geared machine opening into an exploded drawing | Inspection, how it works | 1 | 13 / 2k |
| `voxelHills` | Pixel hills ticking along at six frames a second | Levels, worlds, progress | 3 | 1 / 14k |

## Set up

### React

The wrapper also takes `seed`, `options` and `onReady={(handle) => …}`. Keep the handle in a ref and call `handle.cue(value)` from your own code. It is `null` when the scene is gone.

`npm i three`, then copy `engine.js`, `Background3D.jsx` and both scene files into one folder.

```jsx
import Background3D from './bg3d/Background3D.jsx';

const palette = { bg: '#F1F5F3', surface: '#FFFFFF', ink: '#12302F', primary: '#B23A2E',
  'on-primary': '#FFFFFF', secondary: '#1F7A6C', accent: '#D98E04' }; // outside the component, so it stays stable

<section className="hero">
  <Background3D scene="kolamLoop" colors={palette} focus={[0.24, 0]} />
  <div className="hero-text">…</div>
</section>
```

```css
.hero { position: relative; isolation: isolate; background: var(--bg); }
.bg-motion-toggle { position: absolute; right: 16px; bottom: 16px; }
```

It loads after the page has painted, remembers the pause choice, and cleans up after itself.

### Plain HTML

```html
<script type="importmap">
{ "imports": {
  "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.min.js",
  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/" } }
</script>

<section class="hero">
  <canvas id="bg" aria-hidden="true"></canvas>
  <h1>…</h1>
  <button id="motion" type="button">Pause background motion</button>
</section>

<script type="module">
  import { mountBackground } from './bg3d/engine.js';
  import { kolamLoop } from './bg3d/scenes-indian.js';

  const css = getComputedStyle(document.documentElement);
  const colors = Object.fromEntries(['bg', 'surface', 'ink', 'primary', 'on-primary', 'secondary', 'accent']
    .map((role) => [role, css.getPropertyValue('--' + role).trim()]));

  const bg = mountBackground(document.getElementById('bg'), kolamLoop, { colors, focus: [0.24, 0] });
  const button = document.getElementById('motion');
  button.hidden = !bg.ok;
  button.onclick = () => {
    bg.playing ? bg.pause() : bg.play();
    button.textContent = (bg.playing ? 'Pause' : 'Play') + ' background motion';
  };
</script>
```

```css
.hero { position: relative; isolation: isolate; background: var(--bg); }
#bg { position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1; }
```

This needs a web server, even a local one. Browsers refuse module files on `file://`.

**One file only**, which opens with a double-click: keep the import map, put a line that says `/* SCENE */` at the top of the module script instead of the two `./bg3d/` imports, then run

```
python scripts/inline_scene.py kolamLoop --into page.html
```

## Options

| Option | Default | Use |
|---|---|---|
| `colors` | required | The seven roles as hex. Other colour formats are not supported. |
| `focus` | `[0, 0]` | Moves the art by a share of the canvas. `[0.24, 0]` is right, `[0, 0.2]` is down. |
| `focusSmall` | `[0, 0.22]` | The same for canvases under 700px wide |
| `speed` | `1` | 0.6 is sleepy, 1.5 is lively. Stay under 2. |
| `autoplay` | `true` | `false` draws one still frame and waits for `play()` |
| `seed` | `7` | A different arrangement of the random parts. `scripts/remix.py` gives each project its own |
| `options` | `{}` | Passed to the scene: what to swap. See below |

Returned handle: `play()`, `pause()`, `playing`, `speed` (read and write), `cue(value)`, `renderAt(seconds)`, `info()`, `destroy()`, `ok`.

**What each scene lets you swap:**

| Scene | `options` | `cue(value)` |
|---|---|---|
| `truckWheels` | `wheels: [{ at: [x, y], r, petals }]`, `at` from -1 to 1 across the canvas, in mirrored pairs | none. Set `bg.speed` instead |
| `lotusPond` | `visitor: (colors) => parts` replaces the fish. `visitors: 3`. `hover: true` makes them fly among the flowers | `0` to `1`: how many flowers are open. `null`: own rhythm |
| `blockPrint` | `motif: (colors) => parts` replaces the flower in each tile | any call drops a large block that prints a medallion |
| `oneOut` | `homes: [23, 30]`, the places the slab visits | `0` out, `1` home, `null` own rhythm |
| `fanRise` | `blades: 11` | `0` folded to `1` open, `null` own rhythm |
| `squiggleParade` | `squiggle: (u) => height`, starting and ending at the same height | |

`cue` also works while motion is paused or reduced: the scene draws the finished result as a still.

To change theme, call `destroy()` and mount again on a **new** canvas element. The React wrapper does this for you.

## Placing text beside a scene

1. Push the art away from the text with `focus`.
2. If they still touch, fade the canvas behind the text: `mask-image: linear-gradient(to right, transparent 35%, #000 60%)`.
3. If it is still crowded, lower the canvas opacity to 0.4 to 0.7.
4. For "busy 3" scenes, give the text a solid `surface` panel or its own half of the page.

Check at several moments of the loop. A gap at second 2 may be full at second 9.

## Tie motion to the product

`renderAt(seconds)` draws any moment, so progress can drive the scene:

```js
const bg = mountBackground(canvas, kolamLoop, { colors, autoplay: false });
// The kolam line takes 24 seconds to draw and starts 5 seconds in.
const showStep = (done, total) => bg.renderAt(24 * (done / total) - 5);
```

## Check stills

Look at real frames before calling it finished. In a browser script, mount with `autoplay: false`, call `renderAt(3)`, then 8 and 15, and take a screenshot of each at phone and desktop width. Without a graphics card, run Chrome with `--use-angle=swiftshader --enable-unsafe-swiftshader`.

## Write a new scene

A scene is one function. The engine does the rest: size, resolution, timing, pausing, cleanup.

```js
import { THREE, TAU, flat, many } from './engine.js';

/** Say what it is and what the motion means. */
export function chalkRings({ colors: c, small, rand }) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  const count = small ? 12 : 24;
  const rings = many(new THREE.TorusGeometry(0.5, 0.05, 8, 32), flat(c.primary), count, () => {});
  scene.add(rings);
  return {
    scene, camera,
    update(t, pointer) { // t is in seconds. Work out everything from t, so renderAt() works.
      camera.position.set(pointer.x, pointer.y, camera.aspect < 1 ? 14 : 10);
      camera.lookAt(0, 0, 0);
      rings.place((i, d) => {
        const a = (i / count) * TAU + t * 0.1;
        d.position.set(Math.cos(a) * 3, Math.sin(a) * 3, Math.sin(t + i) * 0.4);
      });
    },
  };
}
```

**Helpers in `engine.js`:**

- `doubleLined(points, { line, gap, fill, every, angle })`: the Madhubani way to draw any outline: line, gap, line, colour, hatching. Returns parts.
- `layered(parts)`: merges flat shapes, each with its own colour, into one geometry. Use it with `ownColors()` and `many()`, and a whole motif costs one draw call.
- `hatch(points, gap, width, angle)`, `inset(points, distance)`, `toShape(points)`: the pieces behind it
- `flat(color)`: exact page colour, no lighting
- `many(geo, mat, n, place)`: many copies in one draw call
- `painted(geo, color, dark)`: three flat tones by direction
- `inked(mesh, ink, width)`: thick outlines
- `isoCamera()`: isometric view. Return `view: 12` as well, to set the visible height.
- `mixHex`, `darker`, `ease`, `TAU`

**Keep to these:**

- Use only the palette passed in. White from `#ffffff` is allowed where the tradition uses it.
- Use `many()` for anything repeated. Aim for under 100 draw calls and 150,000 triangles.
- Prefer flat colour to lights. It matches the page exactly and costs less. Only `clayToys` uses lights.
- If the page can trigger something, add `cue(value, t, playing)` to the returned object. When `playing` is false, jump straight to the result.
- Shadows must use `darker(c.ink, c.bg)`. Ink is light in dark palettes, so an ink shadow would glow.
- For colour ramps between distant hues, pass through a neighbouring hue so the middle does not turn muddy.
- The first frame must look finished, because people with reduced motion see only that one.
