// Once Upon a Time — counts over many finished games, used by the simulations page. add(g) takes a finished game of engine.js.
// With "into" (another tally), the counts are shared: games with 2 to 4 players can be mixed.
(function (root) {
  // Three profiles side by side: the winners, everybody, the last players. Ties share their game.
  root.OUATPROF = () => ({ w: {}, a: {}, l: {}, nw: 0, na: 0, nl: 0 });
  root.OUATPROFADD = (P, list) => { // list: the profiles (engine.js) of the players of one game
    const V = list.map((m) => m.vp), hi = Math.max(...V), lo = Math.min(...V), put = (k, m, x) => { P[`n${k}`] += x; Object.entries(m).forEach(([q, v]) => { P[k][q] = (P[k][q] || 0) + v * x; }); };
    list.forEach((m) => { put("a", m, 1); if (m.vp === hi) put("w", m, 1 / V.filter((v) => v === hi).length); if (m.vp === lo) put("l", m, 1 / V.filter((v) => v === lo).length); });
  };
  // A mark of the rules, to know when the measures of global-data.js are out of date
  root.OUATSIG = (X) => { let h = 7; for (const c of JSON.stringify([X.CHARS, X.ITEMS, X.ADV, X.CH, X.WR, X.FULL, X.LEG, X.LEGX, X.COMVP])) h = (h * 31 + c.charCodeAt(0)) | 0; return h; };
  // The groups by composition: how often each one was there when a player had a choice, how often it was taken, and how often it would be at random. picks: see pick() in engine.js
  root.OUATLOTS = (L, picks) => (picks || []).forEach(([, a, o]) => [a, ...o].forEach((k, i) => { const r = (L[k] ??= { seen: 0, taken: 0, rand: 0 }); r.seen += 1; r.taken += i ? 0 : 1; r.rand += 1 / (o.length + 1); }));
  root.OUATTALLY = function (E, into) {
    const N = E.N, rows = into ? into.rows : {}, t = into ? into.t : { games: 0, seats: 0, score: 0, min: 1e9, max: -1e9, gap: 0, done: 0, tiles: 0, awake: 0, items: 0, quests: 0, prof: OUATPROF(), lots: {} };
    const row = (kind, name, d, w) => { const k = `${kind}:${name}`, r = (rows[k] ??= { kind, name, n: 0, d: 0, d2: 0, w: 0, e: 0 }); r.n += 1; r.d += d; r.d2 += d * d; r.w += w; r.e += 1 / N; };
    return {
      t, rows,
      add(g) {
        const S = g.P.map((p) => E.score(p)), T = S.map((s) => s.total), R = g.P.map((p, i) => T[i] * 1000 - E.sumCh(p)), best = Math.max(...R), tie = R.filter((x) => x === best).length, avg = T.reduce((a, b) => a + b, 0) / N, o = T.slice().sort((a, b) => b - a);
        root.OUATLOTS(t.lots, g.picks); t.games += 1; t.seats += N; t.gap += o[0] - o[1]; root.OUATPROFADD(t.prof, g.P.map((p) => E.profile(p)));
        g.P.forEach((p, i) => {
          const s = S[i], d = s.total - avg, w = (R[i] === best ? 1 / tie : 0) - 1 / N, cs = E.all(p);
          t.score += s.total; t.min = Math.min(t.min, s.total); t.max = Math.max(t.max, s.total);
          const m = E.profile(p); t.done += m.done; t.awake += m.nL; t.items += m.nO; t.quests += m.nA;
          row("P", p.pre, d, w); p.ch.slice(1).forEach((c) => row("V", c.v, d, w)); new Set(cs.map((c) => `${c.t}:${c.n}`)).forEach((k) => row(k[0], k.slice(2), d, w));
        });
      },
    };
  };
})(window);
