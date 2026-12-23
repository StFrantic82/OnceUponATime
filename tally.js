// Once Upon a Time — counts over many finished games, used by the simulations page. add(g) takes a finished game of engine.js.
// With "into" (another tally), the counts are shared: games with 2, 3 and 4 players can be mixed.
(function (root) {
  root.OUATTALLY = function (E, into) {
    const N = E.N, rows = into ? into.rows : {}, t = into ? into.t : { games: 0, seats: 0, score: 0, min: 1e9, max: -1e9, gap: 0, done: 0, tiles: 0, slots: 0, awake: 0, items: 0, quests: 0, coins: 0, level3: 0, src: { tokens: 0, blocks: 0, preface: 0, other: 0 } };
    const row = (kind, name, d, w) => { const k = `${kind}:${name}`, r = (rows[k] ??= { kind, name, n: 0, d: 0, d2: 0, w: 0, e: 0 }); r.n += 1; r.d += d; r.d2 += d * d; r.w += w; r.e += 1 / N; };
    return {
      t, rows,
      add(g) {
        const S = g.P.map((p) => E.score(p)), T = S.map((s) => s.total), best = Math.max(...T), tie = T.filter((x) => x === best).length, avg = T.reduce((a, b) => a + b, 0) / N, o = T.slice().sort((a, b) => b - a);
        t.games += 1; t.seats += N; t.gap += o[0] - o[1];
        g.P.forEach((p, i) => {
          const s = S[i], d = s.total - avg, w = (s.total === best ? 1 / tie : 0) - 1 / N, cs = E.all(p);
          t.score += s.total; t.min = Math.min(t.min, s.total); t.max = Math.max(t.max, s.total); t.src.tokens += s.tokens; t.src.blocks += s.blocks.reduce((a, b) => a + b, 0); t.src.preface += s.preface; t.src.other += s.other;
          t.done += p.ch.filter((c) => c.done).length; t.slots += p.ch.reduce((a, c) => a + c.sl.length, 0); t.tiles += cs.length; t.coins += p.coins; t.level3 += p.pxp >= E.C3 ? 1 : 0;
          t.awake += cs.filter((c) => c.t === "L" && c.up).length; t.items += cs.filter((c) => c.t === "O").length; t.quests += cs.filter((c) => c.t === "A").length;
          row("P", p.pre, d, w); p.ch.slice(1).forEach((c) => row("V", c.v, d, w)); new Set(cs.map((c) => `${c.t}:${c.n}`)).forEach((k) => row(k[0], k.slice(2), d, w));
        });
      },
    };
  };
})(window);
