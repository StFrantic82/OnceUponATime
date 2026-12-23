# Print & Play (French) -> pnp/once-upon-a-time-print-and-play-fr.pdf . Run tools/make_rules.py first: the French rules are the first pages
import os, subprocess
from playwright.sync_api import sync_playwright
R = "/home/claude/OnceUponATime"
os.makedirs(f"{R}/pnp", exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 900, "height": 1200}); errs = []
    pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("requestfailed", lambda r: errs.append(r.url))
    pg.goto(f"file://{R}/print.html"); pg.wait_for_function("document.body.dataset.ready==='1'", timeout=60000); pg.wait_for_timeout(500)
    pg.pdf(path="/tmp/pnp.pdf", print_background=True, prefer_css_page_size=True)
    print("sheets", pg.locator(".sheet").count(), "errors", errs, "overflow", pg.evaluate("document.body.dataset.overflow"))
    subprocess.run(["qpdf", "--empty", "--pages", f"{R}/pnp/once-upon-a-time-rules-fr.pdf", "/tmp/pnp.pdf", "--", "--compress-streams=y", "--object-streams=generate", "--recompress-flate", f"{R}/pnp/once-upon-a-time-print-and-play-fr.pdf"], check=True)
