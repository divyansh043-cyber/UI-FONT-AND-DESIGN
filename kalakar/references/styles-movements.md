# Art and design movements

17 cards: Arts and Crafts, Art Nouveau, Vienna Secession, Futurism, Dada, Constructivism, De Stijl, Bauhaus, Art deco, Mid-century modern, Swiss, Pop art, Op art, Psychedelic, New Wave, Memphis, Grunge. The index and the finder table are in `art-styles.md`; palettes are in `palettes.md`.

Movements from 1880 to 2000, in order. Borrow the method, not a famous work. Morris, Mucha, Klimt and Mondrian are now out of copyright in most countries; Warhol, Lichtenstein, Riley, Vasarely and Carson are not. Futurism and Constructivism carry political histories: use their visual ideas, never their symbols.

## Arts and Crafts
- **Signature:** handmade honesty. Dense, flat foliage patterns like William Morris's wallpapers, woodcut borders, plain materials shown as they are. About 1880 to 1920.
- **Layout:** framed book pages with wide margins, large initial letters, patterned endpapers between sections.
- **Colour:** the natural dyes Morris brought back: indigo, madder red, weld yellow, willow green, on undyed linen.
- **Edges:** woodcut borders, square corners.
- **Type:** IM Fell English for headings / EB Garamond
- **3D:** `blockPrint`. Morris printed his wallpapers with carved wooden blocks.
- **Suits:** craft shops, furniture, books, gardening, heritage, slow products.
- **Avoid when:** the product wants to feel quick and technical.
- **Make it yours:** draw one repeating tile from plants that grow where the product is made.
- **Watch:** dense patterns behind text must be very faint, or kept to borders and endpapers.

## Art Nouveau
- **Signature:** whiplash curves, stems and flowers growing into frames, stained-glass outlines, ironwork like Guimard's Paris Métro entrances. About 1890 to 1910.
- **Layout:** arched frames, borders of growing stems, one central panel.
- **Colour:** olive, ochre, dusty rose, teal, cream.
- **Edges:** organic curves, arched tops, flowing outlines of even weight.
- **Type:** Federant for headings / Alegreya
- **3D:** `lotusPond` with lilies or irises in place of lotuses.
- **Suits:** florists, perfume, tea, wine, beauty, theatre, bookshops.
- **Avoid when:** the page must feel fast.
- **Make it yours:** let one plant tied to the product grow along the page and frame each section.
- **Watch:** decorative fonts only at large sizes. Curved frames must not crop text on small screens.

## Vienna Secession
- **Signature:** squares, grids and checkerboards, gold, tall narrow posters, blocky hand lettering. Klimt, Koloman Moser and Josef Hoffmann, from 1897, and the Wiener Werkstätte after them.
- **Layout:** a square module. Tall narrow panels, borders of small squares, everything sized from one square.
- **Colour:** black, white, gold, with one muted green.
- **Edges:** checkerboard borders, square corners.
- **Type:** Poiret One for headings / Questrial
- **3D:** `quarterTurns` in black, white and gold.
- **Suits:** architecture, furniture, galleries, cafés, fashion, design studios.
- **Avoid when:** the product needs warmth or play.
- **Make it yours:** choose the square module from the product (a tile, a pixel, a seat) and size everything from it.
- **Watch:** fine checkerboards shimmer when scrolled. Keep them small and away from text.

## Futurism
- **Signature:** speed, machines, repeated forms that show movement, diagonal lines of force, and "words in freedom": type in many sizes and directions. Italy, from 1909.
- **Layout:** diagonals, overlapping copies of one shape, type running in more than one direction.
- **Colour:** red, black, metallic grey on cream.
- **Edges:** sharp angles and motion trails.
- **Type:** Big Shoulders Display / Red Hat Text
- **3D:** none. Repeat the shape with falling opacity, like a long-exposure photograph.
- **Suits:** sport, transport, delivery, racing, energy.
- **Avoid when:** you would need its ideas, not only its look. Futurism praised war, and several of its members joined Fascism. Borrow the visual method only.
- **Make it yours:** show the product's own speed as a sequence of frames.
- **Watch:** with reduced motion the frames stay still, which still reads as speed.

## Dada
- **Signature:** anti-art. Photomontage, letters cut from different printed sources, nonsense words, collage of found material, like Hannah Höch's work. Zurich, from 1916.
- **Layout:** collage and cut-outs, type of mixed sizes and faces, a deliberate disorder around a readable core.
- **Colour:** newsprint greys, black, one red.
- **Edges:** cut paper edges, overlaps.
- **Type:** mix three in headings (Abril Fatface, Special Elite, Anton) / Libre Franklin
- **3D:** none.
- **Suits:** art, music, zines, protest, experimental events, creative tools.
- **Avoid when:** people need speed or trust.
- **Make it yours:** build the montage from the product's own material and from what its users make.
- **Watch:** it may look random, but the DOM order is the reading order, and it must make sense read aloud.

