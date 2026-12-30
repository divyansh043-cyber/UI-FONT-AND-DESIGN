# Kalakar

**A Claude skill that designs UIs that don't look AI-generated.**

Kalakar ("artist" in Hindi) takes a project from brief to a finished, checked interface, using 60 real art styles and design movements instead of the usual template look.

- **60 styles:** Indian (kolam, Madhubani, Warli, Gond, truck art, ajrakh), Japanese (ukiyo-e, sumi-e, kintsugi, manga), Thai (lai rot nam, Benjarong), web (neobrutalism, glass, clay, bento) and art movements (Bauhaus, Art Nouveau, Constructivism, Swiss, pop art)
- **120 colour palettes**, each checked for contrast by a script
- **14 component kits:** buttons, cards, fields, tables and charts in each style
- **Motion parts:** cards to throw, dials, stamps, fog to wipe
- **3D parts (three.js):** objects to turn, lids to open, machines to pull apart, dice to throw
- **20 moving 3D backgrounds**
- **A built-in critic:** screenshots and accessibility checks (contrast, reduced motion, keyboard use)

## Install

**Claude Code:** copy the `kalakar` folder into `~/.claude/skills/`.

**Claude.ai:** upload `kalakar.skill` under Settings > Capabilities > Skills.

Then ask something like: *"Make a landing page for my bakery, something not AI-looking."*

## Examples

`examples/` holds 15 landing pages built with the skill, plus a gallery of all 60 styles. Open `examples/index.html` in a browser. Each page is one HTML file, with a `DESIGN.md` explaining its choices.

## License

MIT
