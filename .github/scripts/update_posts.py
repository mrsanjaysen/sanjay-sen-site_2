#!/usr/bin/env python3
"""Keep posts.json up to date with every Medium post.

Medium's RSS feed only returns the latest 10 posts. This script reads the feed and
merges it into posts.json, so older posts are never lost. Run daily by
.github/workflows/medium-posts.yml. Exits 0 either way; prints "changed" when the
file was updated.
"""
import html
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime
from pathlib import Path

FEED = "https://medium.com/feed/@sanjaysen"
OUT = Path(__file__).resolve().parents[2] / "posts.json"
NS = {"content": "http://purl.org/rss/1.0/modules/content/", "dc": "http://purl.org/dc/elements/1.1/"}


def text_of(markup):
    t = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", markup, flags=re.S)
    t = re.sub(r"<[^>]+>", " ", t)
    return re.sub(r"\s+", " ", html.unescape(t)).strip()


def first_image(markup):
    for src in re.findall(r'<img[^>]+src="([^"]+)"', markup):
        if "medium.com/_/stat" not in src:
            return html.unescape(src)
    return ""


def post_id(link):
    m = re.search(r"-([0-9a-f]{10,})(?:\?|$)", link)
    return m.group(1) if m else link


def read_feed():
    req = urllib.request.Request(FEED, headers={"User-Agent": "Mozilla/5.0 (portfolio feed sync)"})
    with urllib.request.urlopen(req, timeout=30) as r:
        root = ET.fromstring(r.read())
    posts = []
    for item in root.iter("item"):
        body = item.findtext("content:encoded", default="", namespaces=NS)
        words = len(text_of(body).split())
        link = item.findtext("link", default="").split("?")[0]
        posts.append({
            "id": post_id(link),
            "title": item.findtext("title", default="").strip(),
            "link": link,
            "pubDate": parsedate_to_datetime(item.findtext("pubDate")).strftime("%Y-%m-%d %H:%M:%S"),
            "categories": [c.text for c in item.findall("category") if c.text],
            "excerpt": text_of(body)[:260],
            "minutes": max(1, round(words / 230)),
            "thumbnail": first_image(body),
        })
    return posts


def main():
    saved = json.loads(OUT.read_text()) if OUT.exists() else []
    by_id = {p["id"]: p for p in saved}
    try:
        fresh = read_feed()
    except Exception as e:  # network or feed trouble: keep what we have
        print(f"feed unavailable: {e}", file=sys.stderr)
        return
    for p in fresh:
        old = by_id.get(p["id"], {})
        # keep a saved thumbnail if the feed temporarily lacks one
        if not p["thumbnail"] and old.get("thumbnail"):
            p["thumbnail"] = old["thumbnail"]
        by_id[p["id"]] = {**old, **p}
    merged = sorted(by_id.values(), key=lambda p: p["pubDate"], reverse=True)
    new_text = json.dumps(merged, indent=2, ensure_ascii=False) + "\n"
    if not OUT.exists() or OUT.read_text() != new_text:
        OUT.write_text(new_text)
        print("changed")


if __name__ == "__main__":
    main()
