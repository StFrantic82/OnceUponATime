# Online games between tabs (?local transport): random players, a reload in the middle, an absent player.  python3 tools/checks/nettest.py [outdir] [numbers of the tests, or 0123] [simple]
import random, sys, threading, http.server, functools, json
from playwright.sync_api import sync_playwright
VER = "simple" if "simple" in sys.argv else "normal"
out = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1] != "-" else None
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Q, directory="/home/claude/OnceUponATime")); threading.Thread(target=srv.serve_forever, daemon=True).start()
U = f"http://127.0.0.1:{srv.server_port}/"
ST = "()=>{const s=OUATPLAY.state();return {g:!!s.g,over:!!s.over,o:s.ask?Object.keys(s.ask.opts):[],b:s.ask?s.ask.btns.map(x=>String(x[0])):[],ask:!!s.ask,n:s.stepN,me:s.ME,u:s.undo}}"
def act(pg):
    s = pg.evaluate(ST)
    if not s["ask"]: return False
    if s["u"] and random.random() < .1: pg.evaluate("document.querySelector('[data-act=undo1]').click()"); return True
    c = s["o"] + ([f"#{j}" for j in range(len(s["b"]))] if (not s["o"] or random.random() < .3) else [])
    k = random.choice(c); pg.evaluate("s=>{const e=document.querySelector(s);if(e)e.click()}", f'[data-btn="{k[1:]}"]' if k[0] == "#" else f'[data-key="{k}"]'); return True
with sync_playwright() as p:
    b = p.chromium.launch()
    for t, (n, people) in enumerate([(2, 2), (3, 2), (4, 3), (4, 4)]):
        if len(sys.argv) > 2 and str(t) not in sys.argv[2]: continue
        random.seed(t); cx = b.new_context(viewport={"width": 1280, "height": 850}); cx.add_init_script("window.OUATFAST=1;localStorage.setItem('ouat-lang','fr')"); tabs, errs = [], []
        def tab():
            pg = cx.new_page(); pg.on("pageerror", lambda e: errs.append(str(e))); tabs.append(pg); return pg
        h = tab(); h.goto(U + "index.html?local#" + VER); h.fill("#hmName", "Anna"); h.click(f'[data-n="{n}"]'); h.click('[data-net="create"]'); h.wait_for_selector(".code"); code = h.inner_text(".code"); link = h.input_value("#shareLink")
        for i in range(1, people):
            q = tab(); nm = ["", "Bruno", "Chloé", "Dora"][i]
            if i % 2: q.goto(link); q.fill("#nm", nm); q.click('[data-act="join"]')
            else: q.goto(U + "index.html?local#" + VER); q.fill("#hmName", nm); q.fill("#hmCode", code.lower()); q.click('[data-net="join"]')
            q.wait_for_selector(".members")
        h.wait_for_function(f"document.querySelectorAll('.members li:not(.free)').length=={people}")
        if out and t == 1: h.screenshot(path=f"{out}/net_lobby.png")
        h.click('[data-act="launch"]')
        for q in tabs: q.wait_for_function("OUATPLAY.state().g")
        reloaded = away = back = False; idle = 0
        for step in range(4000):
            st = [q.evaluate(ST) for q in tabs]
            if all(s["over"] for s in st): break
            r = tabs[0].evaluate("OUATPLAY.state().g.round")
            if r == 2 and not reloaded and t in (0, 2): reloaded = True; w = tabs[1] if t == 0 else tabs[0]; w.reload(); w.wait_for_function("OUATPLAY.state().g", timeout=10000); continue
            if t == 3 and r == 3 and not away: # the last player stops answering: the host gives the seat to a bot
                if tabs[0].query_selector('[data-act="away"]') and "Dora" in tabs[0].inner_text('[data-act="away"]'):
                    if out: tabs[0].screenshot(path=f"{out}/net_away.png")
                    tabs[0].click('[data-act="away"]'); away = True; continue
            if t == 3 and r == 5 and away and not back and tabs[0].query_selector("[data-back]"): tabs[0].click("[data-back]"); back = True
            quiet = tabs[3] if t == 3 and r == 3 and not away else None
            did = [act(q) for q in tabs if q is not quiet]; idle = 0 if any(did) else idle + 1
            if sum(s["ask"] for s in st) > 1 and len({s["n"] for s in st}) == 1: errs.append(f"two players asked at step {st[0]['n']}")
            tabs[0].wait_for_timeout(5 if any(did) else 60)
            if out and t == 2 and step == 60: tabs[1].screenshot(path=f"{out}/net_game.png")
            if idle > 160: errs.append("stuck " + json.dumps(st)); break
        sc = [q.evaluate("(OUATPLAY.state().over||[]).map(o=>o.total)") for q in tabs]
        rec = tabs[0].evaluate("JSON.parse(localStorage.getItem(document.body.dataset.version==='simple'?'ouat-simple-stats':'ouat-v3-stats')||'[]').length")
        print("room", n, "seats", people, "people | same final scores:", all(x == sc[0] for x in sc) and len(sc[0]) == n, sc[0], "| reload", reloaded, "away", away, "back", back, "| recorded", rec, "| errors", sorted(set(errs))[:3], flush=True); cx.close()
    b.close()
