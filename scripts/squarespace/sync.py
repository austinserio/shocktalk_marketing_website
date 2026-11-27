#!/usr/bin/env python3
"""Sync Fluid Engine page data from the live Squarespace site (shocktalk.io).

    python3 scripts/squarespace/sync.py            # rewrite content/fluid/*.json
    python3 scripts/squarespace/sync.py --check    # exit 1 if the live site drifted
    python3 scripts/squarespace/sync.py --dump /some-page   # print a page's raw extraction

Squarespace embeds every Fluid Engine block's grid placement in the page HTML;
this script pulls those placements plus the block content (rich text, images,
buttons, accordions, marquees, forms) into the JSON that FluidSection renders.

Pages written here are snapshots of the live site. Hand-authored pages (e.g.
app/how-it-works/page.tsx) use the typed builder in lib/fluid.ts instead.
Standard library only.
"""

import argparse
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from extract import main as extract_page  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = ROOT / "content" / "fluid"
SITE = "https://shocktalk.io"

# Live page path -> output JSON name
PAGES = {
    "/pricing": "pricing",
    "/support": "support",
    "/account-deletion": "account-deletion",
    "/informed-consent": "informed-consent",
    "/terms-of-service": "terms-of-service",
}

# Squarespace CDN filename -> file in public/images (download new ones there)
IMAGES = {
    "ios-home.png": "/images/ios-home.png",
    "ios-profile-bio.png": "/images/ios-profile-bio.png",
    "iPhone+17+Pro+(1).png": "/images/iphone17a.png",
    "iPhone+17+Pro.png": "/images/iphone17b.png",
    "ios-support.png": "/images/ios-support.png",
    "IMG_4010.jpg": "/images/team-austin.jpg",
    "ShockTalk+iOS+Preview+1.png": "/images/support-preview.png",
}

MARQUEE_ITEMS = {
    # Squarespace renders marquee text client-side; copy it from the live page.
    "pricing": ["Mental healthcare for Indigenous peoples", "Culture as prevention and treatment"],
}


def override(page, sections):
    """Local adjustments the HTML can't express. Keep this list short and documented."""
    if page == "pricing":
        # Custom-height sections: padding / min-height measured on the live site.
        sections[1].update(padY=0.1, minHeight="1vh")
        sections[2]["padY"] = 0
        sections[3]["padY"] = 0
    if page == "terms-of-service":
        # Jost capitals are ~11% wider than futura-pt's; tighten so the title
        # breaks like live at 1024px.
        html = sections[0]["blocks"][0]["html"]
        sections[0]["blocks"][0]["html"] = html.replace(
            '<h2 style="text-align:center">TERMS OF SERVICE</h2>',
            '<h2 style="text-align:center;--ls:-0.0875">TERMS OF SERVICE</h2>',
        )
    return sections


def fetch(path, cache_dir):
    target = cache_dir / (path.strip("/") or "home")
    target = target.with_suffix(".html")
    req = urllib.request.Request(SITE + path, headers={"User-Agent": "Mozilla/5.0 (site-sync)"})
    with urllib.request.urlopen(req, timeout=30) as res:
        target.write_bytes(res.read())
    return target


def to_sections(page, raw):
    sections = []
    for s in raw:
        fe = s.get("fe")
        if not fe:
            continue
        height = re.search(r"section-height--(\w+)", s["cls"]).group(1)
        blocks = []
        for b in fe["blocks"]:
            out = {
                "m": b["m"]["area"],
                "d": b["d"]["area"],
                "mz": b["m"]["z"],
                "dz": b["d"]["z"],
                "mjc": b["m"].get("jc", "flex-start"),
                "djc": b["d"].get("jc", "flex-start"),
            }
            t = b["type"]
            if b.get("accordion"):
                out.update(kind="accordion", items=b["accordion"])
            elif t == "image":
                name = urllib.parse.unquote(b["img"]["src"].split("/")[-1])
                if name not in IMAGES:
                    raise SystemExit(f"{page}: unmapped image {name} — add it to IMAGES and public/images")
                cls = b["img"]["cls"]
                out.update(
                    kind="image",
                    src=IMAGES[name],
                    alt=b["img"]["alt"] or "",
                    fit="contain" if "container-fit" in cls else "cover",
                    pos=re.search(r"image-position-(\w+)", cls).group(1),
                )
            elif t == "button":
                size = re.search(r"sqs-block-button-element--(\w+)", b["button"]["cls"]).group(1)
                out.update(kind="button", text=b["button"]["text"], href=b["button"]["href"], size=size)
            elif t == "text":
                out.update(kind="text", html=b["html"])
            elif t == "form":
                out.update(kind="form")
            elif t == "shape":
                continue  # decorative shapes on the live site are black on black
            else:
                out.update(kind="marquee", items=MARQUEE_ITEMS.get(page, []))
            blocks.append(out)
        section = {"height": height, "mRows": fe["mRows"], "dRows": fe["dRows"], "blocks": blocks}
        sections.append(section)
    sections = override(page, sections)
    # Stable key order: height, padY, minHeight, rows, blocks
    ordered = []
    for s in sections:
        o = {"height": s["height"]}
        for k in ("padY", "minHeight"):
            if k in s:
                o[k] = s[k]
        o.update({k: v for k, v in s.items() if k not in o})
        ordered.append(o)
    return ordered


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="compare with content/fluid, don't write")
    ap.add_argument("--dump", metavar="PATH", help="print the raw extraction of one live page")
    ap.add_argument("--cache", default=None, help="directory for downloaded HTML (default: temp)")
    args = ap.parse_args()

    import tempfile

    cache = Path(args.cache) if args.cache else Path(tempfile.mkdtemp(prefix="sqs-"))
    cache.mkdir(parents=True, exist_ok=True)

    if args.dump:
        print(json.dumps(extract_page(str(fetch(args.dump, cache))), indent=1, ensure_ascii=False))
        return

    drift = []
    for path, name in PAGES.items():
        sections = to_sections(name, extract_page(str(fetch(path, cache))))
        text = json.dumps(sections, indent=1, ensure_ascii=False)
        dest = OUT_DIR / f"{name}.json"
        if args.check:
            if not dest.exists() or json.loads(dest.read_text()) != sections:
                drift.append(name)
        else:
            dest.write_text(text)
            print(f"wrote {dest.relative_to(ROOT)}")
    if args.check:
        print("in sync" if not drift else f"live site changed: {', '.join(drift)}")
        sys.exit(1 if drift else 0)


if __name__ == "__main__":
    main()
