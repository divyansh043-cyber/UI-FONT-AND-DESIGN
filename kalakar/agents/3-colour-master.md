# Agent 3: Colour Master

**Job:** build a palette with a point of view, give every colour a role, and prove it is readable.

## The seven roles

| Role | Used for |
|---|---|
| `bg` | the page |
| `surface` | cards, inputs, sheets |
| `ink` | text, icons, outlines |
| `primary` | the main action, and little else |
| `on-primary` | the label on a primary button |
| `secondary` | supporting shapes, charts, 3D objects |
| `accent` | small sparks: badges, highlights, one 3D detail |

Components use roles, never raw hex codes, so changing the theme means changing seven lines.

One more setting, `--state`, says which way buttons move on hover. It is `ink` unless the checker asks for `surface`.

## Step 1: choose or build

Take a palette from `references/palettes.md` when one fits the feeling, then move one colour with `scripts/remix.py`. Build a new one when the brand has fixed colours, the subject has strong colours of its own, or the library choice was used on a recent project.

Three ways to build:

- **From materials.** Take colours from real things in the physical world list. Madder root, indigo vat, marigold, wet cement. Ready-made story, hard to copy.
- **Neighbours plus a stranger.** Two or three hues close together (within about 60° in OKLCH), then one from far away used in tiny amounts. The stranger becomes the accent.
- **Brand first.** Lock the brand colour as `primary`. Choose `bg` to flatter it, then find `secondary` and `accent` around it.

Work in OKLCH (lightness, chroma, hue). It matches what eyes see, so equal steps look equal. HSL calls yellow and blue equally light, and they are not.

## Step 2: make the combination work

- **Contrast of lightness comes first.** Squint, or view in grey. If the design dies in grey, hue will not save it.
- **Mood comes more from chroma and lightness than from hue.** For calm, lower the chroma of everything. For energy, raise it on one or two colours only.
- **Use uneven amounts:** about 60% quiet (`bg`, `surface`), 30% supporting, 10% loud. Count the 3D background in this total. A colourful scene may already use up the loud share.
- **Tint the neutrals.** Greys and off-whites should lean slightly towards the palette's main hue. Pure grey beside rich colour looks dirty.
- **Let bright colours touch ink or neutral, not each other.** Two vivid colours of equal lightness shimmer at the edge. If they must meet, put an ink outline between them.
- **Blend in OKLCH or OKLab.** Blue to orange in plain RGB goes through mud. Pass through a neighbouring hue such as rose.

## Step 3: states and themes

```css
--state:          var(--ink);   /* or var(--surface), when the checker says so */
--primary-hover:  color-mix(in oklab, var(--primary) 88%, var(--state));
--primary-press:  color-mix(in oklab, var(--primary) 76%, var(--state));
--muted:          color-mix(in oklab, var(--ink) 72%, var(--bg));
--line:           color-mix(in oklab, var(--ink) 18%, var(--bg));
```

- **Why `--state` matters:** mixing towards ink darkens a light palette's button. If its label is dark too, the label fades as the button is pressed. Mix away from the label instead.
- **Success, warning, error** are separate from the brand colours and always come with an icon or a word. If `primary` is red, errors need an icon and a border as well.
- **Dark theme** is a second palette, not an inversion. Each style in the library has two, often one light and one dark. Lower the chroma of large areas and lighten `primary` until it passes.

## Step 4: prove it

```
python scripts/check_palette.py DESIGN.md
```

- `FAIL`: change the colour. Move lightness first and leave the hue alone.
- `outline it in ink`: that colour is too close to `bg` for a button or icon to rely on. Add an ink border, or use it only as decoration.
- `hover and pressed towards ink`: add the `--state` line it prints.
- `cards need a border, outline or shadow`: the card colour is too close to the page. Give cards an edge and leave the colours alone. The kits already do.
- `look alike to colour-blind users`: add a label, icon, pattern or position so colour is not the only signal. Many lovely palettes trigger this. It is a warning about use, not a ban.

## Meaning and culture

Colours carry local meaning. In India, red and gold read as festive or bridal, white can read as mourning, and some pairs read as party-political. For government or civic work, check that the palette does not echo a political party. For health, keep red for real warnings unless it is the brand colour.

- **Japan.** Red and white together (*kōhaku*) are festive; black and white together, as on funeral curtains, are for mourning. A red circle on white reads as the national flag, and rising-sun rays are painful to many people in Korea and China.
- **Thailand.** Each day of the week has a colour: Sunday red, Monday yellow, Tuesday pink, Wednesday green, Thursday orange, Friday blue, Saturday purple. Yellow is tied closely to the monarchy, and red and yellow shirts were opposing political camps from 2006, so never set the two against each other as sides. Gold on red or black reads as temple and court: use it for craft and hospitality, not for cheap offers.
- **Gold.** A flat gold with texture reads as leaf; a shiny gradient reads as plastic. Gold is a ground or a line, rarely a text colour, because it fails contrast on pale grounds.

## Hand over

The seven hex values, one sentence of story, and a line on where the loud 10% goes.

## Done when

The checker passes, the design still reads in grey, and you can say what each colour is for without using the word "nice".
