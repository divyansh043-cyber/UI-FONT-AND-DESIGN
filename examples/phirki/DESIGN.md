# DESIGN: Phirki

A made-up small-batch pickle kitchen in Indore. "Phirki" is Hindi for a spinner. A web search found no pickle brand by this name.

Idea: a family table has a turning tray in the middle. Here the tray holds six ceramic barnis, and you turn it until the pickle you want faces you.
Style: Mid-century modern (no kit; the parts below are drawn for this page). Credited in the footer: 1950s and 60s design (walnut, boomerangs, kidney shapes) and Saul Bass's cut-paper film titles, and the barni, the glazed ceramic pickle jar of north Indian kitchens.
Signature: a 3D walnut lazy Susan (motion3d `turntable`) with six barnis in cream and poured brown glaze, each tied with a coloured cloth. The jar facing you lifts a little. The cloth colours are the only way the jars differ, and the same colours mark the list below the tray.
Remixed:
- Object: a pickle tray and barnis, not Eames furniture or atomic starbursts.
- Layout: the remix's "one boomerang shape that points to each next step". A boomerang leads into each section.
- Colour: Walnut and mustard, with the accent turned -20 degrees (#B54E22 becomes #B24C4E).
- Seed: 1464.

--bg: #F3EAD7;
--surface: #FFF8EA;
--ink: #2A1C12;
--primary: #1F6F6B;
--on-primary: #FFFFFF;
--secondary: #A87400;
--accent: #B24C4E;
--state: var(--accent);

Walnut (#5A3A22) is the tiffin panel and the tray. Mustard is a fill only (the chosen jar size, the boomerangs), never text on cream.
Fonts:
- Righteous for headings.
- Kumbh Sans 400/600/800 for everything else.
- Neither has ₹, so Hind 600 is loaded for that one sign only (text=₹), and sits next in the font list.
Edges:
- Kidney cards: 44px and 14px corners, alternating, with a flat 6px "cut paper" shadow.
- The main button is a teal slab with one sharp corner and a hard ink shadow. Other buttons are pills.
- Chips are pills with the jar's cloth colour as a dot.
Layout:
- Wide screens: headline and the jar card on the left; the tray on a cream "sky" blob on the right, with arrows and the list under it.
- Phones: headline, tray (300px tall), arrows, list, then the card.
- The tiffin (order) is a walnut panel. How it is made is three cut-paper pictures.
Motion: one part, `turntable`, with a spring that carries the drag's speed and settles on a jar.
- Drag or swipe sideways on the tray, tap a jar, press the arrows, or use the arrow keys in the list. All of them turn the same tray.
- Vertical swipes on the tray still scroll the page.
- Until the first touch, the tray rocks a little every few seconds. The pause button stops this.
- With reduced motion, the tray jumps to the jar and nothing moves by itself.
- Without WebGL (or while three.js loads), a still picture of three jars is shown, and the list and arrows still work.
Real details: delivery is ₹60, free over ₹999; the total updates as jars are added or taken out. The phone number check accepts Indian mobiles with or without +91 or 0.
To make it a real kitchen:
- In index.html, edit PICKLES (names, notes, heat, cloth colour, prices), SHIP and FREE.
- Send the order somewhere.
- Remove the demo lines.
Never: health claims about pickles; text on the 3D jars; mustard text on cream; a Buddha, deity or religious symbol as decoration.
Liked:
Disliked:
