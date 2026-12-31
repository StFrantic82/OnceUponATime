# Solo game with random undos: the score must stay right, undo must always be there after the first move, the hand always shown. python3 tools/checks/undo.py [version, 1 or 2]
from playwright.sync_api import sync_playwright
import random, sys
VER=sys.argv[1] if len(sys.argv)>1 else '3'
random.seed(3)
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h,n in((1366,768,4),(390,844,2),(1366,768,3)):
        c=b.new_context(viewport={"width":w,"height":h});c.add_init_script("window.OUATFAST=1;localStorage.setItem('ouat-lang','fr');sessionStorage.setItem('ouat-go',JSON.stringify({n:%d}))"%n);g=c.new_page();er=[];g.on("pageerror",lambda e:er.append(str(e)));g.on("console",lambda m:m.type=="error" and er.append(m.text))
        g.goto("file:///home/claude/OnceUponATime/play.html?ver="+VER);k=u=0;no=[];hand=[];st=[]
        sig="JSON.stringify([OUATPLAY.state().g,OUATPLAY.state().ask.prompt])"
        while k<900:
            g.wait_for_function("window.OUATPLAY&&(OUATPLAY.state().ask||OUATPLAY.state().over)")
            if g.evaluate("!!OUATPLAY.state().over"):break
            un=g.evaluate("!!document.querySelector('[data-act=undo]')")
            if not un and k:no.append((k,g.evaluate("[OUATPLAY.state().g.round,OUATPLAY.state().g.phase]")))
            if not g.evaluate("document.querySelectorAll('#bar .hc').length===OUATPLAY.state().g.P[0].hand.length"):hand.append(k)
            if k in(1,6,34):g.screenshot(path=f"/tmp/s/un{VER}_{w}_{n}_{k}.png")
            k+=1
            if un and random.random()<.3:
                g.click("[data-act=undo]");u+=1;continue
            o=g.query_selector_all("[data-key],[data-btn]");g.evaluate("(e)=>e.click()",random.choice(o))
        s=g.evaluate("""()=>{const{E,g,over}=OUATPLAY.state();const t=[...g.bag,...g.dis,...g.P.flatMap(p=>p.ch.flatMap(h=>h.sl.map(s=>s.c).filter(Boolean))),...g.lots.flat().filter(Boolean)].length;return{tiles:t,books:g.P.map(p=>p.ch.length),cards:g.P.map(p=>p.ch.length-1+p.hand.length+p.deck.length),tot:over.map(o=>o.total)}}""")
        print(w,n,"clicks",k,"undos",u,"no undo",no[:6],"hand",hand[:5],er[:3],s)
        # one step at a time back to the very start
        g.goto("about:blank")
