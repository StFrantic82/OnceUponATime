// Once Upon a Time V3 — solo game against bots. The rules and the bots are in engine.js; this file asks the person
// for every choice (pick) and draws the table. Player 0 is the person.
(function () {
  const D = GAME_DATA, $ = (id) => document.getElementById(id);
  const TXT = {
    en: { tuto: "Tutorial", connecting: "Connecting…", roomT: "Your room", roomShare: "Send this code or this link to your friends.", roomLink: "Link", copy: "Copy the link", copied: "Copied", hostTag: "host", freeSeat: "Bot, or a friend who joins", waitHost: "The host will start the game.", leave: "Leave", online: "Play online", name: "Your name", code: "Room code", join: "Join", openSite: "Play online on the website", bot: "bot", away: "Let a bot play for {n}", backin: "Give {n} the seat back", sureNet: "Leave this online game?", errNet: "Online play is not available here.", errNoRoom: "This room does not exist. Check the code.", errStarted: "This game has already started.", errFull: "This room is full (4 players).", errClosed: "The room was closed.",
      back: "Home", rules: "Rules", fresh: "New game", round: "Round {n} / {t}", you: "You", start: "Start", resume: "Resume my game", solo: "Play against bots", players: "Number of players",
      preface: "Choose your Writer.", chapter: "Choose the Chapter you play this round.", chapterHint: "The highest chooses its group first. Already played: {l}", none: "none", lot: "Choose a group.", place: "Place {c}.", replace: "No free slot for {c}. Click an older tile to replace it, or discard the new one.", discard: "Discard it",
      menu: "Your turn: do what you want, then end it.", m_item: "Buy an Item", m_quest: "take an Adventure", m_xp: "place your XP ({n}) on your Writer or a locked Legendary", left: "You can still take an Adventure this turn. End your turn anyway?", endAny: "End without it", end: "End my turn", live: "VP if the game ended now", putXp: "Place my XP ({n})", xpTo: "Where do you place your XP?", move: "Move or swap", swap: "Swap 2 tiles (1 coin)", undo1: "Undo", play: "Play Chapter {n}", undo: "Restart my turn", skip: "Skip", cancel: "Back", ok: "OK",
      moveFrom: "Which tile do you want to move?", moveTo: "Where does {c} go? A tile already there takes its place.", free: "Which Legendary do you unlock?", quest: "Choose an Adventure.", buy: "Choose an Item.", common: "Choose the Common you place.", back1: "Choose a Chapter to put back under your deck.", hood: "What do you gain?", genie: "Wish {n} of 3: what do you gain?",
      wolf: "The Wolf: discard 1 Good here for 5 VP?", hunter: "The Hunter: discard 1 Bad for 6 VP?", hook: "Captain Hook: which of your Commons do you swap?", hook2: "Swap {c} with which tile?", robin: "{w}: how many coins do you spend? 2 VP each.", legend: "Choose the Legendary you place.", mark: "Choose a bookmark.", markOn: "Which Chapter do you put it on?", marks: "Bookmarks", nothing: "No possible choice: {w}.", 
      groups: "Groups", items: "Items", quests: "Adventures", book: "Your book", bookOf: "Book of {n}", hand: "Hand", thinks: "{n} is playing…", took: "takes {l}", bought: "buys {l}", adv: "takes the Adventure {l}", full: "completes {l}", woke: "unlocks {l}", dropped: "discards {l}", prefaceW: "the Writer", level: "Level {n}", 
      final: "Final score", tokens: "VP tokens", blocks: "Chapters and Adventures", lvl3: "Writer level 3", other: "Other effects", total: "Total", win: "{n} wins!", youwin: "You win!", tie: "Shared victory!", again: "New game", see: "See the books", zoom: "Hover a tile to enlarge it. On a touch screen, press and hold.", coins: "coins", journal: "What happened", sure: "Leave this game and start a new one?", yes: "New game" },
    fr: { tuto: "Tutoriel", connecting: "Connexion…", roomT: "Votre salle", roomShare: "Envoyez ce code ou ce lien à vos amis.", roomLink: "Lien", copy: "Copier le lien", copied: "Copié", hostTag: "hôte", freeSeat: "Bot, ou un ami qui rejoint", waitHost: "L’hôte va lancer la partie.", leave: "Quitter", online: "Jouer en ligne", name: "Votre nom", code: "Code de la salle", join: "Rejoindre", openSite: "Jouer en ligne sur le site", bot: "bot", away: "Laisser un bot jouer pour {n}", backin: "Rendre sa place à {n}", sureNet: "Quitter cette partie en ligne ?", errNet: "Le jeu en ligne n’est pas disponible ici.", errNoRoom: "Cette salle n’existe pas. Vérifiez le code.", errStarted: "Cette partie a déjà commencé.", errFull: "Cette salle est pleine (4 joueurs).", errClosed: "La salle a été fermée.",
      back: "Accueil", rules: "Règles", fresh: "Nouvelle partie", round: "Manche {n} / {t}", you: "Vous", start: "Commencer", resume: "Reprendre ma partie", solo: "Jouer contre des bots", players: "Nombre de joueurs",
      preface: "Choisissez votre Écrivain.", chapter: "Choisissez le Chapitre que vous jouez cette manche.", chapterHint: "Le plus grand choisit son lot en premier. Déjà joués : {l}", none: "aucun", lot: "Choisissez un lot.", place: "Placez {c}.", replace: "Aucune place libre pour {c}. Cliquez sur une ancienne tuile pour la remplacer, ou défaussez la nouvelle.", discard: "La défausser",
      menu: "Votre tour : faites ce que vous voulez, puis terminez-le.", m_item: "Achetez un Objet", m_quest: "prenez une Aventure", m_xp: "placez votre XP ({n}) sur votre Écrivain ou un Légendaire bloqué", left: "Vous pouvez encore prendre une Aventure ce tour-ci. Finir quand même ?", endAny: "Finir sans la prendre", end: "Finir mon tour", live: "PV si la partie se terminait maintenant", putXp: "Placer mon XP ({n})", xpTo: "Où placez-vous votre XP ?", move: "Déplacer ou échanger", swap: "Échanger 2 tuiles (1 pièce)", undo1: "Annuler", play: "Jouer le Chapitre {n}", undo: "Recommencer mon tour", skip: "Passer", cancel: "Retour", ok: "OK",
      moveFrom: "Quelle tuile voulez-vous déplacer ?", moveTo: "Où va {c} ? Une tuile déjà présente prend sa place.", free: "Quel Légendaire débloquez-vous ?", quest: "Choisissez une Aventure.", buy: "Choisissez un Objet.", common: "Choisissez le Commun que vous placez.", back1: "Choisissez un Chapitre à remettre sous votre pioche.", hood: "Que gagnez-vous ?", genie: "Vœu {n} sur 3 : que gagnez-vous ?",
      wolf: "Le Loup : défausser 1 Gentil ici pour 5 PV ?", hunter: "Le Chasseur : défausser 1 Méchant pour 6 PV ?", hook: "Capitaine Crochet : lequel de vos Communs échangez-vous ?", hook2: "Contre quelle tuile échangez-vous {c} ?", robin: "{w} : combien de pièces dépensez-vous ? 2 PV chacune.", legend: "Choisissez le Légendaire que vous placez.", mark: "Choisissez un marque-page.", markOn: "Sur quel Chapitre le posez-vous ?", marks: "Marque-pages", nothing: "Aucun choix possible : {w}.",
      groups: "Les lots", items: "Objets", quests: "Aventures", book: "Votre livre", bookOf: "Le livre de {n}", hand: "Main", thinks: "{n} joue…", took: "prend {l}", bought: "achète {l}", adv: "prend l’Aventure {l}", full: "complète {l}", woke: "débloque {l}", dropped: "défausse {l}", prefaceW: "l’Écrivain", level: "Niveau {n}",
      final: "Décompte final", tokens: "Jetons PV", blocks: "Chapitres et Aventures", lvl3: "Écrivain niveau 3", other: "Autres effets", total: "Total", win: "{n} gagne !", youwin: "Vous gagnez !", tie: "Victoire partagée !", again: "Nouvelle partie", see: "Voir les livres", zoom: "Passez la souris sur une tuile pour l’agrandir. Sur un écran tactile, appuyez longuement.", coins: "pièces", journal: "Ce qui s’est passé", sure: "Quitter cette partie et en commencer une nouvelle ?", yes: "Nouvelle partie" },
    it: { tuto: "Tutorial", connecting: "Connessione…", roomT: "La tua stanza", roomShare: "Invia questo codice o questo link ai tuoi amici.", roomLink: "Link", copy: "Copia il link", copied: "Copiato", hostTag: "host", freeSeat: "Bot, o un amico che si unisce", waitHost: "L’host avvierà la partita.", leave: "Esci", online: "Gioca online", name: "Il tuo nome", code: "Codice della stanza", join: "Entra", openSite: "Gioca online sul sito", bot: "bot", away: "Lascia giocare un bot per {n}", backin: "Restituisci il posto a {n}", sureNet: "Lasciare questa partita online?", errNet: "Il gioco online non è disponibile qui.", errNoRoom: "Questa stanza non esiste. Controlla il codice.", errStarted: "Questa partita è già iniziata.", errFull: "Questa stanza è piena (4 giocatori).", errClosed: "La stanza è stata chiusa.",
      back: "Home", rules: "Regole", fresh: "Nuova partita", round: "Round {n} / {t}", you: "Tu", start: "Inizia", resume: "Riprendi la partita", solo: "Gioca contro i bot", players: "Numero di giocatori",
      preface: "Scegli il tuo Scrittore.", chapter: "Scegli il Capitolo che giochi in questo round.", chapterHint: "Il più alto sceglie per primo il gruppo. Già giocati: {l}", none: "nessuno", lot: "Scegli un gruppo.", place: "Piazza {c}.", replace: "Nessuno spazio libero per {c}. Clicca una vecchia tessera per sostituirla, o scarta la nuova.", discard: "Scartala",
      menu: "Il tuo turno: fai quello che vuoi, poi terminalo.", m_item: "Compra un Oggetto", m_quest: "prendi un’Avventura", m_xp: "piazza i tuoi XP ({n}) sullo Scrittore o su un Leggendario bloccato", left: "Puoi ancora prendere un’Avventura in questo turno. Finire lo stesso?", endAny: "Finire senza prenderla", end: "Fine del turno", live: "PV se la partita finisse ora", putXp: "Piazza i miei XP ({n})", xpTo: "Dove piazzi i tuoi XP?", move: "Sposta o scambia", swap: "Scambia 2 tessere (1 moneta)", undo1: "Annulla", play: "Gioca il Capitolo {n}", undo: "Ricomincia il turno", skip: "Salta", cancel: "Indietro", ok: "OK",
      moveFrom: "Quale tessera vuoi spostare?", moveTo: "Dove va {c}? Una tessera già presente prende il suo posto.", free: "Quale Leggendario sblocchi?", quest: "Scegli un’Avventura.", buy: "Scegli un Oggetto.", common: "Scegli il Comune da piazzare.", back1: "Scegli un Capitolo da rimettere sotto il mazzo.", hood: "Cosa ottieni?", genie: "Desiderio {n} di 3: cosa ottieni?",
      wolf: "Il Lupo: scartare 1 Buono qui per 5 PV?", hunter: "Il Cacciatore: scartare 1 Cattivo per 6 PV?", hook: "Capitan Uncino: quale dei tuoi Comuni scambi?", hook2: "Con quale tessera scambi {c}?", robin: "{w}: quante monete spendi? 2 PV ciascuna.", legend: "Scegli il Leggendario da piazzare.", mark: "Scegli un segnalibro.", markOn: "Su quale Capitolo lo metti?", marks: "Segnalibri", nothing: "Nessuna scelta possibile: {w}.",
      groups: "I gruppi", items: "Oggetti", quests: "Avventure", book: "Il tuo libro", bookOf: "Il libro di {n}", hand: "Mano", thinks: "{n} gioca…", took: "prende {l}", bought: "compra {l}", adv: "prende l’Avventura {l}", full: "completa {l}", woke: "sblocca {l}", dropped: "scarta {l}", prefaceW: "lo Scrittore", level: "Livello {n}",
      final: "Punteggio finale", tokens: "Segnalini PV", blocks: "Capitoli e Avventure", lvl3: "Scrittore livello 3", other: "Altri effetti", total: "Totale", win: "Vince {n}!", youwin: "Hai vinto!", tie: "Vittoria condivisa!", again: "Nuova partita", see: "Guarda i libri", zoom: "Passa il mouse su una tessera per ingrandirla. Su uno schermo tattile, tieni premuto.", coins: "monete", journal: "Che cosa è successo", sure: "Lasciare questa partita e iniziarne una nuova?", yes: "Nuova partita" },
  };
  const T = (k, v = {}) => (TXT[I18N.lang] || TXT.en)[k].replace(/\{(\w+)\}/g, (_, n) => v[n] ?? "");
  const NAME = OUATNAMES;
  const TAGS = { C: "Charm", F: "Strength", R: "Dexterity", I: "Intelligence", M: "Sorcery" };
  const deckOf = { C: D.common, L: D.legendary, O: D.items, A: D.quests };
  const data = (c) => deckOf[c.t].find((d) => d.name === NAME[c.n]);
  const label = (c) => tc(NAME[c.n]);
  const writer = (n) => D.writers.find((w) => w.name === NAME[n]);
  const slotsOf = (v) => (v ? Object.entries(D.actions[v - 1].slots) : []);
  const BOTS = ["", "Léa", "Hugo", "Nina"], COLORS = ["#a8323a", "#2f6aa8", "#3f7a32", "#8a5aa0"];
  const who = (id) => (id === ME ? T("you") : SEATS ? SEATS[id].name : BOTS[id]);
  const wait = (ms) => new Promise((ok) => setTimeout(ok, ms * SPEED));
  const SPEED = window.OUATFAST || new URLSearchParams(location.search).has("fast") ? 0 : 1;
  const SAVE = "ouat-v3-game-12";
  class Undo extends Error {}

  let E = null, g = null, ask = null, view = 0, log = [], busy = "", over = null, run = 0;
  let ME = 0, SEATS = null, NET = null, stepN = 0, base = "", incoming = null, wake = null, shownLive = false;
  const me = () => g.P[ME];
  const ctx = (lines) => ({ g, rl: g.rl, real: 1, human: 1, log: lines });
  let x = null;
  // Undo: the choices of the turn are recorded (done); undoing one replays the others from the start of the turn, with the
  // same seed. A hidden draw sets the floor: nothing before it can be undone.
  let turn = false, done = [], replay = [], floor = 0;
  const canUndo = () => turn && done.length > floor;
  function undoTo(n) {
    if (!ask || !turn) return;
    const a = ask; replay = done.slice(0, Math.max(floor, n)); ask = null; hide(); a.ko(new Undo());
  }
  function undoOne() { let n = done.length - 1; while (n > 0 && done[n].ok) n -= 1; if (canUndo()) undoTo(n); }

  // ---------- asking the person ----------
  // opts: {key: value} of the clickable elements (data-key); btns: [[value, label]]; tray: tiles shown in the bar.
  function pick(a) {
    if (turn && replay.length) { const q = replay.shift(); done.push(q); return Promise.resolve(q.key != null ? a.opts[q.key] : a.btns[q.btn][0]); }
    view = ME; busy = "";
    return new Promise((ok, ko) => { ask = { opts: {}, btns: [], tray: [], ...a, ok, ko, run }; draw(); });
  }
  function answer(v, q) {
    const a = ask; if (!a) return;
    if (turn) { if (v === "cancel") done.pop(); else done.push({ ...q, ok: a.isNote }); }
    ask = null; hide(); a.ok(v);
  }
  const key = (i, j) => `slot:${i}:${j}`;
  const tiles = (pred, p = me()) => p.ch.flatMap((h, i) => h.sl.map((s, j) => ({ i, j, s, c: s.c, k: key(i, j) }))).filter((o) => o.c && pred(o.c, o));
  const optsOf = (list) => Object.fromEntries(list.map((o) => [o.k, o]));
  async function note(text) { await pick({ prompt: text, btns: [[1, T("ok")]], isNote: true }); }

  async function placeTile(c, others = [], cancel = false) {
    const p = me(), free = E.slots(p, c), opts = {};
    if (free.length) free.forEach(([i, j]) => (opts[key(i, j)] = [i, j]));
    else if (c.t === "C" || c.t === "L") p.ch.forEach((h, i) => h.sl.forEach((s, j) => { if (E.fits(s.t, c)) opts[key(i, j)] = [i, j]; }));
    others.forEach((o, i) => (opts[`tray:${i + 1}`] = { other: o }));
    const btns = free.length ? [] : [["drop", T("discard")]];
    if (cancel) btns.push(["cancel", T("cancel")]);
    const r = await pick({ prompt: T(free.length ? "place" : "replace", { c: label(c) }), opts, btns, tray: [c, ...others], lead: true });
    if (r === "cancel" || r.other) return r;
    if (r === "drop") { if (c.t === "C") g.cdis.push(c); return r; }
    E.put(p, c, r, x);
    return "ok";
  }

  function moves(o) { // legal moves and swaps between two blocks
    const A = me().ch.flatMap((h, i) => h.sl.map((s, j) => ({ i, j, s, k: key(i, j) }))), out = [];
    for (const a of A) if (a.s.c && (!o.only || a.s.c.n === o.only)) for (const d of A) {
      if (d.i === a.i || !E.fits(d.s.t, a.s.c)) continue;
      if (d.s.c ? o.mode === "move" || o.only || !E.fits(a.s.t, d.s.c) || (o.same && a.s.c.t !== d.s.c.t) : o.mode === "swap") continue;
      out.push([a, d]);
    }
    return out;
  }
  async function doMove(o = {}) {
    for (;;) {
      const M = moves(o);
      if (!M.length) return false;
      const from = o.only ? M[0][0] : await pick({ prompt: T("moveFrom"), opts: Object.fromEntries(M.map(([a]) => [a.k, a])), btns: [["skip", T("skip")]] });
      if (from === "skip") return false;
      const to = await pick({ prompt: T("moveTo", { c: label(from.s.c) }), opts: Object.fromEntries(M.filter(([a]) => a.k === from.k).map(([, d]) => [d.k, d])), btns: [o.only ? ["skip", T("skip")] : ["cancel", T("cancel")]], tray: [from.s.c], sel: from.k });
      if (to === "skip") return false;
      if (to === "cancel") continue;
      [from.s.c, to.s.c] = [to.s.c, from.s.c];
      E.complete(me(), x);
      return true;
    }
  }
  const buyable = (red, maxp) => g.items.map((o, i) => ({ o, i })).filter(({ o }) => o && o.price <= maxp && E.price(me(), o, red) <= me().coins && E.slots(me(), o).length);
  const takeable = () => g.quests.map((o, i) => ({ o, i })).filter(({ o }) => o && E.slots(me(), o).length);
  async function buyItem({ o, i }, red) {
    const p = me(), cost = E.price(p, o, red), first = p.fo;
    p.coins -= cost; g.items[i] = null; if (red < 99) p.fo = 1;
    const r = await placeTile(o, [], true);
    if (r === "cancel") { p.coins += cost; g.items[i] = o; p.fo = first; return false; }
    return true;
  }
  async function takeQuest({ o, i }) {
    const p = me(); g.quests[i] = null;
    const r = await placeTile(o, [], true);
    if (r === "cancel") { g.quests[i] = o; return false; }
    return true;
  }
  const ALWAYS = 99;
  const H = {
    async move(t) { if (!(await doMove(t.opt || {})) && !moves(t.opt || {}).length && !(t.opt || {}).only) await note(T("nothing", { w: T("move") })); },
    async free(t) {
      const list = tiles((c) => c.t === "L" && !c.up && (!t.only || t.only.includes(c)));
      if (!list.length) return note(T("nothing", { w: T("free") }));
      const o = await pick({ prompt: T("free"), opts: optsOf(list) }); E.awaken(me(), o.c, x);
    },
    async quest() {
      for (;;) {
        const l = takeable(); if (!l.length) return note(T("nothing", { w: T("quests") }));
        const o = await pick({ prompt: T("quest"), opts: Object.fromEntries(l.map((q) => [`quest:${q.i}`, q])), btns: [["skip", T("skip")]] });
        if (o === "skip" || (await takeQuest(o))) return;
      }
    },
    async buy(t) {
      for (;;) {
        const l = buyable(t.red, t.maxp); if (!l.length) return note(T("nothing", { w: T("items") }));
        const o = await pick({ prompt: T("buy"), opts: Object.fromEntries(l.map((q) => [`item:${q.i}`, q])), btns: [["skip", T("skip")]], red: t.red });
        if (o === "skip" || (await buyItem(o, t.red))) return;
      }
    },
    async common(t) {
      floor = done.length; const cs = [];
      for (let i = 0; i < t.n; i += 1) { const c = E.drawC(g); if (c) cs.push(c); }
      if (!cs.length) return;
      const c = await pick({ prompt: T("common"), opts: Object.fromEntries(cs.map((q, i) => [`tray:${i}`, q])), tray: cs });
      cs.filter((q) => q !== c).forEach((q) => g.cdis.push(q));
      await placeTile(c);
    },
    async soldier(t) {
      floor = done.length; const p = me(); let n = 0;
      while (n < t.n && p.deck.length) { p.hand.push(p.deck.pop()); n += 1; }
      while (n--) { const v = await pick({ prompt: T("back1"), opts: Object.fromEntries(p.hand.map((h) => [`hand:${h}`, h])), hand: true }); p.hand.splice(p.hand.indexOf(v), 1); p.deck.unshift(v); }
    },
    async Genie() {
      for (let i = 1; i < 4; i += 1) { const k = await pick({ prompt: T("genie", { n: i }), btns: [["coins", "1 " + ICO("coins")], ["xp", "1 " + ICO("xp")], ["vp", "1 " + ICO("vp")]] }); if (k === "vp") me().vp += 1; else E.gain(me(), k, 1, x); }
    },
    async Loup(t) {
      const h = me().ch.findIndex((b) => b.sl.some((s) => s.c === t.c)), l = tiles((c, o) => o.i === h && c.s === "G");
      if (!l.length) return note(T("nothing", { w: label(t.c) }));
      const o = await pick({ prompt: T("wolf"), opts: optsOf(l), btns: [["skip", T("skip")]] }); if (o !== "skip") { E.discard(me(), o.s, x); me().vp += 5; }
    },
    async Chasseur(t) {
      const l = tiles((c) => c.s === "B");
      if (!l.length) return note(T("nothing", { w: label(t.c) }));
      const o = await pick({ prompt: T("hunter"), opts: optsOf(l), btns: [["skip", T("skip")]] }); if (o !== "skip") { E.discard(me(), o.s, x); me().vp += 6; }
    },
    async Crochet(t) {
      const theirs = g.P.filter((p) => p.id !== ME).flatMap((p) => tiles((c) => c.t === "C", p).map((o) => ({ ...o, p })));
      const mine = tiles((c) => c.t === "C" && theirs.some((o) => o.c.s === c.s && o.c.n !== c.n));
      if (!mine.length) return note(T("nothing", { w: label(t.c) }));
      const a = await pick({ prompt: T("hook"), opts: optsOf(mine), btns: [["skip", T("skip")]] }); if (a === "skip") return;
      const l = theirs.filter((o) => o.c.s === a.c.s && o.c.n !== a.c.n);
      const b = await pick({ prompt: T("hook2", { c: label(a.c) }), opts: Object.fromEntries(l.map((o, i) => [`tray:${i}`, o])), tray: l.map((o) => o.c), names: l.map((o) => who(o.p.id)), btns: [["skip", T("skip")]], sel: a.k });
      if (b !== "skip") [a.s.c, b.s.c] = [b.s.c, a.s.c];
    },
    async Chaperon(t) {
      const h = me().ch.find((b) => b.sl.some((s) => s.c === t.c)), bad = h.sl.some((s) => s.c && s.c.s === "B");
      const k = bad ? "both" : await pick({ prompt: T("hood"), btns: [["coins", "2 " + ICO("coins")], ["xp", "2 " + ICO("xp")]] });
      if (k !== "xp") E.gain(me(), "coins", 2, x); if (k !== "coins") E.gain(me(), "xp", 2, x);
    },
    async Robin(t) {
      const m = Math.min(3, me().coins); if (!m) return note(T("nothing", { w: T("coins") }));
      const n = await pick({ prompt: T("robin", { w: label(t.c) }), btns: Array.from({ length: m + 1 }, (_, i) => [i, String(i)]) }); me().coins -= n; me().vp += 2 * n;
    },
    async Couronne(t) { await H.Robin(t); },
    async pair() { // Grimm: a Good and a Bad
      const cs = E.drawPair(g); floor = done.length;
      while (cs.length) {
        const r = await placeTile(cs[0], cs.slice(1));
        if (r.other) cs.reverse(); else cs.shift();
      }
    },
    async mark(t) { // a bookmark, on the Chapter just completed or on the one of your choice
      const l = g.marks.map((m, i) => [i, m]).filter(([, m]) => m); if (!l.length) return;
      const i = await pick({ prompt: T("mark"), hint: t.h >= 0 ? `${V3.label("chapter")} ${me().ch[t.h].v}` : "", btns: l.map(([k, m]) => [k, V3.mark(m)]), mark: true }), m = g.marks[i];
      const books = me().ch.map((h, j) => [`chap:${j}`, h]).filter(([, h]) => h.v);
      const h = t.h >= 0 ? me().ch[t.h] : books.length < 2 || m === "m" ? books[books.length - 1][1] : await pick({ prompt: T("markOn"), opts: Object.fromEntries(books) });
      g.marks[i] = null; E.setMark(me(), h, m, x);
    },
    async legends(t) { // Andersen: one of the drawn Legendaries, the others go back under the pile
      floor = done.length; const cs = g.ld.splice(-t.n); if (!cs.length) return;
      const c = await pick({ prompt: T("legend"), opts: Object.fromEntries(cs.map((q, i) => [`tray:${i}`, q])), tray: cs });
      g.ld.unshift(...cs.filter((q) => q !== c));
      await placeTile(c);
    },
  };
  async function resolve() { while (g.todo.length) { const t = g.todo.shift(); await H[t.k](t); } }

  async function myTurn(k) {
    const snap = JSON.stringify(g), seed = E.seed(); replay = [];
    for (;;) {
      try { turn = true; done = []; floor = 0; await myTurnOnce(k); turn = false; return; } catch (e) {
        if (!(e instanceof Undo) || e.message) throw e;
        g = JSON.parse(snap); E.setSeed(seed);
      }
    }
  }
  async function myTurnOnce(k) {
    const v = g.played[k].v, lines = []; g.todo = []; g.now = k; x = ctx(lines);
    const can = { quest: E.ADV.includes(v), swap: me().pre === "Carroll", item: true };
    const extra = () => [...(can.swap && me().coins && moves({ mode: "swap", same: 1 }).length ? [["swap", T("swap")]] : [])];
    const doExtra = async (r) => { if (await doMove({ mode: "swap", same: 1 })) { can[r] = false; me().coins -= 1; } await resolve(); }; // Carroll: 1 coin for the swap
    E.startTurn(g, k, x); await resolve();
    let lot;
    for (;;) {
      const r = await pick({ prompt: T("lot"), opts: Object.fromEntries(g.lots.map((l, i) => [`lot:${i}`, l && { i }]).filter((o) => o[1])), btns: extra() });
      if (typeof r === "string") { await doExtra(r); continue; }
      lot = g.lots[r.i]; g.lots[r.i] = null; break;
    }
    while (lot.length) {
      const r = await placeTile(lot[0], lot.slice(1));
      if (r.other) lot = [r.other, ...lot.filter((c) => c !== r.other)]; else { lot.shift(); await resolve(); }
    }
    for (;;) {
      const p = me(), opts = {}, items = can.item ? buyable(0, 99) : [], quests = can.quest ? takeable() : [], sleepers = p.xp ? tiles((c) => c.t === "L" && !c.up) : [], pre = p.xp && p.pxp < E.c3(p);
      items.forEach((o) => (opts[`item:${o.i}`] = { item: o })); quests.forEach((o) => (opts[`quest:${o.i}`] = { quest: o })); sleepers.forEach((o) => (opts[o.k] = { xp: o.c })); if (pre) opts.pre = { pre: 1 };
      const hints = [items.length && T("m_item"), quests.length && T("m_quest"), (sleepers.length || pre) && T("m_xp", { n: p.xp })].filter(Boolean).join(", ");
      const r = await pick({ prompt: T("menu"), hint: hints && `${hints}.`, opts, btns: [...extra(), sleepers.length || pre ? ["xpall", T("putXp", { n: p.xp }), 1] : ["end", T("end"), 1]] });
      // XP must be placed whenever a space is free: with one place it goes there by itself, otherwise the person chooses
      if (r === "xpall") {
        const o = sleepers.length + (pre ? 1 : 0) === 1 ? (pre ? { pre: 1 } : { xp: sleepers[0].c }) : await pick({ prompt: T("xpTo"), opts: Object.fromEntries([...sleepers.map((q) => [q.k, { xp: q.c }]), ...(pre ? [["pre", { pre: 1 }]] : [])]), btns: extra() });
        if (typeof o === "string") { await doExtra(o); continue; }
        const n = Math.min(p.xp, o.pre ? (p.pxp < E.c2(p) ? E.c2(p) : E.c3(p)) - p.pxp : o.xp.cost - o.xp.xp); p.xp -= n;
        if (o.pre) E.addP(p, n, x); else { o.xp.xp += n; if (o.xp.xp >= o.xp.cost) E.awaken(p, o.xp, x); }
        await resolve(); continue;
      }
      if (r === "end") {
        if (!quests.length || (await pick({ prompt: T("left"), opts: Object.fromEntries(quests.map((o) => [`quest:${o.i}`, "cancel"])), btns: [["cancel", T("cancel"), 1], ["yes", T("endAny")]] })) === "yes") break;
        continue;
      }
      if (typeof r === "string") { await doExtra(r); continue; }
      if (r.item && (await buyItem(r.item, 0))) can.item = false;
      if (r.quest && (await takeQuest(r.quest))) can.quest = false;
      if (r.pre) { p.xp -= 1; E.addP(p, 1, x); }
      if (r.xp) { p.xp -= 1; r.xp.xp += 1; if (r.xp.xp >= r.xp.cost) E.awaken(p, r.xp, x); }
      await resolve();
    }
    E.refillMarks(g); say(ME, v, lines);
  }

  // ---------- tutorial: one explanation at a time, the first time it is useful ----------
  let tuto = null; // the explanations already read
  const TT = () => OUATTUTO.text[I18N.lang] || OUATTUTO.text.en;
  function coach() {
    if (!tuto || (!ask && !over)) return "";
    const o = ask ? Object.keys(ask.opts) : [], has = (k) => o.some((q) => q.startsWith(k)), menu = ask && ask.btns.some((b) => b[0] === "end"), list = [];
    if (over) return "";
    if (ask.offer) list.push("welcome"); else if (ask.mark) list.push("done");
    else if (ask.hand && g.phase === "chapter") list.push(g.round === 1 ? "chapter" : g.round === E.RN ? "last" : "round2");
    else if (has("lot")) { if (me().ch.some((c) => c.done)) list.push("done"); list.push("lot"); }
    else if (ask.lead) list.push("place");
    else if (menu) { if (has("quest")) list.push("quest"); if (me().xp && (has("slot") || has("pre"))) list.push("xp"); if (has("item")) list.push("item"); if (me().ch.some((c) => c.done)) list.push("done"); list.push("end"); }
    const k = list.find((q) => !tuto.has(q)); if (!k) return "";
    const [title, text] = TT()[k];
    return `<div class="coach" role="status"><div><b>${esc(title)}</b><p>${esc(text)}</p></div><div class="b-btns"><button type="button" class="main" data-coach="${k}">${TT().ok}</button>${k === "final" ? "" : `<button type="button" class="quiet" data-coach="quit">${TT().quit}</button>`}</div></div>`;
  }

  // ---------- the game ----------
  function say(id, v, lines) { log.unshift({ round: g.round, id, v, lines: lines.map(([k, a]) => [k, a && a.n ? { n: a.n, t: a.t } : a]) }); }
  function logHtml(e) {
    const names = (k, f) => e.lines.filter(([a, c]) => a === k && f(c)).map(([, c]) => esc(label(c))).join(", ");
    const out = [["took", names("put", (c) => c.t === "C" || c.t === "L")], ["bought", names("put", (c) => c.t === "O")], ["adv", names("put", (c) => c.t === "A")], ["dropped", names("drop", () => true)], ["woke", names("wake", () => true)], ["full", e.lines.filter(([a]) => a === "full").map(([, v]) => (v ? `${V3.label("chapter")} ${v}` : T("prefaceW"))).join(", ")]];
    return `<p><b style="color:${COLORS[e.id]}">${esc(who(e.id))}</b> <span class="lg-ch">${e.v}</span> ${out.filter((o) => o[1]).map(([k, l]) => T(k, { l })).join(" · ")}</p>`;
  }
  function save() { try { localStorage.setItem(SAVE, JSON.stringify({ N: E.N, seed: E.seed(), g, log })); } catch (e) { /* not saved */ } }
  function saved() { try { return JSON.parse(localStorage.getItem(SAVE)); } catch (e) { return null; } }
  function forget() { try { localStorage.removeItem(SAVE); } catch (e) { /* nothing */ } }

  // The game is a list of steps: each player chooses a Writer, then in each round a Chapter, then plays a turn. After each step
  // the table is saved (solo) or sent to the others (online). Online, a step is played by the browser of its player, or by the
  // host for a bot; the others wait for the new table.
  const isBot = (id) => (SEATS ? SEATS[id].kind === "bot" : id !== ME);
  const actor = () => (g.phase === "over" ? -1 : g.phase === "preface" ? g.k : g.phase === "chapter" ? E.order(g)[g.k].id : g.played[g.k].id);
  const mineToPlay = (id) => (id < 0 ? false : NET ? (isBot(id) ? NET.host : id === ME) : true);
  function advance() {
    g.k += 1;
    if (g.k < E.N) { g.now = g.phase === "turn" ? g.k : -1; return; }
    g.k = 0;
    if (g.phase === "chapter") { E.sortPlayed(g); g.phase = "turn"; g.now = 0; return; }
    if (g.phase === "turn") E.endRound(g);
    g.now = -1; g.played = [];
    if (g.round >= E.RN) g.phase = "over"; else { E.startRound(g); g.phase = "chapter"; }
  }
  const pack = () => JSON.stringify({ n: stepN, seed: E.seed(), g, log: log.slice(0, 16) });
  function commit() { stepN += 1; base = pack(); shownLive = false; if (NET) NET.publish(base); else if (!tuto) save(); }
  function take(raw) { // a table received from another browser
    const t = JSON.parse(raw); base = raw; stepN = t.n; g = t.g; log = t.log || []; shownLive = false;
    if (!E || E.N !== g.N) E = OUAT.makeEngine(g.N, {}, t.seed); E.setSeed(t.seed);
  }
  function poke() { // something changed elsewhere: stop waiting, or stop asking if this step is no longer mine
    if (wake) { const w = wake; wake = null; w(); }
    if (ask && NET && (incoming || !mineToPlay(actor()))) { const a = ask; ask = null; hide(); a.ko(new Undo("remote")); }
  }
  async function step(id, alive) {
    const p = g.P[id], bot = isBot(id);
    if (g.phase === "preface") { if (!bot) E.setPreface(p, await pick({ prompt: T("preface"), opts: Object.fromEntries(p.offer.map((o) => [`offer:${o}`, o])), offer: true })); return; }
    if (bot) busy = T("thinks", { n: who(id) });
    if (g.phase === "chapter") {
      if (bot) { draw(); await wait(450); alive(); E.play(g, p, E.botChapter(g, p)); return; }
      const o = E.chapterOptions(g, p), l = g.played.map((z) => z.v + (z.q || 0)).sort((a, b) => b - a).join(", ");
      const v = await pick({ prompt: T("chapter"), hint: T("chapterHint", { l: l || T("none") }), opts: Object.fromEntries(o.map((h) => [`hand:${h}`, h])), hand: true });
      E.play(g, p, v); return;
    }
    if (bot) { draw(); await wait(500); alive(); const lines = []; E.botTurn(g, g.k, lines); say(id, g.played[g.k].v, lines); draw(); await wait(1300); alive(); } else await myTurn(g.k);
  }
  async function loop() {
    const mine = (run += 1), alive = () => { if (mine !== run) throw new Undo("stopped"); if (NET && incoming) throw new Undo("remote"); };
    over = null; turn = false; replay = []; view = ME; busy = ""; g.k ??= 0; g.phase ??= "chapter";
    while (g.phase !== "over") {
      if (incoming) { const raw = incoming; incoming = null; take(raw); draw(); if (g.phase !== "over") await wait(700); if (mine !== run) return; continue; }
      if (shownLive) take(base);
      const id = actor();
      if (!mineToPlay(id)) { busy = T("thinks", { n: who(id) }); draw(); await new Promise((ok) => { wake = ok; }); if (mine !== run) return; continue; }
      try { await step(id, alive); alive(); busy = ""; advance(); commit(); draw(); if (g.phase === "turn" && !g.k) await wait(500); } catch (e) {
        turn = false; replay = [];
        if (!(e instanceof Undo)) { console.error(e); throw e; }
        if (e.message === "stopped" || mine !== run) return;
        take(base);
      }
      if (mine !== run) return;
    }
    if (!NET && !tuto) forget();
    busy = ""; over = g.P.map((p) => ({ id: p.id, ...E.score(p) }));
    if (window.OUATSTATS && !tuto) OUATSTATS.add(E, g, over, { me: ME, online: Boolean(NET), names: g.P.map((p) => (SEATS ? SEATS[p.id].name : p.id ? BOTS[p.id] : "")), bots: g.P.map((p) => isBot(p.id)) });
    draw(); finalScore();
  }
  function deal(n, seed) { E = OUAT.makeEngine(n, {}, seed || (Math.random() * 2 ** 31) | 0); g = E.newGame(); g.phase = "preface"; g.k = 0; g.now = -1; g.gid = Math.random().toString(36).slice(2, 10); log = []; }
  function start(n, old) {
    NET = null; SEATS = null; ME = 0; incoming = null; stepN = 0; if (n !== "tuto") tuto = null;
    if (n === "tuto") { tuto = new Set(); deal(OUATTUTO.players, OUATTUTO.seed); base = pack(); loop(); return; }
    if (old) { E = OUAT.makeEngine(old.N, {}, old.seed); g = old.g; log = old.log; } else deal(n);
    base = pack(); loop();
  }

  // ---------- online ----------
  let lobby = null, netMsg = "", copied = false;
  function goOnline(what) { // {create, name, n} or {code, name}
    netMsg = T("connecting"); g = null; ask = null; lobby = null;
    NET = OUATNET({
      lobby(l) { lobby = l; netMsg = ""; if (!g) draw(); },
      seats(seats, mySeat) { SEATS = seats; if (mySeat >= 0) ME = mySeat; if (g) { poke(); if (!ask) draw(); } },
      state(raw) { const n = JSON.parse(raw).n; if (!g) { lobby = null; take(raw); loop(); return; } if (n <= stepN) return; incoming = raw; poke(); },
      live(raw) { const l = JSON.parse(raw); if (!g || over || l.n !== stepN || incoming || mineToPlay(actor())) return; g = l.g; shownLive = true; draw(); },
      error(k) { netMsg = T(k); NET = null; lobby = null; g = null; ask = null; run += 1; draw(); },
      deal(seats, mySeat) { SEATS = seats; ME = mySeat; deal(seats.length); stepN = 1; base = pack(); loop(); return base; },
    });
    draw();
    if (what.create) NET.create(what.name, what.n); else NET.join(what.code, what.name);
  }
  let liveAt = 0, liveT = 0;
  function sendLive() { // the others see the turn as it goes
    if (!NET || !turn || !ask) return;
    clearTimeout(liveT); const go = () => { liveAt = Date.now(); if (NET && turn) NET.live(JSON.stringify({ n: stepN, g })); };
    if (Date.now() - liveAt > 600) go(); else liveT = setTimeout(go, 600);
  }

  // ---------- drawing ----------
  const ICO = (k) => resourceIcon(k, k);
  function face(c, price) {
    const d = data(c);
    if (c.t === "L") return V3.legendary(d, c.up, c.xp);
    return c.t === "C" ? V3.common(d) : c.t === "O" ? V3.item(d, price != null && price !== d.cost ? { price, original: d.cost } : {}) : V3.quest(d);
  }
  let prev = {}, pn = 0, focus = false;
  const preview = (html) => { const id = `p${(pn += 1)}`; prev[id] = html; return `data-prev="${id}"`; };
  const live = (k) => (ask && k in ask.opts ? ` data-key="${k}"` : "");
  const cls = (k) => (ask && k in ask.opts ? "can" : ask && ask.sel === k ? "sel" : "");
  const tile = (c, k, price) => `<button type="button" class="big ${cls(k)}"${live(k)} ${preview(face(c, price))} aria-label="${esc(label(c))}"><span class="zoom">${face(c, price)}</span></button>`;
  function mini(c, k) {
    const stars = c.t === "L" ? `<span class="mi-xp">${c.up ? `<b class="awake">✦</b>` : Array.from({ length: c.cost }, (_, i) => `<i class="${i < c.xp ? "on" : ""}"></i>`).join("")}</span>` : "";
    return `<button type="button" class="mini mi-${c.t} mi-${c.s || "N"} ${c.t === "L" && !c.up ? "asleep" : ""} ${cls(k)}"${live(k)} ${preview(face(c))} aria-label="${esc(label(c))}">${CardArt.art(NAME[c.n])}<span class="mi-tags">${[...c.tags].map((t) => skillIcon(TAGS[t])).join("")}</span>${c.s ? `<span class="mi-side">${ICO(c.s === "G" ? "Good" : "Bad")}</span>` : ""}<span class="mi-name">${esc(label(c))}</span>${stars}</button>`;
  }
  function block(p, h, i) {
    const names = slotsOf(h.v, p), sc = E.blockScore(h);
    const cells = h.sl.map((s, j) => { const k = p.id !== ME ? "" : key(i, j); return `<div class="b-${names[j][0]}">${s.c ? mini(s.c, k) : `<button type="button" class="hole ${cls(k)}"${live(k)}>${V3.slotIcon(s.t)}</button>`}</div>`; }).join("");
    let mid;
    if (h.v) {
      const a = D.actions[h.v - 1];
      const k = p.id !== ME ? "" : `chap:${i}`;
      mid = `<button type="button" class="b-ch ${cls(k)}"${live(k)} style="--c:${COLORS[p.id]}" ${preview(V3.chapter(a))} aria-label="${esc(tc(a.name))}"><b>${h.v}</b>${a.when && !V3.isTiers(a) ? V3.whenIcon[a.when]() : ""}${V3.effect(a)}</button>`;
    } else {
      const l = E.lvl(p), w = writer(p.pre), done = l === 1 ? p.pxp : p.pxp - E.c2(p), need = l === 1 ? E.c2(p) : E.c3(p) - E.c2(p), k = p.id !== ME ? "" : "pre";
      mid = `<button type="button" class="b-ch b-pre ${cls(k)}"${live(k)} style="--c:${COLORS[p.id]}" ${preview(V3.preface(w, { level: l, xpPlaced: l === 3 ? 0 : done }))} aria-label="${esc(tc(w.name))}">${CardFace.writerPortrait(w.name)}<em>${esc(tc(w.name).split(" ").pop())}</em><small>${T("level", { n: l })}</small>${l < 3 ? `<span class="mi-xp">${Array.from({ length: need }, (_, q) => `<i class="${q < done ? "on" : ""}"></i>`).join("")}</span>` : ""}</button>`;
    }
    return `<div class="block ${h.v ? "" : "solo"}">${cells}<div class="b-mid">${mid}${h.mk ? `<span class="b-marks">${[...h.mk].map(V3.mark).join("")}</span>` : ""}${h.done ? `<span class="b-done" title="${esc(V3.label("full"))}">✓</span>` : ""}${sc ? `<span class="b-vp">${sc}${ICO("vp")}</span>` : ""}</div></div>`;
  }
  // What a book holds: tags, sides and kinds of tiles
  const COUNTS = [["Charm", "C"], ["Strength", "F"], ["Dexterity", "R"], ["Intelligence", "I"], ["Sorcery", "M"]];
  function recap(p) {
    const l = E.all(p), n = (f) => l.reduce((a, c) => a + f(c), 0), one = (icon, v, name) => `<span class="${v ? "" : "zero"}" title="${esc(name)}">${icon}${v}</span>`;
    const tags = COUNTS.map(([k, t], i) => one(ICO(k), n((c) => [...c.tags].filter((q) => q === t).length) + p.ch.reduce((a, h) => a + [...h.bk].filter((q) => q === t).length, 0), V3.label("tags")[i])), sides = [["Good", "G"], ["Bad", "B"]].map(([k, s]) => one(ICO(k), n((c) => (c.s === s ? 1 : 0)), V3.label(s)));
    return `<span class="holds"><span>${tags.join("")}</span><span>${sides.join("")}</span><span>${["L", "C", "O", "A"].map((t) => one(V3.slotIcon(t), n((c) => (c.t === t ? 1 : 0)), V3.label(t))).join("")}</span></span>`;
  }
  const queen = () => (E.has(me(), "ReineCoeur") ? 1 : 0); // Queen of Hearts: my Chapters count as +1
  function chip(p) {
    const z = g.played.find((q) => q.id === p.id), now = g.now >= 0 && g.played[g.now] && g.played[g.now].id === p.id;
    return `<button type="button" class="chip ${view === p.id ? "on" : ""} ${now ? "now" : ""}" data-view="${p.id}" style="--c:${COLORS[p.id]}"><b>${esc(who(p.id))}</b>${SEATS && isBot(p.id) ? `<small>${T("bot")}</small>` : ""}${z ? `<span class="lg-ch ${z.q ? "plus" : ""}">${z.v + (z.q || 0)}</span>` : ""}${p.id === g.first ? `<span class="one">1</span>` : ""}<span>${p.coins}${ICO("coins")}</span><span>${p.xp}${ICO("xp")}</span><span class="live" title="${esc(T("live"))}">${E.score(p).total}${ICO("vp")}</span>${recap(p)}</button>${NET && NET.host && SEATS[p.id].uid && isBot(p.id) ? `<button type="button" class="backin" data-back="${p.id}">${T("backin", { n: esc(who(p.id)) })}</button>` : ""}`;
  }
  // The lots, then the Items and Adventures, each fit on one line beside the left column (computer only)
  function fit() {
    if (!g) return; const w = $("play").clientWidth - 32, wide = matchMedia("(min-width: 1000px)").matches, lots = { 2: [5, 3], 3: [7, 4], 4: [9, 5] }[E.N], n = 2 * (E.N + 1);
    const z = (max, min, x) => (wide ? Math.max(min, Math.min(max, x)) : max).toFixed(3);
    $("play").style.setProperty("--z", z(0.78, 0.42, (w - 32 * lots[1]) / (lots[0] * 213))); $("play").style.setProperty("--z2", z(0.66, 0.38, (w - 44 - 9 * n) / (n * 209)));
  }
  window.addEventListener("resize", fit);
  function draw() {
    I18N.apply(); prev = {};
    $("plBack").textContent = `⌂ ${T("back")}`; $("plRules").textContent = T("rules"); $("plNew").textContent = T("fresh");
    $("plNew").hidden = !g; if (NET) $("plNew").textContent = T("leave"); $("plRound").textContent = g && g.round ? T("round", { n: g.round, t: E.RN }) : "";
    $("chips").innerHTML = ""; document.body.classList.remove("tabled");
    if (!g) return home();
    if (ask && ask.offer) {
      $("play").innerHTML = `<section class="offers">${me().offer.map((o) => `<button type="button" class="offer" data-key="offer:${o}">${V3.preface(writer(o))}</button>`).join("")}</section>`;
      return bar();
    }
    const red = ask && ask.red ? ask.red : 0, p = g.P[view];
    // While a tile is being placed or chosen in the book, only the book is shown (no scrolling to reach a slot).
    const keys = ask ? Object.keys(ask.opts) : [], only = keys.length > 0 && keys.every((k) => /^(slot|tray|chap)/.test(k)) && !ask.btns.some((b) => b[0] === "end");
    if (only && !focus) scrollTo(0, 0);
    focus = only;
    $("chips").innerHTML = g.P.map(chip).join(""); document.body.classList.add("tabled"); fit();
    $("play").innerHTML = `${over || only ? "" : `<section class="market">
        <div class="mk-lots"><h2>${T("groups")}<span class="mk-marks">${T("marks")} ${g.marks.filter(Boolean).map(V3.mark).join("")}</span></h2><div class="row">${g.lots.map((l, i) => (l ? `<div class="lot ${cls(`lot:${i}`)}"${live(`lot:${i}`)}>${l.map((c) => tile(c, "")).join("")}</div>` : "")).join("")}</div></div>
        <div class="mk-two"><div><h2>${T("items")}</h2><div class="row small">${g.items.map((c, i) => (c ? tile(c, `item:${i}`, E.price(me(), c, red)) : "")).join("")}</div></div>
        <div><h2>${T("quests")}</h2><div class="row small">${g.quests.map((c, i) => (c ? tile(c, `quest:${i}`) : "")).join("")}</div></div></div></section>`}
      <section class="book" id="book"><h2>${view !== ME ? T("bookOf", { n: who(view) }) : T("book")}</h2><div class="blocks">${p.ch.map((h, i) => block(p, h, i)).join("")}</div></section>
      <section class="journal"><h2>${T("journal")}</h2>${log.slice(0, 12).map(logHtml).join("")}<p class="tip">${T("zoom")}</p></section>`;
    bar(); sendLive();
  }
  function bar() { barBody(); const c = coach(); if (c) $("bar").insertAdjacentHTML("afterbegin", c); }
  function barBody() {
    const el = $("bar"); el.hidden = false;
    if (over) { el.innerHTML = `<div class="b-txt"><p>${winText()}</p></div><div class="b-btns"><button type="button" data-act="score">${T("final")}</button><button type="button" class="main" data-act="new">${T("again")}</button></div>`; return; }
    if (!ask) { const e = log[0]; 
      const id = NET && NET.host && !over ? actor() : -1, away = id >= 0 && id !== ME && !isBot(id);
      el.innerHTML = `<div class="b-txt"><p>${esc(busy || "…")}</p>${e ? logHtml(e) : ""}</div>${away ? `<div class="b-btns"><button type="button" data-act="away">${T("away", { n: esc(who(id)) })}</button></div>` : ""}`; return; }
    const hand = ask.hand ? `<div class="b-hand">${me().hand.slice().sort((a, b) => a - b).map((v) => `<button type="button" class="hc ${`hand:${v}` in ask.opts ? "can" : "off"}"${live(`hand:${v}`)} ${preview(V3.chapter(D.actions[v - 1], queen()))}><span class="zoom">${V3.chapter(D.actions[v - 1], queen())}</span></button>`).join("")}</div>` : "";
    const tray = ask.tray.length ? `<div class="b-tray">${ask.tray.map((c, i) => `<div class="${ask.lead && !i ? "lead" : ""}">${tile(c, `tray:${i}`)}${ask.names ? `<small>${esc(ask.names[i])}</small>` : ""}</div>`).join("")}</div>` : "";
    const chips = !ask.hand && !ask.offer ? `<span class="b-chips">${T("hand")} ${me().hand.slice().sort((a, b) => a - b).map((v) => `<span class="lg-ch ${queen() ? "plus" : ""}" ${preview(V3.chapter(D.actions[v - 1], queen()))}>${v + queen()}</span>`).join("")}</span>` : "";
    el.innerHTML = `${tray}<div class="b-txt"><p>${esc(ask.prompt)}</p>${ask.hint ? `<small>${esc(ask.hint)}</small>` : ""}${chips}</div>${hand}
      <div class="b-btns ${ask.mark ? "marks" : ""}">${ask.btns.map(([, l, main], i) => `<button type="button" data-btn="${i}" class="${main ? "main" : ""}">${l}</button>`).join("")}${turn ? `<button type="button" data-act="undo1" ${canUndo() ? "" : "disabled"}>↶ ${T("undo1")}</button>${canUndo() && !floor && done.length > 1 ? `<button type="button" class="quiet" data-act="undo">${T("undo")}</button>` : ""}` : ""}</div>`;
  }
  const ranking = () => over.slice().sort((a, b) => b.total - a.total);
  function winText() { const r = ranking(), top = r.filter((o) => o.total === r[0].total); return top.length > 1 ? T("tie") : top[0].id !== ME ? T("win", { n: who(top[0].id) }) : T("youwin"); }
  function finalScore() {
    const r = ranking(), row = (k, f, c = "") => `<tr class="${c}"><th>${T(k)}</th>${r.map((o) => `<td>${f(o)}</td>`).join("")}</tr>`;
    show(`<h2>${winText()}</h2><table class="final"><tr><th></th>${r.map((o) => `<th style="color:${COLORS[o.id]}">${esc(who(o.id))}</th>`).join("")}</tr>${row("tokens", (o) => o.tokens)}${row("blocks", (o) => o.blocks.reduce((a, b) => a + b, 0))}${row("lvl3", (o) => o.preface)}${row("other", (o) => o.other)}${row("total", (o) => o.total, "tot")}</table>${tuto ? `<div class="coach"><div><b>${esc(TT().final[0])}</b><p>${esc(TT().final[1])}</p></div></div>` : ""}<div class="b-btns"><button type="button" data-act="close">${T("see")}</button><button type="button" class="main" data-act="new">${T("again")}</button></div>`);
  }
  function rules() {
    show(`<h2>${T("rules")}</h2><ol>${V3.label("turn").map((t) => `<li>${esc(t)}</li>`).join("")}</ol><p>${esc(V3.label("note"))}</p><ul class="v3-key">${["C", "L", "P", "G", "B", "O", "A", "*"].map((s) => `<li>${V3.slotIcon(s)}${esc(V3.label(s))}</li>`).join("")}</ul><div class="b-btns"><button type="button" class="main" data-act="close">${T("ok")}</button></div>`);
  }
  function show(html) { $("dlg").innerHTML = html; if (!$("dlg").open) $("dlg").showModal(); }
  let players = 2;
  const myName = () => { try { return localStorage.getItem("ouat-name") || ""; } catch (e) { return ""; } };
  const setName = (n) => { try { localStorage.setItem("ouat-name", n); } catch (e) { /* not remembered */ } };
  const urlRoom = () => (location.search.match(/[?&]room=([A-Za-z0-9]+)/) || [])[1] || "";
  const SITE = "https://stfrantic82.github.io/OnceUponATime/";
  function home() {
    $("bar").hidden = true;
    if (lobby) {
      const l = lobby, total = Math.max(l.members.length, l.n);
      $("play").innerHTML = `<section class="home"><h1>${T("roomT")}</h1><p class="code">${esc(l.code)}</p><p>${T("roomShare")}</p><div class="share"><input id="shareLink" readonly value="${esc(l.link)}" aria-label="${T("roomLink")}"><button type="button" data-act="copy">${T(copied ? "copied" : "copy")}</button></div>
        <ul class="members">${l.members.map((m) => `<li>${esc(m.name)}${m.host ? ` <small>${T("hostTag")}</small>` : ""}${m.me ? ` <small>${T("you")}</small>` : ""}</li>`).join("")}${Array.from({ length: total - l.members.length }, () => `<li class="free">${T("freeSeat")}</li>`).join("")}</ul>
        <div class="b-btns">${l.host ? `<button type="button" class="main" data-act="launch">${T("start")}</button>` : `<p>${T("waitHost")}</p>`}<button type="button" class="quiet" data-act="leave">${T("leave")}</button></div></section>`;
      return;
    }
    if (netMsg && NET) { $("play").innerHTML = `<section class="home"><p>${esc(netMsg)}</p></section>`; return; }
    const s = saved(), code = urlRoom(), err = netMsg ? `<p class="err" role="alert">${esc(netMsg)} ${location.href.startsWith(SITE) ? "" : `<a href="${SITE}" target="_blank" rel="noopener">${T("openSite")}</a>`}</p>` : "";
    if (code || err) { $("play").innerHTML = `<section class="home"><h1>${T("online")}</h1>${err}<label>${T("name")}<input id="nm" maxlength="16" value="${esc(myName())}"></label><label>${T("code")}<input id="cd" maxlength="5" autocapitalize="characters" autocomplete="off" value="${esc(code.toUpperCase())}"></label><div class="b-btns"><button type="button" class="main" data-act="join">${T("join")}</button></div></section>`; return; }
    $("play").innerHTML = `<section class="home"><h1>${T("solo")}</h1><p>${T("players")}</p><div class="seg">${[2, 3, 4].map((n) => `<button type="button" data-n="${n}" aria-pressed="${n === players}">${n}</button>`).join("")}</div><div class="b-btns">${s && s.g ? `<button type="button" class="main" data-act="resume">${T("resume")}</button>` : ""}<button type="button" class="${s && s.g ? "" : "main"}" data-act="start">${T("start")}</button><button type="button" class="quiet" data-act="tuto">${T("tuto")}</button><button type="button" class="quiet" data-act="rules">${T("rules")}</button></div></section>`;
  }
  function reset() {
    const was = NET; run += 1; turn = false; replay = []; ask = null; over = null; if ($("dlg").open) $("dlg").close();
    if (was) { was.leave(); location.href = "index.html"; return; }
    g = null; if (tuto) { tuto = null; location.href = "index.html"; return; } forget(); draw();
  }

  // ---------- events ----------
  let held = 0, skipClick = false;
  function hide() { $("preview").hidden = true; }
  function peek(el, cx, cy) {
    const html = prev[el.dataset.prev]; if (!html) return hide();
    const b = $("preview"); b.innerHTML = html; b.hidden = false;
    const w = b.offsetWidth, h = b.offsetHeight;
    if (el.classList.contains("hc") && innerWidth >= 1000) cx = el.getBoundingClientRect().right; // beside the hand, never over it
    b.style.left = `${Math.max(8, Math.min(innerWidth - w - 8, cx + 18 + w > innerWidth ? cx - w - 18 : cx + 18))}px`;
    b.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, cy - h / 2))}px`;
  }
  // Mouse: a tile is enlarged after a short rest on it, and only once the mouse has really moved (not when the table changes under it).
  let over1 = null, mx = -1, my = -1;
  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || (e.clientX === mx && e.clientY === my)) return;
    mx = e.clientX; my = e.clientY;
    const t = e.target.closest && e.target.closest("[data-prev]"), el = t || null;
    if (el === over1) return;
    over1 = el; clearTimeout(held); hide();
    if (el) held = setTimeout(() => { if (el.isConnected) peek(el, mx, my); }, 350);
  });
  document.addEventListener("pointerdown", (e) => { skipClick = false; if (e.pointerType === "mouse") return; hide(); const el = e.target.closest("[data-prev]"); clearTimeout(held); if (el) held = setTimeout(() => { skipClick = true; peek(el, e.clientX, e.clientY - 120); }, 380); });
  for (const t of ["pointerup", "pointercancel"]) document.addEventListener(t, (e) => { clearTimeout(held); if (e.pointerType !== "mouse" && skipClick) setTimeout(hide, 1400); });
  document.addEventListener("scroll", () => { clearTimeout(held); hide(); }, true);
  document.addEventListener("contextmenu", (e) => { if (e.target.closest("[data-prev]")) e.preventDefault(); });
  document.addEventListener("click", (e) => {
    if (skipClick) { skipClick = false; return; }
    const ch = e.target.closest("[data-coach]");
    if (ch) { if (ch.dataset.coach === "quit") TT && Object.keys(TT()).forEach((k) => tuto.add(k)); else tuto.add(ch.dataset.coach); bar(); return; }
    const at = (s) => e.target.closest(s), k = at("[data-key]"), b = at("[data-btn]"), a = at("[data-act]"), v = at("[data-view]"), n = at("[data-n]");
    if (k && ask) return answer(ask.opts[k.dataset.key], { key: k.dataset.key });
    if (b && ask) return answer(ask.btns[+b.dataset.btn][0], { btn: +b.dataset.btn });
    const bk = at("[data-back]");
    if (bk) { const id = +bk.dataset.back; SEATS = SEATS.map((q, i) => (i === id ? { ...q, kind: "human" } : q)); NET.setSeats(SEATS); poke(); if (!ask) draw(); return undefined; }
    if (v) { view = +v.dataset.view; draw(); return undefined; }
    if (n) { players = +n.dataset.n; return draw(); }
    if (e.target === $("plRules")) return rules();
    if (e.target === $("plNew")) return over ? reset() : show(`<h2>${T(NET ? "sureNet" : "sure")}</h2><div class="b-btns"><button type="button" data-act="close">${T("cancel")}</button><button type="button" class="main" data-act="new">${T(NET ? "leave" : "yes")}</button></div>`);
    if (!a) return undefined;
    const act = a.dataset.act;
    if (act === "away") { const id = actor(); SEATS = SEATS.map((q, i) => (i === id ? { ...q, kind: "bot" } : q)); NET.setSeats(SEATS); poke(); }
    if (act === "launch") NET.launch();
    if (act === "leave") { NET.leave(); location.href = "index.html"; }
    if (act === "copy") { const i = $("shareLink"); i.select(); (navigator.clipboard ? navigator.clipboard.writeText(i.value) : Promise.reject()).catch(() => {}); copied = true; draw(); setTimeout(() => { copied = false; if (lobby && !g) draw(); }, 1600); }
    if (act === "join") { const nm = $("nm").value.trim(), cd = $("cd").value.trim(); if (!nm) { $("nm").focus(); return undefined; } setName(nm); goOnline({ code: cd, name: nm }); }
    if (act === "tuto") start("tuto");
    if (act === "undo") undoTo(0);
    if (act === "undo1") undoOne();
    if (act === "close") $("dlg").close();
    if (act === "rules") rules();
    if (act === "score") finalScore();
    if (act === "new") reset();
    if (act === "start") start(players);
    if (act === "resume") { const s = saved(); if (s) start(s.N, s); else draw(); }
    return undefined;
  });
  window.addEventListener("langchange", () => { hide(); draw(); });
  window.OUATPLAY = { state: () => ({ g, ask, over, E, ME, SEATS, stepN, busy, NET, undo: canUndo(), done: done.length, floor }) };
  document.addEventListener("keydown", (e) => { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "z" && canUndo() && !$("dlg").open) { e.preventDefault(); undoOne(); } });
  let go = null; try { go = JSON.parse(sessionStorage.getItem("ouat-go")); sessionStorage.removeItem("ouat-go"); } catch (e) { /* asked here instead */ }
  const old = go && go.resume ? saved() : null, back = OUATNET.rejoin(urlRoom());
  if (go && go.tuto) start("tuto"); else if (go && go.online) goOnline(go.online); else if (back) goOnline(back); else if (old && old.g) start(old.N, old); else if (go && go.n) start(players = go.n); else draw();
})();
