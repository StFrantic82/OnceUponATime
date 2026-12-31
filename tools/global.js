// The measures of the "The game" tab of the statistics: node tools/global.js [games for each number of players, 8000]
// Bots play as many games with 2, 3 and 4 players; the counts go to global-data.js. To run again after each change of the rules (the page says when it is out of date).
// The combinations of 6 Chapters (210 of them, each one rare) need many more games: node tools/global.js sets [games for each number of players, 8000] adds them to the file, with nothing else measured again.
const fs = require("fs"), path = require("path"), vm = require("vm"), { spawn } = require("child_process"), dir = path.join(__dirname, "..");
const VER = +(process.env.OUATV || 3), V2 = VER === 2, OUT = VER > 1 ? `global-data-${VER}.js` : "global-data.js"; // version 1 or 2 (hidden): OUATV=2 node tools/global.js
const ctx = { process }; ctx.window = ctx; vm.createContext(ctx); for (const f of ["engine.js", "tally.js"]) vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx);
const X = ctx.OUATENGINE, SETS = process.argv[2] === "sets", G = +process.argv[SETS ? 3 : 2] || 8000, N = +process.argv[SETS ? 4 : 3];
// the 6 Chapters of each book: how many times, and the wins (a tie is shared)
const addSet = (S, g, R, best) => { const t = R.filter((x) => x === best).length; g.P.forEach((p, j) => { const q = (S[p.ch.filter((h) => h.v).map((h) => h.v).sort((a, b) => a - b).join("-")] ??= [0, 0]); q[0]++; if (R[j] === best) q[1] += 1 / t; }); };
function measureSets() { const E = X.makeEngine(N, {}, N * 7919 + (+process.argv[5] || 0)), S = {}; for (let i = 0; i < G; i++) { const g = E.autoGame(), R = g.P.map((p) => E.score(p).total * 1000 - E.sumCh(p)); addSet(S, g, R, Math.max(...R)); } process.stdout.write(JSON.stringify(S)); }
function measure() {
  const E = X.makeEngine(N, {}, N * 1009), tl = ctx.OUATTALLY(E), RN = E.RN, zero = (n) => Array(n).fill(0);
  const o = { n: N, games: G, bins: {}, wbins: {}, rnd: { w: zero(RN), a: zero(RN), l: zero(RN) }, lead: zero(RN), pos: Array.from({ length: N }, () => [0, 0, 0, 0]), ch: {}, adv: {}, disc: {}, full: zero(RN + 1), fullAt: zero(RN), wait: 0, waitEnd: 0, tie: 0, tie2: 0, start: 0, pair: {}, sets: {}, gapB: zero(4) };
  for (let i = 0; i < G; i++) {
    const g = E.newGame(), S = [], first = g.first; let done = 0;
    for (let r = 0; r < RN; r++) {
      E.startRound(g); for (const p of E.order(g)) E.play(g, p, E.botChapter(g, p)); E.sortPlayed(g);
      g.played.forEach((z, k) => {
        const p = g.P[z.id], log = [], a = E.score(p).total, c = (o.ch[z.v] ??= { n: 0, first: 0, last: 0, full: 0, vp: 0, tiles: 0, rnd: 0 }); c.n++; c.rnd += r + 1; if (!k) c.first++; if (k === N - 1) c.last++;
        E.botTurn(g, k, log); const q = o.pos[k]; q[0]++; q[1] += E.score(p).total - a; q[2] += log.length; q[3] += z.v;
        for (const [w, t] of log) { const d = (o.disc[t.t] ??= [0, 0]); d[0]++; if (w === "lost") d[1]++; }
      });
      E.endRound(g); S.push(g.P.map((p) => E.score(p).total));
      const f = g.P.reduce((a, p) => a + p.ch.filter((h) => h.v && E.goalState(h) === "ok").length, 0); o.fullAt[r] += f - done; done = f;
    }
    tl.add(g); const T = S[RN - 1], R = g.P.map((p, j) => T[j] * 1000 - E.sumCh(p)), best = Math.max(...R), W = R.indexOf(best), lo = R.indexOf(Math.min(...R)), srt = T.slice().sort((a, b) => b - a), m = T.reduce((a, b) => a + b) / N;
    if (srt[0] === srt[1]) o.tie++; if (R.filter((x) => x === best).length > 1) o.tie2++; if (W === first) o.start++; { const d = srt[0] - srt[1]; o.gapB[d < 3 ? 0 : d < 8 ? 1 : d < 15 ? 2 : 3]++; }
    addSet(o.sets, g, R, best);
    S.forEach((s, r) => { o.rnd.w[r] += s[W]; o.rnd.l[r] += s[lo]; o.rnd.a[r] += s.reduce((a, b) => a + b) / N; const mx = Math.max(...s); if (s[W] === mx) o.lead[r] += 1 / s.filter((x) => x === mx).length; });
    g.P.forEach((p, j) => {
      const b = Math.floor(T[j] / 10) * 10; o.bins[b] = (o.bins[b] || 0) + 1; if (j === W) o.wbins[b] = (o.wbins[b] || 0) + 1;
      if (E.cont(p.ch[0]).length) o.waitEnd++; o.full[p.ch.filter((h) => h.v && E.goalState(h) === "ok").length]++;
      const bk = E.book(p);
      for (const h of p.ch) if (h.v) { const c = o.ch[h.v]; if (E.goalState(h) === "ok") c.full++; c.vp += E.chapterScore(h, p); c.tiles += E.cont(h).length; const k = `${p.pre}:${h.v}`, q = (o.pair[k] ??= [0, 0]); q[0]++; q[1] += T[j] - m; }
      if (V2) { for (const h of p.ch) if (h.v) for (const c of E.cont(h)) if (c.t === "A") { const q = (o.adv[c.n] ??= [0, 0, 0, 0]), v = E.advScore(c, h, p); q[0]++; q[1] += v; if (v > 0) q[2]++; if (v >= 5) q[3]++; } } else for (const c of E.all(p)) if (c.t === "A") { const q = (o.adv[c.n] ??= [0, 0, 0, 0]), v = E.advV(c, bk), [a, z] = E.adv[c.n].v; q[0]++; q[1] += v; if (v >= a) q[2]++; if (v >= z) q[3]++; }
    });
  }
  o.draws = E.ST.pioche || 0; o.t = tl.t; o.rows = tl.rows; process.stdout.write(JSON.stringify(o));
}
if (N) (SETS ? measureSets : measure)();
else if (SETS) {
  const file = path.join(dir, OUT), src = fs.readFileSync(file, "utf8"), i = src.indexOf("= ") + 2, D = JSON.parse(src.slice(i).trim().replace(/;$/, "")), seed = Date.now() % 1e6;
  if (D.sig !== ctx.OUATSIG(X)) throw new Error("the rules have changed: run node tools/global.js first");
  const run = (n) => new Promise((ok) => { let s = ""; const p = spawn(process.execPath, [__filename, "sets", G, n, seed]); p.stdout.on("data", (d) => (s += d)); p.stderr.pipe(process.stderr); p.on("close", () => ok(JSON.parse(s))); });
  Promise.all([run(4), run(3).then(async (a) => [a, await run(2)])]).then(([d4, [d3, d2]]) => {
    [d2, d3, d4].forEach((S, k) => { const o = (D.n[k].sets ??= {}); for (const q in S) { const r = (o[q] ??= [0, 0]); r[0] += S[q][0]; r[1] = Math.round((r[1] + S[q][1]) * 100) / 100; } });
    fs.writeFileSync(file, src.slice(0, i) + JSON.stringify(D) + ";\n"); console.log(OUT, D.n.map((d) => `${d.n}: ${Object.values(d.sets).reduce((a, x) => a + x[0], 0) / d.n} games`).join("  "));
  });
} else {
  const run = (n) => new Promise((ok) => { let s = ""; const p = spawn(process.execPath, [__filename, G, n]); p.stdout.on("data", (d) => (s += d)); p.stderr.pipe(process.stderr); p.on("close", () => ok(JSON.parse(s))); });
  Promise.all([run(4), run(3).then(async (a) => [a, await run(2)])]).then(([d4, [d3, d2]]) => {
    const L = [d2, d3, d4], round = (x) => (typeof x === "number" ? Math.round(x * 100) / 100 : Array.isArray(x) ? x.map(round) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, round(v)])) : x);
    fs.writeFileSync(path.join(dir, OUT), `// Made by tools/global.js: do not edit\nwindow.OUATGLOBAL${VER > 1 ? VER : ""} = ${JSON.stringify(round({ at: new Date().toISOString().slice(0, 10), sig: ctx.OUATSIG(X), n: L }))};\n`); console.log(OUT, L.map((d) => `${d.n}: ${(d.t.score / d.t.seats).toFixed(1)}`).join("  "));
  });
}
