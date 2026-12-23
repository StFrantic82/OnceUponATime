import json,re,subprocess
D=json.load(open("/home/claude/drive/data.json"))["fr"]
src=open("/home/claude/OnceUponATime/rules.js").read();i=src.index("const TXT = ");j=src.index("\n  };",i)
T=json.loads(subprocess.check_output(["node","-e",src[i:j]+"\n};console.log(JSON.stringify(TXT.fr))"]))
L=D["L"];h=[];a=h.append
li=lambda l,t="ul":a(f"<{t}>"+"".join(f"<li>{x}</li>" for x in l)+f"</{t}>")
def table(heads,rows):
    a('<table border="1" cellpadding="5" style="border-collapse:collapse">'+"<tr>"+"".join(f'<td style="background-color:#7a3a24;color:#ffffff"><b>{x}</b></td>' for x in heads)+"</tr>"+"".join("<tr>"+"".join(f"<td>{x}</td>" for x in r)+"</tr>" for r in rows)+"</table><p></p>")
a('<html><body style="font-family:Arial">');a("<h1>Once Upon a Time</h1><p><i>Simone Luciani &amp; Matthieu Verdier, "+T["who"]+"</i></p>");a(f"<p>{T['goal']}</p>")
a(f"<h2>{T['mat']}</h2>");li([f"<b>{x}</b> : {y[0].lower()+y[1:] if y[0] in 'AC' else y}" for x,y in T["m"]])
a(f"<h2>{T['setup']}</h2>");li(T["s"],"ol")
a(f"<h2>{T['round']}</h2>");li([f"<b>{x}.</b> {y.replace(' (page suivante)','')}" for x,y in T["rd"]],"ol");a(f"<p>{T['low']}</p>")
a(f"<h2>{T['place']}</h2>");li(T["p"]);a(f"<p>{T['amb']}</p>")
a(f"<h2>{T['types']}</h2>");li([f"<b>{L[k]}</b> : {T['t'][k]}" for k in "CLOA"]);a(f"<p>{T['here']}</p>")
a(f"<h2>{T['tags']}</h2><p>{T['tagsT']}</p>")
cnt={}
for t in D["tiles"]:
    for g in t["g"]:cnt[g]=cnt.get(g,0)+t["k"]
table(["Tag","Dans le sac"],[[D["tags"][k],v] for k,v in sorted(cnt.items(),key=lambda x:-x[1])])
a(f"<h2>{T['end']}</h2><p>{T['e']}</p>")
a("<h2>Les 10 Chapitres</h2>");N={"*":"Tuile au choix","P":"Personnage au choix","C":L["C"],"L":L["L"],"O":L["O"],"A":L["A"],"X":L["X"],"G":L["G"],"B":L["B"]}
table(["Chapitre","Emplacements"],[[v,", ".join(N[x] for x in s if x)] for v,s in D["ch"].items()])
a(f"<h2>{T['wr']}</h2>");table(["Écrivain","Objectif"],D["wr"])
ic=lambda t:", ".join([D["tags"][x] for x in t["g"]]+[L[x] for x in t["s"]]) or "aucune"
for k,n in(("C","Les Communs"),("L","Les Légendaires")):
    a(f"<h2>{n}</h2>");table(["Nom","Exemplaires","Icônes","PV"],[[t["name"],t["k"],ic(t),(2 if k=="C" else 7)-len(t["g"])-len(t["s"])] for t in D["tiles"] if t["t"]==k])
a("<h2>Les Objets</h2>");table(["Nom","Tag","Points"],[[t["name"],D["tags"][t["g"]],t["text"]] for t in D["tiles"] if t["t"]=="O"])
a("<h2>Les Aventures</h2>");table(["Nom","Points"],[[t["name"],t["text"]] for t in D["tiles"] if t["t"]=="A"])
a("</body></html>");open("/home/claude/drive/regles.html","w").write("".join(h))
