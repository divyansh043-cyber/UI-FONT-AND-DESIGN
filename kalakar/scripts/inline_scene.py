#!/usr/bin/env python3
"""Put the engine, one scene and one style kit inside a page that must be a single HTML file.

  python inline_scene.py lotusPond                                       # prints the scene to the screen
  python inline_scene.py lotusPond --into page.html                      # replaces the line  /* SCENE */
  python inline_scene.py lotusPond --kit madhubani --into page.html      # and the line  /* KIT */
  python inline_scene.py lotusPond --kit madhubani --into src.html --out page.html   # keeps src.html editable
  python inline_scene.py --kit clay --motion --into src.html --out page.html         # no 3D: kit, and motion.js at  /* MOTION */
  python inline_scene.py --motion --motion3d --into src.html --out page.html         # 3D parts people move, at  /* MOTION3D */
  python inline_scene.py --list

/* SCENE */ goes inside <script type="module">, under the three import map. /* KIT */ goes inside <style>,
above your own rules. /* MOTION3D */ goes inside <script type="module">, under the same import map: it loads three
itself, so the page keeps working when three cannot load. Opening the page with a double-click then works, which it does not when the scenes
are separate files.
"""
import argparse, re, sys
from pathlib import Path

BG = Path(__file__).parent.parent / "assets" / "bg3d"
KITS = BG.parent / "kits"
MOTION = BG.parent / "motion" / "motion.js"
MOTION3D = BG.parent / "motion3d" / "motion3d.js"
MARK, KIT, MOVE, MOVE3D = "/* SCENE */", "/* KIT */", "/* MOTION */", "/* MOTION3D */"

def blocks(text):
    """Top-level statements of a scene file, as (name, code). Comments stay with what follows them."""
    out, start, body = [], None, text.splitlines(keepends=True)
    buf = []
    for line in body:
        buf.append(line)
        if line.startswith(("}", "const ", "export const ")) and line.rstrip().endswith((";", "}")):
            code = "".join(buf); buf = []
            m = re.search(r"^(?:export )?(?:function|const) (\w+)", code, re.M)
            if m: out.append((m[1], code))
    return out

def build(scene):
    for f in sorted(BG.glob("scenes-*.js")):
        text = f.read_text(encoding="utf-8")
        imports = re.findall(r"^import .*?;\n", text, re.M)
        parts = dict(blocks(re.sub(r"^import .*?;\n", "", text, flags=re.M)))
        if scene not in parts: continue
        need, queue = [], [scene]  # the scene, and any small helper it uses from the same file
        while queue:
            n = queue.pop(); need.insert(0, n)
            queue += [k for k in parts if k not in need + queue and re.search(rf"\b{k}\b", parts[n])]
        code = "".join(parts[n] for n in dict.fromkeys(need))
        extra = "".join(i for i in imports if "engine.js" not in i and re.search(rf"\b{re.search(r'{ (\w+)', i)[1]}\b", code))
        engine = (BG / "engine.js").read_text(encoding="utf-8").replace("export { THREE };\n", "")
        return re.sub(r"^export ", "", extra + engine + "\n" + code, flags=re.M)
    sys.exit(f"No scene called '{scene}'. Try --list.")

def fill(html, mark, code, page):
    if html.count(mark) != 1: sys.exit(f"{page} needs exactly one line that says {mark}")
    return html.replace(mark, code)

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("scene", nargs="?"); ap.add_argument("--kit"); ap.add_argument("--motion", action="store_true"); ap.add_argument("--motion3d", action="store_true"); ap.add_argument("--into"); ap.add_argument("--out")
    ap.add_argument("--list", action="store_true")
    o = ap.parse_args()
    kits = sorted(f.stem for f in KITS.glob("*.css") if f.stem != "base")
    if o.list or not (o.scene or o.kit or o.motion or o.motion3d):
        for f in sorted(BG.glob("scenes-*.js")):
            print(f.name + ":", ", ".join(re.findall(r"^export function (\w+)", f.read_text(encoding="utf-8"), re.M)))
        print("kits:", ", ".join(kits))
        sys.exit()
    if o.kit and o.kit not in kits: sys.exit(f"No kit called '{o.kit}'. There are: {', '.join(kits)}")
    code = build(o.scene) if o.scene else ""
    move = re.sub(r"^export ", "", MOTION.read_text(encoding="utf-8"), flags=re.M) if o.motion else ""
    move3d = re.sub(r"^export ", "", MOTION3D.read_text(encoding="utf-8"), flags=re.M) if o.motion3d else ""
    css = "".join((KITS / f"{n}.css").read_text(encoding="utf-8") for n in ("base", o.kit)) if o.kit else ""
    if not o.into:
        sys.stdout.reconfigure(encoding="utf-8"); print(css + move + move3d + code); sys.exit()
    html = Path(o.into).read_text(encoding="utf-8")
    if o.kit: html = fill(html, KIT, css, o.into)
    if o.motion: html = fill(html, MOVE, move, o.into)
    if o.motion3d: html = fill(html, MOVE3D, move3d, o.into)
    if o.scene: html = fill(html, MARK, code, o.into)
    out = Path(o.out or o.into)
    out.write_text(html, encoding="utf-8", newline="\n")
    print(f"Wrote {out} ({len(html) // 1024} KB) with {' and '.join(filter(None, [o.scene, o.kit and o.kit + ' kit', o.motion and 'motion parts', o.motion3d and '3D motion parts']))}")
