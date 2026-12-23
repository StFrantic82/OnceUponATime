// Once Upon a Time V3 prototype: rules + greedy bots (no blocking, no bluff).  node tools/v3/sim.js players games seed ['{"xpRound":0,...}']
// The card effects are coded here by hand: change them here AND in v3/game-data.js.
// Internal Chapter ids -> printed numbers: 1 2 3 5 6 7 8 9 10 12 -> 1 2 3 4 5 6 7 8 9 10 (4 and 11 were dropped).
// Output: averages per player, completion per Chapter, then "score edge / win edge" by pick order, Chapter, Preface, Legendary, Item, Adventure, Common.
const N=+process.argv[2]||3,G=+process.argv[3]||300;let seed=+process.argv[4]||1;const OPT=Object.assign({rounds:6,deck:[1,2,3,5,6,7,8,9,10,12],com:[5,5,4,4,5,4,1,1,2,2,2],xpRound:0,c2:2,CH:{7:'CO*',5:'L**'},c3:4,B:{six:3}},JSON.parse(process.argv[5]||'{}'));
const R=()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const T='CFRIM';// Charme Force Ruse Intelligence Magie
let uid=0;const mk=(t,n,s,tags,x={})=>({t,n,s,tags,...x});
const COM=[[7,'Nain','G','F'],[6,'Souris','G','C'],[5,'GarconPerdu','G','R'],[5,'Pirate','B','R'],[6,'Soldat','B','I'],[5,'Fee','G','M'],[2,'SorciereG','G','M'],[2,'SorciereB','B','M'],[2,'Epouvantail','G','IM'],[2,'FerBlanc','G','CR'],[2,'Lion','G','FC']];
if(OPT.com)COM.forEach((c,i)=>c[0]=OPT.com[i]);const RN=OPT.rounds||8,DK=OPT.deck||[1,2,3,4,5,6,7,8,9,10,11,12];
const LEG=[['Belle','G','I',1],['ReineCoeur','B','F',1],['Cheshire','B','RM',1],['PeterPan','G','R',1],['Sirene','G','C',1],['Chapelier','G','I',2],['Alice','G','I',1],['Genie','G','M',2],['Loup','B','FR',1],['Chasseur','G','F',1],['Crochet','B','R',2],['Cendrillon','G','C',1],['Robin','G','FR',1],['Clochette','G','M',1],['BlancheNeige','G','C',2],['MechanteReine','B','CM',2],['Bete','B','F',3],['Dorothy','G','C',3],['Pinocchio','G','I',3],['ChatBotte','G','R',2],['BonneFee','G','M',3],['Sherif','B','R',1],['MagicienOz','G','I',2],['SorciereMers','B','M',2]];
const ITE=[['Livre',7,'CFRIM'],['Miroir',3,''],['Tapis',3,'R'],['Rose',4,'M'],['Horloge',3,'I'],['Bottes',3,'R'],['Lampe',5,'M'],['Carrosse',5,'C'],['Pomme',3,'M','B'],['Pantoufle',4,'C'],['Epee',4,'F'],['Trone',5,'I']];
const QUE=['Q_C','Q_F','Q_R','Q_I','Q_M','PaysImaginaire','Morsure','MaisonSept','Briques','TridentRoi','Pacte','DernierVoeu'];
const CH=Object.assign({1:'ALCC',2:'APPO',3:'AP*',4:'LCCO',5:'LC*',6:'GB*',7:'CCO',8:'PPP',9:'CC*',10:'L*',11:'PO',12:'**'},OPT.CH||{});
const PRE={Perrault:['O*',2],Grimm:['GB',2],Andersen:['L*',1],Collodi:['P*',4],Carroll:['PP',4],Barrie:['C*',1],Baum:['P*',1],Beaumont:['LC',2]};
const LOTS={2:[[0,1],[2,0],[1,1]],3:[[0,1],[2,0],[1,1],[2,0]],4:[[0,1],[2,0],[1,1],[2,0],[0,1]]}[N];
const fits=(s,c)=>s=='*'||(s==c.t)||((c.t=='C'||c.t=='L')&&(s=='P'||s==c.s));
const C2=OPT.c2||3,C3=C2+(OPT.c3||3);const B=Object.assign({Grimm:3,Collodi:3,Carroll:3,four:2,trone:4,five:3,six:2},OPT.B||{});
const EXTRA=OPT.xpRound||0;
// ---- scoring of one chapter
const cand=[['C','G','C'],['C','G','F'],['C','G','R'],['C','G','I'],['C','G','M'],['C','B','R'],['C','B','I']].map(a=>mk(a[0],'_','x',a[2],{s:a[1]}));
const cl=[['G','C'],['G','F'],['G','I'],['G','M'],['B','F']].map(a=>mk('L','_',a[0],a[1],{cost:3,xp:0,up:0}));
const cO=[mk('O','_',null,'')],cA=[mk('A','_',null,'')];
function raw(v,cs,nslots,est,src){
  let L=null;for(const c of cs)if(c.t=='L'&&(!L||c.up>L.up))L=c;
  const full=cs.length==nslots;const w=c=>c.up?1:est?0.25+0.55*c.xp/c.cost:0;
  const calc=(bonus,rec)=>{const k={C:0,F:0,R:0,I:0,M:0};for(const c of cs){for(const t of c.tags)k[t]++;if(c.n=='Miroir'&&L)for(const t of L.tags)k[t]++}
    if(bonus)k[bonus]++;let d=0,m=0;for(const t of T){if(k[t])d++;if(k[t]>m)m=k[t]}
    const pc=cs.filter(c=>c.t=='C'||c.t=='L'),g=pc.filter(c=>c.s=='G').length,b=pc.length-g;let s=0;const add=(n,x)=>{s+=x;if(rec&&x)src(n,x)};
    if(v==1)add('chap',2*d);if(v==2)add('chap',[0,1,3,6][Math.min(3,m)]);if(v==8&&pc.length==3&&(!g||!b))add('chap',5);
    for(const c of cs){switch(c.n){
      case'Epee':add('objet',2*k.F);break;case'Pantoufle':if(L)add('objet',4*(L.up?1:est?.5:0));break;case'Trone':if(nslots==4&&full)add('objet',B.trone);break;
      case'Q_C':case'Q_F':case'Q_R':case'Q_I':case'Q_M':{const q=k[c.n[2]];add('quete',q>2?8:q>1?4:0);break}
      case'PaysImaginaire':add('quete',d>2?5:0);break;case'Morsure':add('quete',b>1&&!g?7:0);break;case'MaisonSept':add('quete',g>1&&!b?4:0);break;
      case'Briques':{const s2={};let ok=0;for(const x of cs)if(x.t=='C'&&x.n!='_'){const y=x.n.startsWith('Sorciere')?'S':x.n;if(s2[y])ok=1;s2[y]=1}add('quete',ok?5:0);break}
      case'TridentRoi':add('quete',cs.some(x=>x.t=='O')?4:0);break;case'Pacte':if(L)add('quete',5*(L.up?1:est?.5:0));break;case'DernierVoeu':add('quete',full?4:0);break;
      case'BlancheNeige':add('legende',w(c)*2*g);break;case'MechanteReine':add('legende',w(c)*2*k.C);break;case'Bete':add('legende',b==1?6*w(c):0);break;
      case'Dorothy':add('legende',w(c)*2*d);break;case'Pinocchio':add('legende',full?7*w(c):0);break;case'Sherif':add('legende',w(c)*b);break;
      case'MagicienOz':add('legende',w(c)*2*cs.filter(x=>x.t=='C').length);break;case'SorciereMers':add('legende',-4*(1-w(c)));break}}
    return s};
  const tk=cs.find(c=>c.n=='Clochette');let bt=null,s;if(tk&&(tk.up||est)){let bs=-99;for(const t of T){const x=calc(t);if(x>bs){bs=x;bt=t}}s=bs;if(!tk.up){const s0=calc(null);s=s0+(bs-s0)*w(tk)}}else s=calc(null);
  if(src)calc(tk&&tk.up?bt:null,true);return s}
const memo=new Map();
function compVal(v,cs){if(v==4)return .5*new Set(cs.flatMap(c=>[...c.tags])).size;if(v==5)return B.four+(cs.some(c=>c.t=='L'&&!c.up)?3.5:0);if(v==6)return 5.5;return 0}
function chEst(c,rl){let key=c.v+(c.done?'d':'')+'|'+rl+'|';const cs=[];for(const s of c.sl){key+=s.c?s.c.n+(s.c.t=='L'?s.c.up?'!':s.c.xp:''):s.t;key+=',';if(s.c)cs.push(s.c)}
  let m=memo.get(key);if(m!==undefined)return m;const n=c.sl.length,a=raw(c.v,cs,n,true);let e=n-cs.length,r=a;
  if(e){if(rl>0){const f=cs.slice();for(const s of c.sl)if(!s.c){const pool=s.t=='O'?cO:s.t=='A'?cA:s.t=='L'?cl:cand.filter(x=>fits(s.t,x));let b=null,bs=-99;for(const x of pool){f.push(x);const y=raw(c.v,f,n,true);f.pop();if(y>bs){bs=y;b=x}}f.push(b)}
    const id=raw(c.v,f,n,true)+(c.done?0:compVal(c.v,f));const la=Math.pow(.65,e)*rl/(rl+1);r=a+la*Math.max(0,id-a)+e*.3*Math.min(rl,3)/3}}
  if(memo.size>4e5)memo.clear();memo.set(key,r);return r}
