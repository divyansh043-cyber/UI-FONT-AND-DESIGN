# Japanese styles

10 cards: Ukiyo-e, Sumi-e, Rinpa, Wagara, Kintsugi, Superflat, Japanese modernism, Manga, Sashiko, Showa retro. The index and the finder table are in `art-styles.md`; palettes are in `palettes.md`.

- **Symbols.** Do not use the 16-petal chrysanthemum, which is the imperial seal, or a real family crest (*kamon*) as a logo. The paulownia crest belongs to the government. Avoid the rising-sun rays: many people in Korea and China see them as a symbol of wartime Japan.
- **Type.** Every font named here covers kana and kanji. Google Fonts serves Japanese fonts in slices, so a page loads only the characters it uses. For one heading in a display face, add `&text=` with those characters. Japanese body text wants a line height of 1.7 or more, and `font-feature-settings: "palt"` tightens headings.
- **Direction.** `writing-mode: vertical-rl` suits short headings and signs. Long text on screens stays horizontal.
- **Words.** Write Japanese only when someone who reads it checks the text. Wrong kanji on a page is worse than English.

## Ukiyo-e
- **Signature:** woodblock prints. Flat colour, dark outline, wave patterns, a fading sky.
- **Layout:** strong foreground, flat layers, tall empty areas.
- **Colour:** Prussian blue, washed paper, one warm orange-red.
- **Edges:** thin ink outline, slight wood-grain texture, radius 0.
- **Type:** Shippori Mincho / Zen Kaku Gothic New
- **3D:** `waveScales`, a rolling sea of scales.
- **Suits:** travel, tea and food, weather, water, reading.
- **Avoid when:** there is no link to the subject and it would be a costume.
- **Make it yours:** use the method (flat layers, outline, fade) on local scenery.

## Sumi-e
- **Signature:** black ink on white paper. Tones run from wet black to pale grey, made with water alone. Few strokes, each one final, and a great deal of empty space (*ma*).
- **Layout:** one subject off centre, large empty areas, text in a narrow column. Short headings can run vertically (`writing-mode: vertical-rl`).
- **Colour:** ink black, paper white, greys made from water, and at most one small red seal.
- **Edges:** brush edges (an SVG mask or filter), no boxes. Space separates things, not lines.
- **Type:** Yuji Syuku for headings / Zen Kaku Gothic New
- **3D:** none. Draw strokes in SVG that grow once and then stay, as ink cannot be taken back.
- **Suits:** tea, calligraphy, meditation, writing apps, architecture, premium craft.
- **Avoid when:** the screen is dense, or needs many colours.
- **Make it yours:** decide which single stroke stands for the product. The empty space is part of the content, not left over.
- **Watch:** grey "ink wash" text fails contrast, so body text stays at full ink. A stroke draws once and never loops. The red seal is the only colour: do not add a second.

## Rinpa
- **Signature:** a gold-leaf ground with bold, simplified nature: irises, waves, plum blossom. Decorative and flat. Sōtatsu and Kōrin, 17th and 18th century.
- **Layout:** folding-screen panels. A wide picture split into equal tall panels, with one bold motif crossing the seams.
- **Colour:** gold ground, malachite green, azurite blue, white, black.
- **Edges:** panel seams as thin vertical lines, radius 0. Real gold leaf is laid in squares, so a faint square grid on the gold looks right.
- **Type:** Zen Antique for headings / Zen Kaku Gothic New
- **3D:** `waveScales` in gold and azurite, or none.
- **Suits:** luxury, hotels, sake and tea, galleries, seasonal campaigns, weddings.
- **Avoid when:** the tone is casual or cheap. Gold everywhere stops looking precious.
- **Make it yours:** pick one seasonal plant or wave tied to the product and reduce it to three shapes.
- **Watch:** gold is a ground with dark ink on it, not a text colour on white. A flat gold with a leaf grid looks like leaf; a shiny gradient looks like plastic.

## Wagara
- **Signature:** traditional repeating patterns, each with a meaning: seigaiha (waves: a calm, peaceful life), asanoha (hemp leaf: growing strong and straight, often for children), shippo (linked circles: harmony), yagasuri (arrow feathers: going forward and not coming back, worn by brides), kagome (woven basket: protection).
- **Layout:** patterns fill bands, card backs and section grounds. Content sits on plain panels.
- **Colour:** dye colours on an unbleached ground: indigo, madder red, tea green, persimmon.
- **Edges:** thin borders, radius 4 to 8px, patterns clipped into shapes.
- **Type:** Kaisei Decol for headings / Zen Maru Gothic
- **3D:** `waveScales`, which is already seigaiha.
- **Suits:** kimono and textiles, gifts, travel, food packaging, festivals, children's products.
- **Avoid when:** the pattern's meaning works against the product.
- **Make it yours:** choose the pattern by its meaning and say why on the page. Change the pattern's density to show state.
- **Watch:** patterns behind text must be very faint. Draw them as SVG `<pattern>`s, at 24 to 48px a repeat.

