#!/usr/bin/env python3
"""
Zero-dependency CLI script to scour public historical APIs for APUSH Unit 5
(Period 5: 1844–1877) primary sources and reference summaries.

Sources queried:
  - Library of Congress JSON API (loc.gov)
  - Wikisource MediaWiki API (en.wikisource.org)
  - Wikipedia MediaWiki API (en.wikipedia.org)

Updates data/scoured-supplement.json while preserving any existing custom
`mcqs` and `dbqs` arrays.
"""

import argparse
import datetime
import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

UNIT5_TOPICS = [
    "Manifest Destiny",
    "Mexican-American War",
    "Compromise of 1850",
    "Fugitive Slave Act of 1850",
    "Kansas-Nebraska Act",
    "Dred Scott v. Sandford",
    "Election of 1860",
    "Emancipation Proclamation",
    "Gettysburg Address",
    "Freedmen's Bureau",
    "Fourteenth Amendment",
    "Compromise of 1877",
]

USER_AGENT = "APUSH-Unit5-StudyHub/1.0 (Educational static site scourer)"


def strip_html(text: str) -> str:
    cleaned = re.sub(r"<[^>]*>", "", text or "")
    return (
        cleaned.replace("&quot;", '"')
        .replace("&amp;", "&")
        .replace("&#039;", "'")
        .replace("&apos;", "'")
        .strip()
    )


def fetch_json(url: str, timeout: int = 10):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def scour_loc(topic: str, limit: int = 3):
    url = (
        "https://www.loc.gov/search/?q="
        + urllib.parse.quote(f"{topic} 1844..1877")
        + f"&fo=json&c={limit}"
    )
    data = fetch_json(url)
    results = []
    for item in data.get("results", [])[:limit]:
        desc = item.get("description", "")
        if isinstance(desc, list):
            desc = desc[0] if desc else ""
        results.append(
            {
                "source": "Library of Congress",
                "topic": topic,
                "title": item.get("title", "Untitled Item"),
                "date": item.get("date", ""),
                "url": item.get("url") or item.get("id") or "https://www.loc.gov/",
                "snippet": str(desc)[:200],
            }
        )
    return results


def scour_wikisource(topic: str, limit: int = 2):
    url = (
        "https://en.wikisource.org/w/api.php?action=query&list=search&srsearch="
        + urllib.parse.quote(topic)
        + f"&srlimit={limit}&format=json"
    )
    data = fetch_json(url)
    results = []
    for item in data.get("query", {}).get("search", [])[:limit]:
        title = item.get("title", "Wikisource Text")
        results.append(
            {
                "source": "Wikisource",
                "topic": topic,
                "title": title,
                "date": "",
                "url": "https://en.wikisource.org/wiki/"
                + urllib.parse.quote(title.replace(" ", "_")),
                "snippet": strip_html(item.get("snippet", ""))[:200],
            }
        )
    return results


def scour_wikipedia(topic: str, limit: int = 2):
    url = (
        "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch="
        + urllib.parse.quote(f"{topic} US history")
        + f"&srlimit={limit}&format=json"
    )
    data = fetch_json(url)
    results = []
    for item in data.get("query", {}).get("search", [])[:limit]:
        title = item.get("title", "Wikipedia Article")
        results.append(
            {
                "source": "Wikipedia",
                "topic": topic,
                "title": title,
                "date": "",
                "url": "https://en.wikipedia.org/wiki/"
                + urllib.parse.quote(title.replace(" ", "_")),
                "snippet": strip_html(item.get("snippet", ""))[:200],
            }
        )
    return results


def main():
    parser = argparse.ArgumentParser(
        description="Scour Library of Congress, Wikisource, and Wikipedia for APUSH Unit 5 (1844–1877) primary sources."
    )
    parser.add_argument(
        "--output",
        default="data/scoured-supplement.json",
        help="Path to the output supplement JSON file (default: data/scoured-supplement.json)",
    )
    parser.add_argument(
        "--topics",
        nargs="+",
        default=UNIT5_TOPICS,
        help="Optional subset of Unit 5 topics to search",
    )
    parser.add_argument(
        "--limit",
        type=int,
        default=2,
        help="Maximum items per source per topic (default: 2)",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Fetch and display summary counts without writing the output JSON file",
    )
    args = parser.parse_args()

    out_path = Path(args.output)
    existing = {"lastScoured": None, "mcqs": [], "dbqs": [], "primarySources": []}
    if out_path.exists():
        try:
            loaded = json.loads(out_path.read_text(encoding="utf-8"))
            if isinstance(loaded, dict):
                existing.update(loaded)
        except json.JSONDecodeError as exc:
            print(f"Warning: could not parse existing {out_path}: {exc}", file=sys.stderr)

    collected = []
    errors = 0

    for topic in args.topics:
        print(f"Scouring topic: {topic}...")
        for fn in (scour_loc, scour_wikisource, scour_wikipedia):
            try:
                items = fn(topic, limit=args.limit)
                collected.extend(items)
            except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
                errors += 1
                print(f"  [{fn.__name__}] skipped ({exc})", file=sys.stderr)

    print(f"Collected {len(collected)} primary/reference source records ({errors} request warnings).")

    if args.dry_run:
        print("Dry run enabled; no file written.")
        return 0

    existing["lastScoured"] = datetime.datetime.now(datetime.timezone.utc).isoformat()
    existing["primarySources"] = collected

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(existing, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Updated {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
