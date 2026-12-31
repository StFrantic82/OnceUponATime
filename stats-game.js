// Once Upon a Time — statistics of the game itself ("The game" tab of stats.html): exact odds from the content of the bag, and measures over many games between bots (global-data.js, made by tools/global.js).
window.OUATGAMESTATS = function (H) {
  const { num, pct, sign, tile, sortable, pic, nameOf, compare, kind } = H, D = window[`OUATGLOBAL${OUATENGINE.B2 ? OUATENGINE.VER : ""}`], X = OUATENGINE;
  const TXT = {
    fr: { lead: "{g} parties entre bots, autant à 2, 3 et 4 joueurs, avec les règles du {d}. Les bots jouent simplement : ce sont des tendances. Les tableaux se trient en cliquant sur les titres.", old: "Les règles ont changé depuis ces mesures : elles sont à refaire.", key: "Le jeu en chiffres", kScore: "Score moyen", kWin: "Score moyen du gagnant", kGap: "Écart entre le 1er et le 2e", kTiles: "Tuiles posées par joueur", kFull: "Chapitres complets sur 6", kDraw: "Tuiles piochées avec le +",
      lots: "Les lots", lotSize: "Taille des lots", one: "1 tuile : Légendaire seul", two: "2 tuiles, dont un Légendaire", threeL: "3 tuiles, avec un Légendaire", three: "3 tuiles, sans Légendaire", lotAvg: "Un lot compte {a} tuiles en moyenne, et {b} des lots contiennent un Légendaire. Calcul exact à partir du sac.", lotAll: "Composition des lots", lotI: "Part : calcul exact. Pris : quand un joueur a le choix entre plusieurs lots. Par rapport au hasard : au-dessus de 0, le lot est recherché.", lot: "Lot", share: "Part des lots", taken: "Pris", chance: "Par rapport au hasard",
      bag: "Dans le sac", bagI: "Nombre d’icônes sur les tuiles. Les Aventures n’en ont pas.", icon: "Icône", total: "Total", tiles: "Tuiles",
      src: "D’où viennent les PV", srcI: "Part du score moyen.", full: "Chapitres complets", chap: "Éléments des Chapitres",
      dist: "Répartition des scores", distI: "Part des joueurs par tranche de 10 PV.", bins: "{a} à {b}", all: "Tous", winners: "Gagnants", score: "Score",
      rnd: "Le score, manche après manche", rndI: "Score moyen à la fin de chaque manche.", r: "Manche {n}", w: "Gagnant", a: "Moyenne", l: "Dernier", ahead: "En tête, puis gagnant", leadI: "Dernière colonne : quand on est en tête à la fin de la manche, chances de gagner la partie.",
      gap: "Parties serrées", g0: "Moins de 3 PV d’écart", g1: "3 à 7 PV", g2: "8 à 14 PV", g3: "15 PV ou plus", gapI: "Écart entre le 1er et le 2e. Égalité de score en tête : {t} des parties ; la somme des Chapitres départage presque toujours.",
      byN: "Selon le nombre de joueurs", nP: "{n} joueurs", disc: "Tuiles défaussées", start: "Victoires de celui qui commence la partie", startI: "Hasard",
      order: "L’ordre de choix", orderI: "Pendant un tour, selon la place dans l’ordre de choix. Les PV gagnés comptent tout le livre.", place: "Choisit", o1: "en 1er", oN: "en {n}e", gain: "PV gagnés dans le tour", num: "Numéro joué en moyenne", nT: "Tuiles reçues",
      chs: "Les Chapitres en détail", ch: "Chapitre", first: "Choisit en premier", last: "Choisit en dernier", comp: "Complet", vp: "PV moyens", around: "Tuiles autour",
      fullN: "Nombre de Chapitres complets", fullNI: "Part des joueurs à la fin de la partie.", fullAt: "Quand sont-ils complétés ?", fullAtI: "Part des Chapitres complets, selon la manche où ils le deviennent.",
      adv: "Les Aventures en détail", advI: "Quand l’Aventure est posée dans un livre.", a1: "1er palier ou plus", a2: "2e palier", a0: "Ratée",
      waste: "Tuiles défaussées, par type", wasteI: "Part des tuiles reçues qui finissent défaussées. {w} des joueurs finissent avec une tuile encore en attente.", type: "Type",
      str: "Force de chaque élément", strI: "Score final des joueurs qui ont eu l’élément, comparé à la moyenne de leur table. Près de 0 : équilibré.",
      pair: "Meilleurs duos Écrivain et Chapitre", pairI: "Ce que le duo rapporte en plus de la force de chacun.", duo: "Duo", plus: "Bonus (PV)", sets: "Meilleures combinaisons de 6 Chapitres", setsI: "Les 10 combinaisons qui gagnent le plus souvent, sur {g} parties. Les plus rares (moins de {m} fois) ne sont pas classées. Par rapport au hasard : ce qu’elles gagnent en plus d’une chance égale pour chacun.", set: "Combinaison", sPl: "Jouée", sWin: "Victoires", sDif: "Par rapport au hasard" },
    en: { lead: "{g} games between bots, as many with 2, 3 and 4 players, with the rules of {d}. The bots play simply: these are trends. Click a heading to sort a table.", old: "The rules have changed since these measures: they must be done again.", key: "The game in figures", kScore: "Average score", kWin: "Average score of the winner", kGap: "Gap between 1st and 2nd", kTiles: "Tiles placed per player", kFull: "Complete Chapters out of 6", kDraw: "Tiles drawn with the +",
      lots: "The groups", lotSize: "Size of the groups", one: "1 tile: a Legendary alone", two: "2 tiles, one of them Legendary", threeL: "3 tiles, with a Legendary", three: "3 tiles, without a Legendary", lotAvg: "A group has {a} tiles on average, and {b} of the groups have a Legendary. Exact odds from the bag.", lotAll: "Composition of the groups", lotI: "Share: exact odds. Taken: when a player chooses between several groups. Compared with chance: above 0, the group is wanted.", lot: "Group", share: "Share of the groups", taken: "Taken", chance: "Compared with chance",
      bag: "In the bag", bagI: "Number of icons on the tiles. Adventures have none.", icon: "Icon", total: "Total", tiles: "Tiles",
      src: "Where the VP come from", srcI: "Share of the average score.", full: "Complete Chapters", chap: "Elements of the Chapters",
      dist: "Spread of the scores", distI: "Share of the players for each range of 10 VP.", bins: "{a} to {b}", all: "Everybody", winners: "Winners", score: "Score",
      rnd: "The score, round after round", rndI: "Average score at the end of each round.", r: "Round {n}", w: "Winner", a: "Average", l: "Last", ahead: "Ahead, then winner", leadI: "Last column: when you are ahead at the end of the round, your chance of winning the game.",
      gap: "Close games", g0: "Less than 3 VP apart", g1: "3 to 7 VP", g2: "8 to 14 VP", g3: "15 VP or more", gapI: "Gap between 1st and 2nd. Tied scores at the top: {t} of the games; the sum of the Chapters nearly always settles it.",
      byN: "By number of players", nP: "{n} players", disc: "Discarded tiles", start: "Wins of the player who starts the game", startI: "Chance",
      order: "The order of choice", orderI: "During a turn, by place in the order of choice. The VP gained count the whole book.", place: "Chooses", o1: "1st", oN: "{n}th", gain: "VP gained in the turn", num: "Average number played", nT: "Tiles received",
      chs: "The Chapters in detail", ch: "Chapter", first: "Chooses first", last: "Chooses last", comp: "Complete", vp: "Average VP", around: "Tiles around",
      fullN: "Number of complete Chapters", fullNI: "Share of the players at the end of the game.", fullAt: "When are they completed?", fullAtI: "Share of the complete Chapters, by the round when they become complete.",
      adv: "The Adventures in detail", advI: "When the Adventure is placed in a book.", a1: "1st step or more", a2: "2nd step", a0: "Missed",
      waste: "Discarded tiles, by type", wasteI: "Share of the tiles received that end up discarded. {w} of the players finish with a tile still waiting.", type: "Type",
      str: "Strength of each element", strI: "Final score of the players who had the element, compared with the average of their table. Near 0: balanced.",
      pair: "Best pairs of Writer and Chapter", pairI: "What the pair brings on top of the strength of each one.", duo: "Pair", plus: "Bonus (VP)", sets: "Best combinations of 6 Chapters", setsI: "The 10 combinations that win most often, over {g} games. The rarest ones (less than {m} times) are not ranked. Compared with chance: wins above an equal chance for everybody.", set: "Combination", sPl: "Played", sWin: "Wins", sDif: "Compared with chance" },
    it: { lead: "{g} partite tra bot, tante a 2, 3 e 4 giocatori, con le regole del {d}. I bot giocano in modo semplice: sono tendenze. Clicca un titolo per ordinare una tabella.", old: "Le regole sono cambiate dopo queste misure: vanno rifatte.", key: "Il gioco in cifre", kScore: "Punteggio medio", kWin: "Punteggio medio del vincitore", kGap: "Scarto tra 1º e 2º", kTiles: "Tessere piazzate per giocatore", kFull: "Capitoli completi su 6", kDraw: "Tessere pescate con il +",
      lots: "I gruppi", lotSize: "Dimensione dei gruppi", one: "1 tessera: Leggendario da solo", two: "2 tessere, di cui un Leggendario", threeL: "3 tessere, con un Leggendario", three: "3 tessere, senza Leggendario", lotAvg: "Un gruppo ha in media {a} tessere, e {b} dei gruppi contengono un Leggendario. Calcolo esatto dal sacchetto.", lotAll: "Composizione dei gruppi", lotI: "Quota: calcolo esatto. Preso: quando un giocatore sceglie tra più gruppi. Rispetto al caso: sopra 0, il gruppo è ricercato.", lot: "Gruppo", share: "Quota dei gruppi", taken: "Preso", chance: "Rispetto al caso",
      bag: "Nel sacchetto", bagI: "Numero di icone sulle tessere. Le Avventure non ne hanno.", icon: "Icona", total: "Totale", tiles: "Tessere",
      src: "Da dove vengono i PV", srcI: "Quota del punteggio medio.", full: "Capitoli completi", chap: "Elementi dei Capitoli",
      dist: "Distribuzione dei punteggi", distI: "Quota dei giocatori per fascia di 10 PV.", bins: "da {a} a {b}", all: "Tutti", winners: "Vincitori", score: "Punteggio",
      rnd: "Il punteggio, round dopo round", rndI: "Punteggio medio alla fine di ogni round.", r: "Round {n}", w: "Vincitore", a: "Media", l: "Ultimo", ahead: "In testa, poi vincitore", leadI: "Ultima colonna: quando si è in testa alla fine del round, probabilità di vincere la partita.",
      gap: "Partite combattute", g0: "Meno di 3 PV di scarto", g1: "Da 3 a 7 PV", g2: "Da 8 a 14 PV", g3: "15 PV o più", gapI: "Scarto tra 1º e 2º. Parità di punteggio in testa: {t} delle partite; la somma dei Capitoli la risolve quasi sempre.",
      byN: "Per numero di giocatori", nP: "{n} giocatori", disc: "Tessere scartate", start: "Vittorie di chi inizia la partita", startI: "Caso",
      order: "L’ordine di scelta", orderI: "Durante un turno, secondo il posto nell’ordine di scelta. I PV guadagnati contano tutto il libro.", place: "Sceglie", o1: "per 1º", oN: "per {n}º", gain: "PV guadagnati nel turno", num: "Numero giocato in media", nT: "Tessere ricevute",
      chs: "I Capitoli in dettaglio", ch: "Capitolo", first: "Sceglie per primo", last: "Sceglie per ultimo", comp: "Completo", vp: "PV medi", around: "Tessere attorno",
      fullN: "Numero di Capitoli completi", fullNI: "Quota dei giocatori a fine partita.", fullAt: "Quando vengono completati?", fullAtI: "Quota dei Capitoli completi, secondo il round in cui lo diventano.",
      adv: "Le Avventure in dettaglio", advI: "Quando l’Avventura è piazzata in un libro.", a1: "1ª soglia o più", a2: "2ª soglia", a0: "Mancata",
      waste: "Tessere scartate, per tipo", wasteI: "Quota delle tessere ricevute che finiscono scartate. {w} dei giocatori finiscono con una tessera ancora in attesa.", type: "Tipo",
      str: "Forza di ogni elemento", strI: "Punteggio finale dei giocatori che hanno avuto l’elemento, rispetto alla media del loro tavolo. Vicino a 0: equilibrato.",
      pair: "Migliori coppie Scrittore e Capitolo", pairI: "Ciò che la coppia porta oltre alla forza di ciascuno.", duo: "Coppia", plus: "Bonus (PV)", sets: "Migliori combinazioni di 6 Capitoli", setsI: "Le 10 combinazioni che vincono più spesso, su {g} partite. Le più rare (meno di {m} volte) non sono classificate. Rispetto al caso: vittorie in più di una probabilità uguale per tutti.", set: "Combinazione", sPl: "Giocata", sWin: "Vittorie", sDif: "Rispetto al caso" },
  };
  const T = (k, v = {}) => (TXT[I18N.lang] || TXT.en)[k].replace(/\{(\w+)\}/g, (_, n) => v[n]), VPW = I18N.lang === "en" ? "VP" : "PV";
  const sum = (a) => a.reduce((x, y) => x + y, 0), mean = (f) => sum(D.n.map(f)) / D.n.length, p1 = (x) => `${num(100 * x, 1)} %`;
  // a share with its bar; top: the value that fills the bar
  const bar = (x, top, txt, cls = "") => `<span class="sg-b ${cls}"><i><u style="width:${Math.max(0, Math.min(100, (100 * x) / top)).toFixed(1)}%"></u></i><b>${txt}</b></span>`;
  const types = (k) => `<span class="st-lot" role="img" aria-label="${esc([...k].map((t) => PZ.L()[t]).join(" + "))}">${[...k].map((t) => V3.slotIcon(t)).join("")}</span>`;
  const plain = (heads, rows, cls = "") => `<div class="st-scroll"><table class="${cls}"><tr>${heads.map((h) => `<th>${h}</th>`).join("")}</tr>${rows.map((r) => `<tr>${r.map((x, i) => (i ? `<td>${x}</td>` : `<th>${x}</th>`)).join("")}</tr>`).join("")}</table></div>`;
  const bars = (rows) => { const top = Math.max(...rows.map((r) => r[1])); return plain(["", ""], rows.map(([l, x, ic]) => [`${ic ? `<span class="st-ic">${ic}</span>` : ""}${esc(l)}`, bar(x, top, p1(x))]), "sg-one"); };
  const sec = (h, intro, html) => `<section id="g-${h}"><h2>${T(h)}</h2>${intro ? `<p class="st-lead">${intro}</p>` : ""}${html}</section>`;
  const count = (t) => (t === "C" || t === "L" ? sum(X.CHARS.filter((c) => c[2] === t).map((c) => c[0])) : t === "O" ? sum(X.ITEMS.map((i) => i[0])) : X.ADV.length);

  // the exact odds of each group: the tiles are drawn one by one from a full bag, until a Legendary or 3 tiles
  function odds() {
    const r = {}, go = (s, left, p) => { if (s.length === 3 || s.includes("L")) { const k = [...s].sort((a, b) => "COAL".indexOf(a) - "COAL".indexOf(b)).join(""); r[k] = (r[k] || 0) + p; return; } const t = sum(Object.values(left)); for (const k in left) if (left[k]) go(s + k, { ...left, [k]: left[k] - 1 }, (p * left[k]) / t); };
    go("", { C: count("C"), O: count("O"), A: count("A"), L: count("L") }, 1); return r;
  }
  function lots() {
    const o = odds(), all = Object.entries(o), part = (f) => sum(all.filter(([k]) => f(k)).map(([, v]) => v)), L = (k) => k.includes("L"), m = {};
    for (const [k] of all) { const l = D.n.map((d) => d.t.lots[k]).filter((x) => x && x.seen); m[k] = l.length ? [sum(l.map((x) => x.taken / x.seen)) / l.length, sum(l.map((x) => (x.taken - x.rand) / x.seen)) / l.length] : [0, 0]; }
    const top = Math.max(...all.map((x) => x[1]));
    return sec("lots", T("lotAvg", { a: num(sum(all.map(([k, v]) => k.length * v)), 1), b: pct(part(L)) }), `<h3>${T("lotSize")}</h3>${bars([[T("one"), part((k) => k === "L")], [T("two"), part((k) => k.length === 2)], [T("threeL"), part((k) => k.length === 3 && L(k))], [T("three"), part((k) => !L(k))]])}
      <h3>${T("lotAll")}</h3><p class="st-lead">${T("lotI")}</p>${sortable("gLots", [T("lot"), T("share"), T("taken"), T("chance")], all.map(([k, v]) => { const [a, b] = m[k]; return [[types(k), bar(v, top, p1(v)), pct(a), `<b class="${b > 0.005 ? "st-up" : b < -0.005 ? "st-down" : ""}">${sign(100 * b, 0)}</b>`], [k.length * 1000 - v, v, a, b]]; }), [1, -1])}`);
  }
  function bag() {
    const R = (k) => resourceIcon(k, ""), l = PZ.L(), n = (t, f, x) => sum((t === "O" ? X.ITEMS.map((i) => [i[0], i[2], i[3]]) : X.CHARS.filter((c) => c[2] === t).map((c) => [c[0], c[4], c[3]])).map(([k, g, s]) => k * [...(f === "g" ? g : s)].filter((q) => q === x).length));
    const row = (ic, name, f, x) => { const v = ["C", "L", "O"].map((t) => n(t, f, x)); return [`<span class="st-ic">${ic}</span>${esc(name)}`, ...v, "–", `<b>${sum(v)}</b>`]; }, W = { C: "Charm", F: "Strength", R: "Dexterity", I: "Intelligence", M: "Sorcery" };
    return sec("bag", T("bagI"), plain([T("icon"), ...["C", "L", "O", "A"].map((t) => l[t]), T("total")], [...["R", "C", "F", "M"].map((x) => row(R(W[x]), l.tags[x], "g", x)), row(R("Good"), l.G, "s", "G"), row(R("Bad"), l.B, "s", "B"), [`<span class="st-ic">${V3.slotIcon("*")}</span>${T("tiles")}`, count("C"), count("L"), count("O"), count("A"), `<b>${sum(["C", "L", "O", "A"].map(count))}</b>`]]));
  }
  function sources() {
    const v = (k) => mean((d) => d.t.prof.a[k] / d.t.prof.na), tot = v("vp"), S = (k) => V3.slotIcon(k);
    return sec("src", T("srcI"), bars([[T("chap"), (v("vV") - v("vF")) / tot, `<span class="st-n3">1</span>`], ...(X.B2 ? [] : [[T("full"), v("vF") / tot, V3.whenIcon.full()]]), [H.T("A"), v("vA") / tot, S("A")], [H.T("L"), v("vL") / tot, S("L")], [H.T("goal"), v("vP") / tot, S("P")], [H.T("C"), v("vC") / tot, S("C")]]));
  }
  function dist() {
    const ks = [...new Set(D.n.flatMap((d) => Object.keys(d.bins)))].map(Number).sort((a, b) => a - b), at = (k) => mean((d) => (d.bins[k] || 0) / (d.games * d.n)), wn = (k) => mean((d) => (d.wbins[k] || 0) / d.games), rows = ks.filter((k) => at(k) > 0.0005 || wn(k) > 0.0005), top = Math.max(...rows.map((k) => Math.max(at(k), wn(k))));
    return sec("dist", T("distI"), plain([T("score"), T("all"), T("winners")], rows.map((k) => [T("bins", { a: k, b: k + 9 }), bar(at(k), top, p1(at(k)), "n"), bar(wn(k), top, p1(wn(k)))])));
  }
  function rounds() {
    const RN = D.n[0].rnd.w.length, v = (k, r) => mean((d) => d.rnd[k][r] / d.games), top = Math.ceil(v("w", RN - 1) / 20) * 20, W = 640, HH = 250, x = (r) => 34 + (r * (W - 150)) / (RN - 1), y = (s) => HH - 26 - (s * (HH - 44)) / top;
    const line = (k) => { const pts = Array.from({ length: RN }, (_, r) => [x(r), y(v(k, r)), v(k, r)]); return `<g class="l-${k}"><polyline points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ")}"/>${pts.map((p, r) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4.5"><title>${T(k)} · ${T("r", { n: r + 1 })} : ${num(p[2])}</title></circle>`).join("")}<text x="${(x(RN - 1) + 12).toFixed(0)}" y="${(pts[RN - 1][1] + 5).toFixed(1)}">${T(k)} ${num(pts[RN - 1][2], 0)}</text></g>`; };
    const grid = [0, 1, 2, 3, 4].map((i) => (i * top) / 4).map((s) => `<line x1="34" x2="${x(RN - 1)}" y1="${y(s)}" y2="${y(s)}"/><text x="28" y="${y(s) + 4}" text-anchor="end">${num(s, 0)}</text>`).join("");
    const svg = `<div class="sg-plot"><svg viewBox="0 0 ${W} ${HH}" role="img" aria-label="${T("rnd")}"><g class="grid">${grid}${Array.from({ length: RN }, (_, r) => `<text x="${x(r)}" y="${HH - 6}" text-anchor="middle">${r + 1}</text>`).join("")}</g>${["l", "a", "w"].map(line).join("")}</svg></div>`;
    return sec("rnd", `${T("rndI")} ${T("leadI")}`, svg + plain(["", T("w"), T("a"), T("l"), T("ahead")], Array.from({ length: RN }, (_, r) => [T("r", { n: r + 1 }), num(v("w", r)), num(v("a", r)), num(v("l", r)), r < RN - 1 ? pct(mean((d) => d.lead[r] / d.games)) : "–"])));
  }
  const gaps = () => sec("gap", T("gapI", { t: p1(mean((d) => d.tie / d.games)) }), bars([0, 1, 2, 3].map((i) => [T(`g${i}`), mean((d) => d.gapB[i] / d.games)])));
  function players() {
    const lost = (d) => sum(Object.values(d.disc).map((x) => x[1])) / d.t.seats, line = (k, f) => [T(k), ...D.n.map(f)], s = (d) => d.t.seats;
    return sec("byN", "", plain(["", ...D.n.map((d) => T("nP", { n: d.n }))], [line("kScore", (d) => num(d.t.score / s(d))), line("kWin", (d) => num(d.t.prof.w.vp / d.t.prof.nw)), line("kGap", (d) => num(d.t.gap / d.games)), line("kTiles", (d) => num(d.t.prof.a.tiles / d.t.prof.na)), line("kFull", (d) => num(d.t.done / s(d))), ...(X.B2 ? [] : [line("kDraw", (d) => num(d.draws / s(d)))]), line("disc", (d) => num(lost(d))), line("start", (d) => `${pct(d.start / d.games)} <small>(${T("startI")} ${pct(1 / d.n)})</small>`)]));
  }
  function order() {
    return sec("order", T("orderI"), D.n.map((d) => { const top = Math.max(...d.pos.map((q) => q[1] / q[0])); return `<h3>${T("nP", { n: d.n })}</h3>${plain([T("place"), T("gain"), T("nT"), T("num")], d.pos.map((q, k) => [k ? T("oN", { n: k + 1 }) : T("o1"), bar(q[1] / q[0], top, num(q[1] / q[0])), num(q[2] / q[0]), num(q[3] / q[0])]))}`; }).join(""));
  }
  function chapters() {
    const f = (v, k) => mean((d) => d.ch[v][k] / d.ch[v].n);
    return sec("chs", "", sortable("gCh", [T("ch"), T("vp"), T("comp"), T("around"), T("first"), T("last")], Object.keys(X.CH).map((v) => { const q = ["vp", "full", "tiles", "first", "last"].map((k) => f(v, k)); return [[pic("V", v), num(q[0]), bar(q[1], 1, pct(q[1])), `${num(q[2])} / ${X.CH[v][0].length}`, pct(q[3]), pct(q[4])], [Number(v), ...q]]; }), [0, 1]))
      + sec("fullN", T("fullNI"), bars(D.n[0].full.map((_, i) => [String(i), mean((d) => d.full[i] / (d.games * d.n))])))
      + sec("fullAt", T("fullAtI"), bars(D.n[0].fullAt.map((_, r) => [T("r", { n: r + 1 }), mean((d) => d.fullAt[r] / sum(d.fullAt))])));
  }
  function adventures() {
    const f = (n, i) => mean((d) => d.adv[n][i] / d.adv[n][0]);
    return sec("adv", T("advI"), sortable("gAdv", [H.T("A"), T("vp"), T("a1"), T("a2"), T("a0")], X.ADV.map(([n]) => { const v = [f(n, 1), f(n, 2), f(n, 3)]; return [[`<span class="sg-adv"><i>${PZ.counted(X.ADV.find((a) => a[0] === n)[1])}</i>${esc(PZ.what(X.ADV.find((a) => a[0] === n)[1]))}</span>`, `<b>${num(v[0])}</b>`, pct(v[1]), pct(v[2]), pct(1 - v[1])], [nameOf("A", n), ...v, 1 - v[1]]]; }), [1, -1]));
  }
  function waste() {
    const w = mean((d) => d.waitEnd / (d.games * d.n));
    return sec("waste", T("wasteI", { w: pct(w) }), bars(["C", "L", "O", "A"].map((t) => [H.T(t), mean((d) => d.disc[t][1] / d.disc[t][0]), V3.slotIcon(t)])));
  }
  // the counts of the three numbers of players together
  const rows = () => { const R = {}; D.n.forEach((d) => Object.entries(d.rows).forEach(([k, r]) => { const o = (R[k] ??= { kind: r.kind, name: r.name, n: 0, d: 0, w: 0, e: 0 }); ["n", "d", "w", "e"].forEach((q) => { o[q] += r[q]; }); })); return R; };
  function pairs(R) {
    const base = (k, n) => { const r = R[`${k}:${n}`]; return r.d / r.n; }, P = {}; D.n.forEach((d) => Object.entries(d.pair).forEach(([k, [n, s]]) => { const q = (P[k] ??= [0, 0]); q[0] += n; q[1] += s; }));
    const l = Object.entries(P).map(([k, [n, s]]) => { const [w, v] = k.split(":"); return [w, v, s / n - base("P", w) - base("V", v)]; }).sort((a, b) => b[2] - a[2]).slice(0, 10), top = l[0][2];
    return sec("pair", T("pairI"), plain([T("duo"), T("plus")], l.map(([w, v, x]) => [`<span class="sg-duo">${pic("P", w)}${pic("V", v)}<span>${esc(nameOf("P", w))}, ${esc(nameOf("V", v))}</span></span>`, bar(x, top, sign(x))])));
  }
  // the combinations of 6 Chapters that win most often (Matthieu, 31/12). A combination is rare: its gap with chance is drawn towards 0 as much as its number of books leaves it uncertain, so that luck alone does not reach the top
  function sets() {
    if (!D.n.every((d) => d.sets)) return "";
    const S = {}; D.n.forEach((d) => Object.entries(d.sets).forEach(([k, [n, w]]) => { const q = (S[k] ??= [0, 0, 0, 0]), e = 1 / d.n; q[0] += n; q[1] += w; q[2] += n * e; q[3] += n * e * (1 - e); }));
    const books = sum(Object.values(S).map((q) => q[0])), g = sum(D.n.map((d) => sum(Object.values(d.sets).map((x) => x[0])) / d.n)), MIN = 200, l = Object.entries(S).filter(([, q]) => q[0] >= MIN).map(([k, [n, w, e, v]]) => ({ k, n, e: e / n, d: (w - e) / n, u: v / n / n }));
    if (l.length < 20) return "";
    const tau = Math.max(0.0004, sum(l.map((x) => x.d * x.d - x.u)) / l.length); l.forEach((x) => { x.s = (x.d * tau) / (tau + x.u); }); l.sort((a, b) => b.s - a.s);
    return sec("sets", T("setsI", { g: Math.round(g).toLocaleString(I18N.lang), m: MIN }), plain([T("set"), T("sPl"), T("sWin"), T("sDif")], l.slice(0, 10).map((x) => [`<span class="st-chs sg-set">${x.k.split("-").map((v) => pic("V", v)).join("")}</span><b class="sg-nums" aria-hidden="true">${x.k.split("-").join(" ")}</b>`, p1(x.n / books), pct(x.e + x.s), bar(x.s, l[0].s, `+${num(100 * x.s, 0)}`)])));
  }
  if (!D) return "";
  const seats = sum(D.n.map((d) => d.t.seats)), games = sum(D.n.map((d) => d.games)), R = rows(), prof = OUATPROF();
  D.n.forEach((d) => { for (const k of ["w", "a", "l"]) { for (const q in d.t.prof[k]) prof[k][q] = (prof[k][q] || 0) + d.t.prof[k][q] / d.t.prof[`n${k}`]; prof[`n${k}`] += 1; } });
  const date = new Date(D.at).toLocaleDateString(I18N.lang, { day: "numeric", month: "long", year: "numeric" });
  if (OUATENGINE.V2) Object.values(TXT).forEach((t) => { [t.a1, t.a2] = { "1er palier ou plus": ["1 PV ou plus", "5 PV ou plus"], "1st step or more": ["1 VP or more", "5 VP or more"], "1ª soglia o più": ["1 PV o più", "5 PV o più"] }[t.a1] || [t.a1, t.a2]; });
  return `<p class="st-lead">${T("lead", { g: games.toLocaleString(I18N.lang), d: date })}</p>${D.sig !== OUATSIG(X) ? `<p class="st-read"><b>${T("old")}</b></p>` : ""}
    <nav class="sg-nav">${["lots", "bag", "src", "dist", "rnd", "byN", "order", "chs", "adv", "str", ...(D.n.every((d) => d.sets) ? ["sets"] : []), "pair"].map((k) => `<a href="#g-${k}">${T(k)}</a>`).join("")}</nav>
    <h2>${T("key")}</h2><div class="st-tiles">${tile(T("kScore"), num(mean((d) => d.t.score / d.t.seats)))}${tile(T("kWin"), num(mean((d) => d.t.prof.w.vp / d.t.prof.nw)))}${tile(T("kGap"), num(mean((d) => d.t.gap / d.games)))}${tile(T("kTiles"), num(mean((d) => d.t.prof.a.tiles / d.t.prof.na)))}${tile(T("kFull"), num(mean((d) => d.t.done / d.t.seats)))}${X.B2 ? "" : tile(T("kDraw"), num(mean((d) => d.draws / d.t.seats)))}</div>
    ${lots()}<div class="st-cols two">${bag()}${sources()}</div>${compare(prof)}<div class="st-cols two">${dist()}${rounds()}</div><div class="st-cols two">${gaps()}${waste()}</div>${players()}${order()}${chapters().replace('</section><section id="g-fullN">', '</section><div class="st-cols two"><section id="g-fullN">')}</div>${adventures()}
    <h2 id="g-str">${T("str")}</h2><p class="st-lead">${T("strI")}</p><div class="st-cols two">${["V", "P", "L", "O", "A", "C"].map((k) => kind(k, R, seats, "g")).join("")}</div>${sets()}${pairs(R)}`;
};
