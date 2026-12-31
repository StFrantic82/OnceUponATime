// Once Upon a Time — rules and bots (December 2026, after Simone's feedback): no coins, no XP, no immediate effect.
// A Chapter is a number, 2 to 4 free spaces, and an objective of its own: a number of icons or tiles around it ("3 Bad"). Each type of tile has its own logic, with as little information as possible:
//   Common               two elements: a tag and a side for most; the single ones swap one for a second tag, a second side or 1 VP (COMVP less 1 per icon). No two names are alike
//   Legendary            0 to 4 tags and 0 to 3 sides (Good, Bad, or one of each); 6 VP, less 1 per icon (legVP; Matthieu, 25/12: 1 more than before, since it stops the group), and 1 more for BlancheNeige (LEGX)
//   Item                 the objective of its Chapter needs one less; and at most one small thing: a tag or a side (Matthieu: a family game, no text to read)
//   Adventure            no tag: a challenge for the whole book, many VP or nothing: a bet
// So: only the objective of a Chapter looks at the tiles around it; Adventures and the Writer look at the whole book.
// Every tile comes out of the same bag. Each round: as many groups as players; a group is closed by a Legendary, or at 3 tiles. Used by play.js and tools/sim.js.
// Two versions side by side (Matthieu, 30/12, after Simone's second feedback: scores that cross more):
//   1: a Chapter scores around itself, Adventures look at the whole book, 2 VP for each complete Chapter
//   2: a Chapter scores in the WHOLE book, Adventures around THEIR Chapter only, a complete Chapter gives a bonus at once; the Writer starts on a weak side and may be flipped
//   3 (Matthieu, 30/12): the scores of version 1 (Chapters around themselves, Adventures in the whole book), with the bonuses of complete Chapters and the two sides of the Writers of version 2; no VP for a complete Chapter, no draw symbol on the spaces
// V2: only version 2 (the scores); B2: versions 2 and 3 (bonuses, Writers with two sides)
// The version: ?ver=2 or 3 in the address, else the last one chosen on the home page; in Node, the variable OUATV
(function (root) {
const VER=(()=>{const ok=v=>/^[123]$/.test(v)?+v:1;if(typeof process!=="undefined"&&process.env&&process.env.OUATV)return ok(process.env.OUATV);try{const q=(root.location.search.match(/[?&]ver=([123])/)||[])[1];if(q)root.localStorage.setItem("ouat-version",q);return ok(q||root.localStorage.getItem("ouat-version"))}catch(e){return ok(((root.location&&root.location.search||"").match(/[?&]ver=([123])/)||[])[1]||root.OUATV)}})(),V2=VER===2,B2=VER>1;
const TAGS="CFRM",T="CFR";// four equal tags: C Heart, F Courage, R Cunning, M Magic (Matthieu, 26/12: Intelligence was too close to Cunning; the 5 tags game with 94 tiles is on the branch archive-5-tags)
const RN=6,HAND=4;
// ---- characters: [copies, name, type, side, tags]
// 32 Commons: 8 icons of each tag. 20 Legendaries: 4 with a tag twice, the 6 pairs, the 4 triples, one with the 4 tags, 5 with no tag
const CHARS=[
[5,"Souris","C","G","C"],[4,"GarconPerdu","C","G","R"],[4,"Nain","C","G","F"],[4,"Fee","C","","M"],[3,"Soldat","C","B","F"],[3,"Pirate","C","B","R"],[1,"SorciereG","C","G","M"],[1,"SorciereB","C","B","M"],[1,"SorciereS","C","GG",""],[1,"SorciereE","C","BB",""],[1,"Epouvantail","C","","R"],[1,"FerBlanc","C","","C"],[1,"Lion","C","","F"],[1,"Geppetto","C","","CC"],[1,"Aladin","C","","MM"],
[1,"Belle","L","G","CC"],[1,"Robin","L","G","FF"],[1,"ChatBotte","L","GB","RR"],[1,"BonneFee","L","G","MM"],
[1,"Bete","L","GB","CF"],[1,"Pinocchio","L","GB","CR"],[1,"Cendrillon","L","G","CM"],[1,"Crochet","L","B","FR"],[1,"PeterPan","L","G","FM"],[1,"Cheshire","L","GB","RM"],
[1,"Chaperon","L","G","CFR"],[1,"Sirene","L","G","CFM"],[1,"Clochette","L","GB","CRM"],[1,"MechanteReine","L","BB","FRM"],[1,"Dorothy","L","G","CFRM"],
[1,"Genie","L","",""],[1,"BlancheNeige","L","GGG",""],[1,"Loup","L","BBB",""],[1,"Alice","L","G",""],[1,"ReineCoeur","L","B",""]];
const COMVP=2;
const icons=c=>c.g.length+c.s.length;// 0 to 4 tags, 0 to 3 sides; "GB" = both, an ambivalent character
// ---- Items: [copies, name, tag, side]: 12 famous ones, two for each tag and each side. Never any VP (Matthieu)
const ITEMS=[[1,"Pantoufle","C",""],[1,"Rose","C",""],[1,"Bottes","F",""],[1,"Epee","F",""],[1,"Tapis","R",""],[1,"Navire","R",""],[1,"Lampe","M",""],[1,"Miroir","M",""],[1,"Souliers","","G"],[1,"Carrosse","","G"],[1,"Pomme","","B"],[1,"Rouet","","B"]];
const LEG=6,LEGX=VER===3?{BlancheNeige:1,Alice:1,Genie:1,Loup:-1,MechanteReine:-1,BonneFee:-1}:{BlancheNeige:1},legVP=c=>LEG-icons(c)+(LEGX[c.n]||0);// LEGX (Matthieu, 28/12): 1 VP more than the rule for the weakest one, each of the 20 measured in the same games. Version 3 (Matthieu, 30/12): Alice 6, the Genie 7, the Fairy Godmother 2, the Wolf 2 and the Evil Queen 0, since its Chapter 3 scores 3 VP for each Bad
// ---- Adventures: a goal for the whole book (the tiles still waiting do not count): [name, condition, VP]
// All 16 have the same picture and name, and score in two steps (Matthieu): [what is counted in the book, "", low, high], [VP low, VP high]
// g: icons of a tag (each is 19 times in the bag); t, s: tiles of a kind, icons of a side;
// each: sets of the 4 kinds; tags: sets of the 4 tags; full: Chapters with no empty space; gb, lc, oa: pairs Good + Bad, Legendary + Common, Item + Adventure; same: the most frequent tag; all: tiles
const ADV=V2?[
  // version 2: what is counted among the tiles of its Chapter (itself included), VP for each one. ty: different kinds of tiles, tags: different tags, full: once if complete, gb: pairs, same: the most frequent tag, all: tiles
  ["Q_C",["g","C"],3],["Q_F",["g","F"],3],["Q_R",["g","R"],3],["Q_M",["g","M"],3],["MaisonSept",["s","G"],2],["Ordre",["s","B"],2],["Briques",["t","C"],3],["Pacte",["t","L"],4],["DernierVoeu",["t","O"],4],["Neverland",["t","A"],2],
  ["PaysImaginaire",["ty",""],2],["Terrier",["tags",""],2],["Sentier",["full",""],4],["TridentRoi",["gb",""],4],["MemeTag",["same",""],2],["Tuiles",["all",""],1]]:[["Q_C",["g","C",4,6],[4,9]],["Q_F",["g","F",4,6],[4,9]],["Q_R",["g","R",4,6],[4,9]],["Q_M",["g","M",4,6],[4,9]],
  ["MaisonSept",["s","G",6,9],[4,9]],["Ordre",["s","B",3,5],[3,6]],["Briques",["t","C",6,8],[3,7]],["Pacte",["t","L",3,5],[4,9]],["DernierVoeu",["t","O",2,3],[3,6]],["Neverland",["t","A",3,5],[3,6]],
  ["PaysImaginaire",["each","",2,3],[4,8]],["Terrier",["tags","",2,3],[3,9]],["Sentier",["full","",3,5],[2,6]],["TridentRoi",["gb","",3,5],[3,8]],["MemeTag",["same","",5,7],[4,7]],["Tuiles",["all","",14,17],[2,6]]];
// version 3 (balance, 30/12): fewer tiles in a book than in version 1 (14 to 15, not 17), and the Legendaries were the best Adventure
if(VER===3)for(const a of ADV){if(a[0]==="Tuiles"){a[1]=["all","",13,16];a[2]=[3,7]}if(a[0]==="Pacte")a[2]=[3,8]}
// ---- Chapters (Matthieu, 24/12): [spaces, element, VP for each one]. A tile must fit its space: C, L, O, A: that type; G, B: that icon; *: any tile.
// The element is counted around this Chapter only, complete or not: g tag, s side (icons), t type. Each Chapter counts another one of the ten elements
// 5th value "V" (Matthieu, 26/12: on a single Chapter): the symbol draws 1 Chapter instead, added to the hand; still one Chapter played per round. A player sees 9 of the 10 Chapters in 6 rounds: this one is the 10th
// Matthieu, 26/12: the Commons and Items with Strength or Cunning must have their Chapter too (4 and 7), and the scores stay low, easy to add up
// 4th value: the space with the draw symbol (Matthieu, 25/12: on 3 Chapters only): a tile placed there makes the player draw 1 tile from the bag, dealt with like the others. On those that score little, and on a demanding space
// Matthieu, 29/12: the number of spaces is free (not 4 on the small ones and 2 on the big ones), and the higher the number, the less it scores (about 8 to 3 VP): it chooses first. Smaller VP the same day: the total was too long to add up (84 -> 63). The 3 tile draws go to 8, 9 and 10, too often kept for the last round before
// version 2: the 6th value is the bonus of the Chapter, received at once when its last space is taken: t draws 1 tile, 2 draws 2 tiles, T draws 3 tiles and keeps 1, V draws 1 Chapter (a single one, Matthieu), W flips the Writer (a single one, Matthieu); none on 1 and 5. Version 3 (Matthieu, 30/12, too many tiles were drawn: 81 of 80 with 4 players): P scores 3 VP, B takes 1 of the 8 tokens and puts it on one of the player's Chapters, K turns all the spaces of the player into spaces for any tile, for the rest of the game; T, t, V and W as in version 2. At most 4 tiles drawn by each player, so that the bag never runs out; none on 10. W on 6 and K on 7, 3 VP on 4 (Matthieu, 31/12): with W on 7 and K on 6, the 6 was never in a good book and the 7 always was. (Moving a tile was tried: never worth it)
// 1 VP for each element, everywhere: the most frequent elements on the low numbers, so that the higher the number, the less it scores
const FULL=B2?0:2,CH=VER===3?{1:["CL**","gM",3,,,"T"],2:["G**","gC",3,,,"B"],3:["BC**","sB",3,,,"V"],4:["CC**","gF",3,,,"P"],5:["CA*","tC",2,,,"t"],6:["GC","sG",2,,,"W"],7:["CO**","gR",2,,,"K"],8:["L*","tL",1,,,"P"],9:["A**","tA",1,,,"B"],10:["O**","tO",1]}:V2?{1:["GC","sG",1],2:["CA*","tC",1,,,"V"],3:["BC**","sB",1,,,"T"],4:["CC**","gF",1,,,"2"],5:["L*","tL",1],6:["CL**","gM",1,,,"t"],7:["G**","gC",1,,,"t"],8:["CO**","gR",1,,,"W"],9:["A**","tA",1,,,"t"],10:["O**","tO",1,,,"T"]}:{1:["CL**","gM",3],2:["G**","gC",3],3:["BC**","sB",2,1,"V"],4:["CC**","gF",2],5:["CA*","tC",2],6:["GC","sG",2],7:["CO**","gR",2],8:["L*","tL",1,0],9:["A**","tA",1,0],10:["O**","tO",1,0]};// FULL: VP for each complete Chapter, one general rule instead of a number on each card (Matthieu)
const sum=(cs,k,x)=>cs.reduce((a,c)=>a+[...c[k]].filter(q=>q==x).length,0);
// the type of a tile, or of the token of a type
const typ=c=>c.k||c.t,elem=(k,cs)=>k[0]=="t"?cs.filter(c=>typ(c)==k[1]).length:sum(cs,k[0],k[1]);
const fits=(t,c)=>t=="*"||(t=="G"||t=="B"?c.s.includes(t):c.t==t);
// ---- Writers: a goal for the whole book: [kind, VP]. Tiles may also wait on the Writer (WAIT spaces), to be placed on a later turn;
// a waiting tile counts for nothing: no points, no tags, no goal
// version 2: [kind, VP on the first side, VP once flipped]
const WR=B2?{Perrault:["O",2,5],Grimm:["gb",2,5],Andersen:["C",1,3],Collodi:["full",2,3],Carroll:["tags4",4,12],Barrie:["com2",2,6],Baum:["adv1",2,4],Beaumont:["L",1,3],Galland:["M",1,3],Pyle:["F",1,3],LaFontaine:["R",1,3],Aulnoy:["tC",1,2],Hoffmann:["bad2",3,8],Lang:["ty3",2,5],Basile:["low",2,4],Segur:["high",2,4]}:{Perrault:["O",3],Grimm:["gb",3],Andersen:["C",2],Collodi:["full",2],Carroll:["tags4",7],Barrie:["com2",4],Baum:["adv1",2],Beaumont:["L",2],Galland:["M",2],Pyle:["F",2],LaFontaine:["R",2],Aulnoy:["tC",1],Hoffmann:["bad2",5],Lang:["ty3",4],Basile:["low",2],Segur:["high",2]};
// version 3: the 10 tokens (Matthieu, 30/12), face up in a common supply: a tag, Good or Bad, or a type (k), counted around the Chapter where it lies and in the whole book. A token is not a tile, takes no space and scores nothing by itself
const TOKENS=VER===3?[...["C","F","R","M"].map(k=>({t:"K",n:"tk"+k,g:k,s:"",k:""})),...["G","B"].map(k=>({t:"K",n:"tk"+k,g:"",s:k,k:""})),...["C","L","O","A"].map(k=>({t:"K",n:"tkt"+k,g:"",s:"",k}))]:[],BVP=3;
// version 3 (Matthieu, 30/12): the three weakest Writers have a 4th value, 2 waiting spaces from the start on both sides (worth 2 to 3 VP; only on the golden side, it was worth 0.3), and a little less VP
if(VER===3)Object.assign(WR,{Lang:["ty3",2,4,2],Beaumont:["L",1,3,2],Carroll:["tags4",5,8,2],Barrie:["com2",2,5],Basile:["low",2,3],Collodi:["full",1,4],Grimm:["gb",3,5]});
function makeEngine(N,OPT={},seed=1){
const R=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const DV=OPT.dv??3.5,PR=1.1,dv=(d,rl)=>d=="V"?.34*rl:DV;/* a drawn Chapter: +1.7 VP after round 1, 0 after round 6 (measured) */// bots: what a drawn tile is worth, and how many more tiles come thanks to it
const WAIT=OPT.wait??1,V=OPT.v||{},adv={};for(const a of ADV)adv[a[0]]={a:a[1],v:V[a[0]]??a[2]};
const full=OPT.full??FULL,BOT=OPT.bot||[.6,1.5,.6,.8],ch={...CH,...OPT.ch},wr={...WR,...OPT.wr};
// ---- scoring of one Chapter
function count(cs,nsl){const g={C:0,F:0,R:0,M:0},t={C:0,L:0,O:0,A:0},s={G:0,B:0},all=cs.filter(c=>c.t!=="K").length;for(const c of cs){for(const x of c.g)g[x]++;t[typ(c)]++;for(const x of c.s)s[x]++}
  let d=0;for(const x of T)if(g[x])d++;return{g,t,s,all,kt:d+(g.M>0),ty:(t.C>0)+(t.L>0)+(t.O>0)+(t.A>0),e:nsl-cs.length}}
// the counts of a whole book, for the Adventures
const book=p=>{const n=count(allT(p),0);n.full=p.ch.filter(h=>h.v&&h.sl.every(s=>s.c)).length;return n};
const need=(q,b)=>{const[k,x,lo,hi]=q.a,m=Math.min,v=Object.values(b.g);return[k=="g"||k=="t"||k=="s"?b[k][x]:k=="each"?m(b.t.C,b.t.L,b.t.O,b.t.A):k=="tags"?m(...v):k=="same"?Math.max(...v):k=="full"?b.full:k=="gb"?m(b.s.G,b.s.B):k=="lc"?m(b.t.L,b.t.C):k=="oa"?m(b.t.O,b.t.A):b.all,lo,hi]};
const advV=(c,b)=>{const q=adv[c.n],[x,lo,hi]=need(q,b);return x>=hi?q.v[1]:x>=lo?q.v[0]:0};
// what an Adventure may bring in rl rounds (bots)
const AVG={C:.47,F:.47,R:.47,I:.47,M:.47,tC:.8,tL:.67,tO:.2,tA:.3,tags:.3,full:.42,G:.95,B:.6,each:.3,gb:.5,lc:.6,oa:.2,same:.75,all:2.1};
const advE=(c,b,rl)=>{const q=adv[c.n],[x,lo,hi]=need(q,b),k=q.a[0],m=k=="t"?AVG["t"+q.a[1]]:k=="g"||k=="s"?AVG[q.a[1]]:AVG[k],P=y=>x>=y?.97:rl?1/(1+Math.exp(-1.6*(x+m*rl*1.15*PR-y)/Math.sqrt(.4+rl*.35))):0;
  return P(lo)*q.v[0]+P(hi)*(q.v[1]-q.v[0])};
const tileV=c=>c.t=="K"||c.t=="O"||c.t=="A"?0:c.t=="L"?legVP(c):COMVP-icons(c);
// ---- version 2
const isF=h=>h.sl.every(s=>s.c),flipped=p=>B2&&p.ch.some(h=>h.v&&ch[h.v][5]==="W"&&isF(h)),bonusOf=(p,a)=>B2&&a&&a[0]&&isF(p.ch[a[0]])?ch[p.ch[a[0]].v][5]||"":"";
const advQ=(c,cs,nsl)=>{const[k,x]=adv[c.n].a,n=count(cs,nsl);return k==="g"||k==="t"||k==="s"?n[k][x]:k==="ty"?n.ty:k==="tags"?Object.values(n.g).filter(Boolean).length:k==="full"?+(cs.length===nsl):k==="gb"?Math.min(n.s.G,n.s.B):k==="same"?Math.max(...Object.values(n.g)):cs.length};
const advL=(c,h)=>adv[c.n].v*advQ(c,cont(h),h.sl.length),chW=(h,A)=>ch[h.v][2]*elem(ch[h.v][1],A);
const MEAN={},mean=k=>MEAN[k]??=elem(k,BAG)/BAG.length,GROW={ty:.45,tags:.5,full:0,gb:.3,same:.4,all:1};
// how a bot sees a book: each Chapter counts the whole book, now and what is still to come; a bonus and the flip of the Writer weigh as much as the chance to complete their Chapter
function E2(p,rl){const A=all(p),fl=flipped(p),q=wr[p.pre];let s=goal(p),nf=1;for(const h of p.ch){if(!h.v){s+=held(h,rl);continue}const cs=cont(h),k=ch[h.v][1],bo=ch[h.v][5];let P=1,ex=0;for(const x of h.sl)if(!x.c){const u=rl>0?1-Math.pow(1-Math.min(.9,SH[x.t]*2.2*PR*BOT[0]),rl):0;P*=u;ex+=u}P=Math.pow(P,.8);
  s+=ch[h.v][2]*(elem(k,A)+rl*2.5*mean(k));if(P<1&&bo){if(bo==="W")nf*=1-P;else s+=P*(bo==="V"?(rl>0?.34*(rl-1):0):bo==="T"?3.8:bo==="t"?2.6:4.6)}
  for(const c of cs){s+=tileV(c);if(c.t==="A"){const[a,x]=adv[c.n].a;s+=advL(c,h)+adv[c.n].v*(a==="full"?(P<1?P:0):ex*(GROW[a]??Math.min(1,mean(a+x)*1.5)))}}}
  if(!fl&&nf<1)s+=(1-nf)*(goal(p)*(q[2]/q[1]-1)*(1+.12*rl)+.7*rl);return s}
const chV=(v,cs)=>{const q=ch[v];if(V2)return 0;return q?q[2]*elem(q[1],cs)+(cs.filter(c=>c.t!=="K").length==q[0].length?full+(q[5]==="P"?BVP:0):0):0};
function raw(cs,nsl,src,v){const n=count(cs,nsl);let s=v?chV(v,cs):0;if(src&&s)src("chap",s);for(const c of cs){const x=tileV(c,n);s+=x;if(src&&x)src(c.t=="K"?"chap":c.t=="O"?"items":c.t=="A"?"adv":c.t=="C"?"com":"leg",x,c)}return s}
const cont=h=>h.sl.filter(s=>s.c).map(s=>s.c),all=p=>p.ch.flatMap(h=>h.v?cont(h):[]);
// what is counted: the tiles and, in version 3, the tokens
const els=h=>h.tk?cont(h).concat(h.tk):cont(h),allT=p=>p.ch.flatMap(h=>h.v?els(h):[]);
const goal=p=>{const[k,x0,x2]=wr[p.pre],x=flipped(p)?x2:x0,A=allT(p),n=f=>A.filter(f).length,chs=f=>p.ch.filter(h=>h.v&&f(els(h),h)).length;switch(k){case"O":case"L":return x*n(c=>typ(c)==k);case"tC":return x*n(c=>typ(c)=="C");case"adv1":return x*chs(cs=>cs.some(c=>typ(c)=="A"));case"bad2":return x*chs(cs=>sum(cs,"s","B")>1);case"C":case"F":case"R":case"I":case"M":return x*sum(A,"g",k);
  case"gb":return x*chs(cs=>cs.some(c=>c.s.includes("G"))&&cs.some(c=>c.s.includes("B")));case"full":return x*chs((cs,h)=>cs.length==h.sl.length);case"tags4":return x*chs((cs,h)=>count(cs,h.sl.length).kt>=+k[4]);case"ty3":return x*chs((cs,h)=>count(cs,h.sl.length).ty>2);case"low":return x*chs((cs,h)=>h.v<6);case"high":return x*chs((cs,h)=>h.v>5);case"com2":return x*chs(cs=>cs.filter(c=>typ(c)=="C").length>1)}};
function score(p){const bk=book(p),b=p.ch.map(h=>h.v?raw(els(h),h.sl.length,null,h.v)+cont(h).reduce((a,c)=>a+(c.t=="A"?V2?advL(c,h):advV(c,bk):0),0)+(V2?chW(h,all(p)):0):0),w=goal(p);return{blocks:b,writer:w,total:w+b.reduce((a,x)=>a+x,0)}}
// the counts of one player at the end, for the statistics
function profile(p){const side=t=>AT.reduce((a,c)=>a+[...c.s].filter(q=>q==t).length,0),A=all(p),AT=allT(p),d=score(p),v={leg:0,items:0,adv:0,com:0,chap:0},n=f=>A.filter(f).length,tag=t=>AT.reduce((a,c)=>a+[...c.g].filter(q=>q==t).length,0);for(const h of p.ch)if(h.v)raw(els(h),h.sl.length,(k,x)=>{v[k]+=x},h.v);const bk=book(p);if(V2){for(const h of p.ch)if(h.v){v.chap+=chW(h,A);for(const c of cont(h))if(c.t=="A")v.adv+=advL(c,h)}}else for(const c of A)if(c.t=="A")v.adv+=advV(c,bk);
  return{vp:d.total,vV:v.chap,vF:full*bk.full,vC:v.com,vL:v.leg,vO:v.items,vA:v.adv,vP:d.writer,tiles:A.length,nC:n(c=>c.t=="C"),nL:n(c=>c.t=="L"),nO:n(c=>c.t=="O"),nA:n(c=>c.t=="A"),done:p.ch.filter(h=>h.v&&h.sl.every(s=>s.c)).length,tC:tag("C"),tF:tag("F"),tR:tag("R"),tI:tag("I"),tM:tag("M"),good:side("G"),bad:side("B")}}
// ---- how a bot sees a book: a Chapter is worth its points, plus a part of what good tiles would bring to its empty spaces
const mk=(t,n,g,s="")=>({t,n,g,s});
// for each kind of space: the share of the bag that fits it, and how many of each element such a tile has on average
const BAG=[...CHARS.flatMap(([k,n,t,s,q])=>Array(k).fill(mk(t,n,q,s))),...ITEMS.map(i=>mk("O",i[1],i[2],i[3])),...ADV.map(a=>mk("A",a[0],""))],SH={},EL={};
for(const t of "*CLOAGB"){const l=BAG.filter(c=>fits(t,c));SH[t]=l.length/BAG.length;EL[t]={};for(const q of Object.values(ch))EL[t][q[1]]=elem(q[1],l)/l.length}
const memo=new Map();
function est(h,rl){let key=rl+"|"+h.v+"|"+(h.tk?h.tk.map(c=>c.n):"")+"|";const cs=h.tk?h.tk.slice():[],op=[];let dr="",dk=0;for(const s of h.sl){key+=(s.c?s.c.n:s.t)+",";if(s.c)cs.push(s.c);else{op.push(s.t);if(s.d){dr=s.t;dk=s.d}}}let m=memo.get(key);if(m!==undefined)return m;
  const q=ch[h.v];let r=raw(cs,h.sl.length,null,h.v);if(op.length&&rl>0){let all=1;for(const t of op){const p=1-Math.pow(1-Math.min(.9,SH[t]*2.2*PR*BOT[0]),rl);all*=p;r+=p*(Math.min(1.6,EL[t][q[1]]*BOT[1])*q[2]+BOT[2])}r+=Math.pow(all,BOT[3])*full;if(dr)r+=dv(dk,rl)*.85*(1-Math.pow(1-Math.min(.9,SH[dr]*2.2*PR*BOT[0]),rl))}
  if(B2&&op.length&&q[5]&&q[5]!=="W")r+=chance(op,rl)*BV(q[5],rl);
  if(memo.size>4e5)memo.clear();memo.set(key,r);return r}
// version 3: the chance to complete a Chapter, what its bonus is worth, and the Writer still to be flipped
const chance=(op,rl)=>rl>0?Math.pow(op.reduce((a,t)=>a*(1-Math.pow(1-Math.min(.9,SH[t]*2.2*PR*BOT[0]),rl)),1),.8):0,BV=(b,rl)=>b==="V"?(rl>0?.34*(rl-1):0):b==="T"?3.8:b==="P"?BVP:b==="B"?3.4:b==="K"?Math.min(2,.9*rl):b==="t"?2.6:4.6;
function toFlip(p,rl){if(flipped(p))return 0;const h=p.ch.find(h=>h.v&&ch[h.v][5]==="W");if(!h)return 0;const q=wr[p.pre];return chance(h.sl.filter(s=>!s.c).map(s=>s.t),rl)*(goal(p)*(q[2]/q[1]-1)*(1+.12*rl)+.7*rl)}
// what a waiting tile may still bring
const HOLD=c=>c.t=="L"?.8*legVP(c)+.6*c.g.length:c.t=="A"?3.2:c.t=="O"?2.6:.7+.8*(COMVP-icons(c));
function held(h,rl){let s=0;for(const q of h.sl)s+=q.c?HOLD(q.c)*(rl>1?.85:rl?.6:0):.3*Math.min(rl,2);return s}
// version 3: what the goal of the Writer may still bring on the Chapters that have free spaces: a bot aims at it, as a player does (before, it only counted a goal once reached, and the Writers with a threshold looked weaker than they are)
const POT=OPT.pot??1,NEAR={tags4:[.6,.3,.12,.04],bad2:[.5,.2],gb:[.6,.28],com2:[.65,.3],ty3:[.5,.2,.06],adv1:[.22]};
function mayBring(p,rl){const k=wr[p.pre][0],q=wr[p.pre],pot=p.pot??POT;if(!pot||rl<1||!(NEAR[k]||k==="full"))return 0;const h7=p.ch.find(h=>h.v&&ch[h.v][5]==="W"),fl=flipped(p)?1:h7?chance(h7.sl.filter(s=>!s.c).map(s=>s.t),rl):.25,x=q[1]+fl*(q[2]-q[1]);let s=0;
  for(const h of p.ch){if(!h.v)continue;const op=h.sl.filter(z=>!z.c);if(!op.length)continue;if(k==="full"){s+=x*chance(op.map(z=>z.t),rl);continue}
    const cs=els(h),n=count(cs,h.sl.length),m=k==="tags4"?4-n.kt:k==="bad2"?2-n.s.B:k==="gb"?(n.s.G?0:1)+(n.s.B?0:1):k==="com2"?2-n.t.C:k==="ty3"?3-n.ty:n.t.A?0:1;if(m<1)continue;
    s+=x*(NEAR[k][m-1]||0)*Math.min(1,.45+.55*op.length/2)*Math.min(1,.4+.2*rl)}return s*pot}
function E(p,rl){if(V2)return E2(p,rl);const bk=book(p);let s=0;for(const c of all(p))s+=c.t=="A"?advE(c,bk,rl):0;s+=goal(p)+(B2?toFlip(p,rl):0)+(VER===3?mayBring(p,rl):0);for(const h of p.ch)s+=h.v?est(h,rl):held(h,rl);return s}
// a new Chapter in the book; after the bonus K, its spaces take any tile
const open=(p,v)=>{const h=newCh(v);if(p.any)for(const s of h.sl)s.t="*";return h},anyTile=p=>{p.any=1;for(const h of p.ch)for(const s of h.sl)s.t="*"};
// tokens (Matthieu, 30/12): 3 are visible (g.tk), replaced at once, the others in a face-down pile (g.tkd). j: one of the 3, or -1 for the top of the pile. A Chapter takes a single token
const takeToken=(g,j)=>{if(j<0)return g.tkd.pop();const c=g.tk[j],n=g.tkd.pop();g.tk.splice(j,1,...(n?[n]:[]));return c},noToken=h=>h.v&&!h.tk,addToken=(p,c,i)=>{p.ch[i].tk=[c]};
const clone=p=>({...p,ch:p.ch.map(h=>({...(h.tk?{tk:h.tk}:{}),v:h.v,sl:h.sl.map(s=>({...s}))}))});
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
const draw3=g=>[draw1(g),draw1(g),draw1(g)].filter(Boolean),gainCh=p=>{if(!p.deck.length)return 0;const v=p.deck.pop();p.hand.push(v);return v};
const newCh=v=>({v,sl:[...ch[v][0]].map((t,i)=>i===ch[v][3]?{t,c:null,d:ch[v][4]||1}:{t,c:null})});
// the best way to place a group (bots): tile after tile, keeping the best w books at each step
function bestLot(p,lot,rl,w=14){const c0=lot.slice().sort((a,b)=>(a.t=="C")-(b.t=="C"));let S=[{q:p,act:[],e:0,b:0}];
  for(const c of c0){const nx=[];for(const z of S){const o=slots(z.q,c),seen=new Set();if(!o.length)nx.push({q:z.q,b:z.b,act:[...z.act,null],e:E(z.q,rl)+z.b});
    for(const a of o){const s=z.q.ch[a[0]].sl[a[1]],k=a[0]+s.t+(s.d||"");if(seen.has(k))continue;seen.add(k);const r=clone(z.q);put(r,c,a);const w1=B2&&bonusOf(r,a),b=z.b+(s.d?dv(s.d,rl):0)+(w1==="t"?DV:w1==="T"?DV+1.5:w1==="V"?dv("V",rl):w1==="2"?2*DV-1:w1==="B"||w1==="K"?BV(w1,rl):0);nx.push({q:r,b,act:[...z.act,a],e:E(r,rl)+b})}}
    nx.sort((a,b)=>b.e-a.e);S=nx.slice(0,w)}
  return[S[0].e,lot.map(c=>S[0].act[c0.indexOf(c)])]}
function newGame(){const g={N,round:0,first:R()*N|0,P:[],bag:[],dis:[],lots:[],played:[],tk:[],tkd:[]};if(VER===3){g.tkd=shuf(TOKENS.map(c=>({...c})));g.tk=g.tkd.splice(-3)}else{delete g.tk;delete g.tkd}
  for(const[k,n,t,s,q]of CHARS)for(let i=0;i<k;i++)g.bag.push(mk(t,n,q,s));for(const i of ITEMS)for(let k=0;k<i[0];k++)g.bag.push(mk("O",i[1],i[2],i[3]));for(const a of ADV)g.bag.push(mk("A",a[0],""));shuf(g.bag);
  const W=shuf(Object.keys(wr));for(let i=0;i<N;i++){const h=shuf([1,2,3,4,5,6,7,8,9,10]);g.P.push({id:i,hand:h.slice(0,HAND),deck:h.slice(HAND),ch:[]});setWriter(g.P[i],W[i])/* one Writer each, at random: nothing yet to choose by (Matthieu) */}return g}
function setWriter(p,n){p.pre=n;p.ch=[{v:0,sl:Array.from({length:wr[n][3]||WAIT},()=>({t:"*",c:null}))}]}
// a group: draw tiles until a Legendary comes out, or 3 tiles
const SIZE=OPT.size||3,LOTS=N+(OPT.more||0);
function group(g){const o=[];while(o.length<SIZE&&!o.some(c=>c.t=="L")){const c=draw1(g);if(!c)break;o.push(c)}return o}
function startRound(g){g.round++;g.rl=RN-g.round;g.played=[];g.lots=Array.from({length:LOTS},()=>group(g))}
const order=g=>g.P.map((_,i)=>g.P[(g.first+i)%N]);
function chapterOptions(g,p){const o=p.hand.filter(v=>!g.played.some(z=>z.v==v));return o.length?o:p.hand.slice()}
function botChapter(g,p){let bs=-1e9,bv;for(const v of chapterOptions(g,p)){const q=clone(p);q.ch.push(open(p,v));const ahead=g.played.filter(z=>z.v>v).length+(N-1-g.played.length)*(10-v)/9*.9,vs=g.lots.map(l=>bestLot(q,l,g.rl,5)[0]).sort((a,b)=>b-a),lo=Math.floor(ahead),f=ahead-lo,e=vs[lo]*(1-f)+(vs[lo+1]??vs[lo])*f;if(e>bs){bs=e;bv=v}}return bv}
function play(g,p,v){p.hand.splice(p.hand.indexOf(v),1);g.played.push({id:p.id,v,ord:g.played.length})}
const sortPlayed=g=>g.played.sort((a,b)=>b.v-a.v||a.ord-b.ord);
function startTurn(g,k){const z=g.played[k];g.P[z.id].ch.push(open(g.P[z.id],z.v))}
// remembers each choice between groups, for the statistics: [player, the group taken, the groups left], each as its types ("CCL"); nothing when only one group is left
const comp=l=>l.map(c=>c.t).sort((a,b)=>"COAL".indexOf(a)-"COAL".indexOf(b)).join("");
function pick(g,id,i){const o=g.lots.filter((l,j)=>l&&j!=i);if(o.length)(g.picks??=[]).push([id,comp(g.lots[i]),o.map(comp)])}
function botTurn(g,k,log){const z=g.played[k],p=g.P[z.id];startTurn(g,k);
  // the waiting tiles are placed again together with the group
  const w=cont(p.ch[0]),q0=clone(p);for(const s of q0.ch[0].sl)s.c=null;const L=g.lots.map((l,i)=>l&&[i,...bestLot(q0,l.concat(w),g.rl)]).filter(Boolean);let b=L[0];for(const l of L)if(l[1]>b[1])b=l;
  if(k==0){st("choix");const v=L.map(l=>l[1]).sort((a,c)=>c-a);st("ecart_lots",v[0]-v[v.length-1]);st("pris1_"+g.lots[b[0]].length);g.lots.forEach(l=>st("vu_"+l.length))}
  pick(g,p.id,b[0]);const lot=g.lots[b[0]];g.lots[b[0]]=null;st("prises",lot.length);let todo=0;const won=[];const lay=(ts,acts,n)=>ts.forEach((c,i)=>{const a=acts[i];if(a){put(p,c,a,i<n||a[0]?log:null);{const b=bonusOf(p,a);if(b)won.push(b)}if(!a[0])st("attente");else if(p.ch[a[0]].sl[a[1]].d===1)todo++;else if(drawCh(p,a))st("piocheCh")}else{st("perdue");if(log)log.push(["lost",c]);g.dis.push(c)}});
  for(const s of p.ch[0].sl)s.c=null;lay(lot.concat(w),b[2],lot.length);
  for(;todo>0;todo--){const c=draw1(g);if(!c)break;st("pioche");const ts=[c,...cont(p.ch[0])];for(const s of p.ch[0].sl)s.c=null;lay(ts,bestLot(p,ts,g.rl)[1],1)}
  while(won.length){const b=won.shift();st("bonus_"+b);if(b==="V"){gainCh(p);continue}if(b==="2"){won.unshift("t","t");continue}if(b==="W"||b==="P")continue;
    if(b==="K"){anyTile(p);const ts=cont(p.ch[0]);if(ts.length){for(const s of p.ch[0].sl)s.c=null;lay(ts,bestLot(p,ts,g.rl)[1],0)}continue}
    // a bot does not know the top of the pile: it compares its three visible tokens with the mean of the hidden ones
    if(b==="B"){const at=c=>{let bx=-1e9,bi=0;p.ch.forEach((h,i)=>{if(!noToken(h))return;const q=clone(p);q.ch[i].tk=[c];const e=E(q,g.rl);if(e>bx){bx=e;bi=i}});return[bx,bi]};
      if(!g.tk||!g.tk.length||!p.ch.some(noToken))continue;const v=g.tk.map(c=>at(c)[0]),m=Math.max(...v),d=g.tkd.length?g.tkd.reduce((a,c)=>a+at(c)[0],0)/g.tkd.length:-1e9,c=takeToken(g,d>m?-1:v.indexOf(m));st(d>m?"tk_pile":"tk_vu");st(c.n);addToken(p,c,at(c)[1]);continue}
    let c;const w0=cont(p.ch[0]);if(b==="T"){const o=draw3(g),pp=clone(p);for(const s of pp.ch[0].sl)s.c=null;let bx=-1e9;for(const y of o){const e=bestLot(pp,[y,...w0],g.rl,6)[0];if(e>bx){bx=e;c=y}}g.dis.push(...o.filter(y=>y!==c))}else c=draw1(g);if(!c)continue;for(const s of p.ch[0].sl)s.c=null;const ts=[c,...w0];lay(ts,bestLot(p,ts,g.rl)[1],1)}}
function endRound(g){for(const l of g.lots)if(l){st("reste_"+l.length);g.dis.push(...l)}g.lots=[];g.first=g.played[0].id;for(const p of g.P)if(p.deck.length)p.hand.push(p.deck.pop())}
function autoGame(){const g=newGame();for(let r=0;r<RN;r++){startRound(g);for(const p of order(g))play(g,p,botChapter(g,p));sortPlayed(g);g.played.forEach((_,k)=>botTurn(g,k));endRound(g)}return g}
// a tie: the lowest sum of the numbers of the Chapters wins (Matthieu)
const sumCh=p=>p.ch.reduce((a,h)=>a+h.v,0);
return{V2,B2,anyTile,takeToken,noToken,addToken,TOKENS,BVP,flipped,bonusOf,draw3,gainCh,draw1,isFull:isF,FULL:full,advV,sumCh,profile,N,RN,WAIT,ST,CH:ch,WR:wr,adv,newGame,setWriter,startRound,order,chapterOptions,botChapter,play,sortPlayed,startTurn,botTurn,endRound,autoGame,score,all,cont,slots,fits,put,pick,drawFor,drawCh,raw,book,blockScore:(h,p)=>score(p).blocks[p.ch.indexOf(h)],chapterScore:(h,p)=>V2?chW(h,all(p)):chV(h.v,els(h)),advScore:(c,h,p)=>V2?advL(c,h):advV(c,book(p)),goalState:h=>h.sl.every(s=>s.c)?"ok":"",tileScore:(c,h,p)=>c.t=="A"?V2?advL(c,h):advV(c,book(p)):tileV(c),seed:()=>seed,setSeed:v=>{seed=v}};
}
root.OUATENGINE={VER,V2,B2,TOKENS,BVP,TAGS,makeEngine,fits,elem,icons,COMVP,CHARS,LEG,LEGX,legVP,ITEMS,ADV,CH,WR,FULL};
if(typeof module!=="undefined")module.exports=root.OUATENGINE;
})(typeof window!=="undefined"?window:globalThis);
