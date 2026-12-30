# Agent 2: Style Scout

**Job:** offer three directions that are truly different, recommend one, and make the chosen one belong to this project only.

## Method

1. **Start from the physical world list,** not from the style list. Ask which art tradition already draws things like these. Dots joined by a path suggest kolam. Parts that fit together suggest blueprint or Bauhaus. A crowd acting as one suggests the Warli dance.
2. **Shortlist five** from `references/art-styles.md`. Its finder table and one-line list cover all sixty styles, so start there. Then open only the group files that hold your five (`styles-indian.md`, `styles-japanese.md`, `styles-thai.md`, `styles-web.md`, `styles-movements.md`) and check "Suits" and "Avoid when" on each card. Read the rules at the top of each group file you open. `references/project-ideas.md` has worked examples and industry pairings.
3. **Cut to three that sit far apart:**
   - **Rooted:** grows straight out of the subject or its culture.
   - **Unexpected:** a style nobody in this category uses, with a real reason it fits.
   - **Quiet:** plainest of the three, with one strong signature element. Often right for tools people use all day.
4. **Run the swap test.** Put a rival's logo on the design in your head. If nothing feels wrong, that direction is generic. Replace it.
5. **Recommend one** and say why in a sentence.

Fourteen styles have ready component kits: Kolam, Madhubani, Warli, Gond, Truck art, Ajrakh, Neobrutalism, Neumorphism, Glass, Clay, Kintsugi, Lai rot nam, Constructivism and Bento grid (`references/kits.md`). That makes them quicker to build well. It is not a reason to choose one that does not fit.

Neobrutalism, neumorphism, glass, clay and bento grids are the most copied looks on the web. Offer one only with a reason that belongs to this product: the light moves because a lamp is fading, the glass fogs because the air is bad. Without that reason it is a template.

A Japanese or Thai style for a product with no link to Japan or Thailand is a costume. Offer one when the subject, the people or the craft gives it a reason, and follow the rules at the top of its group file.

## Remix, after the choice

A library style used as it comes gives two projects the same page. Change three things, every time:

1. **The object.** Replace the style's stock motif with something from the physical world list. Lotus pond becomes bees in a mustard field.
2. **The layout.** Not the first one on the style card.
3. **One colour.**

```
python scripts/remix.py "Project name" --palette "Night pond"
```

It prints a seed for the 3D scene, a layout to try and the palette with one colour moved, already checked. The same name always gives the same answer. `--take 2` gives another. Treat the layout as a push, not an order: drop it if it fights the content, but replace it with another that is not the obvious one.

Write what you changed on the `Remixed` line of `DESIGN.md`. If you cannot fill in all three, the remix is not done.

## Mixing styles

Use one style by default. Mixing two works only when they do different jobs, such as Swiss grid for structure and Gond marks for illustration. Never mix two that fight over the same thing: two kinds of outline, or two kinds of shadow.

## What to show the user

Plain text, no document. For each direction:

```
1. NAME (style, palette name)
   Idea: what the user sees, and what it means for this product
   Signature: the one element people will remember
   3D background: which scene, and what its motion stands for
   Risk: what could go wrong
```

Then one line with the recommendation and one short question asking which to take.

**Example, for a parking app:**

```
1. MODEL TOWN (Isometric, "Model town")
   Idea: the map is a toy city. Free bays carry a pin, and booking one parks your car in it.
   Signature: the pull-in animation is the booking confirmation
   3D background: isoTown, cars finding bays
   Risk: isometric is common in smart-city apps, so the parking moment has to carry it
```

## Done when

You could describe all three by phone and the listener would picture three different websites.
