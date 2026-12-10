"""Small repository sanity check for the static QINGSU site.

Run: python scripts/validate_site.py
It checks duplicate HTML ids, missing local files and the image paths in
data/content.js. It deliberately has no third-party dependencies beyond lxml.
"""

from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path

from lxml import html

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
CONTENT = ROOT / "data" / "content.js"

errors: list[str] = []


def local_path(value: str) -> Path | None:
    value = (value or "").strip()
    if not value or value.startswith(("#", "http://", "https://", "mailto:", "tel:", "data:")):
        return None
    value = value.split("?")[0].split("#")[0]
    return (ROOT / value).resolve()


document = html.fromstring(INDEX.read_text(encoding="utf-8"))

ids = [element.get("id") for element in document.xpath("//*[@id]")]
duplicates = [name for name, count in Counter(ids).items() if count > 1]
if duplicates:
    errors.append(f"duplicate ids: {duplicates}")

for element in document.xpath("//*[@src or @href]"):
    for attr in ("src", "href"):
        value = element.get(attr)
        path = local_path(value or "")
        if path and not path.exists():
            errors.append(f"missing local target: {value}")

raw_content = CONTENT.read_text(encoding="utf-8")
start, end = raw_content.find("{"), raw_content.rfind("}")
content = json.loads(raw_content[start : end + 1])

for key in ("meta", "departments", "calendar", "materials", "inspirations", "brandYears", "footer"):
    if key not in content:
        errors.append(f"content missing key: {key}")

for collection, id_key in (
    ("departments", "id"),
    ("calendar", "id"),
    ("materials", "id"),
    ("inspirations", "id"),
    ("brandYears", "id"),
):
    ids_in_collection = [item.get(id_key) for item in content[collection]]
    dupes = [name for name, count in Counter(ids_in_collection).items() if count > 1]
    if dupes:
        errors.append(f"duplicate content ids in {collection}: {dupes}")

referenced_images = []
for collection in ("departments", "materials", "inspirations", "brandYears"):
    for item in content[collection]:
        image = item.get("image")
        if image:
            referenced_images.append(image)

referenced_images.append(content["meta"].get("heroImage", ""))
for image in referenced_images:
    path = local_path(image)
    if path and not path.exists():
        errors.append(f"missing content image: {image}")

print(f"HTML ids: {len(ids)}")
print(f"Departments: {len(content['departments'])}")
print(f"Calendar events: {len(content['calendar'])}")
print(f"Materials: {len(content['materials'])}")
print(f"Inspirations: {len(content['inspirations'])}")
print(f"Brand years: {len(content['brandYears'])}")
print(f"Referenced images: {len(referenced_images)}")
print(f"Material type count: {len(set(item['type'] for item in content['materials']))}")
print(f"Material years: {sorted(set(str(item['year']) for item in content['materials']))}")

if errors:
    print("\nERRORS")
    for error in errors:
        print(f"- {error}")
    raise SystemExit(1)

print("\nOK - no missing local files, duplicate ids or broken content image paths.")
