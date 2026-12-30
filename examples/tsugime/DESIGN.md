# DESIGN: Tsugime

A made-up kintsugi repair studio in Pune. "Tsugime" (継ぎ目) is Japanese for "the seam". A web search found no business by this name.

Idea: kintsugi does not hide the break. It mends it with lacquer and then makes the seam the brightest part of the piece. So the page does the same with mistakes: a form error cracks the field, and putting it right fills the crack with gold.
Style: Kintsugi (kit: kintsugi).
Signature: a celadon bowl in four pieces. A stepper walks it through the real steps (look, join with mugi-urushi, fill with sabi-urushi, coat, gold). The pieces close up, the seams turn from black lacquer to red to gold, and the chip in the rim fills. Nothing moves until you press a step.
Remixed: palette "Celadon and gold" with --take 2, so the gold role (secondary) stays put and the accent turns from red to copper. Layout = the card's own "a crack that runs through the page", told as a stepper beside the headline instead of on scroll, so it works with the keyboard and on a phone.

--bg: #E6EEE7;
--surface: #F8FBF7;
--ink: #1D231F;
--primary: #3A2A22;
--on-primary: #FFFFFF;
--secondary: #8F6A12;
--accent: #905230;
--state: var(--surface);

Drawing colours, not used for text: celadon #A7C6B4 / #82A893 / #6F9682, gold leaf #D4AA3C, red undercoat (bengara) #8E3A24.
Fonts: Zen Old Mincho for headings / Zen Kaku Gothic Antique for body. Both cover Latin, kana and kanji, so the Japanese words match the English. palt on Japanese text.
Edges: the kit's uneven pot radii (14px 11px 15px 10px), gold seam dividers, a mended card with a seam in its corner.
Motion: no 3D library and no loop. Pieces slide together over 0.9s, the gold draws along the seams over 1.6s, and one glint runs once. Reduced motion shows every step at once.
Real facts: urushi joins with mugi-urushi (lacquer and flour), fills with sabi-urushi (lacquer and clay powder), cures in a damp cabinet (muro), and is food-safe once cured. Wet urushi can give a rash. Prices and weeks are examples.
Japanese words used: 金継ぎ, 継ぎ目, 見る, 麦漆, 錆漆, 塗り, 金粉. Each is shown with its reading and meaning. Ask a Japanese reader to check them before a real launch.
Never: the imperial chrysanthemum or any real family crest; rising-sun rays; "zen" as a selling word; epoxy or gold paint described as kintsugi.
To make it a real studio: edit STEPS (text, times) and RULES (form messages) in index.html, the price table and the address, then remove the footer note.
Liked:
Disliked:
