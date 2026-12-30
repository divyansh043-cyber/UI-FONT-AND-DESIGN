---
name: kalakar
description: Designs one-of-a-kind UIs from 60 real art styles and design movements, Indian (kolam, Madhubani, Warli, Gond, truck art, ajrakh, jali), Japanese (ukiyo-e, sumi-e, Rinpa, kintsugi, manga, sashiko), Thai (lai kranok, lai rot nam, Benjarong, temple murals), web (neobrutalism, neumorphism, glass, clay, bento grid, Frutiger Aero, Y2K, kinetic type) and movements (Bauhaus, Art Nouveau, Constructivism, De Stijl, Swiss, pop art, op art, grunge), with component kits, interactive motion parts, 3D objects to turn, open or take apart, 120 tested palettes and 20 moving 3D backgrounds. Use whenever the user wants a UI, landing page, website, app screen, dashboard, form, theme, redesign, colour palette, animation, motion components, 3D objects, 3D or animated background, or asks for a "unique", "creative", "interactive", "Indian", "Japanese", "Thai", "retro" or "not AI-looking" design, even if they name no style. Also use when a UI looks generic, or the user asks which style suits their project.
---

# Kalakar

Seven agents, each in its own file, take a project from "what is this?" to a finished, checked interface. The aim is a design that could belong to only this project. The common failure is the opposite: a tidy page that would fit any product.

Play each agent yourself, in order, by reading its file when its turn comes. Start separate subagents only if the user asks for them.

## The run

| Step | Agent file | Produces |
|---|---|---|
| 1 | `agents/1-brief-reader.md` | Six facts about the project, and what the user liked last time |
| 2 | `agents/2-style-scout.md` | Three different directions, one recommended, then remixed |
| 3 | `agents/3-colour-master.md` | A palette that passes the checker |
| 4 | `agents/4-motion-artist.md` | One big movement with a meaning: a 3D background, a 3D object people handle, or a flat thing they move. Or a reason to skip it |
| 5 | `agents/5-type-and-layout.md` | Fonts, grid, signature element |
| 6 | `agents/6-builder.md` | `DESIGN.md`, then working code |
| 7 | `agents/7-critic.md` | Evidence, fixes, then the user's verdict |

**Pause after step 2.** Show the three directions as short plain text and let the user choose. Style is their call, and a wrong guess here wastes every later step. Skip the pause when they have already named a style, or said to just build it: then pick the recommended direction and say so in one line.

## Enter at the right step

- "Suggest a UI for X" or "give me ideas": steps 1 and 2, then stop.
- "Only the colours": steps 1 and 3.
- "Add a 3D background to my site": step 1 from their code, then 4 and 7. Leave the rest of their design alone.
- "Something interactive", "motion components": all steps, with `references/motion-components.md` in place of the 3D part of step 4.
- "3D parts", "a 3D product people can turn, open or take apart": all steps, with `references/motion-3d.md` in place of the 3D part of step 4.
- "Make my existing UI less boring": read their code, run 1 to 5, then edit their files. Do not rewrite from scratch unless they ask.
- "A dashboard" or "a form": all steps, but the kit carries the style and the background stays still. See `references/kits.md`.
- "Review my design": step 7 only.

## Look things up here

- `references/art-styles.md`: the index of all 60 styles, with a finder table and one line each. Shortlist there, then read only the cards you need in `styles-indian.md`, `styles-japanese.md`, `styles-thai.md`, `styles-web.md` or `styles-movements.md`. Each group file starts with its cultural rules.
- `references/kits.md`: ready buttons, cards, fields, tables, charts and still patterns for fourteen styles, and how to build a kit for the other forty-six.
- `references/motion-components.md`: cards to throw, dials, stamps, fog to wipe, clay to push. For pages where the movement is the product.
- `references/motion-3d.md`: a tray to turn, a lid to open, a machine to pull apart, a die to throw, built with three.js. For when that product is a real object with depth.
- `references/palettes.md`: 120 checked palettes, two per style.
- `references/3d-scenes.md`: 20 ready scenes, how to place them, how to write a new one.
- `references/project-ideas.md`: worked ideas for real projects, and pairings by industry.
- `references/sources.md`: where the rules come from.

Run these, do not retype them:

| Script | Use |
|---|---|
| `scripts/remix.py "Project" --style kolam` | Makes a library style this project's own |
| `scripts/check_palette.py DESIGN.md` | Every palette, after every change |
| `scripts/inline_scene.py lotusPond --into page.html` | Engine and one scene inside a single HTML file. `--kit clay --motion` for the kit and the motion parts, `--motion3d` for the 3D motion parts |
| `scripts/shoot.mjs page.html` | Screenshots, and the faults a machine can measure |

Copy `assets/bg3d/` (3D backgrounds), `assets/kits/` (components), `assets/motion/` (gestures and springs) and `assets/motion3d/` (3D objects people move) into the project as files.

## Rules that hold at every step

1. **One bold thing.** Either the background, the type or the layout carries the drama. The other two stay calm. Three loud things cancel out.
2. **The art must mean something.** Tie it to what the product does. A kolam line that closes when a form is complete is design. A kolam pasted behind a form is wallpaper.
3. **The style goes into the parts.** Swapping only the background and the colours gives sixty versions of one page. Buttons, cards, tables and charts must change shape too.
4. **Never ship a library style unchanged.** Change the object, the layout and one colour. Otherwise the next person who picks kolam gets the same page.
5. **People come to do a task.** On forms, tables, checkout and dashboards the art moves to the edges, headers and empty states.
6. **Text never sits on moving art.** Keep a quiet zone.
7. **Credit living traditions.** Warli, Gond, Madhubani, sashiko, Thai lacquer and mural painting and others belong to communities who still practise them. Name the tradition in the footer or about page. Keep deities, Buddha images, sacred yantras, and royal or imperial symbols out of buttons and decoration.

## Avoid the generated look

These are fine when the brief calls for them and weak as a reflex: purple-to-blue gradients on white; near-black with one neon accent; cream paper with a serif headline and terracotta buttons; glass cards floating on blurry blobs; a particle network or slow globe behind the hero; three identical icon cards in a row; a small all-caps label above every heading; one word of the headline in a different colour; every section fading up on scroll; eight equal bento tiles, each an icon and two lines; soft aurora blobs drifting behind everything.
