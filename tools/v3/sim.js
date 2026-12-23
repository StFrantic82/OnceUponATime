// Once Upon a Time V3 — simulations, bots against bots (no blocking, no bluff).  node tools/v3/sim.js players games seed ['{"c3":5}']
// Output: averages per player, completion per Chapter, then "score edge / win edge" by pick order, Chapter, Preface, Legendary, Item, Adventure, Common.
const N=+process.argv[2]||3,G=+process.argv[3]||300,E=require('../../engine.js').makeEngine(N,JSON.parse(process.argv[5]||'{}'),+process.argv[4]||1),ST=E.ST;
const W={},rec=(k,w,s)=>{const o=W[k]||(W[k]=[0,0,0]);o[0]++;o[1]+=w;o[2]+=s};const cf={};let tot=[],gap=0;const t0=Date.now();
for(let i=0;i<G;i++){const g=E.autoGame(),m=Math.max(...g.P.map(p=>p.score)),tie=g.P.filter(p=>p.score==m).length,av=g.P.reduce((a,p)=>a+p.score,0)/N;const so=g.P.map(p=>p.score).sort((a,b)=>b-a);gap+=so[0]-so[1];
  for(const p of g.P){const w=(p.score==m?1/tie:0)-1/N,d=p.score-av;const ap=g.pk[p.id]/E.RN/(N-1);rec('R:'+(ap<.34?'souvent 1er':ap>.66?'souvent dernier':'milieu'),w,d);tot.push(p.score);rec('P:'+p.pre,w,d);for(const c of p.ch.slice(1)){rec('V:'+c.v,w,d);const f=cf[c.v]||(cf[c.v]=[0,0]);f[0]++;if(c.done)f[1]++}for(const c of new Set(E.all(p).map(c=>c.t+':'+c.n)))rec(c,w,d)}}
const np=G*N;const out={N,G,sec:(Date.now()-t0)/1000,moy:tot.reduce((a,b)=>a+b)/np,min:Math.min(...tot),max:Math.max(...tot),ecart1_2:gap/G};
const f=x=>+x.toFixed(2);for(const k in out)out[k]=f(out[k]);console.log(JSON.stringify(out));
console.log(Object.keys(ST).filter(k=>!k.startsWith('eveil_')).sort().map(k=>k+'='+f(ST[k]/np)).join('  '));
console.log('complete% par chapitre',Object.keys(cf).map(v=>v+':'+Math.round(100*cf[v][1]/cf[v][0])+'% (joué '+Math.round(100*cf[v][0]/np)+'%)').join(' '));
for(const t of['R','V','P','L','O','A','C'])console.log(t,Object.keys(W).filter(k=>k[0]==t&&k[1]==':').sort((a,b)=>W[b][2]/W[b][0]-W[a][2]/W[a][0]).map(k=>k.slice(2)+' '+f(W[k][2]/W[k][0])+'/'+Math.round(100*W[k][1]/W[k][0])+'% n'+W[k][0]).join(' | '));
