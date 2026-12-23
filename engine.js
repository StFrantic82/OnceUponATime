// Once Upon a Time V3 — game engine and bots, shared by the app (play.js) and the simulations (tools/v3/sim.js).
// Effects are coded by card, with short names; play.js maps them to the cards of game-data.js. Change a card in both files.
// Chapters use their printed numbers (0 = the Preface). Slot order = order of the slots in game-data.js.
// Context x: {g, rl: rounds left, real, log} for a real move, {sim:1} while a bot thinks, human:1 when a person plays:
// then every choice is pushed to g.todo and asked by the interface instead of being decided here.
(function (root) {
function makeEngine(N, OPT = {}, seed = 1) {
const R=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const T='CFRI';// Charme Force Ruse Intelligence ; M = Magie, a wild tag: for each effect it counts as the tag that suits best
const kinds=cs=>{const k=new Set(cs.flatMap(c=>[...c.tags]).filter(t=>t!='M'));return Math.min(4,k.size+cs.reduce((a,c)=>a+[...c.tags].filter(t=>t=='M').length,0))};
let uid=0;const mk=(t,n,s,tags,x={})=>({t,n,s,tags,...x});
const COM=[[5,'Souris','G','C'],[4,'GarconPerdu','G','R'],[6,'Nain','G','F'],[3,'Fee','G','M'],[4,'Soldat','B','I'],[4,'Pirate','B','R'],[1,'SorciereG','G','M'],[1,'SorciereB','B','M'],[1,'SorciereS','G','M'],[1,'SorciereE','B','M'],[1,'Epouvantail','G','CI'],[1,'FerBlanc','G','CR'],[1,'Lion','G','CF'],[1,'Geppetto','G','IF'],[1,'Grillon','G','IR'],[1,'Aladin','G','FR']];
const RN=6,HAND=OPT.hand||4,DK=[1,2,3,4,5,6,7,8,9,10];
const B1=OPT.B||{};const LEG=[['Belle','G','I',1],['ReineCoeur','B','F',1],['Cheshire','B','RI',1],['PeterPan','G','R',1],['Sirene','G','C',B1.csir||1],['Chapelier','G','I',(OPT.B||{}).chap||1],['Alice','G','I',1],['Genie','G','M',2],['Loup','B','F',1],['Chasseur','G','F',1],['Crochet','B','R',1],['Cendrillon','G','C',1],['Robin','G','FR',1],['Clochette','G','M',1],['BlancheNeige','G','C',1],['MechanteReine','B','CI',2],['Bete','B','F',3],['Dorothy','G','C',2],['Pinocchio','G','I',3],['ChatBotte','G','R',2],['BonneFee','G','M',3],['Sherif','B','R',B1.csh||2],['MagicienOz','G','I',B1.coz||1],['SorciereMers','B','M',1],['Chaperon','G','C',1],['LapinBlanc','G','I',OPT.B&&OPT.B.lap||1],['BelleBois','G','M',3],['Tracassin','B','F',B1.trac||1]];
const B0={livre:(OPT.B||{}).livre||6};
const ITE=[['Livre',B0.livre,'MM'],['Miroir',1,''],['Tapis',2,'R'],['Rose',4,'C'],['Horloge',3,'I'],['Bottes',4,'R'],['Lampe',6,'M'],['Carrosse',1,'C'],['Pomme',3,'F','B'],['Pantoufle',4,'C'],['Epee',5,'F'],['Couronne',2,''],['Souliers',4,'C'],['Contrat',4,'M'],['Rouet',4,'I'],['Navire',7,'R']].map(a=>(OPT.B||{})['p'+a[0]]?[a[0],OPT.B['p'+a[0]],...a.slice(2)]:a);
const QUE=['Q_C','Q_F','Q_R','Q_I','Q_M','PaysImaginaire','Morsure','MaisonSept','Briques','TridentRoi','Pacte','DernierVoeu'];
const CH=Object.assign({1:'****',2:'LCCO',3:'PPP',4:'LC*',5:'APP*',6:'*GB',7:'COO',8:'A*',9:'C',10:'**'},OPT.CH||{});// FX: the effect of each Chapter, by number. 1 completed 5 VP, 2 different tags, 3 and 8 Adventure, 4 unlock, 5 identical tags, 6 completed 2 XP + 3 VP, 7 Items, 9 XP, 0 none
const FX=Object.assign({0:0,1:1,2:2,3:5,4:4,5:3,6:6,7:7,8:8,9:9,10:0},OPT.fx||{});const ADV=Object.keys(FX).map(Number).filter(v=>FX[v]==3||FX[v]==8);// the 2 Chapters that give an Adventure, and nothing else
const PRE={Perrault:4,Grimm:2,Andersen:0,Collodi:1,Carroll:4,Barrie:3,Baum:2,Beaumont:3,Galland:1,Pyle:1};// starting coins; a Preface holds no tile (Matthieu)
for(const k in OPT.pc||{})PRE[k]=OPT.pc[k];
// one Legendary per player in each round, and one group more than players
const LOTS=OPT.lots||{2:[[0,1],[2,0],[1,1]],3:[[0,1],[2,0],[1,1],[1,1]],4:[[0,1],[1,1],[0,2],[2,0],[2,0]]}[N];
const fits=(s,c)=>s=='*'||(s==c.t)||((c.t=='C'||c.t=='L')&&(s=='P'||s==c.s));
// XP to reach level 2, then more XP to reach level 3
const XPC={Perrault:[1,4],Grimm:[1,4],Andersen:[3,5],Collodi:[2,5],Carroll:[2,3],Barrie:[2,3],Baum:[1,3],Beaumont:[2,3],Galland:[2,3],Pyle:[3,4]};Object.assign(XPC,OPT.xc||{});
const c2=p=>XPC[p.pre][0],c3=p=>XPC[p.pre][0]+XPC[p.pre][1];
const B=Object.assign({Grimm:3,Collodi:2,Carroll:3,ander:1,andD:2,Galland:3,Pyle:1,pyS:3,mark:2.2,mkc:2,sixV:3,col2:2,unb:2,Barrie:2,Baum:3,Perrault:3,witch:1,four:4,mers:2,crown:3,crownV:2,pacte:3,pactXP:3,belle:1,briques:6,pair:4,wish:7,hunter:5,bite:8,trid:5,slip:4,cind:5,bel:2,garcon:5,Beaumont:4,navire:2,items:3,same:[0,1,3,6,10],sir:4,hat:4,road:5,road2:8,wheel:2,all:5,nine:2,gx:2,boys:2,dwarf:2},OPT.B||{});
// ---- scoring of one chapter
const cand=[['C','G','C'],['C','G','F'],['C','G','R'],['C','G','I'],['C','G','M'],['C','B','R'],['C','B','I']].map(a=>mk(a[0],'_','x',a[2],{s:a[1]}));
const cl=[['G','C'],['G','F'],['G','I'],['G','M'],['B','F']].map(a=>mk('L','_',a[0],a[1],{cost:3,xp:0,up:0}));
const cO=[mk('O','_',null,'')],cA=[mk('A','_',null,'')];
function raw(v,cs,nslots,est,src,bk=''){
  let L=null;for(const c of cs)if(c.t=='L'&&(!L||c.up>L.up))L=c;
  const full=cs.length==nslots;const w=c=>c.up?1:est?0.25+0.55*c.xp/c.cost:0;
  const calc=(rec,ML)=>{const k={C:0,F:0,R:0,I:0,M:0};for(const t of bk)k[t]++;for(const c of cs){for(const t of c.tags)k[t]++;if(c.n=='Miroir'&&ML)for(const t of ML.tags)k[t]++}
    const J=k.M;let d=0,m=0;for(const t of T){if(k[t])d++;if(k[t]>m)m=k[t]}d=Math.min(4,d+J);m+=J;for(const t of T)k[t]+=J;
    const pc=cs.filter(c=>c.t=='C'||c.t=='L'),g=cs.filter(c=>c.s=='G').length,b=cs.filter(c=>c.s=='B').length;let s=0;const add=(n,x)=>{s+=x;if(rec&&x)src(n,x)};
    if(FX[v]==2)add('chap',2*d);if(FX[v]==5)add('chap',B.same[Math.min(3,m)]);if(FX[v]==7)add('chap',B.items*cs.filter(x=>x.t=='O').length);
    for(const c of cs){switch(c.n){
      case'Epee':add('objet',2*k.F);break;case'GarconPerdu':add('commun',cs.some(x=>x.t=='A')?B.boys:0);break;case'Souliers':add('objet',cs.filter(x=>x.t=='O').length>1?B.pair:0);break;case'Rouet':add('objet',B.wheel*cs.filter(x=>x.t=='C').length);break;case'Pantoufle':add('objet',B.slip*cs.reduce((q,o)=>q+(o.t=='L'?(o.up?1:est?.5:0):0),0));break;
      case'Q_C':case'Q_F':case'Q_R':case'Q_I':case'Q_M':{const q=k[c.n[2]];add('quete',c.n=='Q_M'?[0,3,7][Math.min(2,q)]:q>2?8:q>1?4:0);break}
      case'PaysImaginaire':add('quete',[0,0,0,B.road,B.road2][new Set(cs.map(x=>x.t)).size]);break;case'Morsure':add('quete',b>1&&!g?B.bite:0);break;case'MaisonSept':add('quete',g>1&&!b?B.garcon:0);break;
      case'Briques':add('quete',cs.filter(x=>x.t=='C').length>1?B.briques:0);break;
      case'TridentRoi':add('quete',cs.some(x=>x.t=='O')?B.trid:0);break;case'Pacte':if(L)add('quete',5*(L.up?1:est?.5:0));break;case'DernierVoeu':add('quete',cs.filter(x=>x.t=='A').length>1?B.wish:0);break;
      case'BlancheNeige':add('legende',w(c)*2*cs.filter(x=>x.t=='C').length);break;case'MechanteReine':add('legende',w(c)*2*k.C);break;case'Bete':add('legende',b==1?6*w(c):0);break;
      case'Clochette':add('legende',w(c)*2*k.M);break;case'Dorothy':add('legende',w(c)*2*new Set(cs.map(x=>x.t)).size);break;case'Sirene':add('legende',w(c)*B.sir*cs.filter(x=>x.t=='O').length);break;case'Chapelier':add('legende',w(c)*B.hat*cs.filter(x=>x.t=='A').length);break;case'Pinocchio':add('legende',full?7*w(c):0);break;case'Sherif':add('legende',w(c)*2*k.R);break;
      case'MagicienOz':add('legende',w(c)*2*k.I);break;}}
    return s};
  let ML=L,s=calc(false,L);if(cs.some(c=>c.n=='Miroir'))for(const c of cs)if(c.t=='L'&&c!==L){const q=calc(false,c);if(q>s){s=q;ML=c}}if(src)calc(true,ML);return s}
const memo=new Map();
const compVal=(v,cs)=>compV(v,cs);
function compV(n,cs){const v=FX[n];return(v==4?B.four+(cs.some(c=>c.t=='L'&&!c.up)?3.5:0):v==6?B.sixV+.8*B.gx:v==1?B.all:0)}
function chEst(c,rl){let key=c.v+(c.done?'d':'')+c.bk+'|'+rl+'|';const cs=[];for(const s of c.sl){key+=s.c?s.c.n+(s.c.t=='L'?s.c.up?'!':s.c.xp:''):s.t;key+=',';if(s.c)cs.push(s.c)}
  let m=memo.get(key);if(m!==undefined)return m;const n=c.sl.length,a=raw(c.v,cs,n,true,0,c.bk);let e=n-cs.length,r=a;
  if(e){if(rl>0){const f=cs.slice();for(const s of c.sl)if(!s.c){const pool=s.t=='O'?cO:s.t=='A'?cA:s.t=='L'?cl:cand.filter(x=>fits(s.t,x));let b=null,bs=-99;for(const x of pool){f.push(x);const y=raw(c.v,f,n,true,0,c.bk);f.pop();if(y>bs){bs=y;b=x}}f.push(b)}
    const id=raw(c.v,f,n,true,0,c.bk)+(c.done?0:compVal(c.v,f));const la=Math.pow(.65,e)*rl/(rl+1);r=a+la*Math.max(0,id-a)+e*.3*Math.min(rl,3)/3}}
  if(memo.size>4e5)memo.clear();memo.set(key,r);return r}
// ---- player
const all=p=>{const o=[];for(const c of p.ch)for(const s of c.sl)if(s.c)o.push(s.c);return o};
const has=(p,n)=>{for(const c of p.ch)for(const s of c.sl)if(s.c&&s.c.n==n&&(s.c.t!='L'||s.c.up))return true;return false};
const lvl=p=>p.pxp>=c3(p)?3:p.pxp>=c2(p)?2:1;
function book(p){const real=p.ch.slice(1),A=all(p);const f=(c,g)=>{const cs=c.sl.filter(s=>s.c).map(s=>s.c);return g(cs,c)?1:0},cn=g=>p.ch.reduce((a,c)=>a+f(c,g),0);
  switch(p.pre){case'Perrault':return B.Perrault*A.filter(c=>c.t=='O').length;case'Grimm':return B.Grimm*cn(cs=>cs.some(c=>c.s=='G')&&cs.some(c=>c.s=='B'));case'Andersen':return B.ander*p.ch.reduce((a,c)=>a+c.sl.filter(s=>!s.c).length,0);
  case'Galland':return B.Galland*A.reduce((a,c)=>a+[...c.tags].filter(t=>t=='M').length,0);case'Pyle':return B.Pyle*A.filter(c=>c.s=='G').length;
  case'Collodi':return B.Collodi*cn((cs,c)=>c.v&&cs.length==c.sl.length);case'Carroll':return B.Carroll*cn((cs,c)=>kinds([...cs,{tags:c.bk}])>2);case'Barrie':return B.Barrie*cn(cs=>cs.filter(c=>c.t=='C').length>1);
  case'Baum':return B.Baum*A.filter(c=>c.t=='A').length;case'Beaumont':return B.Beaumont*A.filter(c=>c.t=='L'&&c.up).length}}
const coinV=(x,rl)=>rl<=0?0.02*x:.55*Math.min(x,7)+.2*Math.max(0,x-7);
const PV={Belle:.35,ReineCoeur:.45,Cheshire:.3};
function E(p,rl){let s=p.vp+coinV(p.coins,rl)+p.xp*(rl>0?.95:.5);for(const c of p.ch)s+=chEst(c,rl);
  const b=p.pre=='Andersen'&&rl>0?Math.min(book(p),4*B.ander):book(p),l=lvl(p);if(l==3)s+=b+rl*.7;else if(rl>=0){const bb=(b+rl*.7);s+=bb*(.15+.75*p.pxp/c3(p))*(rl>0?1:0)+(l>1?0:.7*p.pxp)}
  let up=0;for(const c of all(p)){if(c.t=='L'){if(c.up)up++;const w=c.up?1:(.25+.55*c.xp/c.cost)*(rl>0?1:0);if(PV[c.n])s+=PV[c.n]*rl*w*(c.up?1:.8);
      else if(!c.up){const iv={Alice:3.5,Chaperon:2.8,LapinBlanc:c.n=='LapinBlanc'?.4+1.5*nearby(p,c).length:0,SorciereMers:B.mers*Math.max(0,all(p).filter(k=>k.t=='L'&&!k.up).length-1)+.3*rl,BelleBois:1,PeterPan:1.2+.2*rl,Genie:2.4,Loup:3.6,Chasseur:4.2,Crochet:1.5,Cendrillon:4,Robin:Math.min(3,p.coins+1)*1.4}[c.n];if(iv)s+=iv*w}}
    else if(c.n=='Rose')s+=.55*rl;else if(c.n=='Horloge')s+=.6*rl}
  if(has(p,'ChatBotte'))s+=p.coins*(rl?.5:1);if(has(p,'BonneFee'))s+=2*up+.4*rl;if(has(p,'SorciereMers'))s+=B.mers*all(p).filter(c=>c.t=='L'&&!c.up).length+.4*rl;if(has(p,'Contrat'))s-=B.pacte;if(has(p,'Tracassin'))s+=.75*rl;if(has(p,'Navire'))s+=B.navire*all(p).filter(c=>c.t=='O').length+.4*rl;return s}
const cpCard=c=>c.t=='L'?{...c}:c;
function clone(p){return{...p,ch:p.ch.map(c=>({v:c.v,done:c.done,bk:c.bk,mk:c.mk,sl:c.sl.map(s=>({t:s.t,c:s.c?cpCard(s.c):null}))}))}}
const ST={};const st=(k,x=1)=>{ST[k]=(ST[k]||0)+x};
// x: {g,real}
const later=(x,o)=>{if(!x.human)return false;x.g.todo.push(o);return true};
const note=(x,...a)=>{if(x.real&&x.log)x.log.push(a)};
function gain(p,k,n,x){p[k]+=n;if(k=='xp'&&has(p,'Tracassin'))gain(p,'coins',n,x);if(x.real&&n>0){st('gain_'+k,n);p.tot[k]+=n}}
const opp=(p,x)=>x.g.P.filter(q=>q.id!=p.id);
function drawC(g){if(!g.cd.length){g.cd=shuf(g.cdis);g.cdis=[]}return g.cd.pop()}
function unlockHere(p,h,x){const l=h.sl.filter(s=>s.c&&s.c.t=='L'&&!s.c.up).map(s=>s.c);if(!l.length||(l.length>1&&later(x,{k:'free',only:l})))return;awaken(p,l.sort((a,b)=>(b.cost-b.xp)-(a.cost-a.xp))[0],x)}
function complete(p,x){for(const c of p.ch)if(!c.done&&c.v&&c.sl.every(s=>s.c)){c.done=true;if(x.real)st('complete');note(x,'full',c.v);
  if(FX[c.v]==1)p.vp+=B.all;if(FX[c.v]==6){p.vp+=B.sixV;gain(p,'xp',B.gx,x)}if(FX[c.v]==4){p.vp+=B.four;unlockHere(p,c,x)}}}
// Bookmarks: C F R I = that tag for the Chapter, v / c / x = 2 VP / 2 coins / 2 XP, m = move or swap once. There are 8 in all, one of each, visible from the start; 7 can be
// gained at most (3 Fairies, 2 with Collodi, Book of Tales, White Rabbit). h = the Chapter of the tile, or nothing when the player chooses it.
const MARKS=['C','F','R','I','v','c','x','m'];
function setMark(p,h,m,x){h.mk+=m;const n=B.mkc;if(m=='v')p.vp+=n;else if(m=='c')gain(p,'coins',n,x);else if(m=='x')gain(p,'xp',n,x);else if(m=='m')move(p,x);else h.bk+=m;if(x.real){st('marque');st('marque_'+m)}note(x,'mark',m)}
function bookmark(p,h,x){if(later(x,{k:'mark',h:h?p.ch.indexOf(h):-1}))return;if(x.sim){p.vp+=B.mark;return}
  let b=null,bs=-1e9;x.g.marks.forEach((m,i)=>{if(m)p.ch.forEach((c,j)=>{if(!c.v||(h&&c!==h))return;const q=clone(p);setMark(q,q.ch[j],m,simx(p,x));const e=E(q,x.rl);if(e>bs){bs=e;b=[i,j,m]}})});
  if(b){x.g.marks[b[0]]=null;setMark(p,p.ch[b[1]],b[2],x)}else if(x.real)st('marque_vide')}
// White Rabbit: the immediate effects of the Commons of its Chapter, once more
const INST=['Fee','Souris','Nain','SorciereG','SorciereB','SorciereS','SorciereE','Soldat','Pirate'];
const nearby=(p,c)=>{const h=p.ch.find(h=>h.sl.some(s=>s.c===c));return h?h.sl.filter(s=>s.c&&INST.includes(s.c.n)).map(s=>s.c):[]};
function instant(p,c,x){
  switch(c.n){case'Souris':gain(p,'xp',1,x);break;case'Fee':bookmark(p,p.ch.find(h=>h.sl.some(s=>s.c===c)),x);break;case'Nain':gain(p,'coins',B.dwarf,x);break;case'SorciereG':case'SorciereB':case'SorciereS':case'SorciereE':if(x.real)p.tot.xp+=B.witch;addP(p,B.witch,x);break;
   case'Soldat':if(x.sim)p.vp+=.3;else if(p.deck.length&&!later(x,{k:'soldier',n:1})){p.hand.push(p.deck.pop());p.deck.unshift(p.hand.splice(R()*p.hand.length|0,1)[0])}break;
   case'Pirate':if(x.sim)p.coins+=x.steal;else for(const q of opp(p,x))if(q.coins){q.coins--;gain(p,'coins',1,x)}}}
function discard(p,s,x){const c=s.c;s.c=null;note(x,'drop',c);if(x.real){st('defausse');if(c.t=='C')x.g.cdis.push(c)}}
function slots(p,c){const o=[];p.ch.forEach((h,i)=>h.sl.forEach((s,j)=>{if(!s.c&&fits(s.t,c))o.push([i,j])}));return o}
function put(p,c,a,x){const s=p.ch[a[0]].sl[a[1]];if(s.c)discard(p,s,x);s.c=c;note(x,'put',c);
  if(c.t=='L'){if(p.pre=='Andersen'&&!p.fl){p.fl=1;gain(p,'xp',1,x)}}
  const o=x.sim?[]:opp(p,x);
  instant(p,c,x);
  switch(c.n){case'Couronne':if(!later(x,{k:'Couronne',c})){const n=Math.min(B.crown,p.coins);p.coins-=n;p.vp+=B.crownV*n;if(x.real){st('couronne');st('couronne_pieces',n)}}break;case'Contrat':gain(p,'xp',B.pactXP,x);break;
   case'Livre':bookmark(p,p.ch[a[0]],x);break;
   case'Tapis':takeCommon(p,3,x);break;
   case'Bottes':move(p,x);move(p,x);break;case'Lampe':freeUp(p,x);break;case'Carrosse':quest(p,x);break;case'Pomme':if(x.sim)p.vp+=N-1;else for(const q of o){if(q.vp>0)q.vp--;p.vp++}}
  if(p.pre=='Grimm'&&c.s=='B')gain(p,'coins',1,x);if(p.pre=='Galland'&&c.tags.includes('M'))gain(p,'coins',1,x);
  complete(p,x)}
function takeCommon(p,k,x){if(later(x,{k:'common',n:k}))return;if(x.sim){p.vp+=1.5;return}let b=null,bs=-1e9,cs=[];for(let i=0;i<k;i++){const c=drawC(x.g);if(c)cs.push(c)}for(const c of cs)for(const a of slots(p,c)){const q=clone(p);put(q,c,a,simx(p,x));const e=E(q,x.rl);if(e>bs){bs=e;b=[c,a]}}for(const c of cs)if(!b||c!==b[0])x.g.cdis.push(c);if(b)put(p,b[0],b[1],x)}
// best place for one of these tiles; returns it, or nothing when none fits
function placeBest(p,cs,x){let b=null,bs=-1e9;for(const c of cs)for(const a of slots(p,c)){const q=clone(p);put(q,cpCard(c),a,simx(p,x));const e=E(q,x.rl);if(e>bs){bs=e;b=[c,a]}}if(b)put(p,b[0],b[1],x);return b&&b[0]}
// Grimm: Commons until there is a Good and a Bad
function drawPair(g){const o={};for(let i=0;i<60&&!(o.G&&o.B);i++){const c=drawC(g);if(!c)break;if(o[c.s])g.cdis.push(c);else o[c.s]=c}return[o.G,o.B].filter(Boolean)}
function pair(p,x){if(later(x,{k:'pair'}))return;if(x.sim){p.vp+=3.5;return}for(const c of drawPair(x.g))if(!placeBest(p,[c],x))x.g.cdis.push(c)}
// Andersen: discard up to 2 of your tiles, 2 VP each
function sacrifice(p,x){if(later(x,{k:'andersen',n:2}))return;if(x.sim){p.vp+=3;return}for(let i=0;i<2;i++){let b=null,bs=E(p,x.rl);for(const h of p.ch)for(const s of h.sl)if(s.c){const k=s.c;s.c=null;const e=E(p,x.rl)+B.andD;s.c=k;if(e>bs){bs=e;b=s}}if(!b)return;discard(p,b,x);p.vp+=B.andD}}
const simx=(p,x)=>x.sim?x:{sim:1,g:x.g,rl:x.rl,steal:opp(p,x).filter(q=>q.coins).length,depth:1};
function addP(p,n,x){for(let i=0;i<n&&p.pxp<c3(p);i++){p.pxp++;if(p.pxp==c2(p))lv2(p,x)}}
function lv2(p,x){if(x.real)st('pref2');switch(p.pre){case'Perrault':buy(p,x,2);break;case'Grimm':pair(p,x);break;case'Andersen':sacrifice(p,x);break;case'Galland':buy(p,x,99,4);break;case'Pyle':if(!later(x,{k:'Robin',w:'Pyle',m:B.pyS})){const n=Math.min(B.pyS,p.coins);p.coins-=n;p.vp+=2*n}break;case'Collodi':for(let i=0;i<B.col2;i++)bookmark(p,null,x);break;
  case'Carroll':{const n=p.ch.filter(c=>c.v&&!c.done).length;gain(p,'coins',B.unb*n,x);break}case'Barrie':takeCommon(p,3,x);break;case'Baum':quest(p,x);break;case'Beaumont':freeUp(p,x)}}
function freeUp(p,x,not){if(later(x,{k:'free',not}))return;let b=null,bs=-1;for(const c of all(p))if(c.t=='L'&&!c.up&&c!==not){const v=c.cost-c.xp;if(v>bs){bs=v;b=c}}if(b)awaken(p,b,x)}
function awaken(p,c,x){c.up=1;c.xp=c.cost;if(x.real){st('eveil');st('eveil_'+c.n)}if(has(p,'Rose'))p.vp+=2;if(p.pre=='Beaumont')gain(p,'coins',1,x);note(x,'wake',c);if(['Genie','Loup','Chasseur','Crochet','Robin','Chaperon'].includes(c.n)&&later(x,{k:c.n,c}))return;
  switch(c.n){case'Alice':gain(p,'xp',1,x);quest(p,x);break;case'PeterPan':move(p,x);move(p,x);break;
   case'Chaperon':{const h=p.ch.find(h=>h.sl.some(s=>s.c===c)),b=h.sl.some(s=>s.c&&s.c.s=='B');gain(p,'xp',2,x);if(b)gain(p,'coins',2,x);break}
   case'LapinBlanc':for(const k of nearby(p,c))instant(p,k,x);break;
   case'BelleBois':for(const k of all(p))if(k.t=='L'&&!k.up&&all(p).includes(k)){awaken(p,k,x);p.vp+=B.belle}break;case'Genie':{p.vp+=1;gain(p,'xp',2,x);break}
   case'Loup':{const h=p.ch.find(h=>h.sl.some(s=>s.c===c));let b=null,bs=-1e9;for(const s of h.sl)if(s.c&&s.c.s=='G'){const k=s.c;s.c=null;const e=E(p,x.rl);s.c=k;if(e>bs){bs=e;b=s}}if(b){discard(p,b,x);p.vp+=5}break}
   case'Chasseur':{let b=null,bs=-1e9;for(const h of p.ch)for(const s of h.sl)if(s.c&&s.c.s=='B'){const k=s.c;s.c=null;const e=E(p,x.rl);s.c=k;if(e>bs){bs=e;b=s}}if(b){discard(p,b,x);p.vp+=B.hunter}break}
   case'Crochet':if(x.sim)p.vp+=1.5;else{let b=null,bs=E(p,x.rl);for(const q of opp(p,x))for(const h of q.ch)for(const s of h.sl)if(s.c&&s.c.t=='C')for(const h2 of p.ch)for(const s2 of h2.sl)if(s2.c&&s2.c.t=='C'&&s2.c.s==s.c.s&&s2.c.n!=s.c.n){const k=s2.c;s2.c=s.c;const e=E(p,x.rl);s2.c=k;if(e>bs+.01){bs=e;b=[s,s2]}}if(b){const k=b[0].c;b[0].c=b[1].c;b[1].c=k}}break;
   case'Cendrillon':buy(p,x,99,B.cind);break;case'Robin':{const n=Math.min(3,p.coins);p.coins-=n;p.vp+=2*n;break}}}
function move(p,x,opt={}){if(later(x,{k:'move',opt}))return;// best move to a free slot (from incomplete chapters) or swap of two cards
  if(x.depth>1)return;const x2={...simx(p,x),depth:2};let bs=E(p,x.rl)+.05,b=null;const A=[];p.ch.forEach((h,i)=>h.sl.forEach((s,j)=>A.push([i,j,s,h])));
  for(const a of A){if(!a[2].c||(opt.only&&a[2].c.n!=opt.only))continue;for(const d of A){if(d[0]==a[0]||!fits(d[2].t,a[2].c))continue;
    if(d[2].c){if(opt.mode=='move'||!fits(a[2].t,d[2].c)||(!opt.only&&a[0]>d[0])||(opt.same&&a[2].c.t!=d[2].c.t)||opt.only)continue}else if(opt.mode=='swap')continue;
    const q=clone(p),s=q.ch[a[0]].sl[a[1]],t=q.ch[d[0]].sl[d[1]];[s.c,t.c]=[t.c,s.c];q.coins-=opt.cost||0;complete(q,x2);const e=E(q,x.rl);if(e>bs){bs=e;b=[a,d]}}}
  if(b){const s=b[0][2],t=b[1][2];[s.c,t.c]=[t.c,s.c];p.coins-=opt.cost||0;if(x.real)st('deplacement');note(x,'move');complete(p,x)}}
const price=(p,o,red)=>Math.max(0,o.price-red-(has(p,'Belle')?B.bel:0)-(p.pre=='Perrault'&&!p.fo?1:0));
function buy(p,x,red=0,maxp=99){if(later(x,{k:'buy',red,maxp}))return;if(x.sim&&x.depth>1)return;const x2={...simx(p,x),depth:2};let bs=E(p,x.rl)+.05,b=null;for(const o of x.g.items){if(!o||o.price>maxp)continue;const c=price(p,o,red);if(c>p.coins)continue;for(const a of slots(p,o)){const q=clone(p);q.coins-=c;put(q,o,a,x2);const e=E(q,x.rl);if(e>bs){bs=e;b=[o,a,c]}}}
  if(b){p.coins-=b[2];if(x.real){x.g.items[x.g.items.indexOf(b[0])]=null;st('objets');p.fo=1}put(p,b[0],b[1],x)}}
function quest(p,x){if(later(x,{k:'quest'}))return;if(x.sim&&x.depth>1){p.vp+=2.5;return}let bs=-1e9,b=null;const x2={...simx(p,x),depth:2};for(const o of x.g.quests){if(!o)continue;for(const a of slots(p,o)){const q=clone(p);put(q,o,a,x2);const e=E(q,x.rl);if(e>bs){bs=e;b=[o,a]}}}
  if(b){if(x.real){x.g.quests[x.g.quests.indexOf(b[0])]=null;st('quetes')}put(p,b[0],b[1],x)}}
function placeXP(p,x){let guard=0;while(p.xp>0&&guard++<30){let bs=-1e9,b=null;const x2={...simx(p,x),depth:2};const cost=c=>c.cost-c.xp;
    const Ls=all(p).filter(c=>c.t=='L'&&!c.up);for(let i=-1;i<Ls.length;i++){if(i<0&&p.pxp>=c3(p))continue;const q=clone(p);let u;if(i<0){u=Math.min(p.xp,p.pxp<c2(p)?c2(p)-p.pxp:c3(p)-p.pxp);q.xp-=u;addP(q,u,x2)}else{const c=all(q).filter(c=>c.t=='L'&&!c.up)[i];u=Math.min(p.xp,cost(c));q.xp-=u;c.xp+=u;if(cost(c)<=0)awaken(q,c,x2)}
      const e=(E(q,x.rl)-E(p,x.rl))/Math.max(1,u);if(e>bs){bs=e;b=[i,u]}}
    if(!b)break;if(b[0]<0){p.xp-=b[1];addP(p,b[1],x)}else{const c=Ls[b[0]];p.xp-=b[1];c.xp+=b[1];if(cost(c)<=0)awaken(p,c,x)}}}
// enumerate placements of a lot on a clone; returns [value,actions]
function bestLot(p,lot,x){let bs=-1e9,b=null;const rec=(q,i,act)=>{if(i==lot.length){const e=E(q,x.rl);if(e>bs){bs=e;b=act}return}
    const c=lot[i];let o=slots(q,c);const seen=new Set();if(!o.length){rec(q,i+1,[...act,null]);q.ch.forEach((h,a)=>h.sl.forEach((s,j)=>{if(fits(s.t,c))o.push([a,j])}))}
    for(const a of o){const k=a[0]+q.ch[a[0]].sl[a[1]].t+(q.ch[a[0]].sl[a[1]].c?a[1]:'');if(seen.has(k))continue;seen.add(k);const r=clone(q);put(r,cpCard(c),a,x);rec(r,i+1,[...act,a])}};
  rec(p,0,[]);return[bs,b]}
const newCh=v=>({v,done:false,bk:'',mk:'',sl:[...CH[v]].map(t=>({t,c:null}))});
function pose(p,v,x){p.ch.push(newCh(v));if(p.pre=='Barrie'&&v<4)gain(p,'xp',1,x);if(FX[v]==9)gain(p,'xp',B.nine,x);if(v<4&&has(p,'Horloge'))p.vp+=2}
// ---- the game, step by step ----
function newGame(){const g={N,round:0,first:R()*N|0,P:[],items:[],quests:[],marks:[],cd:[],cdis:[],lots:[],played:[],todo:[],pk:Array(N).fill(0)};
  for(const[k,n,s,t]of COM)for(let i=0;i<k;i++)g.cd.push(mk('C',n,s,t));shuf(g.cd);g.ld=shuf(LEG.map(([n,s,t,c])=>mk('L',n,s,t,{cost:c,xp:0,up:0})));
  g.id=shuf(ITE.map(([n,c,t,s])=>mk('O',n,s||null,t,{price:c})));g.qd=shuf(QUE.map(n=>mk('A',n,null,'')));
  const prs=shuf(Object.keys(PRE));for(let i=0;i<N;i++){const h=shuf(DK.slice());g.P.push({id:i,offer:[prs[2*i],prs[2*i+1]],ch:[],coins:0,xp:0,pxp:0,vp:0,tot:{coins:0,xp:0},hand:h.slice(0,HAND),deck:h.slice(HAND)});setPreface(g.P[i],prs[2*i])}
  g.marks=MARKS.slice();refill(g);return g}
function setPreface(p,name){p.pre=name;p.coins=PRE[name];p.ch=[{v:0,done:false,bk:'',mk:'',sl:[]}]}
function refill(g){for(let i=0;i<=N;i++){if(!g.items[i])g.items[i]=g.id.pop()||null;if(!g.quests[i])g.quests[i]=g.qd.pop()||null}}
function startRound(g){g.round++;g.rl=RN-g.round;g.played=[];g.lots=LOTS.map(([c,l])=>{const o=[];for(let i=0;i<c;i++)o.push(drawC(g));for(let i=0;i<l;i++){const y=g.ld.pop();if(y)o.push(y)}return o.filter(Boolean)});for(const p of g.P)p.fl=p.fo=0}
const order=g=>g.P.map((_,i)=>g.P[(g.first+i)%N]);
// the Queen of Hearts adds 1 to the numbers of her owner, who may then tie with another player (and wins the tie)
function chapterOptions(g,p){if(has(p,'ReineCoeur'))return p.hand.slice();const o=p.hand.filter(v=>!g.played.some(z=>z.v+z.q==v));return o.length?o:p.hand.slice()}
function botChapter(g,p){const rl=g.rl,sx={sim:1,g,rl,steal:1,depth:2};let bs=-1e9,bv;
  for(const v of chapterOptions(g,p)){const q=clone(p);pose(q,v,sx);if(ADV.includes(v))q.vp+=1.5;const ahead=g.played.filter(z=>z.v+z.q>v).length+(N-1-g.played.length)*(10-v)/9*.9;const vs=g.lots.map(l=>bestLot(q,l,sx)[0]).sort((a,b)=>b-a);const lo=Math.floor(ahead),f=ahead-lo;const e=vs[lo]*(1-f)+(vs[lo+1]??vs[lo])*f;if(e>bs){bs=e;bv=v}}
  return bv}
function play(g,p,v){p.hand.splice(p.hand.indexOf(v),1);g.played.push({id:p.id,v,q:has(p,'ReineCoeur')?1:0,ord:g.played.length})}
function sortPlayed(g){const eff=z=>z.v+1.5*z.q;g.played.sort((a,b)=>eff(b)-eff(a)||a.ord-b.ord)}
function startTurn(g,k,x){const z=g.played[k],p=g.P[z.id];g.pk[p.id]+=k;if(k==0&&p.pre=='Collodi')gain(p,'coins',N,x);if(p.pre=='Baum')gain(p,'coins',1,x);
  if(p.pre=='Pyle'){const q=opp(p,x).sort((a,b)=>b.coins-a.coins)[0];if(q.coins){q.coins--;gain(p,'coins',1,x)}}
  if(has(p,'Cheshire'))move(p,x,{only:'Cheshire'});pose(p,z.v,x)}
function botTurn(g,k,log){const z=g.played[k],p=g.P[z.id],x={g,rl:g.rl,real:1,log};startTurn(g,k,x);
  const sx={...simx(p,x),depth:2};let bs=-1e9,b=null;g.lots.forEach((l,i)=>{if(!l)return;const[e,a]=bestLot(p,l,sx);if(e>bs){bs=e;b=[i,a]}});
  const lot=g.lots[b[0]];g.lots[b[0]]=null;lot.forEach((c,i)=>{st('pris_'+c.t);let a=b[1][i];const fr=slots(p,c);if(a&&p.ch[a[0]].sl[a[1]].c&&fr.length)a=fr[0];if(a)put(p,c,a,x);else{st('perdue');note(x,'lost',c);if(c.t=='C')g.cdis.push(c)}});
  if(p.pre=='Carroll'&&p.coins)move(p,x,{cost:1});if(ADV.includes(z.v))quest(p,x);buy(p,x);placeXP(p,x)}
function endRound(g){for(const l of g.lots)if(l)for(const c of l)if(c.t=='C')g.cdis.push(c);g.lots=[];g.first=g.played[0].id;refill(g);for(const p of g.P)if(p.deck.length)p.hand.push(p.deck.pop())}
const blockScore=(c,src)=>raw(c.v,c.sl.filter(s=>s.c).map(s=>s.c),c.sl.length,false,src,c.bk);
function score(p){const d={tokens:p.vp,blocks:p.ch.map(c=>blockScore(c)),preface:p.pxp>=c3(p)?book(p):0,other:(has(p,'ChatBotte')?p.coins:0)-(has(p,'Contrat')?B.pacte:0)+(has(p,'BonneFee')?2*all(p).filter(c=>c.t=='L'&&c.up).length:0)+(has(p,'SorciereMers')?B.mers*all(p).filter(c=>c.t=='L'&&!c.up).length:0)+(has(p,'Navire')?B.navire*all(p).filter(c=>c.t=='O').length:0)};d.total=d.tokens+d.preface+d.other+d.blocks.reduce((a,b)=>a+b,0);return d}
// What a player did in a finished game, for the statistics: gains, VP by source (their sum is the score), tiles, tags and sides
function profile(p){const d=score(p),A=all(p),n=f=>A.filter(f).length,tag=t=>A.reduce((a,c)=>a+[...c.tags].filter(q=>q==t).length,0)+p.ch.reduce((a,h)=>a+[...h.bk].filter(q=>q==t).length,0),up=n(c=>c.t=='L'&&c.up),v={chap:0,commun:0,legende:0,objet:0,quete:0};
  for(const h of p.ch)blockScore(h,(k,x)=>v[k]+=x);v.legende+=(has(p,'ChatBotte')?p.coins:0)+(has(p,'BonneFee')?2*up:0)+(has(p,'SorciereMers')?B.mers*(n(c=>c.t=='L')-up):0);v.objet+=(has(p,'Navire')?B.navire*n(c=>c.t=='O'):0)-(has(p,'Contrat')?B.pacte:0);
  return{vp:d.total,xp:p.tot.xp,coins:PRE[p.pre]+p.tot.coins,left:p.coins,vTok:d.tokens,vChap:v.chap,vC:v.commun,vL:v.legende,vO:v.objet,vA:v.quete,vP:d.preface,
    tiles:A.length,nC:n(c=>c.t=='C'),nL:n(c=>c.t=='L'),up,nO:n(c=>c.t=='O'),nA:n(c=>c.t=='A'),mk:p.ch.reduce((a,h)=>a+h.mk.length,0),done:p.ch.filter(c=>c.done).length,
    tC:tag('C'),tF:tag('F'),tR:tag('R'),tI:tag('I'),tM:tag('M'),good:n(c=>c.s=='G'),bad:n(c=>c.s=='B')}}
function autoGame(){const g=newGame();for(let r=0;r<RN;r++){startRound(g);for(const p of order(g))play(g,p,botChapter(g,p));sortPlayed(g);g.played.forEach((_,k)=>botTurn(g,k));endRound(g)}
  for(const p of g.P){const d=score(p);p.score=d.total;st('src_jetons',d.tokens);st('src_preface',d.preface);st('src_legende',d.other);if(p.pxp>=c3(p))st('pref3');for(const c of p.ch)blockScore(c,(k,v)=>st('src_'+k,v));st('coins_fin',p.coins);st('xp_fin',p.xp);st('cartes',all(p).length);st('places',p.ch.reduce((a,c)=>a+c.sl.length,0))}
  return g}
return{N,RN,ADV,c2,c3,CH,PRE,ST,newGame,setPreface,startRound,order,chapterOptions,botChapter,play,sortPlayed,startTurn,botTurn,endRound,autoGame,score,profile,blockScore,book,lvl,has,all,slots,fits,price,put,discard,complete,awaken,addP,drawC,drawPair,setMark,gain,clone,seed:()=>seed,setSeed:v=>{seed=v}};
}
root.OUAT = { makeEngine };
if (typeof module !== "undefined") module.exports = root.OUAT;
})(typeof window !== "undefined" ? window : globalThis);
