# Web styles

19 cards: Neobrutalism, Neumorphism, Glass, Clay, Paper cut, Isometric, Blueprint, Pixel, Risograph, Bento grid, Frutiger Aero, Y2K chrome, Kinetic type, Scrapbook collage, Hypercolor, Retro-futurism, Skeuomorphic, Editorial, Raw web. The index and the finder table are in `art-styles.md`; palettes are in `palettes.md`.

Styles born on screens. Most are common now, so a card's "Make it yours" matters more than its look. Neobrutalism, neumorphism, glass, clay and bento are the most copied looks on the web: offer one only with a reason that belongs to the product.

## Neobrutalism
- **Signature:** thick black outlines, hard shadows with no blur, flat bright blocks.
- **Layout:** chunky blocks on a strict grid, with generous padding (24 to 32px inside blocks).
- **Colour:** at most three bright colours plus black and white. Black text on bright fills.
- **Edges:** 3px ink outline, shadow 5px 5px 0, radius 0 or 10px. Choose one.
- **Type:** Dela Gothic One / Work Sans
- **3D:** `brutalBlocks`, ink-outlined toys that move in snaps. Or no 3D, and let the cards be thrown, stamped and dropped.
- **Kit:** `neobrutal.css`, folded corners, block bars, sliding bolts.
- **Suits:** creator tools, student projects, launches, portfolios, shops with attitude.
- **Avoid when:** the screen is dense and used all day, or trust is fragile.
- **Make it yours:** it is everywhere now, so the objects must be yours. Build the product's things as toys.
- **Watch:** buttons and cards look alike. Only clickable things get the hard shadow, and it collapses when pressed.

## Neumorphism
- **Signature:** one material with everything pressed into it or raised from it, lit by one lamp.
- **Layout:** a single slab. One large control, and very little else.
- **Colour:** a ground with real colour in it, such as plum, plaster or moss. Light and dark shadow are both mixed from that ground. Pale grey is the default everyone has seen.
- **Edges:** shadow only on cards, radius 18 to 28px. Every control also gets a thin rim at 3:1.
- **Type:** Lexend, light for headings
- **3D:** none. The light is the movement: the kit draws every shadow from `--lx` and `--ly`, so moving two numbers turns them all.
- **Kit:** `neumorphic.css`, plus `.raised` and `.pressed` for your own shapes.
- **Suits:** bedside and home devices, music, timers, meditation, remote controls.
- **Avoid when:** there are many controls or long tables, or people will use it in sunlight.
- **Make it yours:** decide where the lamp is and why it moves. Sunset, a torch, the person's own pointer.
- **Watch:** the usual fault is that nobody can find the buttons. A pressed state needs a mark (a small lamp, a word), not only a shadow.

## Glass
- **Signature:** panes in front of a view worth looking at, with a bright top line and a dark lower lip.
- **Layout:** the view stays still and the page slides over it. Leave gaps so the view can be seen.
- **Colour:** taken from the view. Panes are 80% or more solid.
- **Edges:** radius 14 to 24px, light line on top, 3px lip below.
- **Type:** Unbounded / Karla
- **3D:** any scene can be the view, or draw one in SVG that shows live state.
- **Kit:** `glass.css`, liquid bars and a field that cracks when it is wrong.
- **Suits:** weather, air, travel, maps, music, photos, anything with a live picture behind it.
- **Avoid when:** there is nothing behind the glass. Blurred colour blobs are the most copied look on the web.
- **Make it yours:** let something happen to the glass. It fogs, it rains, it gets wiped, it cracks, it frosts.
- **Watch:** check text against the darkest and the lightest thing the view can become, not only the first frame.
- **Liquid glass:** Apple's 2025 material bends the view at a pane's edges like a lens instead of blurring it, and controls shrink or merge as you scroll. On the web an SVG `feDisplacementMap` inside `backdrop-filter: url(#lens)` gives the bend, but in 2025 only Chromium browsers drew it, so the plain pane is always the fallback. Use it on small floating controls (a tab bar, a player), not on panels people read.

## Clay
- **Signature:** soft, rounded, toy-like objects that squash a little.
- **Layout:** big rounded panels, one object per section.
- **Colour:** pale ground, saturated objects, deep tinted ink.
- **Edges:** radius 24 to 32px, soft shadow tinted with the ground colour.
- **Type:** Fredoka / Nunito
- **3D:** `clayToys`. Or no 3D, and let people push real clay about (`motion-components.md`).
- **Kit:** `clay.css`, lumps that squash when pressed, sausage bars, thumb-dent fields.
- **Suits:** children, first-time users, habits, pets, friendly finance.
- **Avoid when:** the audience is expert or the news can be bad.
- **Make it yours:** model the product's actual objects. Plain balls and rings are everyone's clay.

