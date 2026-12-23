// How the tags and sides are spread, and tiles that would be alike under different names.  node tools/check-tiles.js
const P=require("../engine.js"),N={R:"Ruse",C:"Charme",F:"Force",I:"Intelligence",M:"Magie"},T={C:{},L:{},O:{}},S={C:{G:0,B:0},L:{G:0,B:0}},u={};
for(const[k,n,t,s,g]of P.CHARS){for(const x of g)T[t][x]=(T[t][x]||0)+k;for(const x of s)S[t][x]+=k;(u[t+[...g].sort().join("")+"/"+s]??=[]).push(n)}
for(const i of P.ITEMS){T.O[i[1]]=(T.O[i[1]]||0)+1;(u["O"+i.slice(1)]??=[]).push(i[0])}for(const a of P.ADV)(u["A"+JSON.stringify(a.slice(1))]??=[]).push(a[0]);
for(const x in N)console.log(N[x].padEnd(13),"Communs",T.C[x]||0,"| Légendaires",T.L[x]||0,"| Objets",T.O[x]||0,"| total",(T.C[x]||0)+(T.L[x]||0)+(T.O[x]||0));
for(const t in S)console.log(t=="C"?"Communs    ":"Légendaires","Gentil",S[t].G,"Méchant",S[t].B);const G=S.C.G+S.L.G,B=S.C.B+S.L.B;console.log("Gentil",Math.round(100*G/(G+B))+" %","| tuiles identiques :",Object.values(u).filter(x=>x.length>1).map(x=>x.join(" = ")).join(", ")||"aucune");

console.log("Légendaires (PV, Objets débloqués) :",P.CHARS.filter(c=>c[2]=="L").map(c=>[P.legVP({n:c[1]}),c[1],P.links(c[1]).length]).sort((a,b)=>b[0]-a[0]).map(x=>`${x[1]} ${x[0]} (${x[2]})`).join(", "));