// ---- player
const all=p=>{const o=[];for(const c of p.ch)for(const s of c.sl)if(s.c)o.push(s.c);return o};
const has=(p,n)=>{for(const c of p.ch)for(const s of c.sl)if(s.c&&s.c.n==n&&(s.c.t!='L'||s.c.up))return true;return false};
const cnt=(p,n)=>{let k=0;for(const c of p.ch)for(const s of c.sl)if(s.c&&s.c.n==n)k++;return k};
const lvl=p=>p.pxp>=C3?3:p.pxp>=C2?2:1;
function book(p){const real=p.ch.slice(1),A=all(p);const f=(c,g)=>{const cs=c.sl.filter(s=>s.c).map(s=>s.c);return g(cs,c)?1:0},cn=g=>p.ch.reduce((a,c)=>a+f(c,g),0);
  switch(p.pre){case'Perrault':return 2*A.filter(c=>c.t=='O').length;case'Grimm':return B.Grimm*cn(cs=>cs.some(c=>c.t!='O'&&c.s=='G')&&cs.some(c=>c.t!='O'&&c.s=='B'));case'Andersen':return 2*A.filter(c=>c.t=='L').length;
  case'Collodi':return B.Collodi*cn((cs,c)=>c.sl.length==2&&cs.length==2);case'Carroll':return B.Carroll*cn(cs=>new Set(cs.flatMap(c=>[...c.tags])).size>2);case'Barrie':return 3*cn(cs=>cs.filter(c=>c.t=='C').length>1);
  case'Baum':{const k={};for(const c of A)for(const t of c.tags)k[t]=(k[t]||0)+1;return 3*T.split('').filter(t=>k[t]>3).length}case'Beaumont':return 4*A.filter(c=>c.t=='L'&&c.up).length}}
const coinV=(x,rl)=>rl<=0?0.02*x:.55*Math.min(x,7)+.2*Math.max(0,x-7);
const PV={Belle:.35,ReineCoeur:.45,Cheshire:.3,PeterPan:.1,Sirene:.45,Chapelier:.45*(N-1)};
function E(p,rl){let s=p.vp+coinV(p.coins,rl)+p.xp*(rl>0?.95:.5);for(const c of p.ch)s+=chEst(c,rl);
  const b=book(p),l=lvl(p);if(l==3)s+=b+rl*.7;else if(rl>=0){const bb=(b+rl*.7);s+=bb*(.15+.75*p.pxp/C3)*(rl>0?1:0)+(l>1?0:.7*p.pxp)}
  let up=0;for(const c of all(p)){if(c.t=='L'){if(c.up)up++;const w=c.up?1:(.25+.55*c.xp/c.cost)*(rl>0?1:0);if(PV[c.n])s+=PV[c.n]*rl*w*(c.up?1:.8);
      else if(!c.up){const iv={Alice:3.5,Genie:2.4,Loup:3.6,Chasseur:4.2,Crochet:1.5,Cendrillon:4,Robin:Math.min(3,p.coins+1)*1.4}[c.n];if(iv)s+=iv*w}}
    else if(c.n=='Nain')s+=.55*.35*rl;else if(c.n=='Fee')s+=.45*rl;else if(c.n=='Tapis')s+=.3*rl;else if(c.n=='Rose')s+=.55*rl;else if(c.n=='Horloge')s+=.6*rl}
  if(has(p,'ChatBotte'))s+=(p.coins>>1)*(rl?0.6:1);if(has(p,'BonneFee'))s+=up+.3*rl;return s}