## Paper cut
- **Signature:** layers of cut paper with soft shadows between them.
- **Layout:** stacked layers. Overview in front, detail behind.
- **Colour:** one family of tones from light to dark, plus a contrasting sun or bird.
- **Edges:** soft shadow below only, curved or torn edges, radius 20px.
- **Type:** Grandstander / Nunito Sans
- **3D:** `paperLayers`, hills sliding at different speeds.
- **Suits:** children, learning, stories, wellbeing, climate.
- **Avoid when:** you need sharp precision.
- **Make it yours:** cut the skyline, tools or plants of the product instead of hills.

## Isometric
- **Signature:** a small world seen from above at an angle, with no vanishing point.
- **Layout:** one ground plane as the hero. Things in the world are the menu.
- **Colour:** each object in three flat tones: top, left, right.
- **Edges:** none on objects, light shadow on interface panels, radius 10px.
- **Type:** Overpass, which descends from road-sign lettering.
- **3D:** `isoTown`, cars finding parking bays.
- **Suits:** cities, logistics, property, networks, factories, systems.
- **Avoid when:** the scene would only decorate, since it is a common tech look.
- **Make it yours:** let the world show live state.

## Blueprint
- **Signature:** fine white lines on blue, grid paper, numbered parts, exploded drawings.
- **Layout:** a technical sheet with callouts and a title block.
- **Colour:** one strong blue, white, one highlight for the part that matters.
- **Edges:** 1px lines, tick marks at corners, radius 0.
- **Type:** B612 / B612 Mono, drawn for aircraft cockpit screens.
- **3D:** `blueprintExplode`, a machine that opens and closes.
- **Suits:** engineering, developer tools, "how it works", audits, AI agents that show their reasoning.
- **Avoid when:** the audience feels shut out by technical things.
- **Make it yours:** draw the product's own parts.

## Pixel
- **Signature:** visible square pixels, few colours, low frame rate.
- **Layout:** everything on an 8px grid, with stepped corners.
- **Colour:** a small fixed set, dark or handheld green.
- **Edges:** stepped 4px borders, radius 0.
- **Type:** Pixelify Sans for headings only / Atkinson Hyperlegible
- **3D:** `voxelHills`
- **Suits:** games, streaks and rewards, coding education, retro events.
- **Avoid when:** there is a lot to read.
- **Make it yours:** one small pixel character who reacts to what the user does.

## Risograph
- **Signature:** two or three inks, visible halftone dots, colours printed slightly out of line. A third colour appears where they overlap.
- **Layout:** poster-like, with big type and one large image.
- **Colour:** two inks on white paper. Ink one is also the text colour.
- **Edges:** none. Grain instead of shadow.
- **Type:** Bowlby One / Karla
- **3D:** `risoDots`, two rolling screens of dots.
- **Suits:** magazines, events, music, coffee, campaigns, data stories.
- **Avoid when:** photos of products must be accurate in colour.
- **Make it yours:** print the product's own data as the halftone.

## Bento grid
- **Signature:** a grid of tiles in several sizes, like the boxes of a lunch tray. Each tile holds one idea, and its size shows how much it matters.
- **Layout:** four or six columns. One large tile for the main thing, two or three wide or tall ones, the rest small. Tiles of one size everywhere is a spreadsheet, not bento.
- **Colour:** calm ground, tiles in one surface colour, and one or two tiles filled with primary or accent to lead the eye.
- **Edges:** radius 20 to 28px, gaps 12 to 16px, a 1px hairline or no line. A box inside a tile takes the tile's radius minus its padding.
- **Type:** Schibsted Grotesk / Geist Mono for numbers
- **3D:** none, or any scene inside the one large tile, never behind the whole grid.
- **Kit:** `bento.css`, tile sizes, whole-tile links and corner badges.
- **Suits:** product feature overviews, personal pages, launch pages, dashboards with a few key numbers.
- **Avoid when:** the content is a sequence or a story. Tiles have no reading order.
- **Make it yours:** size each tile by a real measure (how often it is used, how much it earns), and make one tile live: a control, a clock, a real number.
- **Watch:** eight equal tiles, each with an icon and two lines, is the most generated layout of 2024 to 2026. Vary sizes and kinds of content: a number, a photo, a control, a quote. On phones the grid becomes one column, so put tiles in the DOM in reading order.

## Frutiger Aero
- **Signature:** the glossy optimism of about 2004 to 2013. Sky blue, fresh green, water drops, bubbles, aqua buttons with a white shine on the top half, nature and technology shown as friends.
- **Layout:** open and airy. A horizon with sky, rounded panels floating over a nature photo or a drawn landscape.
- **Colour:** sky blue fading to white, grass green, white, aqua accents.
- **Edges:** pill buttons with a gloss highlight on the top half, soft reflections below panels, radius 12px to full.
- **Type:** Varela Round for headings / Source Sans 3, a humanist sans close in spirit to Frutiger.
- **3D:** `clayToys` with glossy colours and the toys swapped for bubbles and drops, or a real photo of local nature.
- **Suits:** weather, water, clean energy, health, and nostalgic products for people who grew up with it. Its revival came with Apple's Liquid Glass in 2025.
- **Avoid when:** the brand must look serious and current. On finance and law the gloss looks dated.
- **Make it yours:** use the local sky and plants, not stock aurora. Put the gloss on the one button that matters.
- **Watch:** white text on sky blue fails contrast. Put dark ink on pale glossy panels, and keep gloss out from under text.

## Y2K chrome
- **Signature:** liquid chrome, metallic lettering, starbursts, iridescent sheen. The future as seen in 1998 to 2004.
- **Layout:** one chrome object or word in the centre, stickers and starbursts around it, panels shaped like old media players.
- **Colour:** silver gradients on black or pale lilac, with one candy colour (hot pink or electric lime).
- **Edges:** bevelled chrome edges, rounded rectangles like a 2001 media player, 2px highlights.
- **Type:** Michroma / Chakra Petch
- **3D:** `clayToys` with silver and lilac colours so the toys read as chrome blobs, or no 3D and one chrome word in SVG.
- **Suits:** music, fashion, nightlife, beauty, youth tech, events.
- **Avoid when:** people must read long text. Chrome lettering cannot carry more than a few words.
- **Make it yours:** cast the product's own object in chrome: the bottle, the ticket, the phone.
- **Watch:** a chrome gradient has no single contrast value. Body text goes on flat panels only, and chrome is for headings and objects.

## Kinetic type
- **Signature:** the letters are the picture, and they move: they stretch, stack, follow the scroll, or change weight and width through variable-font axes.
- **Layout:** full-width type, often one word or phrase per screen, with plain content blocks between.
- **Colour:** two colours, often black and one loud colour, swapping places from section to section.
- **Edges:** none. Type touches the edges of the screen.
- **Type:** Anybody (width 50 to 150 and weight 100 to 900, both animatable) / Instrument Sans
- **3D:** none. The type is the movement.
- **Suits:** launches, events, agencies, music, campaigns, portfolios.
- **Avoid when:** the page is for long reading. Moving words tire people quickly.
- **Make it yours:** let the movement mean something. A word stretches with the distance it describes, or its weight follows a live number.
- **Watch:** never animate body text. Every moving word needs a still, readable state for reduced motion, and screen readers get the plain words once (`aria-label` on the wrapper, the letter spans `aria-hidden`).

## Scrapbook collage
- **Signature:** torn paper, tape, stickers, photos with white borders, handwriting. A little mess, on purpose. The friendly side of anti-design.
- **Layout:** pieces pinned at small angles (-4 to 4 degrees) on a hidden tidy grid. Reading text stays straight.
- **Colour:** paper tones (kraft brown, cream, graph paper) with two or three marker colours.
- **Edges:** torn edges with `clip-path` or a mask, tape strips across corners, a shadow as if the paper is lifting.
- **Type:** Shantell Sans, with its Informality axis high for headings and at 0 for body text. Courier Prime for labels, like a typewriter.
- **3D:** none, or `paperLayers` with the hills redrawn as stacked photos and notes.
- **Suits:** personal pages, travel journals, creator portfolios, community boards, yearbooks, school projects.
- **Avoid when:** trust and precision come first: banking, health, law.
- **Make it yours:** collect real things from the product's world: tickets, receipts, handwritten notes, the team's photos.
- **Watch:** tilt the decorations, not the paragraphs. Keep the focus order in reading order, not in the order the scraps are scattered.

## Hypercolor
- **Signature:** saturated colour next to saturated colour, clashing on purpose, huge shapes and type. Maximalism with no white space.
- **Layout:** full-bleed colour blocks, each section a new pair of colours, giant headings, dense.
- **Colour:** three to five saturated colours side by side. Pair them by contrast, not by harmony.
- **Edges:** none, or very round shapes.
- **Type:** Bagel Fat One / Figtree
- **3D:** `risoDots` or `squiggleParade` in the loudest pair.
- **Suits:** festivals, fashion, food and drink, music, youth brands, campaigns.
- **Avoid when:** colour has to carry meaning, such as status or categories in data.
- **Make it yours:** take each section's colours from something real: the packaging, a fruit, the city's buses.
- **Watch:** neighbouring saturated colours often fail as text pairs (red on blue). Text sits only on pairs the checker has passed, usually ink black or white.

## Retro-futurism
- **Signature:** the future as the 1980s and 90s pictured it. Perspective grid floors, striped sunsets, low-poly CGI, chrome, bevelled software windows, scanlines.
- **Layout:** a horizon line with a grid floor running to it, and interface panels shaped like old operating system windows.
- **Colour:** deep night blue or purple, magenta and cyan, one sunset orange.
- **Edges:** bevelled windows (light inset on top and left, dark on bottom and right), 1px lines, radius 0 to 4px.
- **Type:** Tektur / IBM Plex Mono
- **3D:** `voxelHills` in night colours, or `isoTown` lit like a 1990s game.
- **Suits:** games, music, developer tools, events, AI products that want warmth rather than polish.
- **Avoid when:** it is only nostalgia. The striped synthwave sunset is a cliché on its own.
- **Make it yours:** imagine the product as 1995 software. What was its start-up screen, its manual, its box?
- **Watch:** magenta on purple fails contrast. Keep scanlines away from text, and turn them off for reduced motion.

## Skeuomorphic
- **Signature:** controls that look like real objects: knobs with grip, toggle switches, leather, paper, enamel and metal with real light on them. Cleaner than the 2010 version, but just as physical.
- **Layout:** a device. Controls are laid out like the front of a machine, grouped by job.
- **Colour:** the colours of materials (brushed aluminium, walnut, enamel, paper) plus one indicator light.
- **Edges:** real lighting: gradients from top to bottom, inner shadows, fine texture. Unlike neumorphism, many materials are allowed, each with its own look.
- **Type:** Barlow Condensed for engraved labels / Barlow
- **3D:** none. CSS gradients and shadows carry it.
- **Suits:** music and audio tools, cameras, smart home, games, finance tools that want weight.
- **Avoid when:** there are many controls or dense data.
- **Make it yours:** copy one real object that the users own, not a generic one.
- **Watch:** every control still needs a visible label and focus ring. Texture under text lowers contrast, so labels sit on plain plates.

## Editorial
- **Signature:** magazine layout on the web: big serif headlines, drop caps, pull quotes, columns, photos with captions, fine rules.
- **Layout:** a 12-column grid used asymmetrically. Each story opens differently. Reading text 60 to 75 characters wide.
- **Colour:** paper white or off-white, ink black, one spot colour per section or issue.
- **Edges:** hairline rules, no rounded corners.
- **Type:** Newsreader, using its optical sizes for headlines / Public Sans for captions and labels.
- **3D:** none.
- **Suits:** journalism, blogs, long reads, annual reports, culture, brand stories.
- **Avoid when:** the product is a tool used in short bursts.
- **Make it yours:** design each story's opening spread differently, as a magazine art director would.
- **Watch:** keep the measure. Full-width lines on a 1920px screen are unreadable. Every photo needs a caption and alt text.

## Raw web
- **Signature:** the browser's own defaults, chosen on purpose: system fonts, blue underlined links, default buttons, visible structure, no decoration.
- **Layout:** one column, text first, lists and tables. Sometimes a monospace sidebar.
- **Colour:** white or pale grey, black text, link blue and visited purple.
- **Edges:** 1px solid borders, no radius, no shadow.
- **Type:** no web font: `system-ui` and `ui-monospace`. If one is needed, Tinos (Times metrics) or Cousine (Courier metrics).
- **3D:** none.
- **Suits:** personal sites, developer tools, documentation, indie publications, manifestos.
- **Avoid when:** the audience expects polish: luxury, health, children.
- **Make it yours:** show what only raw HTML can: real speed, the full text on one page, the source.
- **Watch:** this is not neobrutalism. Neobrutalism is designed, with bright blocks and hard shadows; raw web has no styling at all. It still needs focus rings, enough spacing, and links that look like links.
