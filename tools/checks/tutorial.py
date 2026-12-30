# Plays the tutorial: a single thing to click at each step, always on the screen. Pictures in /tmp/s
from playwright.sync_api import sync_playwright
import sys
VER=sys.argv[1] if len(sys.argv)>1 else "1"
with sync_playwright() as p:
    b=p.chromium.launch()
    for w,h,l in((1366,768,"fr"),(390,844,"it"),(1366,768,"en")):
        c=b.new_context(viewport={"width":w,"height":h});c.add_init_script(f"window.OUATFAST=1;localStorage.setItem('ouat-lang','{l}')");g=c.new_page();er=[];g.on("pageerror",lambda e:er.append(str(e)));g.on("console",lambda m:m.type=="error" and er.append(m.text));g.goto("file:///home/claude/OnceUponATime/index.html?ver="+VER);g.click(".hm-tuto");n=0;bad=[];un=[]
        while n<40:
            g.wait_for_function("window.OUATPLAY&&(OUATPLAY.state().ask||OUATPLAY.state().over)")
            if g.evaluate("!!OUATPLAY.state().over"):break
            g.wait_for_timeout(40)
            k=g.evaluate("[...document.querySelectorAll('[data-key]')].map(x=>x.dataset.key)");bt=g.evaluate("[...document.querySelectorAll('[data-btn]')].length");nx=g.evaluate("!!document.querySelector('[data-coach=next]')");name=g.evaluate("document.querySelector('.coach b').textContent")
            if len(k)+bt+nx!=1:bad.append((n,name,k,bt,nx))
            sel='[data-key]' if k else '[data-btn]' if bt else '[data-coach=next]'
            v=g.evaluate("(s)=>{const e=document.querySelector(s),r=e.getBoundingClientRect(),q=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [Math.round(r.top),Math.round(r.bottom),!!q&&(e.contains(q))]}",sel)
            if not v[2] or v[0]<0 or v[1]>h:un.append((n,name,v))
            if n in(2,5,10,11,16,19,20):g.screenshot(path=f"/tmp/s/t{VER}_{w}{l}_{n}.png")
            g.click(sel);n+=1
        g.wait_for_timeout(200);g.screenshot(path=f"/tmp/s/t{VER}_{w}{l}_end.png")
        print(w,l,n,"bad",bad,"hidden",un,er,g.evaluate("OUATPLAY.state().over.map(o=>[o.total,o.m.vL,o.m.vV,o.m.vA,o.writer])"))
