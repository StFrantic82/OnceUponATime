# Illustrated rules (FR, EN, IT) -> pnp/once-upon-a-time-{P2}rules-xx.pdf ; compressed with qpdf
import os, subprocess, sys
from playwright.sync_api import sync_playwright
R = "/home/claude/OnceUponATime"; VER = sys.argv[1] if len(sys.argv) > 1 else "3"; P2 = "" if VER == "3" else f"v{VER}-"  # the version: 3 (default, the official one), or 1 or 2, hidden
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 900, "height": 1200}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    for l in ("fr", "en", "it"):
        f = f"{R}/pnp/once-upon-a-time-{P2}rules-{l}.pdf"
        pg.goto(f"file://{R}/rules.html?lang={l}&ver={VER}"); pg.wait_for_function("document.body.dataset.ready==='1'", timeout=60000); pg.wait_for_timeout(400)
        pg.pdf(path=f, print_background=True, prefer_css_page_size=True)
        subprocess.run(["qpdf", "--compress-streams=y", "--object-streams=generate", "--recompress-flate", f, "/tmp/r.pdf"], check=True); os.replace("/tmp/r.pdf", f)
        print(l, "sheets", pg.locator(".sheet").count(), "errors", errs, "overflow", pg.evaluate("document.body.dataset.overflow"), os.path.getsize(f) // 1024, "KB")
