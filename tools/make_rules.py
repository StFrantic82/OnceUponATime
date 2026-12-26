# Illustrated rules (FR, EN, IT) -> pnp/once-upon-a-time-rules-xx.pdf ; compressed with qpdf
import os, subprocess, sys
from playwright.sync_api import sync_playwright
R = "/home/claude/OnceUponATime"
V = "-4tags" if "4tags" in sys.argv else ""  # python3 tools/make_rules.py 4tags: the 4 tags version
D = "4tags/" if V else ""
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 900, "height": 1200}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    for l in ("fr", "en", "it"):
        f = f"{R}/pnp/once-upon-a-time{V}-rules-{l}.pdf"
        pg.goto(f"file://{R}/{D}rules.html?lang={l}"); pg.wait_for_function("document.body.dataset.ready==='1'", timeout=60000); pg.wait_for_timeout(400)
        pg.pdf(path=f, print_background=True, prefer_css_page_size=True)
        subprocess.run(["qpdf", "--compress-streams=y", "--object-streams=generate", "--recompress-flate", f, "/tmp/r.pdf"], check=True); os.replace("/tmp/r.pdf", f)
        print(l, "sheets", pg.locator(".sheet").count(), "errors", errs, "overflow", pg.evaluate("document.body.dataset.overflow"), os.path.getsize(f) // 1024, "KB")
