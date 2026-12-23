// Once Upon a Time — rules and bots (December 2026, after Simone's feedback): no coins, no XP, no immediate effect.
// A Chapter is a number, 2 to 4 free spaces, and an objective of its own, scored if it is complete ("only Good characters"). Each type of tile has its own logic, with as little information as possible:
//   Common               two elements: a tag and a side for most; the single ones swap one for a second tag, a second side or 1 VP (COMVP less 1 per icon). No two names are alike
//   Legendary            0 to 3 tags and 0 to 2 sides (Good, Bad, or one of each); 8 VP, less 1 per icon and 1 per Item that it sets off (legVP)
//   Item                 1 tag, and VP if a character of its tale is in the book; it is wild for the objective of its Chapter
//   Adventure            no tag: a challenge for the whole book, many VP or nothing: a bet
// So: only the objective of a Chapter looks at the tiles around it; Items, Adventures and the Writer look at the whole book.
// Every tile comes out of the same bag. Each round: as many groups as players; a group is closed by a Legendary, or at 3 tiles. Used by play.js and tools/sim.js.
(function (root) {
const T="CFRI"; // Charm, Force (Strength), Ruse (Cunning), Intelligence; M = Magic: five equal tags
const RN=6,HAND=4;
// ---- characters: [copies, name, type, side, tags]
const CHARS=[
[5,"Souris","C","G","C"],[4,"GarconPerdu","C","G","R"],[6,"Nain","C","G","F"],[3,"Fee","C","","M"],[4,"Soldat","C","B","F"],[4,"Pirate","C","B","R"],[1,"SorciereG","C","G","M"],[1,"SorciereB","C","B","M"],[1,"SorciereS","C","G",""],[1,"SorciereE","C","B",""],[1,"Epouvantail","C","G","I"],[1,"FerBlanc","C","","C"],[1,"Lion","C","","F"],[1,"Geppetto","C","","CI"],[1,"Grillon","C","GG",""],[1,"Aladin","C","","CR"],
[1,"Genie","L","",""],[1,"ReineCoeur","L","B",""],[1,"Chasseur","L","G",""],[1,"Loup","L","BB",""],[1,"Pinocchio","L","GB","R"],
[1,"LapinBlanc","L","","RI"],[1,"Crochet","L","B","R"],[1,"Alice","L","G","I"],[1,"Tracassin","L","B","M"],[1,"Cendrillon","L","GG","C"],[1,"Bete","L","GB","F"],[1,"Clochette","L","GB","M"],
[1,"MagicienOz","L","","CRI"],[1,"PeterPan","L","G","RF"],[1,"Sherif","L","B","FR"],[1,"Chaperon","L","G","CR"],[1,"Belle","L","GG","CI"],[1,"BlancheNeige","L","GG","CC"],[1,"SorciereMers","L","BB","RM"],
[1,"Dorothy","L","G","FI"],[1,"BelleBois","L","G","CM"],[1,"Sirene","L","G","CRM"],[1,"Robin","L","G","FRR"],[1,"MechanteReine","L","B","CRI"],[1,"Cheshire","L","GB","RRI"],[1,"Chapelier","L","GB","IIR"],[1,"ChatBotte","L","GB","CRR"],[1,"BonneFee","L","G","CIM"]];
const COMVP=2;
const icons=c=>c.g.length+c.s.length;// 0 to 3 tags, 0 to 2 sides; "GB" = both, an ambivalent character
// ---- Items: [name, tag, characters of its tale, VP if at least one of them is in the book]. The more copies they have in the bag, the fewer VP
const ITEMS=[["Miroir","C",["MechanteReine","BlancheNeige","Bete"],7],["Epee","F",["PeterPan","Crochet","ChatBotte"],7],["Tapis","R",["Aladin","Genie","PeterPan"],7],["Horloge","I",["LapinBlanc","Alice","Chapelier"],7],["Lampe","M",["Aladin","Genie","BonneFee"],7],["Rose","C",["Belle","Bete","BelleBois"],7],["Couronne","F",["Robin","Sherif","MechanteReine"],7],["Pomme","R",["BlancheNeige","MechanteReine","Nain"],5],["Contrat","I",["Sirene","SorciereMers","Tracassin"],7],["Rouet","I",["BelleBois","Tracassin","Fee"],6],["Pantoufle","C",["Cendrillon","BonneFee"],8],["Bottes","F",["ChatBotte","GarconPerdu"],6],["Carrosse","C",["Cendrillon","BonneFee","Souris"],5],["Souliers","C",["Dorothy","SorciereE","SorciereB"],7],["Livre","I",["Pinocchio","Geppetto","Grillon"],7],["Navire","F",["Crochet","PeterPan","Pirate"],6]];
// VP of a Legendary: LEG, less 1 per icon, less 1 per Item that it sets off (Matthieu: those that open many combos are worth less by themselves)
const LEG=8,links=n=>ITEMS.filter(i=>i[2].includes(n)).map(i=>i[0]),LV={};for(const c of CHARS)if(c[2]=="L")LV[c[1]]=LEG-c[3].length-c[4].length-links(c[1]).length;
const legVP=c=>LV[c.n]??LEG-1-icons(c);
// ---- Adventures: a goal for the whole book (the tiles still waiting do not count): [name, condition, VP]
// g: that many of a tag, two steps (the rarer the tag, the more VP: Cunning 28 in the bag, Charm 24, Strength 20, Intelligence 16, Magic 12); t, s: that many of a kind, of a side;
// each: that many of each kind; more: more Bad than Good; even: as many Good as Bad (at least 1); goals: that many Chapter objectives met
const ADV=[["Q_R",["g","R",5,7],[4,9]],["Q_C",["g","C",4,6],[4,9]],["Q_F",["g","F",4,6],[5,10]],["Q_I",["g","I",3,5],[5,10]],["Q_M",["g","M",2,4],[5,11]],["PaysImaginaire",["each",2],8],["Morsure",["more"],9],["MaisonSept",["s","G",7],7],["Briques",["t","C",6],7],["TridentRoi",["even"],10],["Pacte",["t","L",5],9],["DernierVoeu",["goals",3],7]];
// ---- Chapters: [number of spaces, objective, VP]. Any tile fits any space. The objective counts once the Chapter is complete:
// full nothing more; P only characters; C, L, X only Commons, Legendaries, Items and Adventures; G, B only Good, Bad characters; kinds one tile of each kind; same: 3 times the same tag; five: the 5 tags
const CH={1:[4,"full",9],2:[4,"five",18],3:[4,"G",13],4:[4,"kinds",12],5:[3,"X",13],6:[3,"C",9],7:[3,"same",10],8:[3,"L",10],9:[2,"B",6],10:[2,"",0]};
// can the tiles cs, with e spaces left, still meet the objective? and how easily one more space is filled well (bots)
// an Item is wild: it counts as anything for the objective
const W_=c=>c.t=="O",only=f=>cs=>cs.every(c=>W_(c)||f(c)),GOAL={full:[()=>true,.8],P:[only(c=>c.t=="C"||c.t=="L"),.8],C:[only(c=>c.t=="C"),.62],L:[only(c=>c.t=="L"),.58],X:[only(c=>c.t=="A"),.45],G:[only(c=>c.s.includes("G")),.65],B:[only(c=>c.s.includes("B")),.52],
  kinds:[cs=>{const k=cs.filter(c=>!W_(c)).map(c=>c.t);return new Set(k).size==k.length},.6],same:[(cs,e)=>[..."CFRIM"].some(x=>cs.reduce((a,c)=>a+(W_(c)?1:[...c.g].filter(q=>q==x).length),0)+e>2),.6],
  five:[(cs,e)=>5-new Set(cs.filter(c=>!W_(c)).flatMap(c=>[...c.g])).size<=e*2+cs.filter(W_).length,.5]};
// ---- Writers: a goal for the whole book: [kind, VP]. Tiles may also wait on the Writer (WAIT spaces), to be placed on a later turn;
// a waiting tile counts for nothing: no points, no tags, no goal
const WR={Perrault:["O",2],Grimm:["gb",3],Andersen:["empty",2],Collodi:["full",2],Carroll:["tags3",3],Barrie:["com2",4],Baum:["A",3],Beaumont:["L",2],Galland:["M",3],Pyle:["G",1]};
function makeEngine(N,OPT={},seed=1){
const R=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const WAIT=OPT.wait??1,V=OPT.v||{},item={},adv={};for(const i of ITEMS)item[i[0]]={a:i[2],v:V[i[0]]??i[3]};for(const a of ADV)adv[a[0]]={a:a[1],v:V[a[0]]??a[2]};
const ch={...CH,...OPT.ch},wr={...WR,...OPT.wr};
const fits=()=>true;// any tile fits any space
// ---- scoring of one Chapter
function count(cs,nsl){const g={C:0,F:0,R:0,I:0,M:0},t={C:0,L:0,O:0,A:0},s={G:0,B:0};for(const c of cs){for(const x of c.g)g[x]++;t[c.t]++;for(const x of c.s)s[x]++}
  let d=0;for(const x of T)if(g[x])d++;return{g,t,s,kt:d+(g.M>0),ty:(t.C>0)+(t.L>0)+(t.O>0)+(t.A>0),e:nsl-cs.length}}
// the counts of a whole book, for the Adventures
const book=p=>{const n=count(all(p),0);n.has=new Set(all(p).map(c=>c.n));n.goals=p.ch.filter(h=>h.v&&chV(h.v,cont(h))).length;return n};
const need=(q,b)=>{const a=q.a,k=a[0];return k=="g"?[b.g[a[1]],a[2],a[3]]:k=="t"||k=="s"?[b[k][a[1]],a[2]]:k=="goals"?[b.goals,a[1]]:k=="each"?[Math.min(b.t.C,b.t.L,b.t.O,b.t.A),a[1]]:k=="more"?[b.s.B-b.s.G,1]:[b.s.G&&b.s.B&&b.s.G==b.s.B?1:0,1]};
const itemV=(c,b)=>item[c.n].a.some(x=>b.has.has(x))?item[c.n].v:0;
const KN={};for(const c of CHARS)KN[c[1]]=c[0];
// what an Item may bring in rl rounds (bots)
const itemE=(c,b,rl)=>itemV(c,b)||item[c.n].v*(1-Math.exp(-item[c.n].a.reduce((a,x)=>a+KN[x],0)*rl*N*.012));
const bookV=(c,b)=>c.t=="A"?advV(c,b):c.t=="O"?itemV(c,b):0;
const advV=(c,b)=>{const q=adv[c.n],[x,lo,hi]=need(q,b);return hi?x>=hi?q.v[1]:x>=lo?q.v[0]:0:x>=lo?q.v:0};
// what an Adventure may bring in rl rounds (bots)
const AVG={C:.55,F:.47,R:.65,I:.37,M:.28,tC:.8,tL:.67,G:.95,B:.6,goals:.45,each:.3,more:0,even:0};
const advE=(c,b,rl)=>{const q=adv[c.n],[x,lo,hi]=need(q,b),k=q.a[0],m=k=="t"?AVG["t"+q.a[1]]:k=="g"||k=="s"?AVG[q.a[1]]:AVG[k],P=y=>x>=y?.97:rl?1/(1+Math.exp(-1.6*(x+m*rl*1.15-y)/Math.sqrt(.4+rl*.35))):0;
  return hi?P(lo)*q.v[0]+P(hi)*(q.v[1]-q.v[0]):k=="even"?(rl?q.v*Math.max(.12,.45-.09*Math.abs(b.s.G-b.s.B)):advV(c,b)):q.v*P(lo)};
const tileV=(c,n)=>c.t=="O"||c.t=="A"?0:c.t=="L"?legVP(c):COMVP-icons(c);
const chV=(v,cs)=>{const q=ch[v];return q&&q[1]&&cs.length==q[0]&&GOAL[q[1]][0](cs,0)?q[2]:0};
const hope=(h,cs,rl)=>{const q=ch[h.v],e=q[0]-cs.length;return e&&q[1]&&rl>0&&GOAL[q[1]][0](cs,e)?q[2]*Math.pow(1-Math.pow(1-GOAL[q[1]][1],Math.min(rl,4)*.7),e)*.9:0};
function raw(cs,nsl,src,v){const n=count(cs,nsl);let s=v?chV(v,cs):0;if(src&&s)src("chap",s);for(const c of cs){const x=tileV(c,n);s+=x;if(src&&x)src(c.t=="O"?"items":c.t=="A"?"adv":c.t=="C"?"com":"leg",x,c)}return s}
const cont=h=>h.sl.filter(s=>s.c).map(s=>s.c),all=p=>p.ch.flatMap(h=>h.v?cont(h):[]);
const goal=p=>{const[k,x]=wr[p.pre],A=all(p),n=f=>A.filter(f).length,chs=f=>p.ch.filter(h=>h.v&&f(cont(h),h)).length;switch(k){case"O":case"A":case"L":return x*n(c=>c.t==k);case"G":return x*A.reduce((a,c)=>a+[...c.s].filter(q=>q=="G").length,0);case"M":return x*A.reduce((a,c)=>a+[...c.g].filter(q=>q=="M").length,0);
  case"gb":return x*chs(cs=>cs.some(c=>c.s.includes("G"))&&cs.some(c=>c.s.includes("B")));case"empty":return x*p.ch.reduce((a,h)=>a+(h.v?h.sl.filter(s=>!s.c).length:0),0);case"full":return x*chs((cs,h)=>cs.length==h.sl.length);case"tags3":return x*chs((cs,h)=>count(cs,h.sl.length).kt>2);case"com2":return x*chs(cs=>cs.filter(c=>c.t=="C").length>1)}};
function score(p){const bk=book(p),b=p.ch.map(h=>h.v?raw(cont(h),h.sl.length,null,h.v)+cont(h).reduce((a,c)=>a+bookV(c,bk),0):0),w=goal(p);return{blocks:b,writer:w,total:w+b.reduce((a,x)=>a+x,0)}}
// the counts of one player at the end, for the statistics
function profile(p){const side=t=>A.reduce((a,c)=>a+[...c.s].filter(q=>q==t).length,0),A=all(p),d=score(p),v={leg:0,items:0,adv:0,com:0,chap:0},n=f=>A.filter(f).length,tag=t=>A.reduce((a,c)=>a+[...c.g].filter(q=>q==t).length,0);for(const h of p.ch)if(h.v)raw(cont(h),h.sl.length,(k,x)=>{v[k]+=x},h.v);const bk=book(p);for(const c of A)v[c.t=="A"?"adv":"items"]+=bookV(c,bk);
  return{vp:d.total,vV:v.chap,vC:v.com,vL:v.leg,vO:v.items,vA:v.adv,vP:d.writer,tiles:A.length,nC:n(c=>c.t=="C"),nL:n(c=>c.t=="L"),nO:n(c=>c.t=="O"),nA:n(c=>c.t=="A"),done:p.ch.filter(h=>h.v&&h.sl.every(s=>s.c)).length,tC:tag("C"),tF:tag("F"),tR:tag("R"),tI:tag("I"),tM:tag("M"),good:side("G"),bad:side("B")}}
// ---- how a bot sees a book: a Chapter is worth its points, plus a part of what good tiles would bring to its empty spaces
const mk=(t,n,g,s="")=>({t,n,g,s});
const pool=["G","B"].flatMap(s=>[...T,"M"].map(g=>mk("C","_",g,s)).concat(["","C","FR","CIM"].map(g=>mk("L","_"+g,g,s)))).concat(["Miroir"].map(n=>mk("O",n,"C")),["Q_C"].map(n=>mk("A",n,"")));
const memo=new Map(),P={"*":.92};
function est(h,rl){let key=rl+"|"+h.v+"|";const cs=[];for(const s of h.sl){key+=(s.c?s.c.n:s.t)+",";if(s.c)cs.push(s.c)}let m=memo.get(key);if(m!==undefined)return m;
  const n=h.sl.length,a=raw(cs,n,null,h.v);let r=a;const e=n-cs.length;if(e&&rl>0){const f=cs.slice();for(const s of h.sl)if(!s.c){let b=null,bs=-9;for(const x of pool)if(fits(s.t,x)){f.push(x);const y=raw(f,n);f.pop();if(y>bs){bs=y;b=x}}f.push(b)}
    let q=1;for(const s of h.sl)if(!s.c){q*=1-Math.pow(1-P[s.t]*.6,rl);r-=.4*P[s.t]*Math.min(rl,3)}/* a bot that keeps its spaces empty loses */r+=Math.pow(q,.8)*Math.max(0,raw(f,n)-raw(cs,n))*.8}
  if(e&&rl>0){const c=count(cs,n);r+=.25*(c.g.C+c.g.F+c.g.R+c.g.I+c.g.M)}// tags still help later tiles
  r+=hope(h,cs,rl);
  if(memo.size>4e5)memo.clear();memo.set(key,r);return r}
// what a waiting tile may still bring
const HOLD=c=>c.t=="L"?.8*legVP(c)+.7*links(c.n).length+.6*c.g.length:c.t=="A"?3.2:c.t=="O"?2.6:.7+.8*(COMVP-icons(c));
function held(h,rl){let s=0;for(const q of h.sl)s+=q.c?HOLD(q.c)*(rl>1?.85:rl?.6:0):.3*Math.min(rl,2);return s}
function E(p,rl){const bk=book(p);let s=0;for(const c of all(p))s+=c.t=="A"?advE(c,bk,rl):c.t=="O"?itemE(c,bk,rl):0;s+=goal(p)*(p.pre=="Andersen"&&rl>0?.4:1);for(const h of p.ch)s+=h.v?est(h,rl):held(h,rl);return s}
const clone=p=>({...p,ch:p.ch.map(h=>({v:h.v,sl:h.sl.map(s=>({t:s.t,c:s.c}))}))});
const ST={},st=(k,x=1)=>{ST[k]=(ST[k]||0)+x};
// ---- actions
const slots=(p,c)=>{const o=[];p.ch.forEach((h,i)=>h.sl.forEach((s,j)=>{if(!s.c&&fits(s.t,c))o.push([i,j])}));return o};
// a tile must be placed when a space accepts it; otherwise it is discarded
function put(p,c,a,log){p.ch[a[0]].sl[a[1]].c=c;if(log)log.push(["put",c])}
const draw1=g=>{if(!g.bag.length){g.bag=shuf(g.dis);g.dis=[]}return g.bag.pop()};
const newCh=v=>({v,sl:Array.from({length:ch[v][0]},()=>({t:"*",c:null}))});
// the best way to place a group (bots): tile after tile, keeping the best w books at each step
function bestLot(p,lot,rl,w=14){const c0=lot.slice().sort((a,b)=>(a.t=="C")-(b.t=="C"));let S=[{q:p,act:[],e:0}];
  for(const c of c0){const nx=[];for(const z of S){const o=slots(z.q,c),seen=new Set();if(!o.length)nx.push({q:z.q,act:[...z.act,null],e:E(z.q,rl)});
    for(const a of o){const k=a[0]+z.q.ch[a[0]].sl[a[1]].t;if(seen.has(k))continue;seen.add(k);const r=clone(z.q);put(r,c,a);nx.push({q:r,act:[...z.act,a],e:E(r,rl)})}}
    nx.sort((a,b)=>b.e-a.e);S=nx.slice(0,w)}
  return[S[0].e,lot.map(c=>S[0].act[c0.indexOf(c)])]}
function newGame(){const g={N,round:0,first:R()*N|0,P:[],bag:[],dis:[],lots:[],played:[]};
  for(const[k,n,t,s,q]of CHARS)for(let i=0;i<k;i++)g.bag.push(mk(t,n,q,s));for(const i of ITEMS)g.bag.push(mk("O",i[0],i[1]));for(const a of ADV)g.bag.push(mk("A",a[0],""));shuf(g.bag);
  const W=shuf(Object.keys(wr));for(let i=0;i<N;i++){const h=shuf([1,2,3,4,5,6,7,8,9,10]);g.P.push({id:i,offer:[W[2*i],W[2*i+1]],hand:h.slice(0,HAND),deck:h.slice(HAND),ch:[]});setWriter(g.P[i],W[2*i])}return g}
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
function botTurn(g,k,log){const z=g.played[k],p=g.P[z.id];startTurn(g,k);
  // the waiting tiles are placed again together with the group
  const w=cont(p.ch[0]),q0=clone(p);for(const s of q0.ch[0].sl)s.c=null;const L=g.lots.map((l,i)=>l&&[i,...bestLot(q0,l.concat(w),g.rl)]).filter(Boolean);let b=L[0];for(const l of L)if(l[1]>b[1])b=l;
  if(k==0){st("choix");const v=L.map(l=>l[1]).sort((a,c)=>c-a);st("ecart_lots",v[0]-v[v.length-1]);st("pris1_"+g.lots[b[0]].length);g.lots.forEach(l=>st("vu_"+l.length))}
  const lot=g.lots[b[0]];g.lots[b[0]]=null;st("prises",lot.length);for(const s of p.ch[0].sl)s.c=null;lot.concat(w).forEach((c,i)=>{const a=b[2][i];if(a){put(p,c,a,i<lot.length||!a[0]?(i<lot.length?log:null):log);if(!a[0])st("attente");else if(i>=lot.length)st("sortie")}else{st("perdue");if(g.round==1)st("perdue1");if(log)log.push(["lost",c]);g.dis.push(c)}})}
function endRound(g){for(const l of g.lots)if(l){st("reste_"+l.length);g.dis.push(...l)}g.lots=[];g.first=g.played[0].id;for(const p of g.P)if(p.deck.length)p.hand.push(p.deck.pop())}
function autoGame(){const g=newGame();for(const p of g.P)setWriter(p,p.offer[R()*2|0]);for(let r=0;r<RN;r++){startRound(g);for(const p of order(g))play(g,p,botChapter(g,p));sortPlayed(g);g.played.forEach((_,k)=>botTurn(g,k));endRound(g)}return g}
return{profile,N,RN,WAIT,ST,CH:ch,WR:wr,item,adv,newGame,setWriter,startRound,order,chapterOptions,botChapter,play,sortPlayed,startTurn,botTurn,endRound,autoGame,score,all,cont,slots,fits,put,raw,book,blockScore:(h,p)=>score(p).blocks[p.ch.indexOf(h)],chapterScore:h=>chV(h.v,cont(h)),goalState:h=>{const q=ch[h.v],cs=cont(h);return!q[1]?"":!GOAL[q[1]][0](cs,q[0]-cs.length)?"ko":cs.length==q[0]?"ok":""},tileScore:(c,h,p)=>c.t=="A"||c.t=="O"?bookV(c,book(p)):tileV(c,count(cont(h),h.sl.length)),seed:()=>seed,setSeed:v=>{seed=v}};
}
root.OUATENGINE={makeEngine,icons,COMVP,CHARS,LEG,legVP,links,ITEMS,ADV,CH,WR};
if(typeof module!=="undefined")module.exports=root.OUATENGINE;
})(typeof window!=="undefined"?window:globalThis);
