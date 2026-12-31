# Print & Play (French) -> pnp/once-upon-a-time-{P2}print-and-play-fr.pdf . Run tools/make_rules.py first: the French rules are the first pages
import os, subprocess, sys
from playwright.sync_api import sync_playwright
R = "/home/claude/OnceUponATime"; VER = sys.argv[1] if len(sys.argv) > 1 else "3"; P2 = "" if VER == "3" else f"v{VER}-"  # the version: 3 (default, the official one), or 1 or 2, hidden
os.makedirs(f"{R}/pnp", exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 900, "height": 1200}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("requestfailed", lambda r: errs.append(r.url))
    pg.goto(f"file://{R}/print.html?ver={VER}"); pg.wait_for_function("document.body.dataset.ready==='1'", timeout=60000); pg.wait_for_timeout(500)
    pg.pdf(path="/tmp/pnp.pdf", print_background=True, prefer_css_page_size=True)
    print("sheets", pg.locator(".sheet").count(), "errors", errs, "overflow", pg.evaluate("document.body.dataset.overflow"))
    subprocess.run(["qpdf", "--empty", "--pages", f"{R}/pnp/once-upon-a-time-{P2}rules-fr.pdf", "/tmp/pnp.pdf", "--", "--compress-streams=y", "--object-streams=generate", "--recompress-flate", f"{R}/pnp/once-upon-a-time-{P2}print-and-play-fr.pdf"], check=True)
