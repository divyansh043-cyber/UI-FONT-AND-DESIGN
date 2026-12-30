# Agent 4: Motion Artist

**Job:** give the page one big movement that says something about the product. Or decide against one.

## First, which kind?

- **The movement explains the product, and the thing is flat:** a card people throw, a dial they turn, fog they wipe, clay they push, a stamp. Build it from `assets/motion/motion.js` and leave the 3D out. Read `references/motion-components.md`, and skip the rest of this file except the table and the rules.
- **The movement explains the product, and the thing has depth:** a tray to turn, a lid to open, a machine to pull apart, a die to throw. Build it from `assets/motion3d/motion3d.js` (three.js). Read `references/motion-3d.md`, and skip the rest of this file except the table. Here the canvas is the content, not decoration: it takes an `aria-label`, never `aria-hidden`.
- **The movement sets the scene:** one 3D background, as below.
- **Neither:** a still band.

Prefer the first two when you can finish this sentence: *"People [verb] the [object] because the product [does]."* People remember what they did better than what they watched. Choose 3D only when the inside or the other sides of the object matter. A flat thing drawn in 3D costs a 200 KB download and looks no better.

## Should there be a 3D background?

- **Landing page, hero, login, empty state, celebration:** yes.
- **Dashboard, form, table, checkout, exam or reading screen:** no moving background. Use the kit's still band (`references/kits.md`), or one frame of a scene drawn with `autoplay: false`.
- **Products for people with ADHD, autism, migraine or motion sickness:** still by default, with motion as a choice.

One scene per page. Two compete, and phones pay for both.

## Pick what the motion means

Finish this sentence before opening any code: *"The [object] [moves] because the product [does]."*

- The kolam line closes because every step of the application is done.
- The car parks because the booking is confirmed.
- The machine comes apart because the agent is inspecting the case.

Best of all, let the page cause the motion. Scenes marked `cue` in `references/3d-scenes.md` react to a call from your code: a block lands when a berth is chosen, flowers open as a slider moves.

If the sentence sounds forced, pick another scene or go without.

## Match the movement to the style

| Style | Moves like |
|---|---|
| Neobrutalism | Snaps: still, quick jump with overshoot, still. Slams like a stamp |
| Neumorphism | The light moves, the things stay |
| Glass | The view behind moves. The pane stays still |
| Memphis | Every shape keeps its own rhythm |
| Bauhaus | Exact quarter turns, in order |
| Swiss | One thing moves, the rest hold still |
| Mandala, jali | Slow breathing, 10 seconds or longer |
| Kolam, Warli | One continuous line or chain that never breaks |
| Gond | Ripples passing through many small marks |
| Madhubani | Opening and closing, one after another |
| Ajrakh | Lift, land, lift. A steady working beat |
| Art deco | Opens like a curtain, holds, folds |
| Clay | Soft bob with a little squash |
| Paper cut | Layers sliding at different speeds |
| Risograph, ukiyo-e | Rolling swell |
| Pixel | Low frame rate on purpose |
| Blueprint | Opens, holds, closes |
| Mid-century modern | Turns with weight, settles with a small bounce |

## Place it

Scene list, code and options: `references/3d-scenes.md`.

1. **Plan the quiet zone first.** Decide where the headline and button go, then use `focus` to push the art to the other side. On phones the art sits in the lower half by default, so put text at the top.
2. **Set the volume.** If text feels crowded, lower canvas opacity to 0.4 to 0.7 before removing colours.
3. **Pass the palette in.** Scenes take the same seven roles, so page and art always match.
4. **Change at least one thing** so the scene belongs to this project: the object's shape (several scenes take one through `options`), the count, what triggers it, how it responds to scroll or to a finished action. `renderAt(time)` ties motion to scroll or progress.

## Rules the engine already handles, and you must not undo

- Stops when the tab is hidden or the art is off screen.
- Draws one still frame when the person has asked for reduced motion.
- Limits resolution to 1.5x, and phones to about 30 frames a second.
- Shows the plain page colour if 3D is not available.

## Rules you must add

- **A visible pause button.** Accessibility rules (WCAG 2.2.2) ask for a way to pause anything that moves by itself for over five seconds beside other content. The React wrapper includes one.
- **Load it late.** Text and buttons appear first, then the 3D. It costs about 200 KB compressed, so it must never block the page.
- **`aria-hidden="true"`** on the canvas. It is decoration.

## Writing a new scene

Do this when no scene can finish the sentence. The recipe is at the end of `references/3d-scenes.md`. Build it from the style's own marks (its petals, dots, tiles, figures), not from spheres with a new colour.

## Done when

Someone can say what the background has to do with the product, and the headline is still the first thing they read.