const cpCard=c=>c.t=='L'?{...c}:c;
function clone(p){return{...p,ch:p.ch.map(c=>({v:c.v,done:c.done,sl:c.sl.map(s=>({t:s.t,c:s.c?cpCard(s.c):null}))}))}}
const ST={};const st=(k,x=1)=>{ST[k]=(ST[k]||0)+x};
// x: {g,real}
function gain(p,k,n,x){p[k]+=n;if(x.real&&n>0)st('gain_'+k,n)}
const opp=(p,x)=>x.g.P.filter(q=>q.id!=p.id);
function drawC(g){if(!g.cd.length){g.cd=shuf(g.cdis);g.cdis=[]}return g.cd.pop()}
function complete(p,x){for(const c of p.ch)if(!c.done&&c.sl.every(s=>s.c)){c.done=true;if(x.real)st('complete');const d=cnt(p,'Nain');if(d)gain(p,'coins',d,x);
  if(c.v==4)gain(p,'coins',new Set(c.sl.flatMap(s=>[...s.c.tags])).size,x);if(c.v==6){p.vp+=3;gain(p,'xp',3,x)}if(c.v==5){p.vp+=B.four;const l=c.sl.find(s=>s.c.t=='L'&&!s.c.up);if(l)awaken(p,l.c,x)}}}
function discard(p,s,x){const c=s.c;s.c=null;if(has(p,'Tapis')||c.n=='Tapis')gain(p,'coins',2,x);if(x.real){st('defausse');if(c.t=='C')x.g.cdis.push(c)}}
function slots(p,c){const o=[];p.ch.forEach((h,i)=>h.sl.forEach((s,j)=>{if(!s.c&&fits(s.t,c))o.push([i,j])}));return o}
function put(p,c,a,x){const s=p.ch[a[0]].sl[a[1]];if(s.c)discard(p,s,x);s.c=c;
  if(c.t=='L'){const f=cnt(p,'Fee');if(f)gain(p,'xp',f,x);if(p.pre=='Andersen'&&!p.fl){p.fl=1;gain(p,'xp',1,x)}}
  const o=x.sim?[]:opp(p,x);
  switch(c.n){case'Souris':gain(p,'xp',1,x);break;case'GarconPerdu':gain(p,'coins',2,x);break;case'SorciereG':case'SorciereB':addP(p,2,x);break;
   case'Soldat':if(x.sim)p.vp+=.3;else if(p.deck.length){p.hand.push(p.deck.pop());p.deck.unshift(p.hand.splice(R()*p.hand.length|0,1)[0])}break;
   case'Pirate':case'Sherif':if(x.sim)p.coins+=x.steal;else for(const q of o)if(q.coins){q.coins--;gain(p,'coins',1,x)}break;
   case'ChatBotte':gain(p,'coins',4,x);break;case'SorciereMers':gain(p,'xp',4,x);break;case'BonneFee':freeUp(p,x,c);break;
   case'MagicienOz':takeCommon(p,2,x);break;
   case'Bottes':move(p,x);move(p,x);break;case'Lampe':freeUp(p,x);break;case'Carrosse':quest(p,x);break;case'Pomme':if(x.sim)p.vp+=N-1;else for(const q of o){if(q.vp>0)q.vp--;p.vp++}}
  if(p.pre=='Grimm'&&c.s=='B'&&c.t!='O')gain(p,'coins',1,x);
  complete(p,x)}