## Constructivism
- **Signature:** diagonal compositions, red and black, photomontage, bold sans-serif type, geometric blocks, wedges and arrows. El Lissitzky, Rodchenko and Stepanova. Russia, about 1917 to 1935.
- **Layout:** a strong diagonal axis (-15 to -30 degrees), headings running along it, blocks overlapping.
- **Colour:** red, black, cream. Nothing else.
- **Edges:** hard edges, wedges, thick bars, radius 0.
- **Type:** Oswald for headings / Archivo Narrow
- **3D:** none, or `oneOut` with a red slab.
- **Kit:** `constructivism.css`, wedge buttons, angled bars, an error that is struck through.
- **Suits:** campaigns, launches, news, events, fitness, history education, factories.
- **Avoid when:** the Soviet association would hurt. Do not use the hammer and sickle or the red star: Soviet symbols are banned in several countries.
- **Make it yours:** aim the diagonal at the one action that matters, as Lissitzky's red wedge drives into the white circle.
- **Watch:** rotated text is slow to read, so only short headings tilt. Red on black is weak, so text on black is cream.

## De Stijl
- **Signature:** thick black lines on a grid, rectangles of red, blue and yellow among white and grey, only horizontal and vertical lines. Mondrian, van Doesburg and Rietveld, from 1917.
- **Layout:** an asymmetric grid of rectangles divided by thick black lines. Each cell holds one piece of content.
- **Colour:** red, blue, yellow, white, black, grey.
- **Edges:** black lines 6 to 10px between cells, radius 0.
- **Type:** Chivo, 900 for headings
- **3D:** `oneOut` in primaries.
- **Suits:** architecture, furniture, galleries, education, dashboards made of cells.
- **Avoid when:** the brand's colours clash with primaries.
- **Make it yours:** size the cells by data. A treemap with black gaps is De Stijl that tells the truth.
- **Watch:** unlike Bauhaus, there are no circles or triangles. White text on yellow fails, so yellow cells take black text.

## Bauhaus
- **Signature:** circle, square, triangle. Primary colours. Everything on a grid.
- **Layout:** modular tiles, strong diagonals, big numerals.
- **Colour:** red, blue, yellow, black on cool grey-white.
- **Edges:** none. Shapes meet directly. Radius is 0 or a full circle.
- **Type:** Jost
- **3D:** `quarterTurns`, a wall of tiles turning by exact quarters.
- **Suits:** education, modular products, design tools, schedules, museums.
- **Avoid when:** the brand's colours clash with primaries.
- **Make it yours:** give each shape a fixed meaning (circle for person, square for task) and keep to it.

## Art deco
- **Signature:** fans, sunbursts, stepped shapes, fine metallic lines. Glamour of the 1920s and of Mumbai's Marine Drive.
- **Layout:** symmetrical, tall, framed.
- **Colour:** deep green or wine with a soft gold. Use gold for lines and headings, not for large areas.
- **Edges:** thin double lines, stepped corners.
- **Type:** Federo / Josefin Sans
- **3D:** `fanRise`, tiers of gold-lined fans opening like a curtain.
- **Suits:** hotels, jewellery, cinema, events, premium food.
- **Avoid when:** the product should feel approachable or cheap.
- **Make it yours:** build the fan from the product's shape.

## Mid-century modern
- **Signature:** post-war optimism. Boomerangs, starbursts, kidney shapes, warm wood, Eames furniture, and Saul Bass's cut-paper film titles. About 1945 to 1969.
- **Layout:** loose asymmetric groups of shapes, generous space, cut-paper illustrations.
- **Colour:** mustard, teal, burnt orange, olive, warm off-white, walnut brown.
- **Edges:** organic rounded shapes, tapered legs, mixed radii.
- **Type:** Righteous for headings / Kumbh Sans
- **3D:** `paperLayers` as cut paper, the Saul Bass way.
- **Suits:** furniture, property, cafés, travel, cocktails, retro brands.
- **Avoid when:** the brand looks forward, not back.
- **Make it yours:** illustrate the product in cut paper, not with stock atomic starbursts.
- **Watch:** mustard on cream fails as text. Text is walnut or near-black.

## Swiss
- **Signature:** strict grid, one typeface, huge size differences, empty space.
- **Layout:** columns, left-aligned text, off-centre balance.
- **Colour:** white, black, one strong colour.
- **Edges:** none, or a single 1px rule where it separates things.
- **Type:** Archivo, using its width settings for contrast.
- **3D:** none, or `oneOut`, a strict grid where one coloured slab finds its place.
- **Suits:** health, law, finance, documents, serious tools.
- **Avoid when:** there is no strong headline or number to make large. Without that it looks unfinished.
- **Make it yours:** one element breaks the grid, and it is the one that matters.

