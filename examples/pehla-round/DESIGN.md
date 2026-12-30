# DESIGN: Pehla Round

A made-up boxing gym in Aliganj, Lucknow, for people who have never boxed. "Pehla round" is Hindi for "first round". A web search found no gym by this name.

Idea: the first screen is a manga splash page drawn in Constructivist red, black and cream. The red wedge is a jab, the black circle is the coach's pad, and the booking form throws it. Each finished box moves the wedge closer, and booking lands the punch.
Style: Constructivism (kit: constructivism) for colour, type, wedges and the diagonal; manga for panels, gutters, balloons, screentone, focus lines and sound words. Each style does a different job, so they do not fight. Credited in the footer: the wedge after El Lissitzky's 1919 poster, used as a shape only, and the panels after Japanese manga. No Soviet symbols.
Signature: the wedge and the pad. A big "moves to book" number counts down 3, 2, 1 as the name, mobile number and class are filled in, and the wedge moves one step nearer each time. "Book my first round" drives it into the pad: PAK!
A booking with mistakes is a miss: the wedge lunges and falls short, and each wrong value is struck through until you start to fix it.
Remixed:
- Object: a jab and a coach's pad instead of Lissitzky's white circle.
- Layout: the remix's "splash page with insets" (manga) laid out as "overlapping blocks on a slope" (Constructivism), not the card's plain diagonal poster.
- Colour: Red wedge, with the accent turned +14 degrees (#7A1411 becomes #6C2A0C).
- Seed: 3361, for the focus lines.

--bg: #F1E9DA;
--surface: #FBF6EC;
--ink: #121212;
--primary: #C8201E;
--on-primary: #FFFFFF;
--secondary: #2A2A2A;
--accent: #6C2A0C;
--state: var(--ink);

Screentone greys are black dots on cream, so no new colour is added.
Fonts:
- Oswald 600/700 for headings, numerals and sound words.
- Archivo Narrow 400/700 for body text.
- Both include ₹ (checked in the font files).
- Scale 1.5.
Edges:
- Radius 0. Panels have 4px ink borders and cream gutters.
- Story panels lean -6 degrees. The H1 tilts -15 degrees, and the wedge runs at -18 degrees on phones and -20 on wide screens.
Layout:
- Wide screens: the head inset is on the left. The form steps down the slope on the right and overlaps it by 40px.
- The pad sits on the form's left border, level with "Book my first round", so the jab aims at the button.
- Phones: the panels stack (head, form, art strip). The pad sits on the form's bottom-right corner, and the jab and the countdown are in the strip below.
- A "Book my first round" link in the head inset jumps to the form.
- Balloons are hard-edged with wedge tails. There is one jagged balloon, for the shouted question.
Motion: one number, --reach, moved by a spring. It sets where the wedge is, the speed lines (shown only while it moves) and how dark the focus lines are.
- Until the first touch, the wedge feints every few seconds. The pause button stops this.
- The hit uses slam, shake and squash, once.
- With reduced motion, every state appears at once and there are no feints.
- Nothing else on the page moves.
Real details: the next class date is worked out from today's date. The form accepts Indian mobile numbers (10 digits starting 6 to 9, with or without +91 or 0), and the booking ticket repeats what was entered.
To make it a real gym:
- In index.html, edit CLASSES (days, hours) and RULES (form messages), the timetable, the prices and the address.
- Send the form somewhere.
- Remove the demo lines.
Never: the hammer and sickle, the red star or any Soviet symbol; a colour outside red, black and cream; text over the moving wedge; tilted body text; characters from existing manga.
Liked:
Disliked:
