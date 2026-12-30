#!/usr/bin/env python3
"""Check UI palettes for contrast, button states, card edges and colour-blind separation.
No dependencies.

  python check_palette.py references/palettes.md        # every palette table in a file
  python check_palette.py DESIGN.md                     # CSS tokens: --bg: #...; --ink: #...;
  python check_palette.py bg=#FFFFFF ink=#111111 primary=#E2001A on-primary=#FFFFFF

Roles: bg surface ink primary on-primary secondary accent
State: hover and pressed mix `primary` towards --state. That is ink unless the file says
       `--state: var(--surface);`. The checker tells you when ink is the wrong choice.
Exit code 1 if any palette fails.
"""
import re, sys

ROLES = ["bg", "surface", "ink", "primary", "on-primary", "secondary", "accent"]
HEX = re.compile(r"#[0-9a-fA-F]{6}\b")
HOVER, PRESS = .88, .76  # share of primary left, same numbers as assets/kits/base.css

def rgb(h): return [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
def lin(c): return c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
def unlin(c): return 12.92 * c if c <= .0031308 else 1.055 * c ** (1 / 2.4) - .055
def lum(h): r, g, b = map(lin, rgb(h)); return .2126 * r + .7152 * g + .0722 * b
def contrast(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + .05) / (y + .05)

def oklab(l):
    r, g, b = l
    L = (.4122214708 * r + .5363325363 * g + .0514459929 * b) ** (1 / 3)
    M = (.2119034982 * r + .6806995451 * g + .1073969566 * b) ** (1 / 3)
    S = (.0883024619 * r + .2817188376 * g + .6299787005 * b) ** (1 / 3)
    return (.2104542553 * L + .7936177850 * M - .0040720468 * S,
            1.9779984951 * L - 2.4285922050 * M + .4505937099 * S,
            .0259040371 * L + .7827717662 * M - .8086757660 * S)

def from_oklab(v, strict=False):
    """OKLab to hex, clamped to what screens can show. strict: None instead of clamping."""
    L, a, b = v
    l, m, s = ((L + .3963377774 * a + .2158037573 * b) ** 3,
               (L - .1055613458 * a - .0638541728 * b) ** 3,
               (L - .0894841775 * a - 1.2914855480 * b) ** 3)
    out = (4.0767416621 * l - 3.3077115913 * m + .2309699292 * s,
           -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s,
           -.0041960863 * l - .7034186147 * m + 1.7076147010 * s)
    if strict and any(c < -.002 or c > 1.002 for c in out): return None
    return "#" + "".join(f"{round(unlin(min(1, max(0, c))) * 255):02X}" for c in out)

def mix(a, b, t):
    """Same result as CSS color-mix(in oklab, a t%, b)."""
    A, B = (oklab([lin(c) for c in rgb(h)]) for h in (a, b))
    return from_oklab([x * t + y * (1 - t) for x, y in zip(A, B)])

# Machado et al. 2009, severity 1.0, applied to linear RGB
CVD = {"deutan": ((.367322, .860646, -.227968), (.280085, .672501, .047413), (-.011820, .042940, .968881)),
       "protan": ((.152286, 1.052583, -.204868), (.114503, .786281, .099216), (-.003882, -.048116, 1.051998))}

def sim(h, kind):
    v = [lin(c) for c in rgb(h)]
    return [min(1, max(0, sum(m * x for m, x in zip(row, v)))) for row in CVD[kind]]

def apart(a, b):
    """Smallest OKLab distance between two colours across deutan and protan vision."""
    return min(sum((x - y) ** 2 for x, y in zip(oklab(sim(a, k)), oklab(sim(b, k)))) ** .5 for k in CVD)

def seen(a, b):
    """OKLab distance for normal vision. Under about .03 a hover change is invisible."""
    return sum((x - y) ** 2 for x, y in zip(*(oklab([lin(c) for c in rgb(h)]) for h in (a, b)))) ** .5

def states(p, role):
    """Worst label contrast over hover and pressed, and how visible the pressed change is."""
    made = [mix(p["primary"], p[role], t) for t in (HOVER, PRESS)]
    return min(contrast(m, p["on-primary"]) for m in made), seen(made[1], p["primary"])

def good_state(p, role):
    worst, change = states(p, role)
    return worst >= 4.5 and change >= .03

def best_state(p):
    """'ink' or 'surface', whichever keeps the label readable and the change visible."""
    return next((r for r in ("ink", "surface") if good_state(p, r)), None)

def report(p):
    """(fails, notes) for one palette."""
    fails, notes = [], []
    def need(label, a, b, n):
        if a in p and b in p and contrast(p[a], p[b]) < n:
            fails.append(f"{label} {contrast(p[a], p[b]):.2f}, needs {n}")
    need("ink on bg", "ink", "bg", 7)
    need("ink on surface", "ink", "surface", 7)
    need("button label on primary", "on-primary", "primary", 4.5)
    for ground in ("bg", "surface"):
        if "ink" in p and "bg" in p and ground in p:
            c = contrast(mix(p["ink"], p["bg"], .72), p[ground])
            if c < 4.5: fails.append(f"muted text (72% ink) on {ground} {c:.2f}, needs 4.5")
    if all(r in p for r in ("primary", "on-primary", "ink", "surface")):
        using, best = p.get("state", "ink"), best_state(p)
        if not good_state(p, using):
            worst, change = states(p, using)
            why = f"label drops to {worst:.2f}, needs 4.5" if worst < 4.5 else "the change cannot be seen"
            fix = f"write `--state: var(--{best});`" if best else "darken or lighten primary"
            (notes if best and "state" not in p else fails).append(f"hover and pressed towards {using}: {why}. Fix: {fix}")
        if contrast(p["primary"], p["surface"]) < 3 and contrast(p["primary"], p["bg"]) >= 3:
            notes.append(f"primary on surface {contrast(p['primary'], p['surface']):.1f}: outline buttons that sit on cards")
    if "bg" in p and "surface" in p and contrast(p["bg"], p["surface"]) < 1.15:
        notes.append(f"surface on bg {contrast(p['bg'], p['surface']):.2f}: cards need a border, outline or shadow")
    for r in ("primary", "secondary", "accent"):
        if r in p and "bg" in p and contrast(p[r], p["bg"]) < 3:
            notes.append(f"{r} on bg {contrast(p[r], p['bg']):.1f}: outline it in ink if it carries meaning")
    for a, b in (("primary", "secondary"), ("primary", "accent"), ("secondary", "accent")):
        if a in p and b in p and apart(p[a], p[b]) < .08:
            notes.append(f"{a}/{b} look alike to colour-blind users: never tell them apart by colour alone")
    return fails, notes

def check(name, p):
    fails, notes = report(p)
    print(f"{'FAIL' if fails else 'ok  '} {name}")
    for f in fails: print("      x", f)
    for n in notes: print("      -", n)
    return not fails

def load(args):
    if "=" in args[0]:
        return [("palette", {k.lower(): v for k, v in (a.split("=", 1) for a in args)})]
    text, out = open(args[0], encoding="utf-8").read(), []
    for line in text.splitlines():
        cells = [c.strip(" `*") for c in line.strip().strip("|").split("|")]
        hexes = [c for c in cells if HEX.fullmatch(c)]
        if line.lstrip().startswith("|") and len(hexes) == len(ROLES):
            out.append((cells[0], dict(zip(ROLES, hexes))))
        elif line.lstrip().startswith("|") and "State surface" in cells[-1]:  # the Care column of palettes.md
            for name, p in out:
                if name.split(": ")[-1] == cells[0]: p["state"] = "surface"
    if not out:
        css = {k: v for k, v in re.findall(r"--([\w-]+)\s*:\s*(#[0-9a-fA-F]{6})\b", text) if k in ROLES}
        state = re.search(r"--state\s*:\s*var\(--(ink|surface)\)", text)
        if state: css["state"] = state[1]
        if css: out.append((args[0], css))
    return out

if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    found = load(sys.argv[1:])
    if not found: sys.exit("No palettes found.")
    ok = [check(*f) for f in found]
    print(f"\n{sum(ok)}/{len(ok)} pass")
    sys.exit(not all(ok))
