// Once Upon a Time — statistics. OUATSTATS keeps the finished games of this browser (called by play.js); on stats.html this file
// also draws the page (stats.html, and puzzle-stats.html for the simple version): my games, and simulations of bots against bots.
(function () {
  const SIMPLE = document.body.dataset.version === "simple", KEY = SIMPLE ? "ouat-simple-stats" : "ouat-v3-stats", read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }, KEEP = 3000;
  // The browser may run out of room before KEEP games: then the oldest ones go.
  const write = (l) => { for (let k = l.slice(-KEEP); ; k = k.slice(Math.ceil(k.length / 10))) { try { localStorage.setItem(KEY, JSON.stringify(k)); return; } catch (e) { if (k.length < 2) return; } } };
  window.OUATSTATS = {
    read,
    add(E, g, scores, o) {
      const l = read(); if (l.some((x) => x.gid === g.gid)) return;
      l.push({ gid: g.gid || String(Date.now()), at: Date.now(), n: E.N, me: o.me, online: o.online, players: g.P.map((p, i) => { const s = scores[i], cs = E.all(p);
        if (SIMPLE) return { name: o.names[i], bot: o.bots[i], pre: p.pre, total: s.total, blocks: s.total - s.writer, preface: s.writer, ch: p.ch.slice(1).map((c) => c.v), tiles: cs.map((c) => `${c.t}:${c.n}`), m: E.profile(p) };
        return { name: o.names[i], bot: o.bots[i], pre: p.pre, total: s.total, tokens: s.tokens, blocks: s.blocks.reduce((a, b) => a + b, 0), preface: s.preface, other: s.other, ch: p.ch.slice(1).map((c) => c.v), done: p.ch.filter((c) => c.done).length, awake: cs.filter((c) => c.t === "L" && c.up).map((c) => c.n), tiles: cs.map((c) => `${c.t}:${c.n}`), m: E.profile(p) }; }) });
      write(l);
    },
  };
  const root = document.getElementById("stats"); if (!root) return;

  const TXT = {
    en: { cmpI2: "Average per player and per game. The gold cell is the highest of the row; the difference compares the winner with the last player.", goal: "Writer’s goal", tls: "Tiles", byEl: "Strength of each element", cmp: "Winner, average and last", cmpI: "Average per player and per game. The gold cell is the highest of the row; the difference compares the winner with the last player. Coins gained include the starting coins.", colW: "Winner", colA: "Average", colL: "Last", colD: "Winner − last", colY: "You", gGain: "Gains", gVP: "Where the VP come from", gTiles: "Tiles in the book", gTags: "Icons", m_vp: "Final score", m_xp: "XP gained", m_coins: "Coins gained", m_left: "Coins left at the end", m_vTok: "VP tokens", m_tiles: "Tiles", m_mk: "Bookmarks", m_done: "Complete Chapters", m_up: "Unlocked Legendaries", old: "Only the games finished since this table exists are counted: {n}.", home: "Home", title: "Statistics", mine: "My games", sims: "AI simulations", empty: "No finished game yet. Your games appear here as soon as they end.", play: "Play a game", games: "Games", wins: "Wins", avg: "My average score", best: "My best score", byPre: "By Writer", byN: "By number of players", byCh: "My Chapters", hist: "History", played: "played", won: "won", score: "average score", place: "Place", you: "You", online: "online", solo: "solo", erase: "Erase", sure: "Erase all your games for good?", yes: "Erase", no: "Keep them", copy: "Copy the data", copied: "Copied", note: "Kept in this browser only (the last 3,000 games).", 
      simI: "Bots play full games against each other. For each element, the difference compares the final score of the players who had it with the average of their table.", players: "Players", number: "Number of games", run: "Run the simulation", stop: "Stop", going: "{a} of {b} games", res: "Result of {g} games with {n} players", read: "Near 0: balanced. Above +1 VP: rather strong. Below −1 VP: rather weak. The bots play simply and never block each other: these are trends, and small gaps are often chance.", simScore: "Average score", range: "Lowest / highest", gap: "Gap between 1st and 2nd", done: "Complete blocks", awake: "Unlocked Legendaries", items: "Items", quests: "Adventures", coins: "Coins left", lvl3: "Writer at level 3", from: "Where the VP come from", tokens: "VP tokens", blocks: "Chapters and Adventures", preface: "Writer", other: "Other", V: "Chapters", P: "Writers", L: "Legendaries", O: "Items", A: "Adventures", C: "Commons", card: "Element", freq: "In a player’s book", diff: "Difference (VP)", win: "Wins", of: "of 6", all: "2 to 4", alls: "2, 3 and 4", sort: "Sort", chapter: "Chapter {n}" },
    fr: { cmpI2: "Moyenne par joueur et par partie. La case dorée est la plus haute de la ligne ; l’écart compare le gagnant au dernier.", goal: "Objectif de l’Écrivain", tls: "Tuiles", byEl: "Force de chaque élément", cmp: "Gagnant, moyenne et dernier", cmpI: "Moyenne par joueur et par partie. La case dorée est la plus haute de la ligne ; l’écart compare le gagnant au dernier. Les pièces de départ comptent dans les pièces gagnées.", colW: "Gagnant", colA: "Moyenne", colL: "Dernier", colD: "Gagnant − dernier", colY: "Vous", gGain: "Gains", gVP: "D’où viennent les PV", gTiles: "Tuiles dans le livre", gTags: "Icônes", m_vp: "Score final", m_xp: "XP gagnés", m_coins: "Pièces gagnées", m_left: "Pièces restantes à la fin", m_vTok: "Jetons PV", m_tiles: "Tuiles", m_mk: "Marque-pages", m_done: "Chapitres complets", m_up: "Légendaires débloqués", old: "Seules les parties finies depuis l’ajout de ce tableau comptent : {n}.", home: "Accueil", title: "Statistiques", mine: "Mes parties", sims: "Simulations IA", empty: "Aucune partie terminée pour l’instant. Vos parties apparaîtront ici dès qu’elles seront finies.", play: "Jouer une partie", games: "Parties", wins: "Victoires", avg: "Mon score moyen", best: "Mon meilleur score", byPre: "Par Écrivain", byN: "Par nombre de joueurs", byCh: "Mes Chapitres", hist: "Historique", played: "jouées", won: "gagnées", score: "score moyen", place: "Place", you: "Vous", online: "en ligne", solo: "solo", erase: "Effacer", sure: "Effacer définitivement toutes vos parties ?", yes: "Effacer", no: "Les garder", copy: "Copier les données", copied: "Copié", note: "Conservées dans ce navigateur uniquement (les 3 000 dernières parties).",
      simI: "Des bots jouent des parties complètes entre eux. Pour chaque élément, l’écart compare le score final des joueurs qui l’ont eu à la moyenne de leur table.", players: "Joueurs", number: "Nombre de parties", run: "Lancer la simulation", stop: "Arrêter", going: "{a} parties sur {b}", res: "Résultat de {g} parties à {n} joueurs", read: "Près de 0 : équilibré. Au-dessus de +1 PV : plutôt fort. En dessous de −1 PV : plutôt faible. Les bots jouent simplement et ne se gênent jamais : ce sont des tendances, et les petits écarts sont souvent dus au hasard.", simScore: "Score moyen", range: "Plus bas / plus haut", gap: "Écart entre le 1er et le 2e", done: "Blocs complets", awake: "Légendaires débloqués", items: "Objets", quests: "Aventures", coins: "Pièces restantes", lvl3: "Écrivain au niveau 3", from: "D’où viennent les PV", tokens: "Jetons PV", blocks: "Chapitres et Aventures", preface: "Écrivain", other: "Autres", V: "Chapitres", P: "Écrivains", L: "Légendaires", O: "Objets", A: "Aventures", C: "Communs", card: "Élément", freq: "Dans le livre d’un joueur", diff: "Écart (PV)", win: "Victoires", of: "sur 6", all: "2 à 4", alls: "2, 3 et 4", sort: "Trier", chapter: "Chapitre {n}" },
    it: { cmpI2: "Media per giocatore e per partita. La casella dorata è la più alta della riga; lo scarto confronta il vincitore con l’ultimo.", goal: "Obiettivo dello Scrittore", tls: "Tessere", byEl: "Forza di ogni elemento", cmp: "Vincitore, media e ultimo", cmpI: "Media per giocatore e per partita. La casella dorata è la più alta della riga; lo scarto confronta il vincitore con l’ultimo. Le monete iniziali contano tra quelle ottenute.", colW: "Vincitore", colA: "Media", colL: "Ultimo", colD: "Vincitore − ultimo", colY: "Tu", gGain: "Guadagni", gVP: "Da dove vengono i PV", gTiles: "Tessere nel libro", gTags: "Icone", m_vp: "Punteggio finale", m_xp: "XP ottenuti", m_coins: "Monete ottenute", m_left: "Monete rimaste alla fine", m_vTok: "Segnalini PV", m_tiles: "Tessere", m_mk: "Segnalibri", m_done: "Capitoli completi", m_up: "Leggendari sbloccati", old: "Contano solo le partite finite da quando esiste questa tabella: {n}.", home: "Home", title: "Statistiche", mine: "Le mie partite", sims: "Simulazioni IA", empty: "Nessuna partita finita per ora. Le tue partite appariranno qui appena finite.", play: "Gioca una partita", games: "Partite", wins: "Vittorie", avg: "Il mio punteggio medio", best: "Il mio miglior punteggio", byPre: "Per Scrittore", byN: "Per numero di giocatori", byCh: "I miei Capitoli", hist: "Cronologia", played: "giocate", won: "vinte", score: "punteggio medio", place: "Posto", you: "Tu", online: "online", solo: "solo", erase: "Cancella", sure: "Cancellare per sempre tutte le tue partite?", yes: "Cancella", no: "Tienile", copy: "Copia i dati", copied: "Copiato", note: "Conservate solo in questo browser (le ultime 3.000 partite).",
      simI: "I bot giocano partite complete tra loro. Per ogni elemento, lo scarto confronta il punteggio finale dei giocatori che l’hanno avuta con la media del loro tavolo.", players: "Giocatori", number: "Numero di partite", run: "Avvia la simulazione", stop: "Ferma", going: "{a} partite su {b}", res: "Risultato di {g} partite con {n} giocatori", read: "Vicino a 0: equilibrato. Sopra +1 PV: piuttosto forte. Sotto −1 PV: piuttosto debole. I bot giocano in modo semplice e non si ostacolano mai: sono tendenze, e i piccoli scarti sono spesso dovuti al caso.", simScore: "Punteggio medio", range: "Più basso / più alto", gap: "Scarto tra 1º e 2º", done: "Blocchi completi", awake: "Leggendari sbloccati", items: "Oggetti", quests: "Avventure", coins: "Monete rimaste", lvl3: "Scrittore al livello 3", from: "Da dove vengono i PV", tokens: "Segnalini PV", blocks: "Capitoli e Avventure", preface: "Scrittore", other: "Altro", V: "Capitoli", P: "Scrittori", L: "Leggendari", O: "Oggetti", A: "Avventure", C: "Comuni", card: "Elemento", freq: "Nel libro di un giocatore", diff: "Scarto (PV)", win: "Vittorie", of: "su 6", all: "da 2 a 4", alls: "2, 3 e 4", sort: "Ordina", chapter: "Capitolo {n}" },
  };
  const T = (k, v = {}) => (TXT[I18N.lang] || TXT.en)[k].replace(/\{(\w+)\}/g, (_, n) => v[n]);
  const num = (x, d = 1) => x.toLocaleString(I18N.lang, { minimumFractionDigits: d, maximumFractionDigits: d }), pct = (x) => `${num(100 * x, 0)} %`, sign = (x, d = 1) => `${x > 0.049 ? "+" : x < -0.049 ? "−" : ""}${num(Math.abs(x), d)}`;
  const avg = (l, f) => (l.length ? l.reduce((a, x) => a + f(x), 0) / l.length : 0);
  // A card is shown by its picture; the mouse, the keyboard or a tap enlarges it. k = the kind (V Chapter, P Writer, or a tile), n = the short name of the engine.
  const D = GAME_DATA, POOL = { C: "common", L: "legendary", O: "items", A: "quests", P: "writers" }, faces = {};
  const pzOf = (n) => PZ.list().find((c) => c.n === n);
  const cardOf = (k, n) => (k === "V" ? D.actions[n - 1] : D[POOL[k]].find((c) => c.name === OUATNAMES[n])), nameOf = (k, n) => (SIMPLE ? (k === "V" ? T("chapter", { n }) : PZ.name(n)) : k === "V" ? `${n} · ${tc(cardOf(k, n).name)}` : tc(OUATNAMES[n]));
  const faceOf = (k, n) => { if (SIMPLE) return k === "V" ? PZ.chapter(n) : k === "P" ? PZ.writer(n) : PZ.tile(pzOf(n)); const c = cardOf(k, n); return k === "V" ? V3.chapter(c) : k === "P" ? V3.preface(c) : V3[{ C: "common", L: "legendary", O: "item", A: "quest" }[k]](c); };
  const pic = (k, n) => { const id = `${k}:${n}`; faces[id] = faces[id] || faceOf(k, n); return `<span class="st-pic p-${k}" data-pic="${esc(id)}" tabindex="0" role="img" aria-label="${esc(nameOf(k, n))}"><span aria-hidden="true">${faces[id]}</span></span>`; };
  let tab = location.hash === "#sims" ? "sims" : "mine", ask = false, copied = false, simN = 3, simG = SIMPLE ? 100 : 500, sim = null, running = false;
  const tile = (label, value) => `<div class="st-tile"><b>${value}</b><span>${esc(label)}</span></div>`;
  const placeOf = (g) => 1 + g.players.filter((p) => p.total > g.players[g.me].total).length, share = (g) => (placeOf(g) === 1 ? 1 / g.players.filter((p) => p.total === g.players[g.me].total).length : 0);
  // Tables with sortable columns: sorts[id] = [column, direction]; a row = [cells of html, values to compare]
  const sorts = {};
  function sortable(id, heads, rows, start, cls = "") {
    const [c, dir] = sorts[id] || start;
    const l = rows.slice().sort((a, b) => dir * (typeof a[1][c] === "string" ? a[1][c].localeCompare(b[1][c], I18N.lang) : a[1][c] - b[1][c]));
    return `<div class="st-scroll"><table class="${cls}"><tr>${heads.map((h, k) => `<th class="${h === T("diff") ? "st-w" : ""}" aria-sort="${k !== c ? "none" : dir > 0 ? "ascending" : "descending"}"><button type="button" data-sort="${id}:${k}:${k === c ? -dir : typeof (rows[0] || [0, []])[1][k] === "string" || !k ? 1 : -1}" title="${T("sort")}">${h}<i>${k !== c ? "↕" : dir > 0 ? "▲" : "▼"}</i></button></th>`).join("")}</tr>${l.map(([cells]) => `<tr>${cells.map((x, k) => (k ? `<td class="${heads[k] === T("diff") ? "st-w" : ""}">${x}</td>` : `<th>${x}</th>`)).join("")}</tr>`).join("")}</table></div>`;
  }
  function table(id, groups, key, start) {
    return sortable(id, ["", T("played"), T("won"), T("score")], groups.map(([html, l, k]) => { const w = avg(l, (g) => (placeOf(g) === 1 ? 1 : 0)), m = avg(l, (g) => g.players[g.me].total); return [[html, l.length, pct(w), num(m)], [key(k), l.length, w, m]]; }), start);
  }
  // Winner, average, last (and you): one table for the gains, the VP, the tiles and the icons. P = the counts of tally.js, me = my own profiles
  function compare(P, me) {
    const R = (k) => resourceIcon(k, ""), S = (k) => V3.slotIcon(k), tags = V3.label("tags");
    const groups = SIMPLE ? [["gVP", [["vp", R("vp"), T("m_vp")], ["vC", S("C"), T("C")], ["vL", S("L"), T("L")], ["vO", S("O"), T("O")], ["vA", S("A"), T("A")], ["vP", S("P"), T("goal")]]],
      ["gTiles", [["tiles", S("*"), T("m_tiles")], ["nC", S("C"), T("C")], ["nL", S("L"), T("L")], ["nO", S("O"), T("O")], ["nA", S("A"), T("A")], ["done", V3.whenIcon.full(), T("m_done")]]],
      ["gTags", [["tC", R("Charm"), tags[0]], ["tF", R("Strength"), tags[1]], ["tR", R("Dexterity"), tags[2]], ["tI", R("Intelligence"), tags[3]], ["tM", R("Sorcery"), PZ.L().tags.M], ["good", R("Good"), V3.label("G")], ["bad", R("Bad"), V3.label("B")]]]] : [["gGain", [["vp", R("vp"), T("m_vp")], ["xp", R("xp"), T("m_xp")], ["coins", R("coins"), T("m_coins")], ["left", R("coins"), T("m_left")]]],
      ["gVP", [["vTok", R("vp"), T("m_vTok")], ["vChap", V3.whenIcon.end(), T("V")], ["vC", S("C"), T("C")], ["vL", S("L"), T("L")], ["vO", S("O"), T("O")], ["vA", S("A"), T("A")], ["vP", `<span class="st-n3">3</span>`, T("lvl3")]]],
      ["gTiles", [["tiles", S("*"), T("m_tiles")], ["nC", S("C"), T("C")], ["nL", S("L"), T("L")], ["up", R("xp"), T("m_up")], ["nO", S("O"), T("O")], ["nA", S("A"), T("A")], ["mk", V3.mark("m"), T("m_mk")], ["done", V3.whenIcon.full(), T("m_done")]]],
      ["gTags", [["tC", R("Charm"), tags[0]], ["tF", R("Strength"), tags[1]], ["tR", R("Dexterity"), tags[2]], ["tI", R("Intelligence"), tags[3]], ["tM", R("Sorcery"), tags[4]], ["good", R("Good"), V3.label("G")], ["bad", R("Bad"), V3.label("B")]]]];
    const cols = [["colW", (k) => P.w[k] / P.nw], ["colA", (k) => P.a[k] / P.na], ["colL", (k) => P.l[k] / P.nl], ...(me ? [["colY", (k) => avg(me, (m) => m[k])]] : [])];
    const row = ([k, icon, name]) => { const v = cols.map((c) => c[1](k)), top = Math.max(...v), d = v[0] - v[2]; return `<tr><th><span class="st-ic">${icon}</span>${esc(name)}</th>${v.map((x) => `<td class="${num(x) === num(top) && num(top) !== num(Math.min(...v)) ? "top" : ""}">${num(x)}</td>`).join("")}<td class="${d > 0.049 ? "up" : d < -0.049 ? "down" : ""}">${sign(d)}</td></tr>`; };
    return `<h2>${T("cmp")}</h2><p class="st-lead">${T(SIMPLE ? "cmpI2" : "cmpI")}</p><div class="st-cols two st-cmp">${groups.map(([g, rows]) => `<section><h3>${T(g)}</h3><div class="st-scroll"><table><tr><th></th>${cols.map((c) => `<th>${T(c[0])}</th>`).join("")}<th>${T("colD")}</th></tr>${rows.map(row).join("")}</table></div></section>`).join("")}</div>`;
  }
  function mineCompare(l) {
    const k = l.filter((g) => g.players.every((p) => p.m)); if (!k.length) return "";
    const P = OUATPROF(); k.forEach((g) => OUATPROFADD(P, g.players.map((p) => p.m)));
    return compare(P, k.map((g) => g.players[g.me].m)) + (k.length < l.length ? `<p class="st-foot">${T("old", { n: k.length })}</p>` : "");
  }
  const group = (l, f) => { const m = new Map(); l.forEach((g) => [].concat(f(g)).forEach((k) => m.set(k, [...(m.get(k) || []), g]))); return m; };
  function mine() {
    const l = read().filter((g) => g.me >= 0);
    if (!l.length) return `<p class="st-empty">${T("empty")}</p><p><a class="st-go" href="${SIMPLE ? "puzzle.html" : "play.html"}">${T("play")}</a></p>`;
    const by = (id, f, name, key, start) => table(id, [...group(l, f)].map(([k, x]) => [name(k), x, k]), key, start);
    return `<div class="st-tiles">${tile(T("games"), l.length)}${tile(T("wins"), pct(avg(l, (g) => (placeOf(g) === 1 ? 1 : 0))))}${tile(T("avg"), num(avg(l, (g) => g.players[g.me].total)))}${tile(T("best"), Math.max(...l.map((g) => g.players[g.me].total)))}</div>
      <div class="st-cols"><section><h2>${T("byN")}</h2>${by("byN", (g) => g.n, (k) => `${k} ${T("players").toLowerCase()}`, Number, [0, 1])}</section><section><h2>${T("byPre")}</h2>${by("byPre", (g) => g.players[g.me].pre, (k) => pic("P", k), (k) => nameOf("P", k), [1, -1])}</section><section><h2>${T("byCh")}</h2>${by("byCh", (g) => g.players[g.me].ch, (k) => pic("V", k), Number, [0, 1])}</section></div>
      ${mineCompare(l)}
      <section><h2>${T("hist")}</h2>${l.slice().reverse().slice(0, 60).map((g) => { const m = g.players[g.me]; return `<details><summary><b>${placeOf(g)}/${g.n}</b> <span>${m.total} ${T("tokens").includes("PV") ? "PV" : "VP"}</span> ${pic("P", m.pre)} <small>${new Date(g.at).toLocaleString(I18N.lang, { dateStyle: "medium", timeStyle: "short" })} · ${T(g.online ? "online" : "solo")}</small></summary><div class="st-scroll"><table><tr><th></th><th>${T("preface")}</th><th>${T("V")}</th>${SIMPLE ? `<th>${T("tls")}</th><th>${T("goal")}</th>` : `<th>${T("tokens")}</th><th>${T("blocks")}</th><th>${T("lvl3")}</th><th>${T("other")}</th>`}<th>Total</th></tr>${g.players.map((p, i) => [p, i]).sort((a, b) => b[0].total - a[0].total).map(([p, i]) => `<tr><th>${esc(i === g.me ? T("you") : p.name)}</th><td>${pic("P", p.pre)}</td><td class="st-chs">${p.ch.map((v) => pic("V", v)).join("")}</td>${SIMPLE ? "" : `<td>${p.tokens}</td>`}<td>${p.blocks}</td><td>${p.preface}</td>${SIMPLE ? "" : `<td>${p.other}</td>`}<td><b>${p.total}</b></td></tr>`).join("")}</table></div></details>`; }).join("")}</section>
      <p class="st-foot">${T("note")} <button type="button" data-a="copy">${T(copied ? "copied" : "copy")}</button></p>`;
  }
  function results() {
    const t = sim.t, np = t.seats, per = (x) => num(x / np);
    const kind = (k) => {
      const top = 3, rows = Object.values(sim.rows).filter((r) => r.kind === k).map((r) => {
        const d = r.d / r.n, w = Math.min(50, (Math.abs(d) / top) * 50), win = (r.w + r.e) / r.n;
        return [[pic(k, r.name), pct(r.n / np), `<div><span class="st-bar"><i class="${d < 0 ? "neg" : "pos"}" style="width:${w.toFixed(1)}%"></i></span><b>${sign(d)}</b></div>`, pct(win)], [k === "V" ? Number(r.name) : nameOf(k, r.name), r.n, d, win]];
      });
      return `<section><h2>${T(k)}</h2>${sortable(`sim${k}`, [T("card"), T("freq"), T("diff"), T("win")], rows, [2, -1], "st-sim")}</section>`;
    };
    return `<h2>${T("res", { g: t.games, n: sim.n || T("alls") })}</h2><div class="st-tiles">${tile(T("simScore"), per(t.score))}${tile(T("range"), `${t.min} / ${t.max}`)}${tile(T("gap"), num(t.gap / t.games))}${tile(T(SIMPLE ? "m_done" : "done"), `${per(t.done)} <small>${T("of")}</small>`)}${tile(T(SIMPLE ? "L" : "awake"), per(t.awake))}${tile(T("items"), per(t.items))}${tile(T("quests"), per(t.quests))}${SIMPLE ? "" : tile(T("coins"), per(t.coins)) + tile(T("lvl3"), pct(t.level3 / np))}</div>
      ${compare(t.prof)}<h2>${T("byEl")}</h2><p class="st-read">${T("read")}</p><div class="st-cols two">${["V", "P", "L", "O", "A", "C"].map(kind).join("")}</div>`;
  }
  function sims() {
    const seg = (name, list, cur) => `<div class="st-seg" role="group" aria-label="${T(name)}"><span>${T(name)}</span>${list.map((n) => `<button type="button" data-${name}="${n}" aria-pressed="${n === cur}" ${running ? "disabled" : ""}>${n || T("all")}</button>`).join("")}</div>`;
    return `<p class="st-lead">${T("simI")}</p><div class="st-form">${seg("players", [2, 3, 4, 0], simN)}${seg("number", [100, 500, 1000, 3000], simG)}<button type="button" class="st-run" data-a="${running ? "stop" : "run"}">${T(running ? "stop" : "run")}</button></div><div id="prog">${progress()}</div>${sim && !running ? results() : ""}`;
  }
  const progress = () => (running ? `<progress max="${simG}" value="${sim.t.games}"></progress> <span>${T("going", { a: sim.t.games, b: simG })}</span>` : "");
  function run() {
    // "2 to 4": one game in turn with 2, 3 and 4 players, so that each count has as many games
    const Es = (simN ? [simN] : [2, 3, 4]).map((n) => (SIMPLE ? OUATPUZZLE : OUAT).makeEngine(n, {}, (Math.random() * 2 ** 31) | 0)), tallies = []; Es.forEach((E) => tallies.push(OUATTALLY(E, tallies[0])));
    const tally = tallies[0], goal = Math.ceil(simG / Es.length) * Es.length;
    sim = { n: simN, t: tally.t, rows: tally.rows }; running = true; draw();
    const slice = () => { // short slices, so that the page stays responsive
      if (!running) { if (!sim.t.games) sim = null; draw(); return; }
      const end = performance.now() + 60; do { const k = tally.t.games % Es.length; tallies[k].add(Es[k].autoGame()); } while (performance.now() < end && tally.t.games < goal);
      if (tally.t.games >= goal) { running = false; draw(); } else { const p = document.getElementById("prog"); if (p) p.innerHTML = progress(); setTimeout(slice, 0); }
    };
    setTimeout(slice, 30);
  }
  const big = document.body.appendChild(Object.assign(document.createElement("div"), { id: "stBig", hidden: true })); big.setAttribute("aria-hidden", "true");
  let shown = null;
  function show(el) {
    if (el === shown) return; shown = el; big.hidden = !el; if (!el) return;
    big.innerHTML = faces[el.dataset.pic]; const r = el.getBoundingClientRect(), w = big.offsetWidth, h = big.offsetHeight, right = r.right + 14;
    big.style.left = `${Math.max(8, right + w < innerWidth - 8 ? right : r.left - 14 - w > 8 ? r.left - 14 - w : (innerWidth - w) / 2)}px`; big.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, r.top + r.height / 2 - h / 2))}px`;
  }
  const at = (e) => (e.target.closest ? e.target.closest("[data-pic]") : null);
  document.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") show(at(e)); });
  document.addEventListener("focusin", (e) => { if (at(e) && at(e).matches(":focus-visible")) show(at(e)); }); document.addEventListener("focusout", () => show(null));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") show(null); }); window.addEventListener("scroll", () => show(null), { passive: true });
  document.addEventListener("click", (e) => { const el = at(e); if (el) e.preventDefault(); if (e.pointerType !== "mouse") show(el === shown ? null : el); });
  // "Erase": my games after a confirmation, or the last simulation at once
  function eraser() {
    if (tab === "sims") return sim && !running ? `<span class="st-erase"><button type="button" data-a="clear">${T("erase")}</button></span>` : "";
    if (!read().length) return "";
    return `<span class="st-erase">${ask ? `<b>${T("sure")}</b> <button type="button" data-a="yes">${T("yes")}</button> <button type="button" data-a="no">${T("no")}</button>` : `<button type="button" data-a="erase">${T("erase")}</button>`}</span>`;
  }
  function draw() {
    show(null); Object.keys(faces).forEach((k) => delete faces[k]); I18N.apply(); document.title = `Once Upon a Time · ${T("title")}`; document.getElementById("stHome").textContent = `⌂ ${T("home")}`; document.getElementById("stTitle").textContent = T("title");
    root.innerHTML = `<div class="st-tabs" role="tablist">${["mine", "sims"].map((k) => `<button type="button" role="tab" aria-selected="${tab === k}" data-tab="${k}">${T(k)}</button>`).join("")}${eraser()}</div><div role="tabpanel">${tab === "mine" ? mine() : sims()}</div>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if (d.tab) { tab = d.tab; ask = false; draw(); } if (d.sort) { const [id, c, dir] = d.sort.split(":"); sorts[id] = [+c, +dir]; draw(); const b2 = document.querySelector(`[data-sort^="${id}:${c}:"]`); if (b2) b2.focus({ preventScroll: true }); } if (d.players) { simN = +d.players; draw(); } if (d.number) { simG = +d.number; draw(); }
    if (d.a === "run") run(); if (d.a === "stop") running = false; if (d.a === "clear") { sim = null; draw(); } if (d.a === "erase") { ask = true; draw(); } if (d.a === "no") { ask = false; draw(); } if (d.a === "yes") { ask = false; write([]); draw(); }
    if (d.a === "copy") navigator.clipboard.writeText(JSON.stringify(read())).then(() => { copied = true; draw(); setTimeout(() => { copied = false; draw(); }, 1600); }, () => {});
  });
  window.addEventListener("langchange", draw); draw();
})();
