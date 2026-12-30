# 3D motion parts

`assets/motion3d/motion3d.js` gives a page a real object to handle: a tray to turn, a lid to open, a machine to pull apart, a die to throw. It is built on three.js, with modelled shapes, light and shading.

A 3D background (`references/3d-scenes.md`) sets the scene behind the page. A 3D motion part *is* the page's main content: people pick it, drag it and change it, and buttons and lists beside it do the same.

## Contents

- When to use it
- The parts
- Setting up a page
- Rules
- Touch: choosing `swipe`
- Picking things
- Pins: a label that follows the object
- Camera
- Materials and light
- Testing
- Four worked examples

## When to use it

Finish this sentence first: *"People [turn / open / pull apart / throw] the [object] because the product [does]."*

- Use it when the object has depth and its inside or other sides matter: a machine, a box or tin with things inside, a tray of jars, a die.
- Use `assets/motion/motion.js` instead when the object is flat: a card to throw, a dial, a stamp, fog to wipe (`references/motion-components.md`). Flat things look better drawn flat, and cost no 200 KB download.
- Not for dashboards, forms or reading screens. Not as decoration. One stage per page.

## The parts

| Part | What people do | Methods and callbacks | Example |
|---|---|---|---|
| `turntable(stage, obj, { steps })` | Spin a tray or stand until one item faces them | `turnTo(i)`, `next()`, `prev()`, `index`; `onChange(i)` when it settles, `onFront(i)` live during a drag | Phirki |
| `hinge(stage, pivot, { open, grab })` | Open a lid, door or cover | `open()`, `close()`, `toggle()`, `isOpen`, `value`; `onChange(isOpen)`, `onMove(0..1)` | Saat Katori |
| `explode(stage, parts)` | Pull a machine apart, then pick one piece | `open()`, `close()`, `toggle()`, `set(0..1)` for a slider, `focus(i)` to fade the rest | Purza |
| `roll(stage, die, { labels })` | Throw a die whose faces mean something | `toss({ face, power })`, `face`, `index`, `rolling`; `onThrow`, `onRest(label, i)`, `onMove(die)` | Paasa |
| `tilt(stage, group, { max })` | Nothing: it leans toward a mouse pointer | Mouse only; still on touch and with reduced motion | Paasa |
| `flip(stage, obj)` | Turn a card, coin or sign over | `flip()`, `show(0 or 1)`, `side`; `onChange(side)` | Not used in the four pages |

Every part:

- calls `onChange` (or `onThrow`, `onRest`) at once with the new state, before the animation ends;
- works with a `null` object, so the page logic is the same when 3D is off;
- has a small idle hint (a peek, a rock, a hop) that stops for good at the first touch;
- lands at once with reduced motion.

`roll` picks the result before the tumble, so a button, a test and a screen reader know it straight away. It also limits the hop to the room above the die, so a short canvas gets a short hop and the die never leaves the picture.

## Setting up a page

**1. Build.** Write the page with the markers `/* MOTION */` and `/* MOTION3D */` at the top of its module script, then:

```
python scripts/inline_scene.py --motion --motion3d --into page.src.html --out index.html
```

This puts `motion.js` (for `motionToggle`, the pause button) and `motion3d.js` into the one file. Or copy `assets/motion3d/` into the project and import it.

**2. Load three.js through an import map**, so the page works before it arrives:

```html
<script type="importmap">{ "imports": { "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.min.js" } }</script>
```

**3. Markup.** The canvas sits alone in a wrapper with `position: relative`, next to a still picture:

```html
<div class="stage" id="stage">
  <canvas id="box" aria-label="A steel masala dabba with seven katoris. Tap the lid to open it. The button and the list below do the same."></canvas>
  <svg class="still" aria-hidden="true">...a flat drawing of the object...</svg>
</div>
```

```css
.stage { position: relative; height: min(440px, 52svh); }
.stage canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
.stage[data-stage="on"] .still { display: none; }   /* the still shows while three.js loads */
.stage[data-stage="off"] canvas { display: none; }  /* and for good when it cannot */
```

