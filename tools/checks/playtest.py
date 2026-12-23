# Plays full solo games in the browser with random clicks.  python3 tools/checks/playtest.py games [outdir]
import random, sys, json
from playwright.sync_api import sync_playwright
n = int(sys.argv[1]) if len(sys.argv) > 1 else 6; out = sys.argv[2] if len(sys.argv) > 2 else None
CHECK = """()=>{const {g,over,E}=OUATPLAY.state();if(!g)return [];const bad=[];
g.P.forEach(p=>{if(p.coins<0||p.xp<0||p.vp<0)bad.push('negative');p.ch.forEach(h=>h.sl.forEach(s=>{if(s.c&&!E.fits(s.t,s.c))bad.push('misfit '+s.t+' '+s.c.n)}))});
const cs=[...g.cd,...g.cdis,...g.lots.flat().filter(c=>c&&c.t=='C'),...g.P.flatMap(p=>E.all(p)).filter(c=>c.t=='C'),...((OUATPLAY.state().ask||{}).tray||[]).filter(c=>c.t=='C')];
return bad.concat(over?[]:[]).concat(over&&cs.length!==32?['commons '+cs.length]:[])}"""
with sync_playwright() as p:
    b = p.chromium.launch()
    for i in range(n):
        random.seed(i); N = 2 + i % 3; mobile = i % 4 == 3
        pg = b.new_page(viewport={"width": 390 if mobile else 1440, "height": 844 if mobile else 900}); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.add_init_script(f"localStorage.setItem('ouat-lang','{['fr','en','it'][i%3]}')")
        pg.goto("file:///home/claude/OnceUponATime/play.html?fast"); pg.click(f'[data-n="{N}"]'); pg.click('[data-act="start"]')
        # exact undo: the state must be the same after one more choice and its undo
        EX = "()=>JSON.stringify([OUATPLAY.state().g,OUATPLAY.state().ask.prompt,OUATPLAY.state().E.seed()])"
        steps = undos = 0; prompts = set(); bad = []
        while steps < 900:
            pg.wait_for_function("OUATPLAY.state().ask||OUATPLAY.state().over", timeout=20000)
            r = pg.evaluate("()=>{const s=OUATPLAY.state();return s.over?null:{o:Object.keys(s.ask.opts),b:s.ask.btns.map(x=>String(x[0])),p:s.ask.prompt,u:s.undo,n:s.done,off:!!s.ask.offer}}")
            if r is None: break
            prompts.add(r["p"].split(":")[0][:28]); steps += 1; bad += pg.evaluate(CHECK)
            miss = pg.evaluate("ks=>ks.filter(k=>!document.querySelector(`[data-key=\"${k}\"]`))", r["o"])
            if miss: bad.append(f"no element for {miss} in {r['p']}")
            if out and i in (1, 3) and steps in (2, 12, 26, 40): pg.screenshot(path=f"{out}/pl_{i}_{steps}.png")
            if r["u"] and random.random() < .12:
                undos += 1; act = "undo" if random.random() < .15 and pg.query_selector("[data-act=undo]") else "undo1"
                pg.evaluate("a=>document.querySelector(`[data-act=${a}]`).click()", act); pg.wait_for_timeout(2); pg.wait_for_function("OUATPLAY.state().ask")
                if pg.evaluate("OUATPLAY.state().done") >= r["n"]: bad.append("undo did not go back")
                continue
            c = r["o"] + ([f"#{j}" for j, v in enumerate(r["b"])] if (not r["o"] or random.random() < .3) else [])
            k = random.choice(c); before = pg.evaluate(EX)
            sel = f'[data-btn="{k[1:]}"]' if k[0] == "#" else f'[data-key="{k}"]'
            pg.evaluate("s=>document.querySelector(s).click()", sel); pg.wait_for_timeout(1)
            s2 = pg.evaluate("()=>{const s=OUATPLAY.state();return s.ask&&s.undo?s.done:0}")
            if s2 == r["n"] + 1 and s2 > 0 and random.random() < .5:
                pg.evaluate("document.querySelector('[data-act=undo1]').click()"); pg.wait_for_timeout(2); pg.wait_for_function("OUATPLAY.state().ask"); undos += 1
                if pg.evaluate("OUATPLAY.state().done") == r["n"] and pg.evaluate(EX) != before: bad.append("undo state differs: " + r["p"])
        bad += pg.evaluate(CHECK)
        if out and i in (1, 3): pg.wait_for_timeout(200); pg.screenshot(path=f"{out}/pl_{i}_end.png")
        print(i, "players", N, "mobile" if mobile else "desktop", "steps", steps, "undo", undos, "scores", pg.evaluate("(OUATPLAY.state().over||[]).map(o=>o.total)"), "round", pg.evaluate("OUATPLAY.state().g.round"), "sideways", pg.evaluate("document.documentElement.scrollWidth-innerWidth"), "errors", errs[:3], "bad", sorted(set(bad))[:5], flush=True)
        pg.close()
    b.close()
