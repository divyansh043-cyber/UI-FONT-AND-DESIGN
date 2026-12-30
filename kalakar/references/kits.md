# Style kits

Ready components for fourteen styles: **Kolam, Madhubani, Warli, Gond, Truck art, Ajrakh, Neobrutalism, Neumorphism, Glass, Clay, Kintsugi, Lai rot nam, Constructivism, Bento grid**. Each kit changes the shape of every part, not only its colour. The code is in `assets/kits/`. See all parts and states in `assets/kits/preview.html`.

1. [Set up](#set-up) 2. [Parts](#parts) 3. [What each kit looks like](#what-each-kit-looks-like) 4. [Dashboards and forms](#dashboards-and-forms) 5. [Make it yours](#make-it-yours) 6. [A kit for another style](#a-kit-for-another-style)

## Set up

Copy `base.css` and one style file. Load them in this order, with your colours last:

```html
<link rel="stylesheet" href="kits/base.css">
<link rel="stylesheet" href="kits/gond.css">
<style>
  :root {
    color-scheme: light;            /* dark on a dark palette: error colours and outlines depend on it */
    --bg: #F1FAF4; --surface: #DFF2E8; --ink: #10241C;
    --primary: #0A6B5E; --on-primary: #FFFFFF; --secondary: #D9481C; --accent: #8A4FD0;
    /* --state: var(--surface);        only when check_palette.py asks for it */
  }
</style>
```

Put the roles on `:root`. Hover colours are worked out there, so roles set on an inner element do not reach them.

For a single HTML file, put a line that says `/* KIT */` inside `<style>` and run `python scripts/inline_scene.py sceneName --kit gond --into page.html`. It pastes both files there, and the scene at `/* SCENE */`. With no 3D, leave the scene name out. Add `--motion` to paste the moving parts at `/* MOTION */`. File names: `neobrutal`, `neumorphic`, `glass`, `clay`, `truck-art`, `lai-rot-nam`, `bento`, and the rest as written. For Tailwind, keep the kit for these parts and use Tailwind for layout.

Needs a browser from 2024 or later (`light-dark()`, `round()`, unprefixed `mask`). If the project supports older ones, replace `light-dark(a, b)` with the one value you need.

## Parts

| Part | Markup |
|---|---|
| Button | `<button class="k-btn">Book this berth</button>`, quiet version `k-btn k-btn--quiet`. Links work too. |
| Busy button | `<button class="k-btn" aria-busy="true"><span class="k-spin" aria-hidden="true"></span>Saving</button>` |
| Card | `<article class="k-card"><h3>…</h3><p>…</p></article>` |
| Field | `<label class="k-field">Full name <input><small>Hint</small></label>` |
| Field error | add `aria-invalid="true" aria-describedby="e1"` to the input, then `<span class="k-error" id="e1">A pin code has 6 digits.</span>` |
| Tick box | `<label class="k-check"><input type="checkbox"> Wake me before the stop</label>` |
| Radio | the same with `type="radio"`. Always round with a dot, in every kit |
| Slider | `<input type="range" class="k-range" style="--v:.4" aria-label="Limit">`. Set `--v` (0 to 1) on every `input` event and show the value in words |
| Badge | `<span class="k-badge" style="--tone: var(--accent)">Needs a signature</span>` |
| Table | `<div class="k-scroll" tabindex="0" role="region" aria-label="Parcels"><table class="k-table">…`, numbers get `class="num"` |
| Progress | `<div class="k-progress" role="progressbar" aria-label="Documents" aria-valuenow="3" aria-valuemax="5" style="--v:.6"></div>` |
| Bar chart | `<table class="k-bars"><caption>Visitors</caption><tr><th scope="row">Monday</th><td><i style="--v:.42"></i>42</td></tr></table>` |
| Empty state | `<section class="k-empty"><p><b>No parcels yet.</b> Add the first one.</p><button class="k-btn">Add a parcel</button></section>` |
| Divider | `<hr class="k-divider">` |
| Still band | `<div class="k-band" aria-hidden="true"></div>` |
| Painted lettering | `class="k-sign"`, Truck art only, one to three words |

The bar chart is a real table, so the numbers are there for everyone, including screen readers. `--v` is the value divided by the largest value, from 0 to 1. Marks such as people and dashes are never cut in half, so a bar can be a few pixels off. The number beside it is exact. Use it for one set of amounts. Lines over time, several series or large data need a chart library: give it the kit's colours and edges.

## What each kit looks like

| Kit | Button | Card | Field error | Bar made of | Tick |
|---|---|---|---|---|---|
| Kolam | Pill with a looped dot at each end. The loops turn on hover | Line that loops a dot at each corner | Line breaks into dashes | Looping line round dots | Dot gets its box |
| Madhubani | Hatched ends, double outline | Hatched frame between double lines | Hatching in the error colour | Hatched, double outline | Double box |
| Warli | Uneven corners. Peaks rise under it on hover | Peaks above and below, no sides | Dashes | People holding hands | Uneven circle |
| Gond | Stitched inner line that turns to dots | Two stitched rows | Dots | Rows of dashes | Stitched circle |
| Truck art | Thick outline, white inner line, diamonds that spin | Painted board along the top | Extra ring | Outlined, white inner line | Painted square |
| Ajrakh | Outline printed out of line, which snaps into place when pressed | Printed strip down one side | Print slips further out of line | Printed tiles | Stamped star |
| Neobrutalism | Hard shadow that is used up when pressed | Folded corner, no shadow | Knocked crooked | Separate blocks | Cross on a ballot |
| Neumorphism | Raised pill that sinks, with a small lamp when on | Raised slab, no outline | One corner goes sharp | Smooth rod in a groove | A switch |
| Glass | Streak of light slides across | Pane with a bright top and a dark lip | Cracks | Liquid in a tube | Tick in a thick tile |
| Clay | Lump that widens and flattens when pressed | Fat slab with a dark underside | A second thumb dent | Sausage | Tick in a dent |
| Kintsugi | Glazed piece; gold pours along a seam on hover | Glazed slab, uneven pottery corners | A corner breaks and a crack runs in. Fixed: the crack turns gold | Shards joined by gold | Gold rim round the box |
| Lai rot nam | Lacquer or gold, kranok corners that flare on hover | Cabinet panel: gold frame, fine inner line, kranok corners | Gold line washed away in patches, red edge | Gold flames | Gold double rim |
| Constructivism | Red wedge that drives forward | Heavy left rule, red wedge cut into a corner | The value is struck through; the message is a red slab | Angled blocks | Plain tick, thick box |
| Bento grid | Soft tile that lifts | A tile in a tray: sizes, whole-tile link, corner badge | Corner squares off, the message hangs below like a tab | Smooth capsule | Soft rounded box |

**Neumorphism** has two helpers for your own shapes, `.raised` and `.pressed`, with `--d` for depth. Every shadow reads `--lx` and `--ly` from `:root` (-1 to 1), so two numbers turn the light. **Glass** has `.pane`, and `--solid` on `:root` for how much of the pane is solid. Keep it at 80% or above unless you have checked the text against everything behind it.

**Kintsugi** reads gold from `secondary` on light palettes and `primary` on dark ones. If `remix.py` turns that colour, ask for `--take 2`, or set `--gold` on `:root` yourself: the seams must stay gold. When a wrong field is put right, add `data-mended` to it: the crack stays, filled with gold. `k-card--mended` puts a gold seam in a card's corner, for things that were fixed.

**Lai rot nam** reads gold from `accent` on light palettes and `primary` on dark ones (set `--gold` yourself if a remix turns it); on light palettes the band is `primary` lacquer with `on-primary` gold, as in "Gilded day". Thai body text needs a looped face: the kit loads Noto Sans Thai Looped.

**Bento grid** adds `k-bento`, the tray that holds the tiles, and `k-card--wide`, `--tall` and `--big`. Below 460px every tile takes one column, in DOM order, so write tiles in reading order. Give the one link in a tile `class="k-cover"` and the whole tile becomes clickable, with the focus ring round the tile. `k-num` is a big figure.

Focus rings look the same in all fourteen, on purpose.

**`kolam-line.js`** draws flat kolam lines in SVG, for places where moving 3D does not belong:

```js
import { kolamSteps, kolamFigure } from './kits/kolam-line.js';
const line = kolamSteps(el, { total: 5, done: 2, label: 'Application' });
line.set(3);      // goes round the third dot. Closes at 5.
kolamFigure(other, { n: 2, seed: 41, done: 0.6 });   // a full figure from one unbroken line
```

Write "Step 3 of 5" beside it.

## Dashboards and forms

No moving background here. The style comes from the parts:

- One `k-band` in the page header, 72 to 96px tall. One is enough.
- `k-divider` between groups, not between every section.
- Data on plain `bg` or `surface`. Patterns stay in frames, headers and marks.
- At most one framed card style per screen. Twelve hatched frames on a dashboard is noise, so put the main group in a `k-card` and leave the rest open on the page.
- The empty state is where the style can be loud.

## Make it yours

Every motif is an SVG inside a variable at the top of the style file: `--person`, `--dash`, `--wheel`, `--lotus`, `--resist`. Redraw one from the brief's physical world list and every part that uses it changes. A Warli kit for a school gets figures with satchels. A Gond kit for a fishing co-operative gets a fish.

Draw motifs in black on nothing. They are masks, so the colour comes from the palette.

## A kit for another style

`base.css` already handles sizes, states and focus. Write one file that sets:

1. `--r`, `--font-head`, `--font-body`, `--head-wt`
2. The edge, from the style card, on `.k-btn`, `.k-card`, `.k-field`, `.k-badge`
3. What hover and pressed do, in the way the style moves (see `agents/4-motion-artist.md`)
4. The mark that bars and progress are built from
5. The error look, as a shape change as well as a colour
6. One pattern for `.k-band` and `.k-divider`, and one drawing for `.k-empty`

Then open the preview with your file and compare it with two other kits. If only the colours differ, go back to point 2.
