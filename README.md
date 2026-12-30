# Kalakar

**A Claude skill for designing interfaces that don't look AI-generated.**

Kalakar ("artist" in Hindi) takes a project from a short brief to a finished, checked page. It draws on 60 art styles and design movements, and ties each design to what the product actually does.

[Examples](#examples) · [Install](#install) · [What's inside](#whats-inside) · [How it works](#how-it-works)

## Examples

Fifteen landing pages made with the skill. The products are invented. Click a picture to open its folder: `index.html` is the page, and `DESIGN.md` explains the choices behind it.

### 3D objects you can handle

<table>
<tr>
<td width="50%" valign="top"><a href="examples/purza"><img src="examples/purza/preview.jpg" alt="Purza landing page" width="100%"></a><br><b><a href="examples/purza">Purza</a></b> · Blueprint<br>Mixer grinder spare parts. Pull the grinder apart and tap the part that broke.</td>
<td width="50%" valign="top"><a href="examples/phirki"><img src="examples/phirki/preview.jpg" alt="Phirki landing page" width="100%"></a><br><b><a href="examples/phirki">Phirki</a></b> · Mid-century modern<br>Small-batch pickles. Turn the walnut tray to meet six achaars.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="examples/paasa"><img src="examples/paasa/preview.jpg" alt="Paasa landing page" width="100%"></a><br><b><a href="examples/paasa">Paasa</a></b> · Memphis<br>A board-game café. Throw the die to pick tonight's kind of game.</td>
<td width="50%" valign="top"><a href="examples/saat-katori"><img src="examples/saat-katori/preview.jpg" alt="Saat Katori landing page" width="100%"></a><br><b><a href="examples/saat-katori">Saat Katori</a></b> · Mandala<br>Spice refills. Open the steel masala dabba and tap what is running low.</td>
</tr>
</table>

### Pages you move by hand

<table>
<tr>
<td width="50%" valign="top"><a href="examples/thappa"><img src="examples/thappa/preview.jpg" alt="Thappa landing page" width="100%"></a><br><b><a href="examples/thappa">Thappa</a></b> · Neobrutalism<br>Answer your team's requests by throwing cards: right is yes, left is no.</td>
<td width="50%" valign="top"><a href="examples/dheere"><img src="examples/dheere/preview.jpg" alt="Dheere landing page" width="100%"></a><br><b><a href="examples/dheere">Dheere</a></b> · Neumorphism<br>A bedside dial that turns the lamp and the sound down together.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="examples/dhundh"><img src="examples/dhundh/preview.jpg" alt="Dhundh landing page" width="100%"></a><br><b><a href="examples/dhundh">Dhundh</a></b> · Glassmorphism<br>Wipe the fogged window to find the clearest hours of the day.</td>
<td width="50%" valign="top"><a href="examples/gola"><img src="examples/gola/preview.jpg" alt="Gola landing page" width="100%"></a><br><b><a href="examples/gola">Gola</a></b> · Claymorphism<br>First sums with clay. Push two piles together and they count themselves.</td>
</tr>
</table>

### Art traditions and movements

<table>
<tr>
<td width="50%" valign="top"><a href="examples/neelpath"><img src="examples/neelpath/preview.jpg" alt="Neelpath landing page" width="100%"></a><br><b><a href="examples/neelpath">Neelpath</a></b> · Ajrakh<br>A night train to Bhuj. Choose your berth from a coach map like printed cloth.</td>
<td width="50%" valign="top"><a href="examples/chhatta"><img src="examples/chhatta/preview.jpg" alt="Chhatta landing page" width="100%"></a><br><b><a href="examples/chhatta">Chhatta</a></b> · Madhubani<br>Adopt a beehive that moves with the flowers.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="examples/boriya-bistar"><img src="examples/boriya-bistar/preview.jpg" alt="Boriya Bistar landing page" width="100%"></a><br><b><a href="examples/boriya-bistar">Boriya Bistar</a></b> · Truck art<br>Share a truck when you move home, and pay only for the space you fill.</td>
<td width="50%" valign="top"><a href="examples/tsugime"><img src="examples/tsugime/preview.jpg" alt="Tsugime landing page" width="100%"></a><br><b><a href="examples/tsugime">Tsugime</a></b> · Kintsugi<br>A repair studio. See how a broken bowl is joined and finished in gold.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="examples/baan-rot-nam"><img src="examples/baan-rot-nam/preview.jpg" alt="Baan Rot Nam landing page" width="100%"></a><br><b><a href="examples/baan-rot-nam">Baan Rot Nam</a></b> · Lai rot nam<br>Thai lacquer classes. Wash the gold leaf to find the design.</td>
<td width="50%" valign="top"><a href="examples/pehla-round"><img src="examples/pehla-round/preview.jpg" alt="Pehla Round landing page" width="100%"></a><br><b><a href="examples/pehla-round">Pehla Round</a></b> · Constructivism + manga<br>A beginners' boxing gym. See your first class panel by panel.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="examples/pagdandi"><img src="examples/pagdandi/preview.jpg" alt="Pagdandi landing page" width="100%"></a><br><b><a href="examples/pagdandi">Pagdandi</a></b> · Isometric<br>A hospital where every department has its own coloured line to follow.</td>
</tr>
</table>

There is also a gallery of all 60 styles in [`examples/styles`](examples/styles).

### Open them on your computer

```bash
git clone https://github.com/divyansh043-cyber/UI-FONT-AND-DESIGN.git
cd UI-FONT-AND-DESIGN/examples
python -m http.server 8000
```

Then go to http://localhost:8000. You need to be online, because the fonts and three.js load from the web.

## Install

**Claude Code:** copy the skill into your skills folder, then start a new session.

```bash
git clone https://github.com/divyansh043-cyber/UI-FONT-AND-DESIGN.git
mkdir -p ~/.claude/skills
cp -r UI-FONT-AND-DESIGN/kalakar ~/.claude/skills/
```

**Claude.ai:** download [`kalakar.skill`](kalakar.skill) and upload it in your skills settings.

### Things to ask for

- "Make a landing page for my bakery that doesn't look AI-made."
- "Give my farm dashboard a Warli style."
- "Suggest three design directions for a parking app."
- "Make a tea-box shop where people can open the box in 3D."
- "Review my design."

## What's inside

| | |
|---|---|
| **60 styles** | Indian, Japanese, Thai, web styles, and movements from Arts and Crafts to Grunge |
| **120 colour palettes** | Two per style, each checked for contrast by a script |
| **14 component kits** | Buttons, cards, fields, tables and charts that change shape with the style |
| **Motion parts** | Cards to throw, dials to turn, fog to wipe, clay to push |
| **3D parts** | Objects to turn, open, pull apart, roll, tilt or flip, built with three.js |
| **20 moving 3D backgrounds** | Scenes to place behind a page |
| **Scripts** | Remix a style, check a palette, build a single-file page, take screenshots and find faults |

## How it works

1. **Brief:** find what makes this project different.
2. **Style:** offer three directions that are far apart, and let you choose.
3. **Colour:** build a palette that passes the contrast check.
4. **Motion:** pick one movement with a meaning, or none.
5. **Type and layout:** choose fonts, a grid and one memorable element.
6. **Build:** write `DESIGN.md`, then the code.
7. **Critique:** take screenshots, fix the faults, and ask what you think.

## Credits

Many of these styles are living traditions, including Madhubani, Warli, Gond, ajrakh, sashiko and Thai lacquer. Please credit them by name when you use them. Research links are in [`sources.md`](kalakar/references/sources.md).

## License

[MIT](LICENSE)
