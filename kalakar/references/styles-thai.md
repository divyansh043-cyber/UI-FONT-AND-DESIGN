# Thai styles

6 cards: Lai kranok, Lai rot nam, Benjarong, Temple murals, Thai movie posters, Mudmee. The index and the finder table are in `art-styles.md`; palettes are in `palettes.md`.

- **Sacred images.** Do not use Buddha images, or parts of them, as decoration. Thailand's Ministry of Culture campaigns against it, and taking Buddha images out of the country needs a Fine Arts Department licence. Temple murals often tell the Buddha's lives: borrow their method, and paint your own scenes.
- **Royal symbols.** Do not use royal portraits, royal ciphers or the Garuda emblem. A business may show the Garuda only under a royal warrant.
- **Type.** Every font named here covers Thai. Looped Thai (with small circles at the start of letters) is easier for most readers, so body text is always looped; loopless faces are for headings and short labels. Give Thai a line height of 1.6 or more, because vowels and tone marks stack above and below the letters. Do not add letter-spacing to Thai. Thai puts no spaces between words, and browsers break lines with a dictionary, so never set `word-break: break-all`.
- **Colour.** Each day of the week has a colour: Sunday red, Monday yellow, Tuesday pink, Wednesday green, Thursday orange, Friday blue, Saturday purple. Yellow is tied closely to the monarchy, and red and yellow shirts were opposing political camps from 2006, so never set the two against each other as sides.
- **Words.** Keep Thai text short and have a Thai reader check it.

## Lai kranok
- **Signature:** the kranok, a pointed flame-like motif that grows from a triangle and curls at its tip. It repeats in borders and fills, mirrored left and right, gold on red or black.
- **Layout:** bordered panels. Kranok fill corners and run along edges in mirrored rows. The middle of each panel stays plain for content.
- **Colour:** temple red (cinnabar), gold, and a dark green or black.
- **Edges:** borders of repeated kranok, pointed corners, radius 0.
- **Type:** Srisakdi for headings / Sarabun
- **3D:** `mandalaBloom` with the petals redrawn as kranok flames.
- **Suits:** Thai restaurants, cultural events, tourism, craft shops, festival campaigns.
- **Avoid when:** it would only make a non-Thai product look "exotic".
- **Make it yours:** Thai designers often reduce the kranok to its triangle and curl at small sizes. Do the same, and let the curl point towards the action.
- **Watch:** gold pattern on red is busy. Keep it to borders, and put text on a plain field.

## Lai rot nam
- **Signature:** gold on black lacquer. The artist paints a water-soluble paste over every part that should stay black, lays gold leaf over everything, then washes the piece with water. The paste and the gold on it come away, and the gold design is left. *Rot nam* means "pouring water".
- **Layout:** tall black panels like the doors of a manuscript cabinet, each framed with a gold border, with gold figures standing on the black.
- **Colour:** warm lacquer black, gold, and a lacquer red for inner frames.
- **Edges:** gold border frames with kranok corners, radius 2 to 6px.
- **Type:** Trirong for headings / Noto Sans Thai Looped
- **3D:** none. The kit and the reveal carry it.
- **Kit:** `lai-rot-nam.css`, lacquer panels with gold kranok corners, bordered cards, bars made of gold flames.
- **Suits:** luxury, hotels, spas, museums, tea and gifts, premium Thai food, evening experiences.
- **Avoid when:** the product wants daylight and a casual tone.
- **Make it yours:** reveal gold through an action, as the craft does: something is poured, wiped or swept, and the answer appears.
- **Watch:** gold on black is strong enough for headings, but long body text on black reads better in warm white. Focus rings are gold and 3px, because a dark ring disappears on lacquer.

## Benjarong
- **Signature:** porcelain covered in dense enamel patterns. The name means "five colours", though pieces use from three to eight. Gold outlines are fired on last. The covered jar with a pointed lid is the classic shape.
- **Layout:** stacked bands of pattern around a central medallion, as on the jars. The medallion holds the content.
- **Colour:** one strong ground (green, pink, black, turquoise or yellow) with enamel colours and gold outlines.
- **Edges:** gold outlines 1 to 2px, rounded bands, round medallions.
- **Type:** Fahkwang for headings / Krub
- **3D:** `mandalaBloom` as a medallion, or `blockPrint` printing the bands.
- **Suits:** gifts, ceramics, hotels, tea, weddings, premium Thai food.
- **Avoid when:** the screen needs calm.
- **Make it yours:** choose five colours, and let each band stand for one category of the product.
- **Watch:** many-coloured patterns fight text. Text sits only on plain medallions and panels.

## Temple murals
- **Signature:** flat-colour scenes with no single vanishing point, many small figures, buildings drawn at an angle, and stories separated by zigzag lines called *sinthao*.
- **Layout:** one long wall. Horizontal registers of scenes, divided by zigzag lines, read in order.
- **Colour:** earth red, dark green, white, ochre, gold details. Early Bangkok-period walls often have dark grounds.
- **Edges:** zigzag dividers instead of boxes.
- **Type:** Taviraj for headings / IBM Plex Sans Thai Looped
- **3D:** none.
- **Suits:** storytelling, timelines, museums, education, travel stories, onboarding.
- **Avoid when:** you would be copying scenes of the Buddha's lives. Use the method (flat colour, registers, sinthao) with your own scenes. Murals also show markets, boats and daily life, and those are the right model.
- **Make it yours:** tell the product's story in registers, with a sinthao between each step.
- **Watch:** keep text out of the painted scenes, in plain bands between registers.

## Thai movie posters
- **Signature:** hand-painted cinema posters from the 1960s to the 90s. Painted faces and action scenes in collage, a huge hand-lettered Thai title with shading, saturated paint. Tongdee Panumas and Piak Poster are two of the best known painters.
- **Layout:** big painted faces and scenes overlapping, the title set at an angle, a small block of credits at the bottom.
- **Colour:** saturated paint: red, yellow, a teal sky, deep blue shadows.
- **Edges:** painted, with no outlines. The title has a deep extruded shadow.
- **Type:** Chonburi for titles / Sarabun
- **3D:** none.
- **Suits:** film festivals, cinemas, streaming, events, food stalls, music nights, retro brands.
- **Avoid when:** you would be reusing a real poster. The paintings belong to their artists.
- **Make it yours:** commission a poster painter (some still work), or paint your own characters in the manner.
- **Watch:** a painted title is an image, so the real heading is HTML and the image has alt text.

## Mudmee
- **Signature:** ikat silk from the northeast (Isan). The threads are tied and dyed before weaving, so every motif has soft, feathered edges. Diamonds, zigzags, hooks, birds and snakes' heads.
- **Layout:** horizontal bands of repeated motifs, with a wider band at the hem. Content sits on plain silk.
- **Colour:** lac red, indigo, plant yellow and black. Modern silk adds magenta and emerald.
- **Edges:** stepped motif edges that blur by 1 to 2px, like dye that bled along the thread. Radius 0.
- **Type:** Bai Jamjuree for headings / Pridi
- **3D:** `blockPrint` with the motif swapped for a mudmee diamond.
- **Suits:** fashion, textiles, crafts, community enterprises, hotels, data that arrives in rows.
- **Avoid when:** the product needs sharp precision.
- **Make it yours:** the feathered edge is the signature. Let changes of state bleed in, the way dye spreads along a thread.
- **Watch:** blur motifs only, never text.