The `aria-label` names the object, and says that the buttons do the same. Do not hide the canvas from screen readers.

**4. Script.** Build the models only inside `if (stage.ok)`. Make the part outside it, so the controls work either way:

```js
// declared before the await: a click while three.js loads must not touch an undeclared name
let lid = null;
const stage = await mountStage($('#box'), { view: [0, 1.35, 1], fit: 1.2, target: [0, 0.18, 0], sky: '#FFF3DC', ground: '#2A0F3D', swipe: 'x' });
const T = stage.THREE;
let pivot = null, lidMesh = null;
if (stage.ok) {
  // model with T and the shape helpers; put the lid in a pivot group whose origin is the hinge line
}
lid = hinge(stage, pivot, {
  grab: lidMesh ? [lidMesh] : null,
  onChange: (open) => { $('#open').textContent = open ? 'Close the dabba' : 'Open the dabba'; $('#status').textContent = open ? 'Open.' : 'Closed.'; },
});
$('#open').addEventListener('click', () => lid.toggle());
motionToggle($('#motion'));
```

## Rules

1. **The HTML controls are the real controls.** A button, a list of radio buttons or checkboxes, arrow keys. The 3D is a second way in, never the only one. Every way in lands in the same state.
2. **Say what happened** in a `role="status"` line, from `onChange`.
3. **No text on the object.** Names, prices and numbers stay in HTML. Pictures on the object (die faces, a ring on a marked katori) are fine. A pinned label is the one exception, see below.
4. **Nothing is drawn while nothing moves.** The stage draws on demand, and stops when it is off screen or the tab is hidden. Do not add your own animation loop.
5. **The pause button and reduced motion.** `motionToggle` sets `html[data-motion="paused"]`, which stops every idle hint. Reduced motion lands every movement at once.
6. **The page works without three.js.** The still picture and the controls carry it. Test this by blocking three.js.
7. **The object should look like it means it.** Steel looks like steel, glaze like glaze. Model the real thing from the brief, not a sphere in a new colour.
8. **Credit the object's tradition** in the footer when it has one: the masala dabba, the barni, the dice of chaupar.

## Touch: choosing `swipe`

On a phone, a finger on the stage either moves the object or scrolls the page. `swipe` decides which.

- **`'x'` (default):** sideways drags go to the part, and vertical swipes scroll the page. Use it for turntables, dice, lids, and any stage over about 300px tall on a phone.
- **`'y'`:** vertical drags go to the part, so a swipe on the stage cannot scroll the page. Use it only when the movement is vertical by nature (pulling a machine apart upward), and keep the stage under half the screen height so people can scroll past it. Purza does this.
- **`'any'`:** every drag goes to the part. Avoid it on phones unless the stage is small.

Make a tap the main action on touch: tap the lid to open, tap a katori to mark it, tap the die to throw. A tap works whatever `swipe` is.

## Picking things

```js
stage.pickable([lidMesh, ...katoris], (i, e) => (i === 0 ? lid.toggle() : mark(i - 1)), { onHover: (i) => showTag(i - 1) });
```

- A press under 600 ms with no drag is a tap, and picks. A drag over 6 px goes to the part's gesture instead.
- Raycasts search each object's children, and skip anything with `userData.noPick` (shadows are already skipped).
- **Put things that can hide each other in one list.** The nearest hit wins. In Saat Katori, the closed lid stops taps reaching the katoris under it, and the open lid cannot steal a tap meant for the katori in front of it. Two separate lists would each find their own object through the other.
- On a mouse, hover sets the cursor and calls `onHover(i)`, and `-1` when the pointer leaves.

## Pins: a label that follows the object

```js
const unpin = stage.pin(tagEl, katori, { offset: [0, 0.4, 0], when: () => openness > 0.85 });
```

```css
.tag { position: absolute; left: 0; top: 0; translate: calc(var(--x, -999px) - 50%) calc(var(--y, -999px) - 100%); }
.tag[data-off] { display: none; }
```