function takeCommon(p,k,x){if(x.sim){p.vp+=1.5;return}let b=null,bs=-1e9,cs=[];for(let i=0;i<k;i++){const c=drawC(x.g);if(c)cs.push(c)}for(const c of cs)for(const a of slots(p,c)){const q=clone(p);put(q,c,a,simx(p,x));const e=E(q,x.rl);if(e>bs){bs=e;b=[c,a]}}for(const c of cs)if(!b||c!==b[0])x.g.cdis.push(c);if(b)put(p,b[0],b[1],x)}
const simx=(p,x)=>x.sim?x:{sim:1,g:x.g,rl:x.rl,steal:opp(p,x).filter(q=>q.coins).length,depth:1};
function addP(p,n,x){for(let i=0;i<n&&p.pxp<C3;i++){p.pxp++;if(p.pxp==C2)lv2(p,x)}}
function lv2(p,x){if(x.real)st('pref2');switch(p.pre){case'Perrault':buy(p,x,2);break;case'Grimm':gain(p,'xp',book(p)/B.Grimm,x);break;case'Andersen':break;case'Collodi':move(p,x);move(p,x);break;
  case'Carroll':if(x.sim)p.vp+=.6;break;case'Barrie':takeCommon(p,3,x);break;case'Baum':gain(p,'xp',new Set(all(p).flatMap(c=>[...c.tags])).size,x);break;case'Beaumont':freeUp(p,x)}}
function freeUp(p,x,not){let b=null,bs=-1;for(const c of all(p))if(c.t=='L'&&!c.up&&c!==not){const v=c.cost-c.xp;if(v>bs){bs=v;b=c}}if(b)awaken(p,b,x)}
function awaken(p,c,x){c.up=1;c.xp=c.cost;if(x.real){st('eveil');st('eveil_'+c.n)}if(has(p,'Rose'))p.vp+=2;if(p.pre=='Beaumont')gain(p,'coins',1,x);
  switch(c.n){case'Alice':quest(p,x);break;case'Genie':{p.vp+=1;gain(p,'xp',2,x);break}
   case'Loup':{const h=p.ch.find(h=>h.sl.some(s=>s.c===c));const s=h.sl.filter(s=>s.c&&s.c.t=='C'&&s.c.s=='G')[0];if(s){discard(p,s,x);p.vp+=5}break}
   case'Chasseur':{let b=null,bs=-1e9;for(const h of p.ch)for(const s of h.sl)if(s.c&&s.c.s=='B'&&s.c.t!='O'){const k=s.c;s.c=null;const e=E(p,x.rl);s.c=k;if(e>bs){bs=e;b=s}}if(b){discard(p,b,x);p.vp+=6}break}
   case'Crochet':if(x.sim)p.vp+=1.5;else{let b=null,bs=E(p,x.rl);for(const q of opp(p,x))for(const h of q.ch)for(const s of h.sl)if(s.c&&s.c.t=='C')for(const h2 of p.ch)for(const s2 of h2.sl)if(s2.c&&s2.c.t=='C'&&s2.c.s==s.c.s&&s2.c.n!=s.c.n){const k=s2.c;s2.c=s.c;const e=E(p,x.rl);s2.c=k;if(e>bs+.01){bs=e;b=[s,s2]}}if(b){const k=b[0].c;b[0].c=b[1].c;b[1].c=k}}break;
   case'Cendrillon':buy(p,x,99,4);break;case'Robin':{const n=Math.min(3,p.coins);p.coins-=n;p.vp+=2*n;break}}}
