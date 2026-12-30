#!/usr/bin/env python3
"""Make a library style belong to one project. Same name in, same answer out.

  python remix.py "Project name" --style kolam                     # both palettes of a style
  python remix.py "Project name" --palette "Night pond"            # one palette
  python remix.py "Project name" --palette "Night pond" --take 2   # another answer

Prints a seed for the 3D scene, a layout to try, and seven colours with one of them moved.
The moved palette always passes check_palette.py with no new warnings.
"""
import argparse, hashlib, math, random, sys
from pathlib import Path
import check_palette as cp

PALETTES = Path(__file__).parent.parent / "references" / "palettes.md"

# Layouts that each style can carry. The first is the one everybody reaches for.
LAYOUTS = {
    "kolam": ["items on a dot grid", "one line down the left edge that joins every section", "a kolam split between hero and footer, completed by scrolling", "diamond of dots with the main action in the middle"],
    "madhubani": ["framed panels in a grid", "one tall scroll with a running border on both sides", "a centre panel with smaller story panels around it", "panels that share borders like a comic page"],
    "warli": ["spiral path with stops", "a ground line across the page with scenes standing on it", "a winding river of figures down the page", "a village plan: sections are houses round a courtyard"],
    "gond": ["one creature crossing a section edge", "a tree whose branches hold the sections", "creature in profile filling the left half, content in its belly", "a procession of small animals along the bottom edge"],
    "truck art": ["symmetrical banner with bunting", "the back of a truck: header board, two doors, bumper", "one wheel as a dial with the options round it", "a side panel read left to right like a truck passing"],
    "ajrakh": ["printed field with plain cloth for content", "central medallion and four borders, like a shawl", "a selvedge strip down one side that carries the navigation", "half the page printed, half still bare"],
    "neobrutalism": ["chunky blocks on a strict grid", "one question in the middle, two answers as huge words either side", "a pile of labels thrown on a table, the top one open", "one block so large it runs off two edges"],
    "neumorphism": ["cards in a grid", "one control filling the right half, words on the left", "a long slab with a groove running down it that links the sections", "a panel of switches like the side of a machine"],
    "glass": ["cards over a picture", "a window that stays still while panes slide over it", "one tall pane down the side, the view in the rest", "panes of different thickness stacked like slides"],
    "clay": ["one toy per section", "a tray across the page with everything you can move in it", "a shelf of lumps, and the chosen one comes down to the front", "a figure built up piece by piece as the page goes on"],
    "mandala": ["hero object at the centre, rings around it", "quarter mandala rising from a corner", "half mandala as the horizon line", "rings that open section by section"],
    "jali": ["content in the openings of a screen", "one large window, small ones around it", "a screen that slides aside", "light falling across a plain wall"],
    "paper cut": ["stacked layers, overview in front", "a pop-up book that opens section by section", "a diorama seen through a window", "layers that slide apart sideways as you scroll"],
    "isometric": ["one ground plane as the hero", "a building cut open, a floor per section", "a board game: the path across the board is the journey", "a single object turning to show each side"],
    "blueprint": ["a technical sheet with callouts", "an exploded drawing, one part per section", "a title block that holds the navigation", "plans, sections and elevations on one sheet"],
    "pixel": ["everything on an 8px grid", "a level map: sections are stages", "a character walking along the bottom of the page", "an inventory grid of items"],
    "risograph": ["a poster with one big image", "two inks that overlap more as you scroll", "a zine of folded pages", "a print run: the same page in different ink pairs"],
    "ukiyo-e": ["strong foreground, flat layers, tall empty areas", "a series of prints along a journey", "a tall pillar print, one strip per section", "a fan-shaped frame round the main picture"],
    "bauhaus": ["modular tiles with diagonals", "one circle, one square, one triangle, each a section", "a timetable grid", "a big numeral per section"],
    "memphis": ["a tidy grid with shapes breaking its edges", "a party table seen from above", "shapes that stack into a tower down the page", "a confetti field with content cards pinned on it"],
    "swiss": ["columns, left aligned, off-centre balance", "one huge number with the rest small", "a timetable", "a strict grid with one element breaking it"],
    "art deco": ["symmetrical, tall, framed", "a lift lobby: floors are sections", "a sunburst behind the main action", "a theatre programme with stepped frames"],
    # Web
    "bento grid": ["one big tile, a few wide and tall, the rest small", "a tray that fills tile by tile as the page scrolls", "one tile opens to fill the tray, the others shrink to a strip", "tiles sized by how often each feature is used"],
    "frutiger aero": ["rounded panels over a sky and horizon", "a bubble per section, rising up the page", "the page as a window onto a landscape that changes with the time of day", "one glossy button big enough to be the hero"],
    "y2k chrome": ["one chrome object in the middle, stickers around it", "a media player: screen on top, controls below", "a sticker sheet: every section is a die-cut sticker", "a spinning disc whose tracks are the sections"],
    "kinetic type": ["one word per screen, full width", "a sentence that builds word by word as you scroll", "a ticker of words between every section", "one word that stretches across the page as the user scrolls"],
    "scrapbook collage": ["pieces pinned at small angles on a hidden grid", "a notebook spread: left page photos, right page notes", "an envelope of items that spill out one per section", "a wall of tickets and receipts in time order"],
    "hypercolor": ["full-bleed colour blocks, a new pair per section", "a split screen where each half is a different loud colour", "one giant shape that changes colour at each section", "colour bands that get narrower down the page"],
    "retro-futurism": ["horizon with a grid floor, panels like old windows", "a 1995 desktop: icons and windows are the sections", "a boot screen that loads into the page", "a cockpit: readouts round the edge, view in the middle"],
    "skeuomorphic": ["the front panel of a device", "a desk seen from above, each object a section", "a drawer of real objects that pull out", "one object close up, its parts labelled"],
    "editorial": ["magazine spreads with asymmetric columns", "a cover, then a contents page, then stories", "one long read with pull quotes in the margin", "a newspaper front page: lead story, sidebars, briefs"],
    "raw web": ["one column of plain text and lists", "a table of contents that is the whole page", "a long single page with a fixed monospace index", "a plain list of links, each opening in place"],
    # Japanese
    "sumi-e": ["one subject off centre, wide empty space", "a vertical scroll read from top to bottom", "a single stroke that crosses every section", "text in a narrow vertical column beside a large blank"],
    "rinpa": ["folding-screen panels with one motif across the seams", "a single gold panel per section, like screens set side by side", "a motif that grows from the bottom edge of the page", "two screens facing each other: before and after"],
    "wagara": ["patterned bands with plain panels", "a kimono shape: pattern at the hem, plain above", "a sample book: each section a swatch with its meaning", "one pattern whose density changes with progress"],
    "kintsugi": ["shards that fit into a whole", "one broken bowl, mended step by step down the page", "a shelf of mended pieces, each a story", "a crack that runs through the page and turns gold as you go"],
    "superflat": ["an all-over pattern with one flat hero character", "a crowd of small faces that react to the pointer", "a flat landscape seen face on, everything at one depth", "a grid of characters with one missing"],
    "japanese modernism": ["central geometry on a clear grid", "one red circle that moves to each section", "a pictogram per section on a strict grid", "a poster series: each section a separate poster"],
    "manga": ["a page of panels", "one panel per screen, read in order", "a splash page with insets", "a four-panel strip: setup, build, turn, result"],
    "sashiko": ["stitched dividers and patched cards", "a hitomezashi grid that fills with the user's data", "patches sewn onto a long cloth, one per section", "a single line of stitches that runs the whole page"],
    "showa retro": ["menu boards and ticket cards", "a coffee shop counter: menu above, items below", "a matchbox collection, one box per section", "a shop sign with vertical text down the side"],
    # Thai
    "lai kranok": ["bordered panels with kranok corners", "one gilded doorway that opens into the page", "mirrored kranok rows that frame each section", "a central panel with flames reaching in from all sides"],
    "lai rot nam": ["tall lacquer doors with gold frames", "a cabinet: two doors that open onto the content", "gold revealed section by section, as if washed", "one black panel with gold figures along its foot"],
    "benjarong": ["stacked bands round a central medallion", "the shape of a covered jar: lid, shoulder, body, foot", "five bands, one per category", "a set of plates, one per section"],
    "temple murals": ["horizontal registers divided by zigzag lines", "one long wall read left to right", "scenes on different levels joined by a path", "a wall split into bays between window shapes"],
    "thai movie posters": ["painted faces in collage with a big angled title", "a cinema front: posters along a wall", "a double bill: two posters side by side", "the title alone filling the first screen"],
    "mudmee": ["horizontal bands of motifs with a wide hem", "a bolt of cloth unrolling down the page", "a loom: threads first, then the pattern appears", "one band per row of data, like weaving"],
    # Movements
    "arts and crafts": ["framed book pages with wide margins", "a pattern book: one repeat per section", "a garden plan with beds as sections", "a single page with a patterned border that grows as you read"],
    "art nouveau": ["arched frames with growing stems", "one plant that grows down the page and frames each section", "a doorway of ironwork that opens onto the content", "a stained-glass panel whose pieces are the sections"],
    "vienna secession": ["a square module, tall narrow panels", "a checkerboard where squares open to reveal content", "a tall poster format repeated down the page", "everything sized from one square, like a tiled wall"],
    "futurism": ["diagonals with repeated forms", "a sequence of frames, like a long exposure", "type running in several directions round one centre", "a track that the content races along"],
    "dada": ["collage with a readable core", "a page made of cut-out words", "a ransom-note headline, plain text below", "found material scattered round one clear action"],
    "constructivism": ["a strong diagonal axis aimed at the action", "a red wedge that drives into each section", "a poster of overlapping blocks on a slope", "a photomontage with type on the diagonal"],
    "de stijl": ["an asymmetric grid of cells divided by black lines", "a treemap: cell sizes from real data", "one coloured cell that moves to the active section", "a single composition that spans the whole page"],
    "mid-century modern": ["loose asymmetric shapes with space", "a title sequence: cut-paper shapes that become each section", "a room plan with furniture as sections", "one boomerang shape that points to each next step"],
    "pop art": ["one image repeated in colour variants", "a comic page of panels with captions", "a supermarket shelf of repeated products", "one huge close-up with dots"],
    "op art": ["one illusion field as hero, calm content below", "stripes that bend where the content is", "a checkerboard that swells under the pointer", "narrow pattern bands between plain sections"],
    "psychedelic": ["a poster where the type is the shape", "lettering that melts to fill each section", "concentric bands round the main action", "one flowing shape that carries the content inside it"],
    "new wave": ["a Swiss grid shown and then broken", "layered type at angles over textured blocks", "stepped text down the page", "one strict page per section, each breaking one rule"],
    "grunge": ["overlapping columns with cropped huge type", "a photocopied zine: pages taped together", "text running off the page edges", "one torn photo per section with notes over it"],
}
ANY = ["main thing off centre, one third from the left", "one tall column with a wide margin for notes", "hero at the bottom of the first screen, art above it", "two unequal halves that swap sides at each section"]

