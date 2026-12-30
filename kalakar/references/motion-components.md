# Motion components

For pages where the movement *is* the product: a card you throw, a dial that moves the light, fog you wipe away, clay you push together. The code is `assets/motion/motion.js`, with no dependencies.

1. [When to use it](#when-to-use-it) 2. [Set up](#set-up) 3. [Parts](#parts) 4. [One number drives everything](#one-number-drives-everything) 5. [How each style moves](#how-each-style-moves) 6. [Four worked examples](#four-worked-examples) 7. [Rules](#rules) 8. [Check it](#check-it)

## When to use it

Ask: *if I take the movement away, is the product still explained?* If yes, it is decoration, and a 3D scene or a still band does that job better. If no, build the page round the movement and leave the 3D out. Two big movements on one page cancel out.

Good starting points are things people already do with their hands: throw, turn, wipe, push, pull, stamp, stack, pour, fold, tear.

These parts are flat. When the object has depth, and its inside or other sides matter (a lid to open, a tray of jars to turn, a machine to pull apart, a die to throw), use the three.js parts in `motion-3d.md` instead.

## Set up

Put `/* KIT */` inside `<style>` and `/* MOTION */` at the top of an inline `<script type="module">`, then:

```
python scripts/inline_scene.py --kit neumorphic --motion --into source.html --out page.html
```

In a project with a build step, copy the file and `import { dial, spring } from './motion.js'`.

## Parts

| Part | What it does | Hand it |
|---|---|---|
| `spring(update, { stiffness, damping, value })` | Moves one number towards a goal. Use it under everything else | `.to(goal, { velocity })`, `.set(v)`, `.value` |
| `loop(el, (dt, total) => …)` | Runs while `el` is on screen, and stops when hidden, paused or reduced | returns a stop function |
| `motionToggle(button)` | Makes the pause button. Also stops CSS animations | |
| `drag(el, { start, move, end, axis })` | Follows a pointer and measures its speed | `{ x, y, vx, vy }` in each call |
| `throwable(el, { reach, onMove, onThrow })` | A card that flies off left or right. `onMove` gives -1 to 1 while it is held | `.throw(-1 or 1)` for the buttons |
| `dial(el, { min, max, step, value, label, format, turn, onChange })` | A round knob with the slider role, arrow keys, Home and End. Sets `--turn` | `.set(v)`, `.value` |
| `slam(el, { turn, from })` | Comes down like a stamp | |
| `shake(el, size)` | One short knock | |
| `squash(el)` | Gives when pressed, springs back, keeps its volume | `.hit()` |
| `glide(parent, change)` | Change the page inside `change()`, and `[data-glide]` children slide from where they were | |
| `count(el, to, { format })` | Rolls a number to its new value | |
| `marquee(el, { speed })` | An endless strip that hurries when the page scrolls | `.refresh()` after its text changes |
| `wipe(canvas, { paint, radius, grow })` | A layer people can rub away, which creeps back | `.wipe(x, y, r)`, `.amount(0 to 1)`, `.grow(v)`, `.reset()` |

Spring settings: snappy 520 / 26, bouncy 260 / 12, soft 90 / 18 (stiffness / damping).

## One number drives everything

This is what makes a page feel like one object. Find the single number that matters, put it on `:root` as a CSS variable, and let everything read it:

```js
const lamp = spring((a) => {                       // the dial's angle
  root.setProperty('--lx', -Math.sin(a * RAD));    // every shadow on the page reads these two
  root.setProperty('--ly', Math.cos(a * RAD));
}, { stiffness: 120, damping: 17 });
```

A throw moves the split between two colours, two giant words and the stamp. An hour moves the sky, the haze, the fog, the lit windows and the chart. If a part of the first screen does not react to the number, ask why it is there.

## How each style moves

| Style | Moves like | Parts |
|---|---|---|
| Neobrutalism | Snaps, slams, uses up its shadow. Nothing fades | `throwable`, `slam`, `shake`, `glide`, `marquee` |
| Neumorphism | The light moves, the things stay. Slow, with a little overshoot | `dial`, `spring` on `--lx` and `--ly` |
| Glass | What is behind it changes. The pane itself stays still | `wipe`, `spring`, `count` |
| Clay | Squashes on contact, sticks, springs back | `squash`, own physics, goo filter |
| Kolam, Warli | One line or chain that never breaks | `drag` along a path |
| Truck art, Memphis | Every part keeps its own rhythm | `loop`, `marquee` |
| Swiss, Blueprint | Exact steps, no bounce | `glide` with a plain easing |

## Four worked examples

- **Neobrutalism, approvals.** Throw a request right for yes. While it is held, the split between the two halves follows it. Letting go floods the screen with that colour, and a stamped slip lands on that side and stays. An "up to this amount" slider makes the same items glide from one column to the other, each keeping its row.
- **Neumorphism, a sleep dial.** The lamp sits on the dial's rim and every shadow falls away from it. Running the timer winds the lamp back, stretches the shadows and darkens the ground. The bar chart shows the same curve the light follows.
- **Glass, clear-air hours.** The window is `position: fixed`, so the panes slide over a live view and the glass has something worth blurring. Worse air means thicker fog that returns faster.
- **Clay, first sums.** Two piles with a small spring-and-bump simulation. On contact they line up in rows of five and count themselves one by one.

## Rules

1. **Every gesture has a button and a key that do the same thing.** Call the same handle from all three. Say the result in a `role="status"` line.
2. **Show that it moves.** Until the first touch, let the thing lean or sway a little every few seconds. Stop for good at the first touch.
3. **The pause button stops what moves by itself.** It must not block what people do on purpose. If you write your own physics loop, let it sleep when nothing is moving, and clear any idle hint when `document.documentElement.dataset.motion` is `paused`. A hint frozen half way keeps the loop awake.
4. **Reduced motion lands at once.** `spring`, `slam` and `glide` already do this. Countdowns should use `setInterval`, not `loop`, so they still finish.
5. **Sound only after a press,** and the button says whether it is on.
6. **No more than three full-screen colour changes a second.** Ignore `event.repeat` on keys.
7. **Let people scroll.** A thing that takes every touch (`touch-action: none`) must leave clear margins on a phone. Prefer `pan-y` for sideways gestures.
8. **`user-select: none` on the play area,** or a missed grab selects the whole page.
9. **Mind what covers the gesture.** A wide, empty wrapper in front of a canvas catches the pointer. Give it `pointer-events: none` and turn it back on for the panels.
10. **Set up state before the first draw.** Declare shared variables at the top of the module: a part that calls back while it is being made will otherwise hit one that does not exist yet.

## Check it

`shoot.mjs` measures the page at rest. It cannot see a throw. Write a short script that presses, drags half way and takes a picture, lets go early, lets go late, then repeats it all with keys and with reduced motion. Look at the half-way pictures: that is where text gets covered and things fall off the edge. Press pause at ten or so different moments too. One press can miss a fault that only shows in the middle of a movement.