function move(p,x,opt={}){// best move to a free slot (from incomplete chapters) or swap of two cards
  if(x.depth>1)return;const x2={...simx(p,x),depth:2};let bs=E(p,x.rl)+.05,b=null;const A=[];p.ch.forEach((h,i)=>h.sl.forEach((s,j)=>A.push([i,j,s,h])));
  for(const a of A){if(!a[2].c||(opt.only&&a[2].c.n!=opt.only))continue;for(const d of A){if(d[0]==a[0]||!fits(d[2].t,a[2].c))continue;
    if(d[2].c){if(opt.mode=='move'||!fits(a[2].t,d[2].c)||(!opt.only&&a[0]>d[0])||(opt.same&&a[2].c.t!=d[2].c.t)||opt.only)continue}else if(opt.mode=='swap')continue;
    const q=clone(p),s=q.ch[a[0]].sl[a[1]],t=q.ch[d[0]].sl[d[1]];[s.c,t.c]=[t.c,s.c];complete(q,x2);const e=E(q,x.rl);if(e>bs){bs=e;b=[a,d]}}}
  if(b){const s=b[0][2],t=b[1][2];[s.c,t.c]=[t.c,s.c];if(has(p,'PeterPan'))p.vp+=1;if(x.real)st('deplacement');complete(p,x)}}
const price=(p,o,red)=>Math.max(0,o.price-red-(has(p,'Belle')?1:0)-(p.pre=='Perrault'&&!p.fo?1:0));
function buy(p,x,red=0,maxp=99){if(x.sim&&x.depth>1)return;const x2={...simx(p,x),depth:2};let bs=E(p,x.rl)+.05,b=null;for(const o of x.g.items){if(!o||o.price>maxp)continue;const c=price(p,o,red);if(c>p.coins)continue;for(const a of slots(p,o)){const q=clone(p);q.coins-=c;put(q,o,a,x2);const e=E(q,x.rl);if(e>bs){bs=e;b=[o,a,c]}}}
  if(b){p.coins-=b[2];if(x.real){x.g.items[x.g.items.indexOf(b[0])]=null;st('objets');p.fo=1}put(p,b[0],b[1],x)}}
function quest(p,x){if(x.sim&&x.depth>1){p.vp+=2.5;return}let bs=-1e9,b=null;const x2={...simx(p,x),depth:2};for(const o of x.g.quests){if(!o)continue;for(const a of slots(p,o)){const q=clone(p);put(q,o,a,x2);const e=E(q,x.rl);if(e>bs){bs=e;b=[o,a]}}}
  if(b){if(x.real){x.g.quests[x.g.quests.indexOf(b[0])]=null;st('quetes')}if(has(p,'Sirene')){gain(p,'coins',1,x);gain(p,'xp',1,x)}put(p,b[0],b[1],x)}}
function placeXP(p,x){let guard=0;while(p.xp>0&&guard++<30){let bs=-1e9,b=null;const x2={...simx(p,x),depth:2};const cost=c=>c.cost-c.xp;
    const Ls=all(p).filter(c=>c.t=='L'&&!c.up);for(let i=-1;i<Ls.length;i++){if(i<0&&p.pxp>=C3)continue;const q=clone(p);let u;if(i<0){u=Math.min(p.xp,p.pxp<C2?C2-p.pxp:C3-p.pxp);q.xp-=u;addP(q,u,x2)}else{const c=all(q).filter(c=>c.t=='L'&&!c.up)[i];u=Math.min(p.xp,cost(c));q.xp-=u;c.xp+=u;if(cost(c)<=0)awaken(q,c,x2)}
      const e=(E(q,x.rl)-E(p,x.rl))/Math.max(1,u);if(e>bs){bs=e;b=[i,u]}}
    if(!b)break;if(b[0]<0){p.xp-=b[1];addP(p,b[1],x)}else{const c=Ls[b[0]];p.xp-=b[1];c.xp+=b[1];if(cost(c)<=0)awaken(p,c,x)}}}
// enumerate placements of a lot on a clone; returns [value,actions]
function bestLot(p,lot,x){let bs=-1e9,b=null;const rec=(q,i,act)=>{if(i==lot.length){const e=E(q,x.rl);if(e>bs){bs=e;b=act}return}
    const c=lot[i];let o=slots(q,c);const seen=new Set();if(!o.length){rec(q,i+1,[...act,null]);q.ch.forEach((h,a)=>h.sl.forEach((s,j)=>{if(fits(s.t,c))o.push([a,j])}))}
    for(const a of o){const k=a[0]+q.ch[a[0]].sl[a[1]].t+(q.ch[a[0]].sl[a[1]].c?a[1]:'');if(seen.has(k))continue;seen.add(k);const r=clone(q);put(r,cpCard(c),a,x);rec(r,i+1,[...act,a])}};
  rec(p,0,[]);return[bs,b]}
