// Search a fixed deal for the tutorial: hand with Chapter 4, both groups of 3 tiles, the bot plays a lower number
const P=require("../engine.js");
for(let s=1,k=0;s<400000&&k<6;s++){const E=P.makeEngine(2,{},s),g=E.newGame(),h=g.P[0].hand;if(!h.includes(4)||!g.P[1].hand.some(v=>v<4))continue;
g.P[1]&&E.setWriter(g.P[1],g.P[1].offer[g.first%2]);E.startRound(g);const L=g.lots;if(!L.every(l=>l.length==3&&l.some(c=>c.t=="L")&&l.some(c=>c.t=="O"||c.t=="A")&&l.some(c=>c.t=="C")))continue;const f=L.flat();if(!f.some(c=>c.t=="O")||!f.some(c=>c.t=="A"))continue;
const v=L.map(l=>new Set(l.map(c=>c.t)).size);if(Math.max(...v)<3)continue;
let b;if(g.first==0){E.play(g,g.P[0],4);b=E.botChapter(g,g.P[1])}else b=E.botChapter(g,g.P[1]);if(b>3)continue;k++;console.log(s,h.join(),"bot",b,g.P[0].offer.slice(0,2).join(),JSON.stringify(L.map(l=>l.map(c=>c.t+c.n+":"+c.g+"/"+c.s))),v)}
