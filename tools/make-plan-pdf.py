#!/usr/bin/env python3
"""Render the course plan as HTML or a tagged PDF.

Install 'markdown' for HTML. For PDF, also install 'playwright' and a Chromium
browser (for example with 'python -m playwright install chromium').

    python tools/make-plan-pdf.py /tmp/plan.html
    python tools/make-plan-pdf.py assets/docs/Metal2Humanoid_IAP_2027_Course_Plan.pdf
"""
import shutil
import sys
from pathlib import Path

import markdown


ROOT = Path(__file__).resolve().parents[1]
source = ROOT / "docs" / "course-plan.md"
destination = Path(sys.argv[1]) if len(sys.argv) > 1 else source.with_suffix(".html")
body = markdown.markdown(source.read_text(encoding="utf-8"), extensions=["sane_lists", "tables"])
style = """
@page { size: Letter; margin: .62in .76in .56in; }
* { box-sizing: border-box; }
body { font-family: Arial, Helvetica, sans-serif; color: #202921; font-size: 10.5pt; line-height: 1.42; margin: 0; }
h1, h2, h3 { color: #214f38; line-height: 1.13; break-after: avoid; }
h1 { font-size: 25pt; margin: 0 0 12pt; }
h2 { font-size: 17pt; margin: 16pt 0 8pt; }
h3 { font-size: 12pt; margin: 13pt 0 6pt; }
p { margin: 0 0 8pt; }
ol { margin: 6pt 0 12pt; padding-left: 17pt; }
li { margin-bottom: 4pt; }
table { width: 100%; border-collapse: collapse; margin: 6pt 0 10pt; }
thead { display: table-header-group; }
tr, li { break-inside: avoid; }
th, td { font-size: 10pt; text-align: left; vertical-align: top; padding: 5pt 6pt; border-bottom: .6pt solid #bdc9c0; }
th { background: #e9f0eb; }
th:first-child, td:first-child { width: 24%; }
a { color: #20533b; }
hr { visibility: hidden; margin: 0; height: 0; border: 0; break-after: page; }
hr + h2 { margin-top: 0; }
"""
document = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Metal2Humanoid · MIT IAP 2027 course plan</title>
<style>{style}</style></head><body><main>{body}</main></body></html>
"""
if destination.suffix.lower() == ".pdf":
    from playwright.sync_api import sync_playwright

    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(
            executable_path=shutil.which("chromium") or shutil.which("google-chrome")
        )
        page = browser.new_page()
        page.set_content(document)
        page.pdf(
            path=destination,
            prefer_css_page_size=True,
            print_background=True,
            tagged=True,
            outline=True,
        )
        browser.close()
else:
    destination.write_text(document, encoding="utf-8")
print(destination)
