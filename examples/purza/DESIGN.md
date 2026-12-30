# DESIGN: Purza

A made-up online shop for mixer grinder spare parts. "Purza" is Hindi and Urdu for "a part" or "a spare part". A web search found no shop by this name.

Idea: people can't order a part they can't name. So the first screen is the grinder itself, drawn as a blueprint. Pull it apart, tap the piece that broke, and it goes on your parts slip.
Style: Blueprint (no kit; the parts below are drawn for this page). Credited in the footer: the cyanotype, John Herschel's 1842 print process that copied engineering drawings as white lines on blue, and the typeface B612, made by Intactile DESIGN for Airbus cockpit screens.
Signature: a 3D exploded view (motion3d `explode`), drawn as a white wireframe on blue. Eight numbered balloons appear once it is apart, as on a real parts drawing. The picked part turns yellow and the rest fade.
Remixed:
- Object: the product's own parts (lid, jar, gasket, blades, couplers, knob, brushes, feet), not a generic machine.
- Layout: the remix's "a title block that holds the navigation". The drawing's title block is the site header.
- Colour: Cyanotype, with the accent turned +20 degrees (#FFB08F becomes #EABC91).
- Seed: 3547.

--bg: #0A3A8A;
--surface: #0F479F;
--ink: #FFFFFF;
--primary: #FFE15A;
--on-primary: #0A3A8A;
--secondary: #A9CEFF;
--accent: #EABC91;
--state: var(--accent);

Grid paper is --secondary at 6% and 15% over --bg, every 24px and 120px. The 3D fill is #5B93E8 at about 22%: a lighter blue, so the drawing reads as glass, not as solid shapes.
Fonts:
- B612 400/700 for everything you read.
- B612 Mono 400/700 for labels, numbers, prices and the status line.
- Both include ₹ (checked in the font files).
Edges:
- Radius 0 everywhere except the balloons.
- 1px white lines. Every panel is a "sheet" with tick marks past its corners.
- The primary button is a yellow slab. Other buttons are drawn outlines. Wrong form values get a dashed sand border and are struck through.
Layout:
- Wide screens: the head, the part card and the key on the left; the drawing on the right, full height of the first screen.
- Phones: head, drawing, then the card and key. The drawing is 330px tall, so the page can still be scrolled past it.
- The parts list below is the drawing's own table: item, part, what goes wrong, price.
Motion: one part, `explode`, moved by a spring. The camera pulls back as the parts spread, so the whole stack stays in frame.
- Drag up on the drawing (mouse or finger), the button, or the slider. All three do the same thing.
- Tap a part, or use the key, to pick it. Both open the drawing if it is shut.
- Until the first touch, the grinder lifts apart a little every few seconds. The pause button stops this.
- With reduced motion, it jumps open or shut and nothing moves by itself.
- Without WebGL (or while three.js loads), a still front view is shown and every button still works.
- Nothing else on the page moves.
Real details: the slip checks an Indian pincode (6 digits, not starting with 0) and a mobile number (10 digits, starting 6 to 9), and repeats them on the confirmation.
To make it a real shop:
- In index.html, edit ITEMS (names, what goes wrong, prices) and the prices section.
- Send the slip somewhere.
- Remove the demo lines.
Never: a brand name or logo of a real grinder maker; text drawn inside the 3D view; a colour outside blue, white and the one yellow; a fake "fits every model" promise.
Liked:
Disliked:
