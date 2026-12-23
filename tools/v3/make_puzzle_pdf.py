# Puzzle version, Print & Play (French) -> pnp/once-upon-a-time-puzzle-print-and-play-fr.pdf ; then: qpdf --recompress-flate --object-streams=generate
import os
from playwright.sync_api import sync_playwright
R = "/home/claude/OnceUponATime"
os.makedirs(f"{R}/pnp", exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 900, "height": 1200}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("requestfailed", lambda r: errs.append(r.url))
    pg.goto(f"file://{R}/puzzle-print.html"); pg.wait_for_function("document.body.dataset.ready==='1'", timeout=60000); pg.wait_for_timeout(500)
    pg.pdf(path=f"{R}/pnp/once-upon-a-time-puzzle-print-and-play-fr.pdf", print_background=True, prefer_css_page_size=True)
    print("sheets", pg.locator(".sheet").count(), "errors", errs, "overflow", pg.evaluate("document.body.dataset.overflow"))