def moved(p, rng):
    """Turn the hue of one supporting colour, keep its lightness, and keep every check passing."""
    base_fails, base_notes = cp.report(p)
    roles = ["accent", "secondary"]; rng.shuffle(roles)
    turns = [s * d for d in (20, 28, 36, 14, 44, 10) for s in (1, -1)]; rng.shuffle(turns)
    for role in roles:
        L, a, b = cp.oklab([cp.lin(c) for c in cp.rgb(p[role])])
        C, h = math.hypot(a, b), math.atan2(b, a)
        if C < .03: continue  # a grey has no hue to turn
        for t in turns:
            k = h + math.radians(t)
            for keep in (1, .92, .84, .75):
                new = cp.from_oklab((L, C * keep * math.cos(k), C * keep * math.sin(k)), strict=True)
                if not new: continue
                q = {**p, role: new}
                fails, notes = cp.report(q)
                if not fails and len(notes) <= len(base_notes) and cp.seen(new, p[role]) > .04:
                    return q, role, t
    return p, None, 0

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("name"); ap.add_argument("--style"); ap.add_argument("--palette"); ap.add_argument("--take", type=int, default=1)
    o = ap.parse_args()
    if not (o.style or o.palette): sys.exit("Give --style or --palette.")
    want = (o.palette or o.style).lower()
    found = [(n, p) for n, p in cp.load([str(PALETTES)])
             if want == (n.split(": ")[1] if o.palette else n.split(": ")[0]).lower()]
    if not found: sys.exit(f"Nothing called '{want}' in {PALETTES.name}.")
    style = found[0][0].split(": ")[0].lower()
    digest = hashlib.sha256(f"{o.name.strip().lower()}|{style}|{o.take}".encode()).digest()
    rng = random.Random(digest)
    print(f"{o.name}, {style}\n\nseed: {int.from_bytes(digest[:3], 'big') % 9000 + 11}")
    print(f"layout to try: {rng.choice(LAYOUTS.get(style, ANY)[1 if style in LAYOUTS else 0:])}")
    print("object: yours to choose. Take it from the brief's physical world list.\n")
    for name, p in found:
        q, role, turn = moved(p, rng)
        print(f"/* {name}" + (f", {role} turned {turn:+d} degrees (was {p[role]}) */" if role else ", no safe shift found: change a colour by hand */"))
        for r in cp.ROLES: print(f"--{r}: {q[r]};")
        if q.get("state") == "surface": print("--state: var(--surface);")
        for n in cp.report(q)[1]: print("   note:", n)
        print()
