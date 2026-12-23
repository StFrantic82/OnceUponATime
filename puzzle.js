// Once Upon a Time — Puzzle version: solo game against bots. The rules and the bots are in puzzle-engine.js, the pictures in puzzle-faces.js.
(function () {
  const TXT = {
    en: { more: "You can also place your waiting tiles.", moreH: "You can also click a tile waiting on your Writer.", full: "{c} fits nowhere: first place a tile waiting on your Writer.", end: "End my turn", back: "Home", rules: "Rules", fresh: "New game", title: "Puzzle version", proto: "Prototype after Simone’s feedback: no coins, no XP, no immediate effects. The normal version has not changed.", players: "Players", start: "Play", round: "Round {n} / {t}", you: "You",
      h: "How to play", r: ["6 rounds. Everybody has the same 10 Chapters, with 4 in hand. A Chapter is only a number and spaces.", "Each round, make as many groups as players. All the tiles come from the same bag: draw tiles for a group until a Legendary comes out, or 4 tiles, then go on to the next group.", "Everybody plays a Chapter. The highest number takes the first group. The last player takes the group that is left.", "Place your tiles in matching spaces, around any of your Chapters. A tile may also wait on your Writer (2 spaces): place it on any later turn. If it fits nowhere, discard it.", "At the end, add the points of the Legendaries, Items, Adventures and of your Writer. “Here” means: in the same Chapter. Magic counts as the tag of your choice."],
      tC: "1 tag, Good or Bad. No points: it helps the other tiles. Weak, but there are many.", tL: "0 to 4 tags, Good or Bad, and points of its own: the fewer tags, the more points. It closes the group.", tO: "1 tag, and points for each matching tile here. Steady.", tA: "No tag: a challenge for its Chapter. Many points, or nothing. A bet.", types: "Four types of tiles, four roles", list: "All the tiles ({n})", chs: "The 10 Chapters", wrs: "The Writers", wrsT: "Your Writer gives you a goal for the whole book. Two tiles can also wait there, until you place them. A tile still waiting at the end counts for nothing.", pdf: "Print & Play (PDF, in French)",
      w: "Choose your Writer.", ch: "Choose the Chapter you play this round.", chH: "The highest number takes its group first. Already played: {l}", none: "none", lot: "Choose a group.", last: "Only one group is left: it is yours.", place: "Place {c}.", lost: "{c} fits nowhere: it is discarded.", ok: "OK", undo: "Start my turn again", think: "{n} is playing…", groups: "The groups", book: "Your book", bookOf: "Book of {n}", left: "{n} tiles in the bag", took: "takes {l}", log: "What happened", zoom: "Move the mouse over a tile to enlarge it.", final: "Final score", blocks: "Tiles", writer: "Writer", other: "Pirate Ship", total: "Total", win: "{n} wins!", me: "You win!", tie: "Shared victory!", again: "New game", see: "See the books", sure: "Leave this game and start a new one?", yes: "New game", no: "Keep playing" },
    fr: { more: "Vous pouvez aussi placer vos tuiles en attente.", moreH: "Vous pouvez aussi cliquer sur une tuile en attente sur votre Écrivain.", full: "{c} n’a aucune place : placez d’abord une tuile en attente sur votre Écrivain.", end: "Finir mon tour", back: "Accueil", rules: "Règles", fresh: "Nouvelle partie", title: "Version Puzzle", proto: "Prototype d’après les retours de Simone : ni pièces, ni XP, ni effets immédiats. La version normale n’a pas changé.", players: "Joueurs", start: "Jouer", round: "Manche {n} / {t}", you: "Vous",
      h: "Comment jouer", r: ["6 manches. Chacun a les 10 mêmes Chapitres, dont 4 en main. Un Chapitre n’est qu’un numéro et des emplacements.", "À chaque manche, formez autant de lots que de joueurs. Toutes les tuiles viennent du même sac : tirez des tuiles pour un lot jusqu’à ce qu’un Légendaire sorte, ou jusqu’à 4 tuiles, puis passez au lot suivant.", "Chacun joue un Chapitre. Le plus grand numéro prend le premier lot. Le dernier joueur prend le lot qui reste.", "Placez vos tuiles sur des emplacements compatibles, autour de n’importe lequel de vos Chapitres. Une tuile peut aussi attendre sur votre Écrivain (2 places) : placez-la à un de vos tours suivants. Si elle n’a aucune place, défaussez-la.", "À la fin, additionnez les points des Légendaires, des Objets, des Aventures et de votre Écrivain. « Ici » veut dire : dans le même Chapitre. Magie compte comme le tag de votre choix."],
      tC: "1 tag, Gentil ou Méchant. Aucun point : il aide les autres tuiles. Faible, mais il y en a beaucoup.", tL: "0 à 4 tags, Gentil ou Méchant, et des points à lui : moins il a de tags, plus il rapporte. Il ferme le lot.", tO: "1 tag, et des points pour chaque tuile qui convient ici. Régulier.", tA: "Pas de tag : un défi pour son Chapitre. Beaucoup de points, ou rien. Un pari.", types: "Quatre types de tuiles, quatre rôles", list: "Toutes les tuiles ({n})", chs: "Les 10 Chapitres", wrs: "Les Écrivains", wrsT: "Votre Écrivain vous donne un objectif pour tout le livre. Deux tuiles peuvent aussi y attendre, jusqu’à ce que vous les placiez. Une tuile encore en attente à la fin ne compte pour rien.", pdf: "Print & Play (PDF)",
      w: "Choisissez votre Écrivain.", ch: "Choisissez le Chapitre que vous jouez cette manche.", chH: "Le plus grand numéro prend son lot en premier. Déjà joués : {l}", none: "aucun", lot: "Choisissez un lot.", last: "Il ne reste qu’un lot : il est pour vous.", place: "Placez {c}.", lost: "{c} n’a aucune place possible : la tuile est défaussée.", ok: "OK", undo: "Recommencer mon tour", think: "{n} joue…", groups: "Les lots", book: "Votre livre", bookOf: "Le livre de {n}", left: "{n} tuiles dans le sac", took: "prend {l}", log: "Ce qui s’est passé", zoom: "Passez la souris sur une tuile pour l’agrandir.", final: "Décompte final", blocks: "Tuiles", writer: "Écrivain", other: "Navire pirate", total: "Total", win: "{n} gagne !", me: "Vous gagnez !", tie: "Victoire partagée !", again: "Nouvelle partie", see: "Voir les livres", sure: "Quitter cette partie et en commencer une nouvelle ?", yes: "Nouvelle partie", no: "Continuer" },
    it: { more: "Puoi anche piazzare le tessere in attesa.", moreH: "Puoi anche cliccare una tessera in attesa sullo Scrittore.", full: "{c} non ha spazio: piazza prima una tessera in attesa sullo Scrittore.", end: "Fine del turno", back: "Home", rules: "Regole", fresh: "Nuova partita", title: "Versione Puzzle", proto: "Prototipo nato dai commenti di Simone: niente monete, niente XP, nessun effetto immediato. La versione normale non è cambiata.", players: "Giocatori", start: "Gioca", round: "Round {n} / {t}", you: "Tu",
      h: "Come si gioca", r: ["6 round. Tutti hanno gli stessi 10 Capitoli, con 4 in mano. Un Capitolo è solo un numero e degli spazi.", "A ogni round, formate tanti gruppi quanti sono i giocatori. Tutte le tessere vengono dallo stesso sacchetto: pescate tessere per un gruppo finché esce un Leggendario, o fino a 4 tessere, poi passate al gruppo successivo.", "Ognuno gioca un Capitolo. Il numero più alto prende il primo gruppo. L’ultimo giocatore prende il gruppo rimasto.", "Piazza le tue tessere in spazi compatibili, attorno a uno qualsiasi dei tuoi Capitoli. Una tessera può anche aspettare sullo Scrittore (2 spazi): piazzala in un tuo turno successivo. Se non ha spazio, scartala.", "Alla fine, sommate i punti dei Leggendari, degli Oggetti, delle Avventure e dello Scrittore. «Qui» vuol dire: nello stesso Capitolo. Magia vale come il tag che preferisci."],
      tC: "1 tag, Buono o Cattivo. Nessun punto: aiuta le altre tessere. Debole, ma ce ne sono molti.", tL: "Da 0 a 4 tag, Buono o Cattivo, e punti propri: meno tag ha, più punti dà. Chiude il gruppo.", tO: "1 tag, e punti per ogni tessera adatta qui. Regolare.", tA: "Nessun tag: una sfida per il suo Capitolo. Molti punti, o niente. Una scommessa.", types: "Quattro tipi di tessere, quattro ruoli", list: "Tutte le tessere ({n})", chs: "I 10 Capitoli", wrs: "Gli Scrittori", wrsT: "Il tuo Scrittore ti dà un obiettivo per tutto il libro. Due tessere possono anche aspettare lì, finché non le piazzi. Una tessera ancora in attesa alla fine non conta.", pdf: "Print & Play (PDF, in francese)",
      w: "Scegli il tuo Scrittore.", ch: "Scegli il Capitolo che giochi in questo round.", chH: "Il numero più alto prende per primo. Già giocati: {l}", none: "nessuno", lot: "Scegli un gruppo.", last: "Resta un solo gruppo: è tuo.", place: "Piazza {c}.", lost: "{c} non ha spazio: la tessera è scartata.", ok: "OK", undo: "Ricomincia il mio turno", think: "{n} gioca…", groups: "I gruppi", book: "Il tuo libro", bookOf: "Il libro di {n}", left: "{n} tessere nel sacchetto", took: "prende {l}", log: "Che cosa è successo", zoom: "Passa il mouse su una tessera per ingrandirla.", final: "Punteggio finale", blocks: "Tessere", writer: "Scrittore", other: "Nave pirata", total: "Totale", win: "Vince {n}!", me: "Hai vinto!", tie: "Vittoria condivisa!", again: "Nuova partita", see: "Vedi i libri", sure: "Lasciare questa partita e iniziarne una nuova?", yes: "Nuova partita", no: "Continua" },
  };
  const T = (k, v = {}) => { const s = (TXT[I18N.lang] || TXT.en)[k]; return typeof s === "string" ? s.replace(/\{(\w+)\}/g, (_, q) => v[q]) : s; };
  const $ = (id) => document.getElementById(id), BOTS = ["", "Léa", "Hugo", "Nina"], COLORS = ["#a8323a", "#2f5d8a", "#3f7a32", "#6b4a8a"], FAST = /[?&]fast\b/.test(location.search), PDF = "https://stfrantic82.github.io/OnceUponATime/pnp/once-upon-a-time-puzzle-print-and-play-fr.pdf";
  let E, g = null, ask = null, view = 0, busy = "", log = [], over = null, run = 0, players = 2, prev = {}, pn = 0;
  const me = () => g.P[0], who = (id) => (id ? BOTS[id] : T("you")), wait = (ms) => new Promise((ok) => setTimeout(ok, FAST ? 0 : ms));
  class Again extends Error {}
  // a: {prompt, hint, opts: {key: value}, btns: [[value, label]], tray, hand, undo}
  const pick = (a) => { view = 0; busy = ""; return new Promise((ok, ko) => { ask = { opts: {}, btns: [], tray: [], ...a, ok, ko }; draw(); }); };
  const answer = (v) => { const a = ask; if (!a) return; ask = null; hide(); a.ok(v); };

  // ---------- the game ----------
  async function loop() {
    const mine = (run += 1), dead = () => mine !== run;
    me().offer.length = 2;
    const w = await pick({ prompt: T("w"), offer: true, opts: Object.fromEntries(me().offer.map((o) => [`w:${o}`, o])) }); if (dead()) return;
    E.setWriter(me(), w); g.P.slice(1).forEach((p) => E.setWriter(p, p.offer[g.first % 2]));
    while (g.round < E.RN) {
      E.startRound(g); draw();
      for (const p of E.order(g)) {
        if (p.id) { busy = T("think", { n: who(p.id) }); draw(); await wait(500); if (dead()) return; E.play(g, p, E.botChapter(g, p)); } else {
          const o = E.chapterOptions(g, p), v = await pick({ prompt: T("ch"), hint: T("chH", { l: g.played.map((z) => z.v).join(", ") || T("none") }), hand: true, opts: Object.fromEntries(o.map((q) => [`hand:${q}`, q])) }); if (dead()) return;
          E.play(g, p, v);
        }
        draw();
      }
      E.sortPlayed(g); draw(); await wait(600); if (dead()) return;
      for (let k = 0; k < E.N; k += 1) {
        g.now = k; const id = g.played[k].id, lines = [];
        if (id) { busy = T("think", { n: who(id) }); draw(); await wait(900); if (dead()) return; E.botTurn(g, k, lines); } else await myTurn(k, lines);
        if (dead()) return;
        log.unshift({ id, v: g.played[k].v, l: lines.map(([a, c]) => (a === "put" ? c.n : `!${c.n}`)) }); draw(); if (id) await wait(500); if (dead()) return;
      }
      g.now = -1; E.endRound(g);
    }
    busy = ""; over = g.P.map((p) => ({ id: p.id, ...E.score(p) })); draw(); finalScore();
  }
  // Tiles may wait on the Writer (book 0) and leave it on any later turn. sel: the tile being placed, from the group (number) or from the Writer ("r0")
  async function myTurn(k, lines) {
    const snap = JSON.stringify(g);
    for (;;) {
      try {
        lines.length = 0; E.startTurn(g, k);
        const L = g.lots.map((l, i) => [i, l]).filter((x) => x[1]), i = L.length > 1 ? await pick({ prompt: T("lot"), opts: Object.fromEntries(L.map(([q]) => [`lot:${q}`, q])) }) : L[0][0];
        const only = L.length < 2 ? T("last") : ""; let lot = g.lots[i], sel = 0; g.lots[i] = null;
        const spots = (c, held) => E.slots(me(), c).filter(([a]) => a || !held), W = me().ch[0].sl;
        for (;;) {
          const out = W.map((s, j) => [j, s.c]).filter(([, c]) => c && spots(c, true).length);
          if (!lot.length && !out.length) return;
          if (!lot.length && typeof sel === "number") {
            const r = await pick({ prompt: T("more"), undo: true, btns: [["end", T("end")]], opts: Object.fromEntries(out.map(([j]) => [`w:${j}`, `r${j}`])) }); if (r === "end") return; sel = r; continue;
          }
          const held = typeof sel === "string", c = held ? W[+sel[1]].c : lot[sel], free = spots(c, held);
          if (!held && !free.length) {
            const o = lot.findIndex((q) => spots(q).length); if (o >= 0) { sel = o; continue; }
            if (!out.length) { await pick({ prompt: T("lost", { c: PZ.name(c.n) }), tray: lot, btns: [[1, T("ok")]], undo: true }); lines.push(["lost", c]); g.dis.push(c); lot = lot.filter((q) => q !== c); sel = 0; continue; }
          }
          const opts = Object.fromEntries(free.map(([a, b]) => [`s:${a}:${b}`, { at: [a, b] }]));
          lot.forEach((_, j) => { if (held || j !== sel) opts[`tray:${j}`] = { sel: j }; }); out.forEach(([j]) => { if (sel !== `r${j}`) opts[`w:${j}`] = { sel: `r${j}` }; });
          const r = await pick({ prompt: free.length ? T("place", { c: PZ.name(c.n) }) : T("full", { c: PZ.name(c.n) }), hint: only || (out.length && !held ? T("moreH") : ""), tray: lot, sel, undo: true, opts, btns: held && !lot.length ? [["end", T("end")]] : [] });
          if (r === "end") return;
          if (r.sel !== undefined) { sel = r.sel; continue; }
          if (held) W[+sel[1]].c = null; else lot = lot.filter((q) => q !== c);
          E.put(me(), c, r.at, r.at[0] ? lines : null); sel = 0;
        }
      } catch (e) { if (!(e instanceof Again)) throw e; g = JSON.parse(snap); }
    }
  }
  function start(n) { E = OUATPUZZLE.makeEngine(n, {}, (Math.random() * 2 ** 31) | 0); g = E.newGame(); g.now = -1; log = []; over = null; view = 0; loop(); }

  // ---------- drawing ----------
  const live = (k) => (ask && k in ask.opts ? ` data-key="${k}"` : ""), can = (k) => (ask && k in ask.opts ? "can" : "");
  const pv = (html, text) => { const id = `p${(pn += 1)}`; prev[id] = html + esc(text); return ` data-prev="${id}"`; };
  const tl = (c, k = "", pts = "", cls = "") => `<button type="button" class="tl ${can(k)} ${cls}"${live(k)}${pv(PZ.tile(c), PZ.about(c))} aria-label="${esc(PZ.about(c))}">${PZ.tile(c)}${pts}</button>`;
  function block(p, h, i) {
    const pos = h.v ? PZ.spaces(h.v).map((x) => x[0]) : ["left", "right"];
    const cells = h.sl.map((s, j) => { const k = p.id ? "" : s.c ? `w:${j}` : `s:${i}:${j}`, v = s.c && h.v ? E.tileScore(s.c, h) : 0, on = !h.v && s.c && ask && ask.sel === `r${j}`; return `<div class="b-${pos[j]}">${s.c ? `<button type="button" class="tl ${h.v ? "" : `held ${can(k)} ${on ? "sel" : ""}`}"${h.v ? "" : live(k)}${pv(PZ.tile(s.c), PZ.about(s.c))} aria-label="${esc(PZ.about(s.c))}">${PZ.mini(s.c)}${h.v && s.c.t !== "C" ? `<span class="pts">${v}</span>` : ""}</button>` : `<button type="button" class="hole ${can(k)}"${live(k)}>${h.v ? PZ.slot(s.t) : PZ.waits()}</button>`}</div>`; }).join("");
    return `<div class="block">${cells}<div class="b-mid"${h.v ? "" : pv(PZ.writer(p.pre), "")}>${h.v ? PZ.chapter(h.v, COLORS[p.id]) : PZ.writer(p.pre)}</div></div>`;
  }
  const chip = (p) => { const z = g.played.find((q) => q.id === p.id), now = g.now >= 0 && g.played[g.now] && g.played[g.now].id === p.id; return `<button type="button" class="chip ${view === p.id ? "on" : ""} ${now ? "now" : ""}" data-view="${p.id}" style="--c:${COLORS[p.id]}"><b>${esc(who(p.id))}</b>${z ? `<span class="od">${z.v}</span>` : ""}${p.id === g.first ? `<span class="one">1</span>` : ""}<span class="sc">${E.score(p).total}${resourceIcon("vp", "VP")}</span></button>`; };
  const logHtml = (e) => `<p><b style="color:${COLORS[e.id]}">${esc(who(e.id))}</b> <span class="lg-ch">${e.v}</span> ${T("took", { l: e.l.map((n) => (n[0] === "!" ? `<s>${esc(PZ.name(n.slice(1)))}</s>` : esc(PZ.name(n)))).join(", ") })}</p>`;
  function draw() {
    I18N.apply(); prev = {}; document.title = `Once Upon a Time · ${T("title")}`;
    $("plBack").textContent = `⌂ ${T("back")}`; $("plRules").textContent = T("rules"); $("plNew").textContent = T("fresh"); $("plNew").hidden = $("plRules").hidden = !g; $("plRound").textContent = g && g.round ? T("round", { n: g.round, t: E.RN }) : T("title");
    $("chips").innerHTML = ""; document.body.classList.remove("tabled"); $("bar").hidden = true;
    if (!g) { $("play").innerHTML = home(); return; }
    if (ask && ask.offer) { $("play").innerHTML = `<div class="pz-home"><h1>${T("w")}</h1><p>${T("wrsT")}</p><div class="pz-list">${me().offer.map((o) => `<button type="button" class="hc can" data-key="w:${o}">${PZ.writer(o)}</button>`).join("")}</div></div>`; return; }
    document.body.classList.add("tabled"); $("chips").innerHTML = g.P.map(chip).join(""); const p = g.P[view];
    $("play").innerHTML = `${over ? "" : `<section><h2>${T("groups")} <small>· ${T("left", { n: g.bag.length })}</small></h2><div class="lots">${g.lots.map((l, i) => (l ? `<div class="lot ${can(`lot:${i}`)}"${live(`lot:${i}`)}>${l.map((c) => tl(c)).join("")}</div>` : "")).join("")}</div></section>`}
      <section class="book"><h2>${view ? T("bookOf", { n: who(view) }) : T("book")}</h2><div class="blocks">${p.ch.map((h, i) => block(p, h, i)).join("")}</div></section>
      <section class="journal"><h2>${T("log")}</h2>${log.slice(0, 10).map(logHtml).join("")}<p class="tip">${T("zoom")}</p></section>`;
    bar();
  }
  function bar() {
    const el = $("bar"); el.hidden = false;
    if (over) { el.innerHTML = `<div class="b-txt"><p>${winText()}</p></div><div class="b-btns"><button type="button" data-act="score">${T("final")}</button><button type="button" class="main" data-act="new">${T("again")}</button></div>`; return; }
    if (!ask) { el.innerHTML = `<div class="b-txt"><p>${esc(busy || "…")}</p>${log[0] ? logHtml(log[0]) : ""}</div>`; return; }
    const hand = me().hand.slice().sort((a, b) => a - b).map((v) => `<button type="button" class="hc ${can(`hand:${v}`)} ${ask.hand && !can(`hand:${v}`) ? "off" : ""}"${live(`hand:${v}`)}>${PZ.chapter(v, COLORS[0])}</button>`).join("");
    el.innerHTML = `${ask.tray.length ? `<div class="b-tray">${ask.tray.map((c, i) => tl(c, `tray:${i}`, "", ask.sel === i ? "sel" : "wait")).join("")}</div>` : ""}<div class="b-txt"><p>${esc(ask.prompt)}</p>${ask.hint ? `<small>${esc(ask.hint)}</small>` : ""}</div>${ask.hand ? `<div class="b-hand">${hand}</div>` : ""}<div class="b-btns">${ask.btns.map(([, l], i) => `<button type="button" class="main" data-btn="${i}">${l}</button>`).join("")}${ask.undo ? `<button type="button" data-act="undo">↶ ${T("undo")}</button>` : ""}</div>`;
  }
  const rank = () => over.slice().sort((a, b) => b.total - a.total);
  function winText() { const r = rank(), top = r.filter((o) => o.total === r[0].total); return top.length > 1 ? T("tie") : top[0].id ? T("win", { n: who(top[0].id) }) : T("me"); }
  function finalScore() {
    const r = rank(), row = (k, f, c = "") => `<tr class="${c}"><th>${T(k)}</th>${r.map((o) => `<td>${f(o)}</td>`).join("")}</tr>`;
    show(`<h2>${winText()}</h2><table class="final"><tr><th></th>${r.map((o) => `<th style="color:${COLORS[o.id]}">${esc(who(o.id))}</th>`).join("")}</tr>${row("blocks", (o) => o.blocks.reduce((a, b) => a + b, 0))}${row("writer", (o) => o.writer)}${row("other", (o) => o.other)}${row("total", (o) => o.total, "tot")}</table><div class="b-btns"><button type="button" data-act="close">${T("see")}</button><button type="button" class="main" data-act="new">${T("again")}</button></div>`);
  }
  // ---------- home, rules, list of the tiles ----------
  const ex = (n) => PZ.list().find((c) => c.n === n);
  const types = () => `<div class="pz-types">${[["C", "Pirate"], ["L", "Belle"], ["O", "Epee"], ["A", "Q_C"]].map(([t, n]) => `<div>${PZ.tile(ex(n))}<b class="t">${esc(PZ.L()[t])}</b><p>${T(`t${t}`)}</p></div>`).join("")}</div>`;
  const how = () => `<ol>${T("r").map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;
  function home() {
    const l = PZ.list(), n = l.reduce((a, c) => a + c.k, 0);
    return `<div class="pz-home"><h1>${T("title")}</h1><p>${T("proto")}</p><div class="pz-go"><b>${T("players")}</b>${[2, 3, 4].map((q) => `<button type="button" data-n="${q}" aria-pressed="${q === players}">${q}</button>`).join("")}<button type="button" class="main" data-act="start">${T("start")}</button></div>
      <h2>${T("types")}</h2>${types()}<h2>${T("h")}</h2>${how()}<p><a href="${PDF}" target="_blank" rel="noopener" style="color:#ffe7a8">${T("pdf")}</a></p>
      <h2>${T("chs")}</h2><div class="pz-list">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => PZ.chapter(v)).join("")}</div><h2>${T("wrs")}</h2><p>${T("wrsT")}</p><div class="pz-list">${Object.keys(OUATPUZZLE.WR).map(PZ.writer).join("")}</div>
      <h2>${T("list", { n })}</h2><div class="pz-list">${l.map((c) => `<div tabindex="0"${pv(PZ.tile(c), PZ.about(c))} aria-label="${esc(PZ.about(c))}">${PZ.tile(c)}${c.k > 1 ? `<span class="cp">×${c.k}</span>` : ""}</div>`).join("")}</div></div>`;
  }
  function show(html) { $("dlg").innerHTML = html; if (!$("dlg").open) $("dlg").showModal(); }
  const hide = () => { $("pzPrev").hidden = true; };
  function peek(el) { const b = $("pzPrev"); if (!el || !prev[el.dataset.prev]) return hide(); b.innerHTML = prev[el.dataset.prev]; b.hidden = false; const r = el.getBoundingClientRect(), w = b.offsetWidth, h = b.offsetHeight; b.style.left = `${Math.max(8, r.right + 12 + w < innerWidth ? r.right + 12 : r.left - w - 12)}px`; b.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, r.top + r.height / 2 - h / 2))}px`; }
  document.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") peek(e.target.closest ? e.target.closest("[data-prev]") : null); });
  let hold = 0; document.addEventListener("pointerdown", (e) => { const el = e.target.closest("[data-prev]"); if (e.pointerType !== "mouse" && el) hold = setTimeout(() => peek(el), 380); }); ["pointerup", "pointercancel"].forEach((k) => document.addEventListener(k, () => { clearTimeout(hold); if (hold) setTimeout(hide, 900); hold = 0; }));
  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-key]"), b = e.target.closest("button, a");
    if (k && ask) { answer(ask.opts[k.dataset.key]); return; }
    if (!b) return; const d = b.dataset;
    if (d.n) { players = +d.n; draw(); } if (d.view) { view = +d.view; draw(); } if (d.btn && ask) answer(ask.btns[d.btn][0]);
    if (d.act === "start") start(players); if (d.act === "close") $("dlg").close(); if (d.act === "score") finalScore();
    if (d.act === "undo" && ask) { const a = ask; ask = null; a.ko(new Again()); }
    if (d.act === "new") { $("dlg").close(); run += 1; g = null; ask = null; over = null; draw(); }
    if (b.id === "plNew") { if (over) { run += 1; g = null; over = null; draw(); } else show(`<h2>${T("sure")}</h2><div class="b-btns"><button type="button" data-act="close">${T("no")}</button><button type="button" class="main" data-act="new">${T("yes")}</button></div>`); }
    if (b.id === "plRules") show(`<h2>${T("rules")}</h2>${how()}${types()}<div class="b-btns"><button type="button" class="main" data-act="close">${T("ok")}</button></div>`);
  });
  window.addEventListener("langchange", draw); window.addEventListener("scroll", hide, { passive: true });
  window.OUATPZ = { state: () => ({ E, g, ask, over }) };
  // "New game" on the home page starts at once
  let go = null; try { go = JSON.parse(sessionStorage.getItem("ouat-go")); sessionStorage.removeItem("ouat-go"); } catch (e) { /* the page asks again */ }
  if (go && go.n) start((players = go.n)); else draw();
})();
