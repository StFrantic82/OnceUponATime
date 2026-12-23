# The contents of the Google Sheet and Doc, as json: python3 tools/drive/data.py > data.json
from playwright.sync_api import sync_playwright
import json
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.goto("file:///home/claude/OnceUponATime/cards.html");g.wait_for_selector(".pz-list")
    out={}
    for l in("en","fr"):
        out[l]=g.evaluate("""l=>{I18N.setLang(l,false);const P=OUATENGINE;return{tiles:PZ.list().map(c=>({n:c.n,t:c.t,k:c.k,g:c.g,s:c.s,name:PZ.name(c.n),text:PZ.text(c),vp:c.t=='L'?PZ.legv(c):null,links:P.links(c.n).map(PZ.name),who:(P.ITEMS.find(i=>i[0]==c.n)||[,,[]])[2].map(PZ.name),ivp:(P.ITEMS.find(i=>i[0]==c.n)||[])[3]})),wr:Object.keys(P.WR).map(w=>[PZ.name(w),PZ.goalText(w)]),ch:Object.keys(P.CH).map(v=>[+v,P.CH[v][0],PZ.chapterText(v).replace(/^\\d+ .. /,'').replace(/^./,x=>x.toUpperCase()),P.CH[v][2]])}}""",l)
    print(json.dumps(out,ensure_ascii=False))