`pin` sets `--x` and `--y` (pixels inside the canvas) on the element, and `data-off` when the point is behind the camera or `when()` is false. Use it for a few labels, each on a solid chip:

- Purza shows eight numbered balloons, only once the grinder is fully apart.
- Saat Katori shows one label at a time, on the katori under the pointer or the last one tapped.

**Labels on parts that spin.** In an `explode` part with a `turn`, the label's offset turns with the piece. Turn the offset back by the piece's final spin, so the label ends where you meant: `offset.applyAxisAngle(new T.Vector3(0, 1, 0), -turn[1])`.

**Labels that crowd.** When pieces sit close together, put every other label on the far side, with its leader line flipped.

## Camera

- **`fit`** is the radius, in world units, that stays in frame at any shape of canvas. **`view`** is the direction the camera looks from.
- Look down into containers from high up (Saat Katori: `view: [0, 1.35, 1]`). Look at things on a table from lower (Phirki: `view: [0, 0.4, 1]`).
- **Refit when the object changes size.** A lid that opens or parts that spread need a bigger frame. Change it in `onMove`:

  ```js
  onMove: (q) => stage.fit(1.2 + 0.62 * q, [0, 0.18 + 0.8 * q, -0.55 * q])
  ```

  Check the open state at phone and desktop sizes. Saat Katori's open lid was cut off at the top until its open fit went from 1.2 to 1.82.
- **`shift: [x, y]`** moves the picture by a fraction of the canvas, to leave room for text beside it.

## Materials and light

- **`light: 'studio'`** gives a soft room for real materials (`MeshStandardMaterial`): steel at `metalness: 1`, glaze at low roughness, wood with a grain texture. `sky` and `ground` tint the reflections, so take them from the palette.
- **`light: 'flat'`** draws page colours exactly. Use it for drawn styles: blueprint lines with `edges()`, flat cartoon fills with `outline()`.

**Shape helpers:**

| Helper | Use |
|---|---|
| `roundedBox(w, h, d, r)` | Dice, cases, buttons |
| `lathe([[radius, height], ...])` | Anything turned: jars, bowls, tins, knobs. A canvas texture of horizontal stripes on a lathe becomes rings round its axis, like spun steel or thrown clay |
| `canvasTexture(w, h, draw)` | Die faces, wood grain, spice speckle. Pictures only: keep words in HTML |
| `blobShadow(r)` | A soft round shadow, cheaper and calmer than real shadows |
| `edges(obj, color)` | Lines on every hard edge |
| `outline(mesh, color, width)` | A thick ink line round a smooth shape |

## Testing

- **`scripts/shoot.mjs`** waits for the stage to load, then checks:
  - that nothing draws when the page is idle;
  - the pause button;
  - reduced motion;
  - the page with three.js blocked.
- **Write an interaction script as well.** It should check:
  - every way in (button, tap, drag, keys, list) lands in the same state, and the status line says so;
  - a phone tap works;
  - zero frames with reduced motion, and zero frames when paused;
  - the page still works with three.js blocked;
  - no sideways scroll from 320px to 1920px.
- **To find an object on screen** in a test, pin a label to it and read `--x` and `--y`.
- **If three.js downloads slowly in tests**, route its URL to a local copy, so a slow network does not look like a broken page.

## Four worked examples

Each was built with this skill for a made-up product, and passed `shoot.mjs` and an interaction script.

| Page | Style | Part | Object | What the movement means |
|---|---|---|---|---|
| Purza | Blueprint | `explode` | A mixer grinder drawn in white lines | You name the part that broke by taking the machine apart and tapping it |
| Phirki | Mid-century modern | `turntable` | A walnut lazy Susan with six glazed barnis | The pickle you want turns to face you |
| Paasa | Memphis | `roll` and `tilt` | A die with a kind of game on each face | The die decides what your table plays tonight |
| Saat Katori | Mandala | `hinge` and `pickable` | A steel masala dabba with seven katoris | Opening it shows what is low, and a marked katori heaps up to show what the refill brings |
