# DESIGN: Paasa

A made-up café of South Asian board games in Koregaon Park, Pune. A paasa is one of the long dice thrown in chaupar. A web search found no board-game café by this name in Pune.

Idea: a table of friends can never agree on what to play. A big die decides. Each face is a kind of game, not a number, and the face that lands names the games on the shelf for it.
Style: Memphis (no kit; the parts below are drawn for this page). Credited in the footer: the Memphis Group, Milan, 1981; pachisi, chaupar, gyan chaupar, pallanguzhi, ali guli mane, aadu puli attam, bagh-chal, carrom, mendikot and ganjifa, played across South Asia.
Signature: a 3D die (motion3d `roll`) with six painted faces: Race, Hunt, Pits, Battle, Flick and Cards. Throw it with the button, a tap or a flick. It hops three times, squashes as it lands, and settles with the chosen face up and upright. The result card under the headline takes the face's colour and lists its games.
Remixed:
- Object: a die and two cowries, not squiggles for their own sake. The confetti is made of three shapes from the games: a cowrie, the cross of a pachisi board, and the snake of gyan chaupar.
- Layout: the remix's "shapes that stack into a tower down the page". Each section sits on a block of a different shape and colour, offset from the one above.
- Colour: Milan party, with the accent turned +20 degrees (#FFC93C becomes #DFD748).
- Seed: 2524.

--bg: #FFEFF5;
--surface: #FFFFFF;
--ink: #1E1B3A;
--primary: #CF1560;
--on-primary: #FFFFFF;
--secondary: #00857A;
--accent: #DFD748;
--state: var(--primary);

Pink (#FF8DB3) is the ground under the die and a confetti colour, never text. Muted text is #4A4566.
The checker's notes, and what the page does about them:
- Surface is close to bg, so every card has a 2px ink border and a hard offset shadow.
- Accent (yellow) is pale on bg, so it is a fill only, always outlined in ink, never text.
- Primary and secondary look alike to colour-blind users. Faces are told apart by their picture and name, never by colour alone.
Fonts:
- Rubik Mono One for headings, upper case. It has no ₹, and no heading has a price.
- Rubik 400/600/800 for everything else. It has ₹.
- No apostrophes in headings: the monospace face spaces them as wide as a letter.
Edges:
- Buttons are a pill on one side and square on the other, with a hard teal shadow that grows on hover.
- Cards have one large round corner and three square ones.
- The die has a thick ink outline, drawn in 3D, so it reads as a Memphis object and not a photo.
Layout:
- Wide screens: headline, then the result card on the left; the die on a striped yellow disc on the right, with the throw button and a one-line status under it.
- Phones: headline, die (320px), button, status, then the card.
- Confetti only in the bands between sections and in small corner shapes. No text sits on it.
- Below: the six kinds of game, the booking form, the visit details, and questions.
Motion: one part, `roll`, with the result chosen first and the tumble scripted to land on it.
- The button, a tap on the die, a flick across it, or Enter on the focused button all throw it. While it rolls the button says so with aria-disabled and ignores presses, and keeps keyboard focus.
- Sideways flicks on the die throw it; vertical swipes still scroll the page.
- Until the first throw, the die makes a small hop every few seconds. The pause button stops this.
- The die leans a little toward the mouse (`tilt`), not on touch.
- With reduced motion, the result shows at once and nothing moves by itself.
- Without WebGL (or while three.js loads), a still drawing of the die is shown, and the button still picks a game.
Real details: ₹120 a person for the first hour and ₹60 for each hour after, marked as examples. "Book a table for race" fills the booking form's game field. The phone check accepts Indian mobiles with or without +91 or 0.
To make it a real café:
- In index.html, edit KINDS (names, games, face colours) and the prices.
- Send the booking somewhere.
- Remove the demo lines.
Never: gambling, betting or money on the throw; text on the 3D die; yellow text on pink; a deity or religious symbol as decoration (gyan chaupar's spiritual squares are not drawn).
Liked:
Disliked:
