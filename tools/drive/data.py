from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.goto("file:///home/claude/OnceUponATime/cards.html");g.wait_for_selector(".pz-list")
    out={}
    for l in("en","fr"):
        out[l]=g.evaluate("""l=>{I18N.setLang(l,false);const P=OUATENGINE;return{tiles:PZ.list().map(c=>({n:c.n,t:c.t,k:c.k,g:c.g,s:c.s,name:PZ.name(c.n),text:PZ.text(c)})),wr:Object.keys(P.WR).map(w=>[PZ.name(w),PZ.goalText(w)]),ch:P.CH,tags:PZ.L().tags,L:{C:PZ.L().C,L:PZ.L().L,O:PZ.L().O,A:PZ.L().A,X:PZ.L().X,G:PZ.L().G,B:PZ.L().B}}}""",l)
    json.dump(out,open("/home/claude/drive/data.json","w"),ensure_ascii=False)
