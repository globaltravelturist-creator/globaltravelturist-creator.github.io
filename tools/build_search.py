"""Rebuild with python3 tools/build_search.py after article or sitemap edits.
Run python3 tools/build_search.py --check to catch a stale index. No dependencies.
"""

import argparse
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "search/articles.json"
HOST = "globaltravelturist-creator.github.io"

# Keep Latin place searches working without indexing English filenames.
# Match only text in the article's own heading, summary or location line.
PLACES = {
    "Brazil": ("ब्राज़ील", "ブラジル", "브라질", "巴西"),
    "Goiânia": ("गोइआनिया", "ゴイアニア", "고이아니아", "戈亚尼亚", "戈亞尼亞"),
    "Goiás": ("गोइआस", "ゴイアス", "고이아스", "戈亚斯", "戈亞斯"),
    "Fortaleza": ("फ़ोर्टालेज़ा", "フォルタレザ", "포르탈레자", "福塔莱萨", "福塔萊薩"),
    "Hong Kong": ("हॉन्ग कॉन्ग", "香港", "홍콩"),
    "Greece": ("यूनान", "ギリシャ", "그리스", "希腊", "希臘"),
    "Santorini": ("सैंटोरिनी", "サントリーニ", "산토리니", "圣托里尼", "聖托里尼"),
    "Athens": ("एथेंस", "アテネ", "아테네", "雅典"),
    "Piraeus": ("पिराएस", "ピレウス", "피레우스", "比雷埃夫斯"),
    "Portugal": ("पुर्तगाल", "ポルトガル", "포르투갈", "葡萄牙"),
    "Lisbon": ("लिस्बन", "リスボン", "리스본", "里斯本"),
    "Vietnam": ("वियतनाम", "ベトナム", "베트남", "越南"),
    "Da Nang": ("दा नांग", "ダナン", "다낭", "岘港", "峴港"),
}


class Article(HTMLParser):
    """Read the first story heading and kicker, ignoring related story cards."""

    def __init__(self):
        super().__init__()
        self.lang = self.description = ""
        self.heading = []
        self.kicker = []
        self.capture = None

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.lang = a.get("lang", "")
        elif tag == "meta" and a.get("name") == "description":
            self.description = a.get("content", "")
        elif tag == "h1" and not self.heading:
            self.capture = self.heading
        elif tag == "div" and "kicker" in a.get("class", "").split() and not self.kicker:
            self.capture = self.kicker

    def handle_data(self, text):
        if self.capture is not None:
            self.capture.append(text)

    def handle_endtag(self, tag):
        if tag in ("div", "h1"):
            self.capture = None

    def record(self, path):
        title = " ".join("".join(self.heading).split())
        # Keep country, city/route and region (or the fiction genre), omitting dates.
        parts = (s.strip() for s in "".join(self.kicker).split("·"))
        label = " · ".join(s for s in parts if s and not re.search(r"\d{4}", s))
        description = " ".join(self.description.split())
        if not all((self.lang, title, description, label)):
            raise ValueError(f"Missing article metadata in {path}")
        fields = f"{label} {title} {description}"
        aliases = [name for name, forms in PLACES.items() if any(f in fields for f in forms)]
        return dict(url=path, lang=self.lang, title=title, description=description,
                    label=label, aliases=aliases)


def build():
    seen = set()
    for loc in ElementTree.parse(ROOT / "sitemap.xml").findall("./{*}url/{*}loc"):
        url = urlsplit(loc.text)
        path = url.path
        if not re.fullmatch(r"/(?:[\w-]+/)?(?:journal/[\w-]+\.html|posts/[\w-]+/)", path):
            continue
        if url.netloc != HOST or path in seen or path.endswith("/journal/index.html"):
            continue
        seen.add(path)
        source = ROOT / path.lstrip("/")
        if path.endswith("/"):
            source /= "index.html"
        article = Article()
        article.feed(source.read_text(encoding="utf-8"))
        article.close()
        yield article.record(path)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    records = [json.dumps(row, ensure_ascii=False) for row in build()]
    if not records:
        raise SystemExit("No articles found in sitemap")
    # One record per line keeps regenerated diffs easy to review.
    data = "[\n  " + ",\n  ".join(records) + "\n]\n"
    if args.check:
        if not OUTPUT.exists() or OUTPUT.read_text(encoding="utf-8") != data:
            raise SystemExit("Stale index. Run python3 tools/build_search.py")
    else:
        OUTPUT.write_text(data, encoding="utf-8")
    print(f"{len(records)} articles indexed")
