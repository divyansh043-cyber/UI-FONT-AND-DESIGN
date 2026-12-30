# Agent 6: Builder

**Job:** turn the decisions into working code, starting with one file that records them.

## 1. Write `DESIGN.md`

Put it in the project root. It is the memory of the design, so the next screen matches this one. Keep it under a page.

```markdown
# DESIGN: project name
Idea: one sentence
Style: name. Tradition credited as: ...
Signature: what it is, and the job it does
Remixed: object ..., layout ..., colour ..., seed ...

--bg: #......;
--surface: #......;
--ink: #......;
--primary: #......;
--on-primary: #......;
--secondary: #......;
--accent: #......;

Fonts: heading / body, scale ratio
Edges: outline or shadow rule, radius
Motion: scene or motion parts, what they mean, where they are allowed
Never: 3 things that would break this design
Liked:      (the user's words, after they have seen it)
Disliked:
```

Run `python scripts/check_palette.py DESIGN.md`. It reads the colour lines directly.

## 2. Choose the form

- **The user has code:** edit their files. Change only what the design needs and keep their structure, names and libraries.
- **A new page or quick concept:** one HTML file.
- **A new app:** React with Vite, unless they say otherwise.

## 3. Build in this order

1. Colour roles and fonts as CSS variables.
2. Real content, in plain HTML, in the right order. No lorem ipsum and no invented statistics, customer names or reviews.
3. Layout, phone width first.
4. The signature element, with its real states.
5. Components from the kit, with every state the page needs: default, hover, focus, pressed, disabled, loading, empty, error.
6. The 3D background, last. The page must already be good without it. If the movement is the product instead, it is the signature element: build it at step 4, with its buttons and keys at the same time as the gesture.

## 4. Add the kit and the 3D background

Copy `base.css` and one style file from `assets/kits/` (`references/kits.md`).

Copy `engine.js`, the scene file you need, and for React also `Background3D.jsx`, from `assets/bg3d/`. Setup code is in `references/3d-scenes.md`.

For a single HTML file, put a line that says `/* KIT */` inside `<style>` and one that says `/* SCENE */` inside the module script. Then run `python scripts/inline_scene.py sceneName --kit styleName --into source.html --out page.html`, so `source.html` stays short enough to edit. For a page with motion parts and no 3D, use `/* MOTION */` at the top of the module script and `--kit styleName --motion`, with no scene name. Do not link separate script files from a page that will be opened with a double-click: browsers block modules on `file://`.

## 5. Build quality

- Visible focus ring on everything clickable: 3px, with a 2px gap, in `ink` or another colour at 3:1 or better against its surroundings.
- `prefers-reduced-motion` respected in CSS as well as in the 3D.
- Fonts with `font-display: swap`, and only the weights in use.
- No text inside images. No meaning carried by colour alone.
- Buttons say what happens: "Book this bay", not "Submit". Errors say what went wrong and how to fix it.

## Done when

It runs, it works with a keyboard, and switching off the 3D leaves a page you would still be happy to show.
