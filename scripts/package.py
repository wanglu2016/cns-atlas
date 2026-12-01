"""Regenerate local assets and the two downloads using only the standard library."""
import json
import re
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "dist"
svg = (SITE / "atlas.svg").read_text()
(SITE / "illustration.js").write_text("window.ATLAS_SVG=" + json.dumps(svg, ensure_ascii=False) + ";\n")

page = (SITE / "index.html").read_text()
page = page.replace('<link rel="stylesheet" href="style.css">', '<style>' + (SITE / "style.css").read_text() + '</style>')
page = re.sub(r'<script src="([a-z]+\.js)"></script>', lambda m: "<script>" + (SITE / m[1]).read_text() + "</script>", page)
page = re.sub(r'<a data-download[^>]*>[^<]+</a>', '', page)
(SITE / "cns-atlas-offline.html").write_text(page)

# Exclude hosting metadata and generated downloads from the source archive.
with zipfile.ZipFile(SITE / "cns-atlas-source.zip", "w", zipfile.ZIP_DEFLATED) as archive:
    inputs = [ROOT / "README.md", ROOT / "index.html", *sorted((ROOT / "scripts").glob("*")), *sorted(SITE.glob("*"))]
    for item in inputs:
        if item.is_file() and not item.name.startswith("cns-atlas-"):
            archive.write(item, Path("cns-atlas") / item.relative_to(ROOT))