## Kintsugi
- **Signature:** broken pottery mended with lacquer dusted with gold. The repair is shown, not hidden, and becomes part of the object's story.
- **Layout:** a whole made of pieces. Cards are shards that fit together, and the joins are gold.
- **Colour:** a ceramic ground (pale glaze, celadon, or dark raku), lacquer brown-black, one gold.
- **Edges:** uneven crack lines, gold seams 2 to 3px wide, radius 6 to 14px like pottery.
- **Type:** Zen Old Mincho for headings / Zen Kaku Gothic Antique
- **3D:** none. The kit draws the cracks.
- **Kit:** `kintsugi.css`, fields that crack when wrong and mend in gold when fixed, gold repair lines, a bowl for empty states.
- **Suits:** repair services, second-hand shops, recovery and wellbeing, insurance claims, sustainability, any flow where mistakes are common.
- **Avoid when:** the product sells perfection or newness.
- **Make it yours:** gold appears only where something went wrong and was put right, so the gold is a record of the person's own history.
- **Watch:** kintsugi is about acceptance, so an error must not look like a reward. The crack shows the problem; the gold comes only after the fix. Gold is for lines, never for text.

## Superflat
- **Signature:** flat, smooth colour with no shading, outlined cute characters and flowers, dense crowds of repeated faces. Takashi Murakami's 2001 term for art that joins painting, anime and advertising.
- **Layout:** an all-over pattern of small characters, one flat hero character, no depth at all.
- **Colour:** candy brights on white, rainbow flowers, black outlines.
- **Edges:** even outlines, perfect curves, full radius.
- **Type:** M PLUS Rounded 1c, heavy weights for headings / M PLUS 1p
- **3D:** `squiggleParade` with the squiggles redrawn as your own small faces, or none.
- **Suits:** children's products, merchandise, music, games, collectibles, festivals.
- **Avoid when:** the subject is serious.
- **Make it yours:** use the method (flatness, density, cute crowds) on characters you draw. Murakami's smiling flowers and Mr. DOB are his own work and his trademarks: never copy them.
- **Watch:** dense patterns behind text. Content sits on white tiles.

## Japanese modernism
- **Signature:** posters of the 1950s and 60s by Yusaku Kamekura and Ikko Tanaka. Bold geometric shapes, a red circle, photographs on a grid, and the Tokyo 1964 Olympic pictograms, made by a team led by Masaru Katsumie.
- **Layout:** strong central geometry, a clear grid, much white space, small precise type.
- **Colour:** white, black, one red. Sometimes gold.
- **Edges:** none. Shapes meet directly.
- **Type:** Murecho, black weight for headings and regular for body.
- **3D:** `oneOut` with a red slab, or `quarterTurns`.
- **Suits:** sport, transport, public information, design studios, events.
- **Avoid when:** a red circle on white would read as the national flag in a way you did not intend. Never use the rising-sun rays.
- **Make it yours:** design pictograms for the product's actions the 1964 way: one grid, round joints, one line weight.
- **Watch:** pictograms always carry a text label.

## Manga
- **Signature:** panels, speed lines, screentone dots, speech balloons, and sound words drawn as part of the picture. Black and white.
- **Layout:** the page is a grid of panels, and each section is a panel. Japanese manga reads right to left; web pages read left to right, so choose on purpose and make the order clear.
- **Colour:** black, white, the greys of screentone, and one spot colour for emphasis.
- **Edges:** thick black panel borders (3 to 4px), white gutters, jagged balloons for shouting.
- **Type:** RocknRoll One for sound words and headings / Kosugi Maru
- **3D:** none, or `risoDots` in black as screentone.
- **Suits:** onboarding stories, education, games, fan communities, product explainers.
- **Avoid when:** the screen is mostly data.
- **Make it yours:** draw your own characters. Characters from existing manga are under copyright.
- **Watch:** balloon text is real HTML, not part of an image. Speed lines that flash need a still version for reduced motion.

## Sashiko
- **Signature:** white running stitches on indigo cloth in geometric patterns. It began in the Edo period as a way to mend and strengthen work clothes. Moyozashi stitches long lines into patterns; hitomezashi puts one stitch per grid square, and the pattern appears from simple rules.
- **Layout:** stitched lines as borders and dividers, patched cards that overlap a little, like boro cloth.
- **Colour:** indigo ground, cotton white thread, sometimes a red thread.
- **Edges:** dashed lines with round caps (`stroke-dasharray`), radius 4px, patches set slightly off true.
- **Type:** Klee One for headings / Zen Kaku Gothic New
- **3D:** none. SVG dashes carry it.
- **Suits:** repair, craft, slow fashion, denim, outdoor gear, learning progress.
- **Avoid when:** the brand needs gloss.
- **Make it yours:** one stitch for each real thing (a day, a step, a donation). A hitomezashi grid can be drawn from the person's own data: each row and column starts on or off, and the pattern follows.
- **Watch:** 1px stitches disappear. Use 2px or more, and do not use dashes as the only sign of state.

## Showa retro
- **Signature:** everyday Japanese design of the 1950s to 80s: coffee shop menus, enamel signs, cream soda, matchbox labels, round friendly lettering. In the 1980s, City Pop album art: pastel skies and sunsets.
- **Layout:** menu boards, labels, ticket-shaped cards, vertical text on signs.
- **Colour:** cream, faded red, mint, mustard. The City Pop variant: pastel sky and sunset pink.
- **Edges:** rounded rectangles, double borders, worn print texture.
- **Type:** Mochiy Pop One for headings / Zen Maru Gothic. Hachi Maru Pop for handwritten notes, in the round 1980s schoolgirl hand.
- **3D:** none, or `paperLayers` as a pastel City Pop sunset.
- **Suits:** cafés, food, local shops, music, retro games, travel in Japan.
- **Avoid when:** the product is about the future.
- **Make it yours:** design the product as a Showa shop sign or menu: what would its matchbox look like?
- **Watch:** faded colours lower contrast. Keep the texture on decoration, never under text.
