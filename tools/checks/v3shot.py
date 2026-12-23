# V3 cards page: errors, overflowing texts and screenshots. python3 tools/checks/v3shot.py [outdir]
import sys
from playwright.sync_api import sync_playwright
out = sys.argv[1] if len(sys.argv) > 1 else "/tmp"
JS = """()=>{const bad=[];
document.querySelectorAll('.v3-mid').forEach(e=>{if(e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1)bad.push('chapter '+e.innerText.slice(0,40)+' '+e.scrollHeight+'>'+e.clientHeight)});
document.querySelectorAll('.v3-grid .fcard, .v3-grid .writer-card').forEach(e=>{if(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)bad.push(e.className+' '+e.querySelector('.fc-name,.writer-name').innerText)});
document.querySelectorAll('.card-art-missing').forEach(e=>bad.push('art'));
if(document.documentElement.scrollWidth>innerWidth+1)bad.push('page scrolls sideways '+document.documentElement.scrollWidth);
return bad}"""
with sync_playwright() as p:
    b = p.chromium.launch()
    for lang in ("fr", "en", "it"):
        for w in (1280, 390):
            pg = b.new_page(viewport={"width": w, "height": 900})
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("requestfailed", lambda r: errs.append(r.url))
            pg.add_init_script(f"localStorage.setItem('ouat-lang','{lang}')")
            pg.goto("file:///home/claude/OnceUponATime/v3/index.html")
            pg.wait_for_timeout(500)
            print(lang, w, "errors", errs, "overflow", pg.evaluate(JS))
            if lang == "fr" or w == 1280:
                pg.screenshot(path=f"{out}/v3_{lang}_{w}.png", full_page=True)
    b.close()
