# DESIGN: Saat Katori

A made-up refill service for the masala dabba. "Saat katori" is Hindi for seven bowls. A web search found no spice brand or refill service by this name.

Idea: a masala dabba tells you what is running low the moment you open it. The page is that moment: lift the lid, look in, tap the katoris that need filling, and the refill adds itself up.
Style: Mandala (no kit; the parts below are drawn for this page). Credited in the footer: the masala dabba, kept in kitchens all over India, and the mandala's rings round one centre. No yantra or deity mandala is drawn.
Signature: a 3D steel masala dabba (motion3d `hinge`, plus `pickable` katoris) with seven katoris of spice, each shown at its own level. Open the lid, then tap a katori: it heaps to the brim with a marigold ring round it, which is what the refill would bring. Under the horizon, seven spoons fan out like the mandala's reflection, and each fills with its spice's colour when that katori is marked.
Remixed:
- Object: a masala dabba, spoons and spice heaps, not lotus petals for their own sake. The card's "replace petals with the product's object" became the seven spoons, and their number is the number of katoris.
- Layout: the remix's "half mandala as the horizon line". The half mandala rises behind the dabba like the sun, the horizon is a marigold line, and the spoons hang below it.
- Colour: Marigold dusk, with the accent turned +36 degrees (#3FC1B0 becomes #40BBDA).
- Seed: 8467.

--bg: #2A0F3D;
--surface: #3B1A54;
--ink: #FFF3DC;
--primary: #FFB020;
--on-primary: #2A0F3D;
--secondary: #E9578A;
--accent: #40BBDA;
--state: var(--primary);

Muted text is #CDB6DE (7.8:1 on surface). Pink (secondary) is lines, dots and the error bar only, never text: it is 4.2:1 on surface. Accent is the dots on the mandala's outer ring.
The spice colours (haldi #E3A10B, lal mirch #B3261E, dhaniya #A08043, jeera #7D5A35, rai #3B2A22, methi #C58B2B, garam masala #6B3F22) are swatches only, always ringed in ink, and every chip also names the spice and how full it is in words.
Fonts:
- Yatra One for headings. It has ₹.
- Mukta 400/600/800 for everything else. It has ₹.
Edges:
- Buttons and chips are full-round. The main button has a dotted ring inside its edge, like a mandala's outer border.
- Panels have 16px corners and a dotted 1.5px border, because surface is close to bg.
- The refill panel has a solid marigold border and a dotted ring outside it.
- A chip that is marked turns marigold and shows a tick, so it changes shape as well as colour.
Layout:
- Wide screens: headline, then the checkbox list and the running total on the left. The dabba stands on its half mandala on the right, with the spoon fan, the button and a one-line status under it.
- Phones: headline, dabba (330px), spoons, button, status, then the list.
- Below: the seven spices with prices, how a refill works in three drawings, the refill and its form, and questions.
Motion: one part, `hinge`, on the lid, plus taps on the katoris.
- Open the lid with the button, a tap on the lid, or a drag upward on it. Drag down or tap it again to close.
- Tap a katori, or tick it in the list. Both mark the same katori. Ticking one while the dabba is shut opens it first.
- The heap rises on a spring when marked and sinks back to its old level when unmarked.
- One label follows the katori under the pointer or the last one tapped. It shows only when the lid is open.
- On a phone, vertical swipes on the dabba still scroll the page.
- Until the first touch, the lid lifts a little every few seconds. The pause button stops this.
- With reduced motion, the lid and heaps jump to their new places and nothing moves by itself.
- Without WebGL (or while three.js loads), a flat drawing of the open dabba is shown, and the list, the button and the refill all still work.
Real details: each spice is a 100 g packet. Delivery is ₹40, free from ₹250. Prices are marked as examples. The pincode check wants six digits not starting with 0. The phone check accepts Indian mobiles with or without +91 or 0. The fill levels are a demo dabba's, not the visitor's.
To make it a real shop:
- In index.html, edit SPICES (names, uses, colours, levels, prices), SHIP and FREE.
- Send the order somewhere.
- Remove the demo lines.
Never: health or medicinal claims about spices; text on the 3D dabba; pink text on surface; a yantra, deity mandala or religious symbol as decoration.
Liked:
Disliked:
