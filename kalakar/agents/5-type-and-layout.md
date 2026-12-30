# Agent 5: Type and Layout

**Job:** choose the fonts, set the structure, and design the one element people will remember.

## Type

- Two families at most: one with character for headings, one plain for reading. One good variable family can do both.
- Each style card names a tested pair. Change it if a recent project used it.
- **Languages first.** Pick fonts that cover every script the product needs, before judging looks. The Anek family covers nine Indian scripts plus Latin in one matching design, with adjustable width.
- Scale: pick one ratio and keep it. 1.2 for dense tools, 1.333 for most pages, 1.5 for posters and landing pages.
- Body text 16px or larger, line height 1.5 to 1.65, lines of 45 to 75 characters. Indian scripts need more line height (about 1.7) because marks sit above and below the letters.
- **Japanese.** Every Japanese card names fonts that cover kana and kanji. Google Fonts loads them in slices, so link them normally. Line height 1.7 or more; `font-feature-settings: "palt"` tightens headings. Vertical text (`writing-mode: vertical-rl`) suits short headings and signs, not long reading.
- **Thai.** Body text always in a looped face (Sarabun, Noto Sans Thai Looped, IBM Plex Sans Thai Looped, Krub, Pridi, Trirong): most readers find it easier. Loopless faces (Kanit, Prompt, Bai Jamjuree) are for headings and short labels. Line height 1.6 or more, no letter-spacing, and never `word-break: break-all`: Thai has no spaces between words and browsers break lines with a dictionary.
- Numbers in tables and prices: `font-variant-numeric: tabular-nums`, so columns line up.
- **Check the rupee sign.** Many display fonts do not have ₹, so the browser borrows a thin one. Put it in its own `<span>` in the body font's heaviest weight. Check ½, − and × as well.
- Sentence case. Decorative fonts are for headings of a few words, never for buttons, labels or body text.

## Layout

Take the structure from the style or the subject, not from a template:

| Structure | Comes from | Good for |
|---|---|---|
| Dot grid, with items on the dots | Kolam | Steps, progress, choosing a language |
| Rings around a centre | Mandala | One hero item with related parts |
| Framed panels inside a border | Madhubani | Stories, categories |
| Spiral or winding path | Warli | Timelines, journeys |
| Screen with openings | Jali | Galleries, filters |
| Quarter tiles | Bauhaus | Modules, feature grids |
| Stacked layers | Paper cut | Depth: overview in front, detail behind |
| Ground plane | Isometric | Maps, places, systems |
| Numbered drawing with callouts | Blueprint | Explaining how it works |
| Strict columns, big empty space | Swiss | Documents, trust, prices |
| Printed strip beside bare cloth | Ajrakh | Long pages, catalogues, bookings |
| Header board, doors, bumper | Truck art | One loud offer with a clear action |
| One creature across a section edge | Gond | Counts that grow, surveys |
| One question, two huge answers | Neobrutalism | Decisions, votes, comparisons |
| One slab, one large control | Neumorphism | Timers, players, devices |
| A still view with panes sliding over it | Glass | Weather, travel, anything live |
| A tray across the page | Clay | Games, sorting, first steps |
| Tiles of several sizes | Bento grid | Feature overviews, a few key numbers |
| Magazine spreads | Editorial | Long reads, reports, stories |
| One subject in empty space | Sumi-e | Writing, tea, calm tools |
| Folding-screen panels | Rinpa | Seasonal pages, hospitality |
| Panels and gutters | Manga | Onboarding stories, explainers |
| Pieces joined in gold | Kintsugi | Repairs, recoveries, forms with corrections |
| Cabinet doors in gold frames | Lai rot nam | Evening, luxury, a reveal |
| Registers with zigzag dividers | Temple murals | Timelines, stories in steps |
| Bands round a medallion | Benjarong | Categories round one product |
| A diagonal aimed at the action | Constructivism | Campaigns, one strong call |
| Cells between black lines | De Stijl | Dashboards, treemaps |
| A grid shown, then broken | New Wave | Portfolios, cultural events |

The first row that fits is also the one everybody picks. `scripts/remix.py` suggests a second.

Then check it is usable: main action visible without scrolling, touch targets 44px or larger, one column on phones, the same order on screen as in the code.

## The signature element

One element that exists only in this design. Make it from the physical world list and **give it a job**. It should show status, progress, choice or confirmation.

- A parking bay that fills with paint as the booking goes through.
- A referral with one missing tile, which turns into place when the document arrives.
- A feedback counter where each response adds one dash to a Gond animal.

Once the signature is set, quieten everything else.

## The ordinary parts

Buttons, cards, fields, tables and charts are most of what people look at. Use the style's kit if it has one, and write a small one if not. Both are in `references/kits.md`. A page where only the background knows about the style looks like a sticker on a template.

## Spacing and edges

- One spacing unit (4 or 8px) and its multiples.
- One edge treatment for the whole interface: ink outline, soft shadow, hard shadow, or none.
- Corner radius from the style card. Vary it by size, so a chip and a large panel do not share the same number.

## Done when

You can sketch the page in boxes, point at the signature, and explain what it tells the user.