## Pop art
- **Signature:** Ben-Day dots, thick outlines, comic panels, the same consumer image repeated in different colours, flat bright colour. Warhol and Lichtenstein, about 1955 to 1970.
- **Layout:** a grid of one image repeated in different colours, or comic panels with captions.
- **Colour:** red, yellow, blue, black outlines, skin pink; or flat silkscreen neons.
- **Edges:** thick black outlines, dot fills.
- **Type:** Bangers for headings / Mulish
- **3D:** `risoDots` as Ben-Day dots.
- **Suits:** food and drink, consumer products, events, comics, merchandise, sales.
- **Avoid when:** the subject is serious.
- **Make it yours:** repeat the product's own packshot, one tile per flavour or colour.
- **Watch:** text goes on flat fills, never on dots. Lichtenstein's and Warhol's images are still under copyright.

## Op art
- **Signature:** optical illusions made of pattern. Wavy stripes, swelling checkerboards, black and white at full contrast, movement without anything moving. Vasarely and Bridget Riley; MoMA's "The Responsive Eye", 1965.
- **Layout:** one large illusion field as the hero, calm content below it, narrow pattern bands between sections.
- **Colour:** black and white. Riley's later colour stripes are the gentler choice.
- **Edges:** none. Pattern fields with sharp edges.
- **Type:** Monoton for headings, large only / Albert Sans
- **3D:** none. SVG stripes that bend towards the pointer.
- **Suits:** music, events, fashion, eyewear, galleries.
- **Avoid when:** people will look at it for long. Strong stripe patterns cause discomfort, and in some people headaches or seizures.
- **Make it yours:** let data bend the pattern, with a swelling where the activity is.
- **Watch:** never move high-contrast stripes fast. Keep stripe fields small and away from text, and still for reduced motion.

## Psychedelic
- **Signature:** lettering that melts to fill its shape, colour pairs that vibrate, Art Nouveau curves brought back. San Francisco concert posters, 1966 to 1970: Wes Wilson, Victor Moscoso, Bonnie MacLean. Wilson took his lettering from Vienna Secession posters.
- **Layout:** a poster where the type is the shape. Organic, flowing, dense.
- **Colour:** complementary pairs at equal lightness: red with green, orange with blue, purple with yellow.
- **Edges:** flowing curves.
- **Type:** Shrikhand for headings / Outfit
- **3D:** `mandalaBloom` in a vibrating pair.
- **Suits:** music, festivals, gigs, fashion, art events.
- **Avoid when:** reading matters. The vibrating pairs are unreadable on purpose.
- **Make it yours:** melt only the product's name. Everything else stays plain.
- **Watch:** vibrating pairs have almost no lightness contrast, so they never carry text.

## New Wave
- **Signature:** Swiss rules broken on purpose. Layered type, text in steps, mixed weights inside one word, a grid shown and then broken, blocks of texture. Wolfgang Weingart in Basel and April Greiman in Los Angeles, late 1970s and 80s.
- **Layout:** start from a Swiss grid, then break it. Type layered at angles, texture in blocks.
- **Colour:** black and white with pastel or primary accents.
- **Edges:** rules, dot screens and stripes as texture blocks.
- **Type:** Hanken Grotesk, every weight mixed
- **3D:** none.
- **Suits:** design studios, music, portfolios, cultural events, schools.
- **Avoid when:** the screen is data-heavy, or trust is fragile.
- **Make it yours:** keep a strict Swiss page and break exactly one rule per section.
- **Watch:** layered type still needs one readable layer. The decorative copies are `aria-hidden`.

## Memphis
- **Signature:** squiggles, confetti, checks and odd shapes thrown together on purpose. 1980s Milan.
- **Layout:** tidy content grid with shapes breaking its edges.
- **Colour:** candy brights with a dark navy ink.
- **Edges:** 2px ink outline on some shapes only, mixed radii.
- **Type:** Rubik Mono One / Rubik
- **3D:** `squiggleParade`, squiggles, checks and confetti, each with its own rhythm.
- **Suits:** events, youth, quizzes, music, party and food brands.
- **Avoid when:** users need to concentrate.
- **Make it yours:** draw three squiggles from the product and use only those.

## Grunge
- **Signature:** distressed type, photocopy texture, columns that overlap, text running off the page. David Carson at Ray Gun magazine, 1992 to 1995, once set a dull interview entirely in a symbol font.
- **Layout:** no fixed grid. Text overlaps images, huge type is cropped by the edges.
- **Colour:** dirty black, newsprint, faded photographs, one acid colour.
- **Edges:** rough, torn, photocopied.
- **Type:** Rubik Dirt for headings / Courier Prime
- **3D:** none.
- **Suits:** music, skate and surf, streetwear, zines, festivals.
- **Avoid when:** the body text matters.
- **Make it yours:** distress the product's own photos and scans.
- **Watch:** Carson could make print unreadable; a web page cannot. Body text stays clean HTML. Distress only headings and images, and compress the textures.
