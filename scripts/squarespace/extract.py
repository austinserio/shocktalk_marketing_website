"""Parse Squarespace page HTML into sections + Fluid Engine blocks (used by sync.py)."""
import json
import re
import sys
from html import escape
from html.parser import HTMLParser

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}


class Node:
    def __init__(self, tag, attrs, parent):
        self.tag = tag
        self.attrs = dict(attrs)
        self.children = []
        self.parent = parent

    @property
    def cls(self):
        return (self.attrs.get("class") or "").split()

    def iter(self):
        for c in self.children:
            if isinstance(c, Node):
                yield c
                yield from c.iter()

    def find_all(self, pred):
        return [n for n in self.iter() if pred(n)]

    def find(self, pred):
        for n in self.iter():
            if pred(n):
                return n
        return None

    def text(self):
        out = []
        for c in self.children:
            out.append(c if isinstance(c, str) else c.text())
        return "".join(out)


class Builder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node("#root", {}, None)
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        n = Node(tag, attrs, self.cur)
        self.cur.children.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        self.cur.children.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        n = self.cur
        while n is not None and n.tag != tag:
            n = n.parent
        if n is not None and n.parent is not None:
            self.cur = n.parent

    def handle_data(self, data):
        self.cur.children.append(data)


KEEP_ATTR = {"href", "target", "data-indent"}
KEEP_CLS = re.compile(r"^sqsrte-(large|small|scaled)$")


def clean_html(node):
    out = []
    for c in node.children:
        if isinstance(c, str):
            out.append(escape(c, quote=False))
            continue
        if c.tag in ("style", "script"):
            continue
        attrs = []
        cls = [x for x in c.cls if KEEP_CLS.match(x)]
        if cls:
            attrs.append(f'class="{" ".join(cls)}"')
        for k in KEEP_ATTR:
            if k in c.attrs and c.attrs[k] is not None:
                attrs.append(f'{k}="{escape(c.attrs[k])}"')
        m = re.search(r"text-align:\s*(\w+)", c.attrs.get("style") or "")
        if m:
            attrs.append(f'style="text-align:{m.group(1)}"')
        a = (" " + " ".join(attrs)) if attrs else ""
        if c.tag in VOID:
            out.append(f"<{c.tag}{a}>")
        else:
            out.append(f"<{c.tag}{a}>{clean_html(c)}</{c.tag}>")
    return "".join(out).strip()


def block_css(st, bid):
    res = []
    for m in re.finditer(r"\.fe-block-" + re.escape(bid) + r"\s*\{\s*grid-area:\s*([^;]+);\s*z-index:\s*(\d+)", st):
        res.append({"area": m.group(1).strip(), "z": int(m.group(2))})
    for i, m in enumerate(re.finditer(r"\.fe-block-" + re.escape(bid) + r" \.sqs-block\s*\{\s*justify-content:\s*([^;]+);", st)):
        if i < len(res):
            res[i]["jc"] = m.group(1).strip()
    return res


def main(path):
    b = Builder()
    b.feed(open(path, encoding="utf-8").read())
    main_el = b.root.find(lambda n: n.tag == "main")
    sections = []
    for sec in main_el.find_all(lambda n: n.tag == "section" and "page-section" in n.cls):
        S = {"cls": " ".join(sec.cls), "data": {k: v for k, v in sec.attrs.items() if k.startswith("data-")}}
        bgimg = sec.find(lambda n: n.tag == "img" and n.parent and "section-background" in " ".join(n.parent.cls + (n.parent.parent.cls if n.parent.parent else [])))
        vid = sec.find(lambda n: "data-config-url" in n.attrs or "data-config-video" in n.attrs)
        S["bg"] = {
            "img": bgimg.attrs.get("data-src") if bgimg else None,
            "video": (vid.attrs.get("data-config-url") or "native") if vid else None,
            "videoAttrs": {k: (v[:300] if v else v) for k, v in vid.attrs.items() if k.startswith("data-config")} if vid else None,
        }
        fe = sec.find(lambda n: "fluid-engine" in n.cls)
        if fe is not None:
            style = fe.parent.find(lambda n: n.tag == "style")
            st = style.text() if style else ""
            rows = [int(x) for x in re.findall(r"grid-template-rows:\s*repeat\((\d+)", st)]
            F = {"mRows": rows[0] if rows else None, "dRows": rows[1] if len(rows) > 1 else None, "blocks": []}
            for blk in [c for c in fe.children if isinstance(c, Node) and "fe-block" in c.cls]:
                bid = next(c for c in blk.cls if c.startswith("fe-block-"))[9:]
                css = block_css(st, bid)
                sb = blk.find(lambda n: "sqs-block" in n.cls)
                B = {"id": bid, "m": css[0] if css else None, "d": css[1] if len(css) > 1 else None,
                     "type": (sb.attrs.get("data-sqsp-block") or sb.attrs.get("data-definition-name") or "?") if sb else "?"}
                html = blk.find(lambda n: "sqs-html-content" in n.cls)
                if html is not None:
                    B["html"] = clean_html(html)
                img = blk.find(lambda n: n.tag == "img")
                if img is not None:
                    root = blk.find(lambda n: "fluid-image-component-root" in n.cls)
                    B["img"] = {"src": (img.attrs.get("data-src") or img.attrs.get("src") or "").split("?")[0],
                                "alt": img.attrs.get("alt"), "dims": img.attrs.get("data-image-dimensions"),
                                "cls": " ".join(root.cls) if root else "",
                                "overlay": blk.find(lambda n: "fluidImageOverlay" in n.cls) is not None}
                btn = blk.find(lambda n: n.tag == "a" and any("sqs-block-button-element" in c or "sqs-button-element" in c for c in n.cls))
                if btn is not None and html is None:
                    B["button"] = {"text": btn.text().strip(), "href": btn.attrs.get("href"), "cls": " ".join(btn.cls)}
                accs = blk.find_all(lambda n: "accordion-item" in n.cls and n.tag == "li")
                if accs:
                    items = []
                    for a in accs:
                        t = a.find(lambda n: "accordion-item__title" in n.cls)
                        d = a.find(lambda n: "accordion-item__description" in n.cls)
                        items.append({"q": t.text().strip() if t else "", "a": clean_html(d) if d else ""})
                    B["accordion"] = items
                if sb is not None and B["type"] not in ("text", "image", "button", "accordion"):
                    B["attrs"] = {k: (v[:1500] if v else v) for k, v in sb.attrs.items() if k.startswith("data-") and k not in ("data-block-css", "data-block-scripts")}
                    B["text"] = re.sub(r"\s+", " ", blk.text()).strip()[:400]
                F["blocks"].append(B)
            S["fe"] = F
        else:
            S["classicText"] = re.sub(r"\s+", " ", sec.text()).strip()[:400]
        sections.append(S)
    return sections


if __name__ == "__main__":
    out = {}
    for p in sys.argv[2:]:
        out[p.rsplit("/", 1)[-1].replace(".html", "")] = main(p)
    json.dump(out, open(sys.argv[1], "w"), indent=1, ensure_ascii=False)