const newCh=v=>({v,done:false,sl:[...CH[v]].map(t=>({t,c:null}))});
function pose(p,v,x){p.ch.push(newCh(v));if(p.pre=='Barrie'&&v<4)gain(p,'xp',1,x);if(v==3)gain(p,'coins',2,x);if(v==7)gain(p,'coins',B.six,x);if(v==9)gain(p,'xp',2,x);if(v<5&&has(p,'Horloge'))p.vp+=2}
function game(){const g={P:[],items:[],quests:[],cd:[],cdis:[]};
  for(const[k,n,s,t]of COM)for(let i=0;i<k;i++)g.cd.push(mk('C',n,s,t));shuf(g.cd);g.ld=shuf(LEG.map(([n,s,t,c])=>mk('L',n,s,t,{cost:c,xp:0,up:0})));
  g.id=shuf(ITE.map(([n,c,t,s])=>mk('O',n,s||null,t,{price:c})));g.qd=shuf(QUE.map(n=>mk('A',n,null,'')));
  const prs=shuf(Object.keys(PRE));for(let i=0;i<N;i++){const h=shuf(DK.slice());const pr=prs[i];g.P.push({id:i,pre:pr,ch:[{v:0,done:false,sl:[...PRE[pr][0]].map(t=>({t,c:null}))}],coins:PRE[pr][1],xp:0,pxp:0,vp:0,hand:h.slice(0,4),deck:h.slice(4)})}
  for(let i=0;i<=N;i++){g.items.push(g.id.pop());g.quests.push(g.qd.pop())}let first=0;const pk=g.P.map(()=>0);
  for(let r=1;r<=RN;r++){const rl=RN-r;const lots=LOTS.map(([c,l])=>{const o=[];for(let i=0;i<c;i++)o.push(drawC(g));for(let i=0;i<l;i++){const y=g.ld.pop();if(y)o.push(y)}return o.filter(Boolean)});
    const played=[];
    for(let i=0;i<N;i++){const p=g.P[(first+i)%N];p.fl=p.fo=0;let opts=p.hand.filter(v=>!played.some(q=>q.v==v));if(!opts.length)opts=p.hand;let bs=-1e9,bv;const sx={sim:1,g,rl,steal:1,depth:2};
      for(const v of opts){const q=clone(p);pose(q,v,sx);if(v<4){q.vp+=1.5}const ahead=played.filter(z=>z.v>v).length+(N-1-played.length)*Math.max(0,(12-v)/11)*.9;const vs=lots.map(l=>bestLot(q,l,sx)[0]).sort((a,b)=>b-a);const lo=Math.floor(ahead),f=ahead-lo;const e=vs[lo]*(1-f)+(vs[lo+1]??vs[lo])*f;if(e>bs){bs=e;bv=v}}
      p.hand.splice(p.hand.indexOf(bv),1);played.push({p,v:bv,ord:i})}
    const eff=z=>z.v+(has(z.p,'ReineCoeur')?1.5:0);played.sort((a,b)=>eff(b)-eff(a)||a.ord-b.ord);const low=Math.min(...played.map(z=>z.v));let taken=0;
    played.forEach((z,k)=>{pk[z.p.id]+=k;const p=z.p,x={g,rl,real:1};if(k==0&&p.pre=='Collodi')gain(p,'coins',N,x);if(p.pre=='Baum')gain(p,'coins',1,x);if(EXTRA)gain(p,'xp',EXTRA,x);if(z.v==low&&has(p,'Chapelier'))p.vp+=N-1;
      if(has(p,'Cheshire'))move(p,x,{only:'Cheshire'});pose(p,z.v,x);const sx={...simx(p,x),depth:2};let bs=-1e9,b=null;lots.forEach((l,i)=>{if(!l)return;const[e,a]=bestLot(p,l,sx);if(e>bs){bs=e;b=[i,a]}});
      const lot=lots[b[0]];lots[b[0]]=null;lot.forEach((c,i)=>{st('pris_'+c.t);let a=b[1][i];if(a&&!p.ch[a[0]].sl[a[1]].c==false&&slots(p,c).length)a=slots(p,c)[0];if(a)put(p,c,a,x);else{st('perdue');if(c.t=='C')g.cdis.push(c)}});
      if(z.v==10)move(p,x,OPT.rounds?{}:{mode:'swap'});if(z.v==11)move(p,x,{mode:'move'});if(p.pre=='Carroll')move(p,x,{mode:'swap',same:1});
      if(z.v<4)quest(p,x);buy(p,x);placeXP(p,x);st('rang'+k+'_v',z.v)});
    for(const l of lots)if(l)for(const c of l)if(c.t=='C')g.cdis.push(c);first=played[0].p.id;
    for(let i=0;i<=N;i++){if(!g.items[i])g.items[i]=g.id.pop();if(!g.quests[i])g.quests[i]=g.qd.pop()}
    for(const p of g.P)if(p.deck.length)p.hand.push(p.deck.pop())}
  for(const p of g.P){let s=p.vp;st('src_jetons',p.vp);for(const c of p.ch)s+=raw(c.v,c.sl.filter(s=>s.c).map(s=>s.c),c.sl.length,false,(k,v)=>st('src_'+k,v));if(p.pxp>=C3){const b=book(p);s+=b;st('src_preface',b);st('pref3')}
    const y=(has(p,'ChatBotte')?p.coins>>1:0)+(has(p,'BonneFee')?all(p).filter(c=>c.t=='L'&&c.up).length:0);s+=y;st('src_legende',y);p.score=s;st('coins_fin',p.coins);st('xp_fin',p.xp);st('cartes',all(p).length);st('places',p.ch.reduce((a,c)=>a+c.sl.length,0))}
  g.pk=pk;return g}
