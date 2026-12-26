// Once Upon a Time — rules and bots (December 2026, after Simone's feedback): no coins, no XP, no immediate effect.
// A Chapter is a number, 2 to 4 free spaces, and an objective of its own: a number of icons or tiles around it ("3 Bad"). Each type of tile has its own logic, with as little information as possible:
//   Common               two elements: a tag and a side for most; the single ones swap one for a second tag, a second side or 1 VP (COMVP less 1 per icon). No two names are alike
//   Legendary            0 to 3 tags and 0 to 2 sides (Good, Bad, or one of each); 6 VP, less 1 per icon (legVP; Matthieu, 25/12: 1 more than before, since it stops the group)
//   Item                 the objective of its Chapter needs one less; and at most one small thing: a tag or a side (Matthieu: a family game, no text to read)
//   Adventure            no tag: a challenge for the whole book, many VP or nothing: a bet
// So: only the objective of a Chapter looks at the tiles around it; Adventures and the Writer look at the whole book.
// Every tile comes out of the same bag. Each round: as many groups as players; a group is closed by a Legendary, or at 3 tiles. Used by play.js and tools/sim.js.
(function (root) {
// A second version of the game, side by side (Matthieu, 26/12): 4 tags (C Heart, F Courage, R Cunning, M Magic) and 80 tiles. Set OUAT4 before this file; see the folder 4tags/
const V4=!!root.OUAT4,TAGS=V4?"CFRM":"CFRIM",T=V4?"CFR":"CFRI"; // Charm, Force (Strength), Ruse (Cunning), Intelligence; M = Magic: five equal tags
const RN=6,HAND=4;
// ---- characters: [copies, name, type, side, tags]
const CHARS5=[
[4,"Souris","C","G","C"],[4,"GarconPerdu","C","G","R"],[6,"Nain","C","G","F"],[4,"Fee","C","","M"],[4,"Soldat","C","B","F"],[4,"Pirate","C","B","R"],[1,"SorciereG","C","G","M"],[1,"SorciereB","C","B","M"],[1,"SorciereS","C","G",""],[1,"SorciereE","C","B",""],[1,"Epouvantail","C","","II"],[1,"FerBlanc","C","","C"],[1,"Lion","C","","F"],[1,"Geppetto","C","","CI"],[1,"Grillon","C","GG",""],[1,"Aladin","C","","CR"],
[1,"Genie","L","",""],[1,"ReineCoeur","L","B",""],[1,"Loup","L","BB",""],[1,"Pinocchio","L","GB","R"],
[1,"LapinBlanc","L","","II"],[1,"Crochet","L","B","R"],[1,"Alice","L","G","I"],[1,"Cendrillon","L","GG","C"],[1,"Bete","L","GB","F"],[1,"Clochette","L","GB","M"],
[1,"MagicienOz","L","","IIM"],[1,"PeterPan","L","G","FM"],[1,"Chaperon","L","G","CI"],[1,"Belle","L","GG","CI"],[1,"BlancheNeige","L","GG","CC"],
[1,"Dorothy","L","G","FI"],[1,"BelleBois","L","G","CM"],[1,"Sirene","L","G","CMM"],[1,"Robin","L","G","FFR"],[1,"MechanteReine","L","BB","CIM"],[1,"Cheshire","L","GB","RIM"],[1,"Chapelier","L","GB","IIR"],[1,"ChatBotte","L","GB","IRR"],[1,"BonneFee","L","GG","CMM"]];
// 32 Commons: 8 icons of each tag. 20 Legendaries: 4 with a tag twice, the 6 pairs, the 4 triples, one with the 4 tags, 5 with no tag
const CHARS4=[
[5,"Souris","C","G","C"],[4,"GarconPerdu","C","G","R"],[4,"Nain","C","G","F"],[4,"Fee","C","","M"],[3,"Soldat","C","B","F"],[3,"Pirate","C","B","R"],[1,"SorciereG","C","G","M"],[1,"SorciereB","C","B","M"],[1,"SorciereS","C","GG",""],[1,"SorciereE","C","BB",""],[1,"Epouvantail","C","","R"],[1,"FerBlanc","C","","C"],[1,"Lion","C","","F"],[1,"Geppetto","C","","CC"],[1,"Aladin","C","","MM"],
[1,"Belle","L","G","CC"],[1,"Robin","L","G","FF"],[1,"ChatBotte","L","GB","RR"],[1,"BonneFee","L","G","MM"],
[1,"Bete","L","GB","CF"],[1,"Pinocchio","L","GB","CR"],[1,"Cendrillon","L","G","CM"],[1,"Crochet","L","B","FR"],[1,"PeterPan","L","G","FM"],[1,"Cheshire","L","GB","RM"],
[1,"Chaperon","L","G","CFR"],[1,"Sirene","L","G","CFM"],[1,"Clochette","L","GB","CRM"],[1,"MechanteReine","L","BB","FRM"],[1,"Dorothy","L","G","CFRM"],
[1,"Genie","L","",""],[1,"BlancheNeige","L","GGG",""],[1,"Loup","L","BBB",""],[1,"Alice","L","G",""],[1,"ReineCoeur","L","B",""]];
const CHARS=V4?CHARS4:CHARS5;
const COMVP=2;
const icons=c=>c.g.length+c.s.length;// 0 to 3 tags, 0 to 2 sides; "GB" = both, an ambivalent character
// ---- Items: [copies, name, tag, side]: 14 famous ones, two for each tag and each side. Never any VP (Matthieu)
const ITEMS5=[[1,"Pantoufle","C",""],[1,"Rose","C",""],[1,"Bottes","F",""],[1,"Epee","F",""],[1,"Tapis","R",""],[1,"Navire","R",""],[1,"Miroir","I",""],[1,"Horloge","I",""],[1,"Lampe","M",""],[1,"Livre","M",""],[1,"Souliers","","G"],[1,"Carrosse","","G"],[1,"Pomme","","B"],[1,"Rouet","","B"]];
const ITEMS=V4?ITEMS5.filter(i=>!["Miroir","Horloge","Livre"].includes(i[1])).concat([[1,"Miroir","M",""]]):ITEMS5;
const LEG=6,legVP=c=>LEG-icons(c);
// ---- Adventures: a goal for the whole book (the tiles still waiting do not count): [name, condition, VP]
// All 20 have the same picture and name, and score in two steps (Matthieu): [what is counted in the book, "", low, high], [VP low, VP high]
// g: icons of a tag (each is 18 times in the bag); t, s: tiles of a kind, icons of a side;
// each: sets of the 4 kinds; tags: sets of the 5 tags; full: Chapters with no empty space; gb, lc, oa: pairs Good + Bad, Legendary + Common, Item + Adventure; same: the most frequent tag; more: Bad beyond the Good; all: tiles
const ADV5=[["Q_R",["g","R",3,5],[4,9]],["Q_C",["g","C",3,5],[4,9]],["Q_F",["g","F",3,5],[4,9]],["Q_I",["g","I",3,5],[4,9]],["Q_M",["g","M",3,5],[4,9]],
  ["MaisonSept",["s","G",6,9],[4,9]],["Ordre",["s","B",3,5],[3,6]],["Briques",["t","C",6,8],[3,7]],["Pacte",["t","L",3,5],[4,9]],["DernierVoeu",["t","O",2,3],[3,6]],["Neverland",["t","A",3,5],[3,6]],
  ["PaysImaginaire",["each","",2,3],[4,8]],["Terrier",["tags","",1,2],[3,9]],["Sentier",["full","",3,5],[2,6]],["TridentRoi",["gb","",3,5],[3,8]],["PairesLC",["lc","",2,4],[3,7]],["PairesOA",["oa","",2,3],[3,6]],["MemeTag",["same","",4,6],[4,7]],["Morsure",["more","",1,2],[8,12]],["Tuiles",["all","",14,17],[2,6]]];
const ADV4=[["Q_C",["g","C",4,6],[4,9]],["Q_F",["g","F",4,6],[4,9]],["Q_R",["g","R",4,6],[4,9]],["Q_M",["g","M",4,6],[4,9]],
  ["MaisonSept",["s","G",6,9],[4,9]],["Ordre",["s","B",3,5],[3,6]],["Briques",["t","C",6,8],[3,7]],["Pacte",["t","L",3,5],[4,9]],["DernierVoeu",["t","O",2,3],[3,6]],
  ["PaysImaginaire",["each","",2,3],[4,8]],["Terrier",["tags","",2,3],[3,9]],["Sentier",["full","",3,5],[2,6]],["TridentRoi",["gb","",3,5],[3,8]],["MemeTag",["same","",5,7],[4,7]],["Morsure",["more","",1,2],[8,12]],["Tuiles",["all","",14,17],[2,6]]];
const ADV=V4?ADV4:ADV5;
// ---- Chapters (Matthieu, 24/12): [spaces, element, VP for each one]. A tile must fit its space: C, L, O, A: that type; G, B: that icon; *: any tile.
// The element is counted around this Chapter only, complete or not: g tag, s side (icons), t type. Each Chapter counts another one of the ten elements
// 5th value "V" (Matthieu, 26/12: on a single Chapter): the symbol draws 1 Chapter instead, added to the hand; still one Chapter played per round. A player sees 9 of the 10 Chapters in 6 rounds: this one is the 10th
// Matthieu, 26/12: the Commons and Items with Strength or Cunning must have their Chapter too (4 and 7), and the scores stay low, easy to add up
// 4th value: the space with the draw symbol (Matthieu, 25/12: on 3 Chapters only): a tile placed there makes the player draw 1 tile from the bag, dealt with like the others. On those that score little, and on a demanding space
const CH5={1:["CLO*","gM",5],2:["GL**","gI",4],3:["BC**","sB",2,1,"V"],4:["CC**","gF",3,1],5:["CA*","gC",4],6:["GC*","sG",2,0],7:["CO*","gR",4],8:["LO*","tL",1,1],9:["A*","tA",1],10:["O*","tO",1]},FULL=3,CH4={1:["CLO*","gM",5],2:["GL**","gC",4],3:["BC**","sB",3,1,"V"],4:["CC**","gF",3,1],5:["CA*","tC",3],6:["GC*","sG",2,0],7:["CO*","gR",4],8:["LO*","tL",1,1],9:["A*","tA",1],10:["O*","tO",1]},CH=V4?CH4:CH5;// FULL: VP for each complete Chapter, one general rule instead of a number on each card (Matthieu)
const sum=(cs,k,x)=>cs.reduce((a,c)=>a+[...c[k]].filter(q=>q==x).length,0);
const elem=(k,cs)=>k[0]=="t"?cs.filter(c=>c.t==k[1]).length:sum(cs,k[0],k[1]);
const fits=(t,c)=>t=="*"||(t=="G"||t=="B"?c.s.includes(t):c.t==t);
// ---- Writers: a goal for the whole book: [kind, VP]. Tiles may also wait on the Writer (WAIT spaces), to be placed on a later turn;
// a waiting tile counts for nothing: no points, no tags, no goal
const WR5={Perrault:["O",3],Grimm:["gb",3],Andersen:["C",2],Collodi:["full",2],Carroll:["tags4",7],Barrie:["com2",4],Baum:["adv1",2],Beaumont:["L",2],Galland:["M",2],Pyle:["F",2],LaFontaine:["R",2],Aulnoy:["I",2],Hoffmann:["bad2",5],Lang:["ty3",3],Basile:["low",2],Segur:["high",2]};
const{Aulnoy,...WR0}=WR5,WR=V4?{...WR0,Aulnoy:["tC",1]}:WR5;// 4 tags: no more Intelligence, so 1 VP per Common
function makeEngine(N,OPT={},seed=1){
const R=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const DV=OPT.dv??3.5,PR=1.1,dv=(d,rl)=>d=="V"?.34*rl:DV;/* a drawn Chapter: +1.7 VP after round 1, 0 after round 6 (measured) */// bots: what a drawn tile is worth, and how many more tiles come thanks to it
const WAIT=OPT.wait??1,V=OPT.v||{},adv={};for(const a of ADV)adv[a[0]]={a:a[1],v:V[a[0]]??a[2]};
const full=OPT.full??FULL,BOT=OPT.bot||[.6,1.5,.6,.8],ch={...CH,...OPT.ch},wr={...WR,...OPT.wr};
// ---- scoring of one Chapter
function count(cs,nsl){const g=V4?{C:0,F:0,R:0,M:0}:{C:0,F:0,R:0,I:0,M:0},t={C:0,L:0,O:0,A:0},s={G:0,B:0};for(const c of cs){for(const x of c.g)g[x]++;t[c.t]++;for(const x of c.s)s[x]++}
  let d=0;for(const x of T)if(g[x])d++;return{g,t,s,kt:d+(g.M>0),ty:(t.C>0)+(t.L>0)+(t.O>0)+(t.A>0),e:nsl-cs.length}}
// the counts of a whole book, for the Adventures
const book=p=>{const n=count(all(p),0);n.full=p.ch.filter(h=>h.v&&h.sl.every(s=>s.c)).length;return n};
const need=(q,b)=>{const[k,x,lo,hi]=q.a,m=Math.min,v=Object.values(b.g);return[k=="g"||k=="t"||k=="s"?b[k][x]:k=="each"?m(b.t.C,b.t.L,b.t.O,b.t.A):k=="tags"?m(...v):k=="same"?Math.max(...v):k=="full"?b.full:k=="gb"?m(b.s.G,b.s.B):k=="lc"?m(b.t.L,b.t.C):k=="oa"?m(b.t.O,b.t.A):k=="more"?b.s.B-b.s.G:b.t.C+b.t.L+b.t.O+b.t.A,lo,hi]};
const advV=(c,b)=>{const q=adv[c.n],[x,lo,hi]=need(q,b);return x>=hi?q.v[1]:x>=lo?q.v[0]:0};
// what an Adventure may bring in rl rounds (bots)
const AVG={C:.47,F:.47,R:.47,I:.47,M:.47,tC:.8,tL:.67,tO:.2,tA:.3,tags:.3,full:.42,G:.95,B:.6,each:.3,more:.05,gb:.5,lc:.6,oa:.2,same:.75,all:2.1};
const advE=(c,b,rl)=>{const q=adv[c.n],[x,lo,hi]=need(q,b),k=q.a[0],m=k=="t"?AVG["t"+q.a[1]]:k=="g"||k=="s"?AVG[q.a[1]]:AVG[k],P=y=>x>=y?.97:rl?1/(1+Math.exp(-1.6*(x+m*rl*1.15*PR-y)/Math.sqrt(.4+rl*.35))):0;
  return P(lo)*q.v[0]+P(hi)*(q.v[1]-q.v[0])};
const tileV=c=>c.t=="O"||c.t=="A"?0:c.t=="L"?legVP(c):COMVP-icons(c);
const chV=(v,cs)=>{const q=ch[v];return q?q[2]*elem(q[1],cs)+(cs.length==q[0].length?full:0):0};
function raw(cs,nsl,src,v){const n=count(cs,nsl);let s=v?chV(v,cs):0;if(src&&s)src("chap",s);for(const c of cs){const x=tileV(c,n);s+=x;if(src&&x)src(c.t=="O"?"items":c.t=="A"?"adv":c.t=="C"?"com":"leg",x,c)}return s}
const cont=h=>h.sl.filter(s=>s.c).map(s=>s.c),all=p=>p.ch.flatMap(h=>h.v?cont(h):[]);
const goal=p=>{const[k,x]=wr[p.pre],A=all(p),n=f=>A.filter(f).length,chs=f=>p.ch.filter(h=>h.v&&f(cont(h),h)).length;switch(k){case"O":case"L":return x*n(c=>c.t==k);case"tC":return x*n(c=>c.t=="C");case"adv1":return x*chs(cs=>cs.some(c=>c.t=="A"));case"bad2":return x*chs(cs=>sum(cs,"s","B")>1);case"C":case"F":case"R":case"I":case"M":return x*sum(A,"g",k);
  case"gb":return x*chs(cs=>cs.some(c=>c.s.includes("G"))&&cs.some(c=>c.s.includes("B")));case"full":return x*chs((cs,h)=>cs.length==h.sl.length);case"tags4":return x*chs((cs,h)=>count(cs,h.sl.length).kt>=+k[4]);case"ty3":return x*chs((cs,h)=>count(cs,h.sl.length).ty>2);case"low":return x*chs((cs,h)=>h.v<6);case"high":return x*chs((cs,h)=>h.v>5);case"com2":return x*chs(cs=>cs.filter(c=>c.t=="C").length>1)}};
function score(p){const bk=book(p),b=p.ch.map(h=>h.v?raw(cont(h),h.sl.length,null,h.v)+cont(h).reduce((a,c)=>a+(c.t=="A"?advV(c,bk):0),0):0),w=goal(p);return{blocks:b,writer:w,total:w+b.reduce((a,x)=>a+x,0)}}
// the counts of one player at the end, for the statistics
function profile(p){const side=t=>A.reduce((a,c)=>a+[...c.s].filter(q=>q==t).length,0),A=all(p),d=score(p),v={leg:0,items:0,adv:0,com:0,chap:0},n=f=>A.filter(f).length,tag=t=>A.reduce((a,c)=>a+[...c.g].filter(q=>q==t).length,0);for(const h of p.ch)if(h.v)raw(cont(h),h.sl.length,(k,x)=>{v[k]+=x},h.v);const bk=book(p);for(const c of A)if(c.t=="A")v.adv+=advV(c,bk);
  return{vp:d.total,vV:v.chap,vF:full*bk.full,vC:v.com,vL:v.leg,vO:v.items,vA:v.adv,vP:d.writer,tiles:A.length,nC:n(c=>c.t=="C"),nL:n(c=>c.t=="L"),nO:n(c=>c.t=="O"),nA:n(c=>c.t=="A"),done:p.ch.filter(h=>h.v&&h.sl.every(s=>s.c)).length,tC:tag("C"),tF:tag("F"),tR:tag("R"),tI:tag("I"),tM:tag("M"),good:side("G"),bad:side("B")}}
// ---- how a bot sees a book: a Chapter is worth its points, plus a part of what good tiles would bring to its empty spaces
const mk=(t,n,g,s="")=>({t,n,g,s});
// for each kind of space: the share of the bag that fits it, and how many of each element such a tile has on average
const BAG=[...CHARS.flatMap(([k,n,t,s,q])=>Array(k).fill(mk(t,n,q,s))),...ITEMS.map(i=>mk("O",i[1],i[2],i[3])),...ADV.map(a=>mk("A",a[0],""))],SH={},EL={};
for(const t of "*CLOAGB"){const l=BAG.filter(c=>fits(t,c));SH[t]=l.length/BAG.length;EL[t]={};for(const q of Object.values(ch))EL[t][q[1]]=elem(q[1],l)/l.length}
const memo=new Map();
function est(h,rl){let key=rl+"|"+h.v+"|";const cs=[],op=[];let dr="",dk=0;for(const s of h.sl){key+=(s.c?s.c.n:s.t)+",";if(s.c)cs.push(s.c);else{op.push(s.t);if(s.d){dr=s.t;dk=s.d}}}let m=memo.get(key);if(m!==undefined)return m;
  const q=ch[h.v];let r=raw(cs,h.sl.length,null,h.v);if(op.length&&rl>0){let all=1;for(const t of op){const p=1-Math.pow(1-Math.min(.9,SH[t]*2.2*PR*BOT[0]),rl);all*=p;r+=p*(Math.min(1.6,EL[t][q[1]]*BOT[1])*q[2]+BOT[2])}r+=Math.pow(all,BOT[3])*full;if(dr)r+=dv(dk,rl)*.85*(1-Math.pow(1-Math.min(.9,SH[dr]*2.2*PR*BOT[0]),rl))}
  if(memo.size>4e5)memo.clear();memo.set(key,r);return r}
// what a waiting tile may still bring
const HOLD=c=>c.t=="L"?.8*legVP(c)+.6*c.g.length:c.t=="A"?3.2:c.t=="O"?2.6:.7+.8*(COMVP-icons(c));
function held(h,rl){let s=0;for(const q of h.sl)s+=q.c?HOLD(q.c)*(rl>1?.85:rl?.6:0):.3*Math.min(rl,2);return s}
function E(p,rl){const bk=book(p);let s=0;for(const c of all(p))s+=c.t=="A"?advE(c,bk,rl):0;s+=goal(p);for(const h of p.ch)s+=h.v?est(h,rl):held(h,rl);return s}
const clone=p=>({...p,ch:p.ch.map(h=>({v:h.v,sl:h.sl.map(s=>({...s}))}))});
const ST={},st=(k,x=1)=>{ST[k]=(ST[k]||0)+x};
// ---- actions
const slots=(p,c)=>{const o=[];p.ch.forEach((h,i)=>h.sl.forEach((s,j)=>{if(!s.c&&fits(s.t,c))o.push([i,j])}));return o};
// a tile must be placed when a space accepts it; otherwise it is discarded
function put(p,c,a,log){p.ch[a[0]].sl[a[1]].c=c;if(log)log.push(["put",c])}
// the space a has the draw symbol: the tile drawn from the bag, or null
const drawFor=(g,p,a)=>a[0]&&p.ch[a[0]].sl[a[1]].d===1?draw1(g)||null:null;
// the space a has the symbol that draws a Chapter: its number, now in the hand, or 0
const drawCh=(p,a)=>{if(!a[0]||p.ch[a[0]].sl[a[1]].d!=="V"||!p.deck.length)return 0;const v=p.deck.pop();p.hand.push(v);return v};
const draw1=g=>{if(!g.bag.length){g.bag=shuf(g.dis);g.dis=[]}return g.bag.pop()};
const newCh=v=>({v,sl:[...ch[v][0]].map((t,i)=>i===ch[v][3]?{t,c:null,d:ch[v][4]||1}:{t,c:null})});
// the best way to place a group (bots): tile after tile, keeping the best w books at each step
function bestLot(p,lot,rl,w=14){const c0=lot.slice().sort((a,b)=>(a.t=="C")-(b.t=="C"));let S=[{q:p,act:[],e:0,b:0}];
  for(const c of c0){const nx=[];for(const z of S){const o=slots(z.q,c),seen=new Set();if(!o.length)nx.push({q:z.q,b:z.b,act:[...z.act,null],e:E(z.q,rl)+z.b});
    for(const a of o){const s=z.q.ch[a[0]].sl[a[1]],k=a[0]+s.t+(s.d||"");if(seen.has(k))continue;seen.add(k);const r=clone(z.q);put(r,c,a);const b=z.b+(s.d?dv(s.d,rl):0);nx.push({q:r,b,act:[...z.act,a],e:E(r,rl)+b})}}
    nx.sort((a,b)=>b.e-a.e);S=nx.slice(0,w)}
  return[S[0].e,lot.map(c=>S[0].act[c0.indexOf(c)])]}
function newGame(){const g={N,round:0,first:R()*N|0,P:[],bag:[],dis:[],lots:[],played:[]};
  for(const[k,n,t,s,q]of CHARS)for(let i=0;i<k;i++)g.bag.push(mk(t,n,q,s));for(const i of ITEMS)for(let k=0;k<i[0];k++)g.bag.push(mk("O",i[1],i[2],i[3]));for(const a of ADV)g.bag.push(mk("A",a[0],""));shuf(g.bag);
  const W=shuf(Object.keys(wr));for(let i=0;i<N;i++){const h=shuf([1,2,3,4,5,6,7,8,9,10]);g.P.push({id:i,hand:h.slice(0,HAND),deck:h.slice(HAND),ch:[]});setWriter(g.P[i],W[i])/* one Writer each, at random: nothing yet to choose by (Matthieu) */}return g}
function setWriter(p,n){p.pre=n;p.ch=[{v:0,sl:Array.from({length:WAIT},()=>({t:"*",c:null}))}]}
// a group: draw tiles until a Legendary comes out, or 3 tiles
const SIZE=OPT.size||3,LOTS=N+(OPT.more||0);
function group(g){const o=[];while(o.length<SIZE&&!o.some(c=>c.t=="L")){const c=draw1(g);if(!c)break;o.push(c)}return o}
function startRound(g){g.round++;g.rl=RN-g.round;g.played=[];g.lots=Array.from({length:LOTS},()=>group(g))}
const order=g=>g.P.map((_,i)=>g.P[(g.first+i)%N]);
function chapterOptions(g,p){const o=p.hand.filter(v=>!g.played.some(z=>z.v==v));return o.length?o:p.hand.slice()}
function botChapter(g,p){let bs=-1e9,bv;for(const v of chapterOptions(g,p)){const q=clone(p);q.ch.push(newCh(v));const ahead=g.played.filter(z=>z.v>v).length+(N-1-g.played.length)*(10-v)/9*.9,vs=g.lots.map(l=>bestLot(q,l,g.rl,5)[0]).sort((a,b)=>b-a),lo=Math.floor(ahead),f=ahead-lo,e=vs[lo]*(1-f)+(vs[lo+1]??vs[lo])*f;if(e>bs){bs=e;bv=v}}return bv}
function play(g,p,v){p.hand.splice(p.hand.indexOf(v),1);g.played.push({id:p.id,v,ord:g.played.length})}
const sortPlayed=g=>g.played.sort((a,b)=>b.v-a.v||a.ord-b.ord);
function startTurn(g,k){const z=g.played[k];g.P[z.id].ch.push(newCh(z.v))}
// remembers each choice between groups, for the statistics: [player, the group taken, the groups left], each as its types ("CCL"); nothing when only one group is left
const comp=l=>l.map(c=>c.t).sort((a,b)=>"COAL".indexOf(a)-"COAL".indexOf(b)).join("");
function pick(g,id,i){const o=g.lots.filter((l,j)=>l&&j!=i);if(o.length)(g.picks??=[]).push([id,comp(g.lots[i]),o.map(comp)])}
function botTurn(g,k,log){const z=g.played[k],p=g.P[z.id];startTurn(g,k);
  // the waiting tiles are placed again together with the group
  const w=cont(p.ch[0]),q0=clone(p);for(const s of q0.ch[0].sl)s.c=null;const L=g.lots.map((l,i)=>l&&[i,...bestLot(q0,l.concat(w),g.rl)]).filter(Boolean);let b=L[0];for(const l of L)if(l[1]>b[1])b=l;
  if(k==0){st("choix");const v=L.map(l=>l[1]).sort((a,c)=>c-a);st("ecart_lots",v[0]-v[v.length-1]);st("pris1_"+g.lots[b[0]].length);g.lots.forEach(l=>st("vu_"+l.length))}
  pick(g,p.id,b[0]);const lot=g.lots[b[0]];g.lots[b[0]]=null;st("prises",lot.length);let todo=0;const lay=(ts,acts,n)=>ts.forEach((c,i)=>{const a=acts[i];if(a){put(p,c,a,i<n||a[0]?log:null);if(!a[0])st("attente");else if(p.ch[a[0]].sl[a[1]].d===1)todo++;else if(drawCh(p,a))st("piocheCh")}else{st("perdue");if(log)log.push(["lost",c]);g.dis.push(c)}});
  for(const s of p.ch[0].sl)s.c=null;lay(lot.concat(w),b[2],lot.length);
  for(;todo>0;todo--){const c=draw1(g);if(!c)break;st("pioche");const ts=[c,...cont(p.ch[0])];for(const s of p.ch[0].sl)s.c=null;lay(ts,bestLot(p,ts,g.rl)[1],1)}}
function endRound(g){for(const l of g.lots)if(l){st("reste_"+l.length);g.dis.push(...l)}g.lots=[];g.first=g.played[0].id;for(const p of g.P)if(p.deck.length)p.hand.push(p.deck.pop())}
function autoGame(){const g=newGame();for(let r=0;r<RN;r++){startRound(g);for(const p of order(g))play(g,p,botChapter(g,p));sortPlayed(g);g.played.forEach((_,k)=>botTurn(g,k));endRound(g)}return g}
// a tie: the lowest sum of the numbers of the Chapters wins (Matthieu)
const sumCh=p=>p.ch.reduce((a,h)=>a+h.v,0);
return{FULL:full,advV,sumCh,profile,N,RN,WAIT,ST,CH:ch,WR:wr,adv,newGame,setWriter,startRound,order,chapterOptions,botChapter,play,sortPlayed,startTurn,botTurn,endRound,autoGame,score,all,cont,slots,fits,put,pick,drawFor,drawCh,raw,book,blockScore:(h,p)=>score(p).blocks[p.ch.indexOf(h)],chapterScore:h=>chV(h.v,cont(h)),goalState:h=>h.sl.every(s=>s.c)?"ok":"",tileScore:(c,h,p)=>c.t=="A"?advV(c,book(p)):tileV(c),seed:()=>seed,setSeed:v=>{seed=v}};
}
root.OUATENGINE={V4,TAGS,makeEngine,fits,elem,icons,COMVP,CHARS,LEG,legVP,ITEMS,ADV,CH,WR,FULL};
if(typeof module!=="undefined")module.exports=root.OUATENGINE;
})(typeof window!=="undefined"?window:globalThis);
