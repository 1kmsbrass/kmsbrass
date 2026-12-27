#!/usr/bin/env python3
"""List page-level TODO and REVIEW items without publishing them."""
from pathlib import Path
import argparse
import re

ROOT = Path(__file__).resolve().parents[1]
GITHUB = "https://github.com/1kmsbrass/kmsbrass/blob/main/"


def front_matter(path):
    text = path.read_text(encoding="utf-8")
    match = re.match(r"^---\s*\n(.*?)\n---\s*(?:\n|$)", text, re.S)
    return match.group(1) if match else ""


def scalar(value):
    value = value.strip()
    if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
        value = value[1:-1]
    return value


def read_list(block, field):
    lines = block.splitlines()
    for index, line in enumerate(lines):
        if re.match(rf"^{re.escape(field)}:\s*(?:#.*)?$", line):
            items = []
            for candidate in lines[index + 1:]:
                if not candidate.strip():
                    continue
                if not candidate.startswith((" ", "\t")):
                    break
                item = re.match(r"^\s+-\s+(.*?)(?:\s+#.*)?$", candidate)
                if item:
                    value = scalar(item.group(1))
                    if value and value != "[]":
                        items.append(value)
            return items
        if re.match(rf"^{re.escape(field)}:\s*\[\s*\]\s*(?:#.*)?$", line):
            return []
    return []


def page_title(block, path):
    match = re.search(r"^title:\s*(.+?)\s*$", block, re.M)
    return scalar(match.group(1)) if match else path.stem.replace("-", " ").title()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", help="Write the report to a Markdown file instead of the terminal")
    args = parser.parse_args()

    pages = []
    for path in sorted(ROOT.glob("content*/**/*.md")):
        block = front_matter(path)
        if not block:
            continue
        todo = read_list(block, "todo")
        review = read_list(block, "review")
        if todo or review:
            rel = path.relative_to(ROOT).as_posix()
            pages.append((page_title(block, path), rel, todo, review))

    lines = ["# Page work list", "", "> Generated from page front matter. Edit the page's `todo` or `review` fields; do not edit this report.", ""]
    total_todo = sum(len(p[2]) for p in pages)
    total_review = sum(len(p[3]) for p in pages)
    lines += [f"**{total_todo} TODO** · **{total_review} REVIEW** · **{len(pages)} pages**", ""]
    if not pages:
        lines += ["Nothing pending. Add `todo` or `review` items to a page's front matter.", ""]
    for title, rel, todo, review in pages:
        lines += [f"## {title}", "", f"[Open page source]({GITHUB}{rel}) · `{rel}`", ""]
        if todo:
            lines += ["**TODO — add later**", ""]
            lines += [f"- [ ] {item}" for item in todo]
            lines.append("")
        if review:
            lines += ["**REVIEW — verify or correct**", ""]
            lines += [f"- [ ] {item}" for item in review]
            lines.append("")

    report = "\n".join(lines).rstrip() + "\n"
    if args.output:
        destination = (ROOT / args.output).resolve()
        if ROOT not in destination.parents:
            raise SystemExit("Output must be inside the repository.")
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(report, encoding="utf-8")
        print(f"Wrote {destination.relative_to(ROOT)}")
    else:
        print(report, end="")


if __name__ == "__main__":
    main()