const W={},rec=(k,w,s)=>{const o=W[k]||(W[k]=[0,0,0]);o[0]++;o[1]+=w;o[2]+=s};const cf={};let tot=[],gap=0;const t0=Date.now();
for(let i=0;i<G;i++){const g=game(),m=Math.max(...g.P.map(p=>p.score)),tie=g.P.filter(p=>p.score==m).length,av=g.P.reduce((a,p)=>a+p.score,0)/N;const so=g.P.map(p=>p.score).sort((a,b)=>b-a);gap+=so[0]-so[1];
  for(const p of g.P){const w=(p.score==m?1/tie:0)-1/N,d=p.score-av;const ap=g.pk[p.id]/RN/(N-1);rec('R:'+(ap<.34?'souvent 1er':ap>.66?'souvent dernier':'milieu'),w,d);tot.push(p.score);rec('P:'+p.pre,w,d);for(const c of p.ch.slice(1)){rec('V:'+c.v,w,d);const f=cf[c.v]||(cf[c.v]=[0,0]);f[0]++;if(c.done)f[1]++}for(const c of new Set(all(p).map(c=>c.t+':'+c.n)))rec(c,w,d)}}
const np=G*N;const out={N,G,sec:(Date.now()-t0)/1000,moy:tot.reduce((a,b)=>a+b)/np,min:Math.min(...tot),max:Math.max(...tot),ecart1_2:gap/G};
const f=x=>+x.toFixed(2);for(const k in out)out[k]=f(out[k]);console.log(JSON.stringify(out));
console.log(Object.keys(ST).filter(k=>!k.startsWith('eveil_')).sort().map(k=>k+'='+f(ST[k]/np)).join('  '));
console.log('complete% par chapitre',Object.keys(cf).map(v=>v+':'+Math.round(100*cf[v][1]/cf[v][0])+'% (joué '+Math.round(100*cf[v][0]/np)+'%)').join(' '));
for(const t of['R','V','P','L','O','A','C'])console.log(t,Object.keys(W).filter(k=>k[0]==t&&k[1]==':').sort((a,b)=>W[b][2]/W[b][0]-W[a][2]/W[a][0]).map(k=>k.slice(2)+' '+f(W[k][2]/W[k][0])+'/'+Math.round(100*W[k][1]/W[k][0])+'% n'+W[k][0]).join(' | '));
