// Once Upon a Time — the game, against bots or online (net.js), and the page of the cards (cards.html). The rules and the bots are in engine.js, the pictures in faces.js.
(function () {
  const TXT = {
    en: { ...OUATNET.TXT.en, sumT: "Sum of the Chapters", sumI: "tie: the lowest wins", first: "First player: plays a Chapter first", kinds: ["Commons", "Legendaries", "Items", "Adventures"], rpdf: "Illustrated rules (PDF)", tags5: `The ${PZ.bag.tags} tags`, tags5T: `Each tag is ${PZ.bag.each} times in the bag.`, ended: "All your tiles are dealt with.", drop: "Discard this tile", solo: "Play against bots", resume: "Resume my game", cards: "Chapters and tiles", more: "You can also place your waiting tiles.", moreH: "You can also click a tile waiting on your Writer.", full: "{c} fits nowhere: first place a tile waiting on your Writer.", end: "End my turn", back: "Home", rules: "Rules", fresh: "New game", title: "Cards and rules", players: "Players", start: "Play", round: "Round {n} / {t}", you: "You",
      h: "How to play", r: ["6 rounds. Everybody has the same 10 Chapters, with 4 in hand. A Chapter has 2 to 4 spaces, and each tile must match its space: a type of tile, Good or Bad. A space with no icon takes any tile. A Chapter scores VP for each of its element around it, complete or not.", "Each round, make as many groups as players: they are ideas for a story. All the tiles come from the same bag: draw tiles for a group until a Legendary comes out (it steals the show!), or 3 tiles, then go on to the next group.", "Everybody plays a Chapter. The highest number takes the first group. The last player takes the group that is left. Whoever played the highest number takes the First player token for the next round.", "Place your tiles on free spaces that match them, around any of your Chapters. If the space has the + symbol, draw 1 tile from the bag and place it too. With the cards symbol (Chapter 3), draw 1 Chapter and add it to your hand. A tile may also wait on your Writer (1 space): place it on any later turn. You may also discard a tile, if you cannot or do not want to place it.", "At the end, score your Chapters one by one, with all that is around them. Add 2 VP for each complete Chapter (all its spaces taken), then your Writer. If tied, the lowest sum of Chapter numbers wins. A Chapter only looks at the tiles around it. Adventures and your Writer look at your whole book."],
      tC: "2 elements among: tag, Good or Bad icon, 1 VP.", tL: "It scores the VP shown, on any Chapter. It closes the group.", tO: "A tag, or a Good or Bad icon. No VP.", tA: "Count what it asks for in your whole book: it scores the VP of the best step reached.", types: "The four types of tiles", list: "All the tiles ({n})", chs: "The 10 Chapters", wrs: "The Writers", wrsT: "Your Writer gives you a goal for the whole book. One tile can also wait there, until you place it. A tile still waiting at the end counts for nothing.", pdf: "Print & Play (PDF, in French)",
      ch: "Choose the Chapter you play this round.", chH: "The highest number takes its group first. Already played: {l}", none: "none", lot: "Choose a group.", last: "Only one group is left: it is yours.", place: "Place {c}.", lost: "{c} fits nowhere: it is discarded.", ok: "OK", drew: "You drew {c}.", drewV: "You drew Chapter {v}: it is in your hand.", undo: "Undo my last move", mine: "Your Chapters in hand", think: "{n} is playing…", groups: "The groups", book: "Your book", bookOf: "Book of {n}", left: "{n} tiles in the bag", took: "takes {l}", log: "What happened", zoom: "Move the mouse over a tile to enlarge it.", final: "Final score", blocks: "Tiles", chs: "Chapters", chsT: "each one: its tiles, its elements and its Adventures", chsF: "Complete Chapters", chsE: "{n} VP each", writer: "Writer", total: "Total", win: "{n} wins!", me: "You win!", tie: "Shared victory!", again: "New game", see: "See the books", sure: "Leave this game and start a new one?", yes: "New game", no: "Keep playing" },
    fr: { ...OUATNET.TXT.fr, sumT: "Somme des Chapitres", sumI: "égalité : la plus faible gagne", first: "Premier joueur : joue son Chapitre en premier", kinds: ["Communs", "Légendaires", "Objets", "Aventures"], rpdf: "Règles illustrées (PDF)", tags5: `Les ${PZ.bag.tags} tags`, tags5T: `Chaque tag est ${PZ.bag.each} fois dans le sac.`, ended: "Toutes vos tuiles sont placées ou défaussées.", drop: "Défausser cette tuile", solo: "Jouer contre des bots", resume: "Reprendre ma partie", cards: "Chapitres et tuiles", more: "Vous pouvez aussi placer vos tuiles en attente.", moreH: "Vous pouvez aussi cliquer sur une tuile en attente sur votre Écrivain.", full: "{c} n’a aucune place : placez d’abord une tuile en attente sur votre Écrivain.", end: "Finir mon tour", back: "Accueil", rules: "Règles", fresh: "Nouvelle partie", title: "Cartes et règles", players: "Joueurs", start: "Jouer", round: "Manche {n} / {t}", you: "Vous",
      h: "Comment jouer", r: ["6 manches. Chacun a les 10 mêmes Chapitres, dont 4 en main. Un Chapitre a 2 à 4 places, et chaque tuile doit correspondre à sa place : un type de tuile, Gentil ou Méchant. Une place sans icône accepte n’importe quelle tuile. Un Chapitre rapporte des PV pour chacun de ses éléments autour de lui, complet ou non.", "À chaque manche, formez autant de lots que de joueurs : ce sont des idées d’histoire. Toutes les tuiles viennent du même sac : tirez des tuiles pour un lot jusqu’à ce qu’un Légendaire sorte (il vole la vedette !), ou jusqu’à 3 tuiles, puis passez au lot suivant.", "Chacun joue un Chapitre. Le plus grand numéro prend le premier lot. Le dernier joueur prend le lot qui reste. Celui qui a joué le plus grand numéro prend le jeton Premier joueur pour la manche suivante.", "Placez vos tuiles sur des places libres qui leur correspondent, autour de n’importe lequel de vos Chapitres. Si la place a le symbole +, piochez 1 tuile du sac et placez-la aussi. Avec le symbole cartes (Chapitre 3), piochez 1 Chapitre et ajoutez-le à votre main. Une tuile peut aussi attendre sur votre Écrivain (1 place) : placez-la à un de vos tours suivants. Vous pouvez aussi défausser une tuile, si vous ne pouvez pas ou ne voulez pas la placer.", "À la fin, comptez vos Chapitres un par un, avec tout ce qui est autour. Ajoutez 2 PV par Chapitre complet (toutes ses places prises), puis votre Écrivain. En cas d’égalité, la plus faible somme des numéros de Chapitres gagne. Un Chapitre regarde seulement les tuiles autour de lui. Les Aventures et votre Écrivain regardent tout votre livre."],
      tC: "2 éléments parmi : tag, icône Gentil ou Méchant, 1 PV.", tL: "Il rapporte les PV indiqués, sur n’importe quel Chapitre. Il ferme le lot.", tO: "Un tag, ou une icône Gentil ou Méchant. Pas de PV.", tA: "Comptez ce qu’elle demande dans tout votre livre : elle rapporte les PV du meilleur palier atteint.", types: "Les quatre types de tuiles", list: "Toutes les tuiles ({n})", chs: "Les 10 Chapitres", wrs: "Les Écrivains", wrsT: "Votre Écrivain vous donne un objectif pour tout le livre. Une tuile peut aussi y attendre, jusqu’à ce que vous la placiez. Une tuile encore en attente à la fin ne compte pour rien.", pdf: "Print & Play (PDF)",
      ch: "Choisissez le Chapitre que vous jouez cette manche.", chH: "Le plus grand numéro prend son lot en premier. Déjà joués : {l}", none: "aucun", lot: "Choisissez un lot.", last: "Il ne reste qu’un lot : il est pour vous.", place: "Placez {c}.", lost: "{c} n’a aucune place possible : la tuile est défaussée.", ok: "OK", drewV: "Vous avez pioché le Chapitre {v} : il est dans votre main.", drew: "Vous avez pioché : {c}.", undo: "Annuler mon dernier coup", mine: "Vos Chapitres en main", think: "{n} joue…", groups: "Les lots", book: "Votre livre", bookOf: "Le livre de {n}", left: "{n} tuiles dans le sac", took: "prend {l}", log: "Ce qui s’est passé", zoom: "Passez la souris sur une tuile pour l’agrandir.", final: "Décompte final", blocks: "Tuiles", chs: "Chapitres", chsT: "pour chacun : ses tuiles, ses éléments et ses Aventures", chsF: "Chapitres complets", chsE: "{n} PV chacun", writer: "Écrivain", total: "Total", win: "{n} gagne !", me: "Vous gagnez !", tie: "Victoire partagée !", again: "Nouvelle partie", see: "Voir les livres", sure: "Quitter cette partie et en commencer une nouvelle ?", yes: "Nouvelle partie", no: "Continuer" },
    it: { ...OUATNET.TXT.it, sumT: "Somma dei Capitoli", sumI: "parità: vince la più bassa", first: "Primo giocatore: gioca il Capitolo per primo", kinds: ["Comuni", "Leggendari", "Oggetti", "Avventure"], rpdf: "Regole illustrate (PDF)", tags5: `I ${PZ.bag.tags} tag`, tags5T: `Ogni tag è ${PZ.bag.each} volte nel sacchetto.`, ended: "Tutte le tue tessere sono piazzate o scartate.", drop: "Scarta questa tessera", solo: "Gioca contro i bot", resume: "Riprendi la partita", cards: "Capitoli e tessere", more: "Puoi anche piazzare le tessere in attesa.", moreH: "Puoi anche cliccare una tessera in attesa sullo Scrittore.", full: "{c} non ha spazio: piazza prima una tessera in attesa sullo Scrittore.", end: "Fine del turno", back: "Home", rules: "Regole", fresh: "Nuova partita", title: "Carte e regole", players: "Giocatori", start: "Gioca", round: "Round {n} / {t}", you: "Tu",
      h: "Come si gioca", r: ["6 round. Tutti hanno gli stessi 10 Capitoli, con 4 in mano. Un Capitolo ha da 2 a 4 spazi, e ogni tessera deve corrispondere al suo spazio: un tipo di tessera, Buono o Cattivo. Uno spazio senza icona accetta qualsiasi tessera. Un Capitolo dà PV per ognuno dei suoi elementi attorno a lui, completo o no.", "A ogni round, formate tanti gruppi quanti sono i giocatori: sono idee per una storia. Tutte le tessere vengono dallo stesso sacchetto: pescate tessere per un gruppo finché esce un Leggendario (ruba la scena!), o fino a 3 tessere, poi passate al gruppo successivo.", "Ognuno gioca un Capitolo. Il numero più alto prende il primo gruppo. L’ultimo giocatore prende il gruppo rimasto. Chi ha giocato il numero più alto prende il segnalino Primo giocatore per il round seguente.", "Piazza le tue tessere su spazi liberi che corrispondono, attorno a uno qualsiasi dei tuoi Capitoli. Se lo spazio ha il simbolo +, pesca 1 tessera dal sacchetto e piazza anche quella. Con il simbolo delle carte (Capitolo 3), pesca 1 Capitolo e aggiungilo alla tua mano. Una tessera può anche aspettare sullo Scrittore (1 spazio): piazzala in un tuo turno successivo. Puoi anche scartare una tessera, se non puoi o non vuoi piazzarla.", "Alla fine, contate i vostri Capitoli uno per uno, con tutto ciò che hanno attorno. Aggiungete 2 PV per ogni Capitolo completo (tutti gli spazi occupati), poi il vostro Scrittore. In caso di parità, vince la somma più bassa dei numeri dei Capitoli. Un Capitolo guarda solo le tessere attorno a lui. Le Avventure e il tuo Scrittore guardano tutto il libro."],
      tC: "2 elementi tra: tag, icona Buono o Cattivo, 1 PV.", tL: "Dà i PV indicati, su qualsiasi Capitolo. Chiude il gruppo.", tO: "Un tag, o un’icona Buono o Cattivo. Nessun PV.", tA: "Conta ciò che chiede in tutto il libro: dà i PV della soglia migliore raggiunta.", types: "I quattro tipi di tessere", list: "Tutte le tessere ({n})", chs: "I 10 Capitoli", wrs: "Gli Scrittori", wrsT: "Il tuo Scrittore ti dà un obiettivo per tutto il libro. Una tessera può anche aspettare lì, finché non la piazzi. Una tessera ancora in attesa alla fine non conta.", pdf: "Print & Play (PDF, in francese)",
      ch: "Scegli il Capitolo che giochi in questo round.", chH: "Il numero più alto prende per primo. Già giocati: {l}", none: "nessuno", lot: "Scegli un gruppo.", last: "Resta un solo gruppo: è tuo.", place: "Piazza {c}.", lost: "{c} non ha spazio: la tessera è scartata.", ok: "OK", drewV: "Hai pescato il Capitolo {v}: è nella tua mano.", drew: "Hai pescato: {c}.", undo: "Annulla l’ultima mossa", mine: "I tuoi Capitoli in mano", think: "{n} gioca…", groups: "I gruppi", book: "Il tuo libro", bookOf: "Il libro di {n}", left: "{n} tessere nel sacchetto", took: "prende {l}", log: "Che cosa è successo", zoom: "Passa il mouse su una tessera per ingrandirla.", final: "Punteggio finale", blocks: "Tessere", chs: "Capitoli", chsT: "per ognuno: le sue tessere, i suoi elementi e le sue Avventure", chsF: "Capitoli completi", chsE: "{n} PV ciascuno", writer: "Scrittore", total: "Totale", win: "Vince {n}!", me: "Hai vinto!", tie: "Vittoria condivisa!", again: "Nuova partita", see: "Vedi i libri", sure: "Lasciare questa partita e iniziarne una nuova?", yes: "Nuova partita", no: "Continua" },
  };
  // the other texts of version 2 (engine.js); null: the same as in version 1
  const { V2, B2, VER } = OUATENGINE, TX2 = { en: {"tA": "No tag: count what it asks for around its Chapter only.", "chsT": "each one: its tiles and Adventures, then 1 VP per element in the whole book", "wrsT": "Your Writer gives you a goal for the whole book. It starts on its weaker side; one Chapter flips it to the stronger one. One tile can also wait there, until you place it. A tile still waiting at the end counts for nothing.", "keep": "Bonus: keep 1 of these 3 tiles.", "flipped": "Bonus: your Writer is flipped to its stronger side.", "ver": "Version 2", "r": ["6 rounds. Everybody has the same 10 Chapters, with 4 in hand. A Chapter has 2 to 4 spaces, and each tile must match its space: a type of tile, Good or Bad. A space with no icon takes any tile. A Chapter scores 1 VP for each of its element in your whole book.", null, null, "Place your tiles on free spaces that match them, around any of your Chapters. When you take the last space of a Chapter, it is complete: you get its bonus at once. Draw 1 or 2 tiles and place them too, draw 3 tiles and keep 1, draw 1 Chapter, or flip your Writer to its stronger side. A tile may also wait on your Writer (1 space): place it on any later turn. You may also discard a tile, if you cannot or do not want to place it.", "At the end, add up the VP of your tiles, your Adventures, your Chapters and your Writer. If tied, the lowest sum of Chapter numbers wins. An Adventure only looks at the tiles around its Chapter. Your Chapters and your Writer look at your whole book."]}, fr: {"tA": "Pas de tag : comptez ce qu’elle demande, seulement autour de son Chapitre.", "chsT": "pour chacun : ses tuiles et ses Aventures, puis 1 PV par élément dans tout le livre", "wrsT": "Votre Écrivain vous donne un objectif pour tout le livre. Il commence sur sa face faible ; un Chapitre le retourne sur sa face forte. Une tuile peut aussi y attendre, jusqu’à ce que vous la placiez. Une tuile encore en attente à la fin ne compte pour rien.", "keep": "Bonus : gardez 1 de ces 3 tuiles.", "flipped": "Bonus : votre Écrivain est retourné sur sa face forte.", "ver": "Version 2", "r": ["6 manches. Chacun a les 10 mêmes Chapitres, dont 4 en main. Un Chapitre a 2 à 4 places, et chaque tuile doit correspondre à sa place : un type de tuile, Gentil ou Méchant. Une place sans icône accepte n’importe quelle tuile. Un Chapitre rapporte 1 PV pour chacun de ses éléments dans tout votre livre.", null, null, "Placez vos tuiles sur des places libres qui leur correspondent, autour de n’importe lequel de vos Chapitres. Quand vous prenez la dernière place d’un Chapitre, il est complet : vous recevez aussitôt son bonus. Piochez 1 ou 2 tuiles et placez-les aussi, piochez 3 tuiles et gardez-en 1, piochez 1 Chapitre, ou retournez votre Écrivain sur sa face la plus forte. Une tuile peut aussi attendre sur votre Écrivain (1 place) : placez-la à un de vos tours suivants. Vous pouvez aussi défausser une tuile, si vous ne pouvez pas ou ne voulez pas la placer.", "À la fin, additionnez les PV de vos tuiles, de vos Aventures, de vos Chapitres et de votre Écrivain. En cas d’égalité, la plus faible somme des numéros de Chapitres gagne. Une Aventure regarde seulement les tuiles autour de son Chapitre. Vos Chapitres et votre Écrivain regardent tout votre livre."]}, it: {"tA": "Nessun tag: conta ciò che chiede, solo attorno al suo Capitolo.", "chsT": "per ognuno: le sue tessere e le sue Avventure, poi 1 PV per elemento in tutto il libro", "wrsT": "Il tuo Scrittore ti dà un obiettivo per tutto il libro. Inizia sul lato debole; un Capitolo lo gira sul lato forte. Una tessera può anche aspettare lì, finché non la piazzi. Una tessera ancora in attesa alla fine non conta.", "keep": "Bonus: tieni 1 di queste 3 tessere.", "flipped": "Bonus: il tuo Scrittore è girato sul lato forte.", "ver": "Versione 2", "r": ["6 round. Tutti hanno gli stessi 10 Capitoli, con 4 in mano. Un Capitolo ha da 2 a 4 spazi, e ogni tessera deve corrispondere al suo spazio: un tipo di tessera, Buono o Cattivo. Uno spazio senza icona accetta qualsiasi tessera. Un Capitolo dà 1 PV per ognuno dei suoi elementi in tutto il libro.", null, null, "Piazza le tue tessere su spazi liberi che corrispondono, attorno a uno qualsiasi dei tuoi Capitoli. Quando occupi l’ultimo spazio di un Capitolo, è completo: ricevi subito il suo bonus. Pesca 1 o 2 tessere e piazza anche quelle, pesca 3 tessere e tienine 1, pesca 1 Capitolo, o gira il tuo Scrittore sul lato più forte. Una tessera può anche aspettare sullo Scrittore (1 spazio): piazzala in un tuo turno successivo. Puoi anche scartare una tessera, se non puoi o non vuoi piazzarla.", "Alla fine, sommate i PV delle tessere, delle Avventure, dei Capitoli e dello Scrittore. In caso di parità, vince la somma più bassa dei numeri dei Capitoli. Un’Avventura guarda solo le tessere attorno al suo Capitolo. I tuoi Capitoli e il tuo Scrittore guardano tutto il libro."]} };
  const TB = {"en": {"r": ["Draw 1 or 2 tiles and place them too, draw 3 tiles and keep 1, draw 1 Chapter, or flip your Writer to its stronger side.", "Draw 1 tile and place it too, draw 3 tiles and keep 1, draw 1 Chapter, flip your Writer to its stronger side, score 3 VP, take 1 of the 3 visible Inspiration tokens (replace it at once) or the top one of the pile and put it on one of your Chapters (1 token at most on each), or make all your spaces take any tile. A token counts as an icon around its Chapter; it is not a tile."], "chsT": "for each one: its tiles, elements, Adventures, tokens and bonus", "tkP": "Bonus: take 1 visible Inspiration token, or the top one of the pile.", "tkC": "{c}. Click the Chapter where you put it.", "any": "Bonus: all your spaces now take any tile.", "got3": "Bonus: 3 VP.", "tks": "The {n} Inspiration tokens"}, "fr": {"r": ["Piochez 1 ou 2 tuiles et placez-les aussi, piochez 3 tuiles et gardez-en 1, piochez 1 Chapitre, ou retournez votre Écrivain sur sa face la plus forte.", "Piochez 1 tuile et placez-la aussi, piochez 3 tuiles et gardez-en 1, piochez 1 Chapitre, retournez votre Écrivain sur sa face la plus forte, marquez 3 PV, prenez 1 des 3 jetons Inspiration visibles (remplacez-le aussitôt) ou le premier de la pioche et posez-le sur un de vos Chapitres (1 jeton au maximum sur chacun), ou toutes vos places acceptent désormais n’importe quelle tuile. Un jeton compte comme une icône autour de son Chapitre ; ce n’est pas une tuile."], "chsT": "pour chacun : ses tuiles, ses éléments, ses Aventures, ses jetons et son bonus", "tkP": "Bonus : prenez 1 jeton Inspiration visible, ou le premier de la pioche.", "tkC": "{c}. Cliquez sur le Chapitre où vous le posez.", "any": "Bonus : toutes vos places acceptent maintenant n’importe quelle tuile.", "got3": "Bonus : 3 PV.", "tks": "Les {n} jetons Inspiration"}, "it": {"r": ["Pesca 1 o 2 tessere e piazza anche quelle, pesca 3 tessere e tienine 1, pesca 1 Capitolo, o gira il tuo Scrittore sul lato più forte.", "Pesca 1 tessera e piazza anche quella, pesca 3 tessere e tienine 1, pesca 1 Capitolo, gira il tuo Scrittore sul lato più forte, segna 3 PV, prendi 1 dei 3 segnalini Ispirazione visibili (sostituiscilo subito) o il primo della pila e mettilo su uno dei tuoi Capitoli (al massimo 1 segnalino su ognuno), oppure tutti i tuoi spazi accettano da ora qualsiasi tessera. Un segnalino conta come un’icona attorno al suo Capitolo; non è una tessera."], "chsT": "per ognuno: le sue tessere, i suoi elementi, le sue Avventure, i suoi segnalini e il suo bonus", "tkP": "Bonus: prendi 1 segnalino Ispirazione visibile, o il primo della pila.", "tkC": "{c}. Clicca il Capitolo dove metterlo.", "any": "Bonus: tutti i tuoi spazi accettano ora qualsiasi tessera.", "got3": "Bonus: 3 PV.", "tks": "I {n} segnalini Ispirazione"}}; // version 3: its own bonuses
  const TW = {"en": ["A tile may also wait on your Writer (1 space)", "A tile may also wait on your Writer (1 space, or 2 with some Writers)", "One tile can also wait there, until you place it.", "One tile can also wait there (2 with some Writers), until you place it.", "2 waiting spaces."], "fr": ["Une tuile peut aussi attendre sur votre Écrivain (1 place)", "Une tuile peut aussi attendre sur votre Écrivain (1 place, ou 2 sur certains Écrivains)", "Une tuile peut aussi y attendre, jusqu’à ce que vous la placiez.", "Une tuile peut aussi y attendre (2 sur certains Écrivains), jusqu’à ce que vous la placiez.", "2 places d’attente."], "it": ["Una tessera può anche aspettare sullo Scrittore (1 spazio)", "Una tessera può anche aspettare sullo Scrittore (1 spazio, o 2 su alcuni Scrittori)", "Una tessera può anche aspettare lì, finché non la piazzi.", "Una tessera può anche aspettare lì (2 su alcuni Scrittori), finché non la piazzi.", "2 spazi di attesa."]}; // version 3: some Writers have 2 waiting spaces
  const TX3 = {"en": "At the end, score your Chapters one by one, with all that is around them, then your Writer. If tied, the lowest sum of Chapter numbers wins. A Chapter only looks at the tiles around it. Adventures and your Writer look at your whole book.", "fr": "À la fin, comptez vos Chapitres un par un, avec tout ce qui est autour, puis votre Écrivain. En cas d’égalité, la plus faible somme des numéros de Chapitres gagne. Un Chapitre regarde seulement les tuiles autour de lui. Les Aventures et votre Écrivain regardent tout votre livre.", "it": "Alla fine, contate i vostri Capitoli uno per uno, con tutto ciò che hanno attorno, poi il vostro Scrittore. In caso di parità, vince la somma più bassa dei numeri dei Capitoli. Un Capitolo guarda solo le tessere attorno a lui. Le Avventure e il tuo Scrittore guardano tutto il libro."}; // version 3: the scores of version 1, the bonuses of version 2
  if (VER === 3) Object.entries(TX2).forEach(([l, t]) => { delete t.tA; delete t.chsT; t.ver = t.ver.replace("2", "3"); t.r[0] = null; t.r[4] = TX3[l]; const w = TW[l]; t.r[3] = t.r[3].replace(w[0], w[1]).replace(...TB[l].r); const { r, ...more } = TB[l]; Object.assign(t, more); t.wrsT = t.wrsT.replace(w[2], w[3]); });
  if (B2) Object.entries(TX2).forEach(([l, t]) => { const r = t.r.map((x, i) => x || TXT[l].r[i]); Object.assign(TXT[l], t, { r }); });
  const T = (k, v = {}) => { const s = (TXT[I18N.lang] || TXT.en)[k]; return typeof s === "string" ? s.replace(/\{(\w+)\}/g, (_, q) => v[q]) : s; };
  const $ = (id) => document.getElementById(id), BOTS = ["", "Léa", "Hugo", "Nina"], COLORS = PZ.PLAYERS.map((c) => c[0]), DARK = PZ.PLAYERS.map((c) => c[1]), CARDS = document.body.dataset.page === "cards", SAVE = `ouat-simple-game-23-4tags${B2 ? `-v${VER}` : ""}`, FAST = window.OUATFAST || /[?&]fast\b/.test(location.search), PDF = `https://stfrantic82.github.io/OnceUponATime/pnp/once-upon-a-time-${VER === 3 ? "" : `v${VER}-`}print-and-play-fr.pdf`;
  let E, g = null, ask = null, view = 0, busy = "", log = [], over = null, run = 0, players = 2, prev = {}, pn = 0;
  let ME = 0, SEATS = null, NET = null, stepN = 0, base = "", incoming = null, wake = null, shownLive = false, turn = false, tuto = null;
  const me = () => g.P[ME], who = (id) => (id === ME ? T("you") : SEATS ? SEATS[id].name : BOTS[id]), wait = (ms) => new Promise((ok) => setTimeout(ok, FAST ? 0 : ms));
  class Again extends Error {} // undo my last move
  // Solo: my steps already played, {base: the table before the step, past: the moves of the turn}, so that "undo" also goes back beyond the turn (Matthieu, 28/12)
  let hist = [], resume = null, moves = null; const solo = () => !NET && !tuto;
  class Stop extends Error {} // this step is no longer mine, or another game has started
  // a: {prompt, hint, opts: {key: value}, btns: [[value, label]], tray, hand, undo}
  const pick = (a) => { view = ME; busy = ""; return new Promise((ok, ko) => { ask = { opts: {}, btns: [], tray: [], ...a, ok, ko }; if (tuto) guide(); draw(); }); };
  const answer = (v) => { const a = ask; if (!a) return; ask = null; hide(); if (tuto) tuto.i += 1; a.ok(v); };

  // ---------- the game ----------
  // A list of steps: each player chooses a Writer, then in each round a Chapter, then plays a turn. After each step the table is
  // saved (solo) or sent to the others (online), as in play.js: a step is played by the browser of its player, a bot by the host.
  const isBot = (id) => (SEATS ? SEATS[id].kind === "bot" : id !== ME);
  const actor = () => (g.phase === "over" ? -1 : g.phase === "chapter" ? E.order(g)[g.k].id : g.played[g.k].id);
  const mineToPlay = (id) => (id < 0 ? false : NET ? (isBot(id) ? NET.host : id === ME) : true);
  function advance() {
    g.k += 1; if (g.k < E.N) { g.now = g.phase === "turn" ? g.k : -1; return; }
    g.k = 0; if (g.phase === "chapter") { E.sortPlayed(g); g.phase = "turn"; g.now = 0; return; }
    if (g.phase === "turn") E.endRound(g);
    g.now = -1; if (g.round >= rounds()) g.phase = "over"; else { E.startRound(g); if (tuto) tutoLots(); g.phase = "chapter"; }
  }
  const saved = () => { try { const s = JSON.parse(localStorage.getItem(SAVE)); return s && s.g.N > 4 ? null : s; } catch (e) { return null; } }, forget = () => { try { localStorage.removeItem(SAVE); } catch (e) { /* nothing kept */ } };
  const pack = () => JSON.stringify({ n: stepN, seed: E.seed(), g, log: log.slice(0, 16) });
  function commit() { stepN += 1; base = pack(); shownLive = false; if (NET) NET.publish(base); else if (!tuto) try { localStorage.setItem(SAVE, base); } catch (e) { /* not kept */ } }
  function take(raw) { const t = JSON.parse(raw); base = raw; stepN = t.n; g = t.g; log = t.log || []; shownLive = false; if (!E || E.N !== g.N) E = OUATENGINE.makeEngine(g.N, {}, t.seed); E.setSeed(t.seed); }
  function poke() { if (wake) { const w = wake; wake = null; w(); } if (ask && NET && (incoming || !mineToPlay(actor()))) { const a = ask; ask = null; hide(); a.ko(new Stop("remote")); } }
  async function step(id, alive) {
    const p = g.P[id], bot = isBot(id);
    if (bot) busy = T("think", { n: who(id) });
    if (g.phase === "chapter") {
      if (bot) { draw(); await wait(500); alive(); E.play(g, p, tuto ? OUATTUTO.bot[g.round - 1] : E.botChapter(g, p)); return; }
      const o = E.chapterOptions(g, p);
      moves = null; E.play(g, p, await pick({ prompt: T("ch"), undo: solo() && hist.length > 0, hint: T("chH", { l: g.played.map((z) => z.v).join(", ") || T("none") }), hand: true, opts: Object.fromEntries(o.map((q) => [`hand:${q}`, q])) })); return;
    }
    const lines = [];
    if (bot) { draw(); await wait(900); alive(); const all = g.lots; if (tuto) g.lots = [all[OUATTUTO.botLot[g.round - 1]]]; E.botTurn(g, g.k, lines); if (tuto) g.lots = all.map((l, i) => (i === OUATTUTO.botLot[g.round - 1] ? null : l)); } else { turn = true; await myTurn(g.k, lines); turn = false; }
    log.unshift({ id, v: g.played[g.k].v, l: lines.map(([a, c]) => (a === "put" ? c.n : `!${c.n}`)) }); if (bot) { draw(); await wait(500); alive(); }
  }
  async function loop() {
    const mine = (run += 1), alive = () => { if (mine !== run) throw new Stop("stopped"); if (NET && incoming) throw new Stop("remote"); };
    over = null; turn = false; view = ME; busy = "";
    while (g.phase !== "over") {
      if (incoming) { const raw = incoming; incoming = null; take(raw); draw(); if (g.phase !== "over") await wait(700); if (mine !== run) return; continue; }
      if (shownLive) take(base);
      const id = actor();
      if (!mineToPlay(id)) { busy = T("think", { n: who(id) }); draw(); await new Promise((ok) => { wake = ok; }); if (mine !== run) return; continue; }
      const b0 = base; try { await step(id, alive); alive(); if (solo() && !isBot(id)) hist.push({ base: b0, past: moves }); busy = ""; advance(); commit(); draw(); if (g.phase === "turn" && !g.k) await wait(600); } catch (e) {
        turn = false; if (e instanceof Again && mine === run && hist.length) { const h = hist.pop(); take(h.base); resume = h.past; continue; }
        if (!(e instanceof Stop)) { console.error(e); throw e; }
        if (e.message === "stopped" || mine !== run) return; take(base);
      }
      if (mine !== run) return;
    }
    if (!NET && !tuto) forget();
    busy = ""; over = g.P.map((p) => ({ id: p.id, m: E.profile(p), sum: E.sumCh(p), ...E.score(p) }));
    if (!tuto) OUATSTATS.add(E, g, over, { me: ME, online: Boolean(NET), names: g.P.map((p) => (SEATS ? SEATS[p.id].name : p.id ? BOTS[p.id] : "")), bots: g.P.map((p) => isBot(p.id)) });
    draw(); finalScore();
  }
  // Tiles may wait on the Writer (book 0) and leave it on any later turn. sel: the tile being placed, from the group (number) or from the Writer ("r0")
  async function myTurn(k, lines) {
    E.startTurn(g, k);
    let tri = null, tok = null; // versions 2 and 3: the 3 tiles of a bonus, 1 to keep; version 3: 1 to take a token, then this token, to put on a Chapter
    let lot = null, sel = 0, only = "", news = "", again = Boolean(resume && resume.length); const past = resume || []; resume = null; moves = past; // before each move (take a group, place, discard): "undo" goes back by a single one (Matthieu)
    const move = () => past.push(JSON.stringify({ g, lot, tri, tok, only, lines, seed: E.seed() }));
    for (;;) {
      try {
        if (again) { again = false; throw new Again(); } // back from the next step: the turn as it was before its end
        const back = past.length > 0 || (solo() && hist.length > 0);
        if (!lot) {
          const L = g.lots.map((l, i) => [i, l]).filter((x) => x[1]); let i = L[0][0]; only = L.length < 2 ? T("last") : "";
          if (L.length > 1) { i = await pick({ prompt: T("lot"), undo: back, opts: Object.fromEntries(L.map(([q]) => [`lot:${q}`, q])) }); move(); }
          E.pick(g, ME, i); lot = g.lots[i]; g.lots[i] = null; sel = 0;
        }
        const undo = past.length > 0 || back;
        if (tri) { const r = await pick({ prompt: T("keep"), tray: tri, sel: -1, undo, opts: Object.fromEntries(tri.map((_, j) => [`tray:${j}`, { keep: j }])) }); move(); lot.push(tri[r.keep]); g.dis.push(...tri.filter((_, j) => j !== r.keep)); tri = null; news = ""; sel = lot.length - 1; continue; }
        if (tok === 1) { const r = await pick({ prompt: T("tkP"), tray: [...g.tk, ...(g.tkd.length ? [PZ.BACK] : [])], sel: -1, undo, opts: { ...Object.fromEntries(g.tk.map((_, j) => [`tray:${j}`, { keep: j }])), ...(g.tkd.length ? { [`tray:${g.tk.length}`]: { keep: -1 } } : {}) } }); move(); tok = E.takeToken(g, r.keep); continue; }
        if (tok) { const r = await pick({ prompt: T("tkC", { c: PZ.tkName(tok) }), tray: [tok], sel: 0, undo, opts: Object.fromEntries(me().ch.map((h, i) => [`c:${i}`, { at: i }]).filter(([, r]) => E.noToken(me().ch[r.at]))) }); move(); E.addToken(me(), tok, r.at); tok = null; continue; }
        const spots = (c, held) => E.slots(me(), c).filter(([a]) => a || !held), W = me().ch[0].sl, out = W.map((s, j) => [j, s.c]).filter(([, c]) => c && spots(c, true).length);
        if (!lot.length && !out.length) { await pick({ prompt: T("ended"), hint: news, undo, btns: [["end", T("end")]] }); move(); return; }
        if (!lot.length && typeof sel === "number") {
          const r = await pick({ prompt: T("more"), hint: news, undo, btns: [["end", T("end")]], opts: Object.fromEntries(out.map(([j]) => [`w:${j}`, `r${j}`])) }); if (r === "end") { move(); return; } sel = r; continue;
        }
        const held = typeof sel === "string", c = held ? W[+sel[1]].c : lot[sel], free = spots(c, held);
        if (!held && !free.length) {
          const o = lot.findIndex((q) => spots(q).length); if (o >= 0) { sel = o; continue; }
          if (!out.length) { await pick({ prompt: T("lost", { c: PZ.name(c.n) }), hint: news, tray: lot, btns: [[1, T("ok")]], undo }); move(); lines.push(["lost", c]); g.dis.push(c); lot = lot.filter((q) => q !== c); sel = 0; continue; }
        }
        const opts = Object.fromEntries(free.map(([a, b]) => [`s:${a}:${b}`, { at: [a, b] }]));
        lot.forEach((_, j) => { if (held || j !== sel) opts[`tray:${j}`] = { sel: j }; }); out.forEach(([j]) => { if (sel !== `r${j}`) opts[`w:${j}`] = { sel: `r${j}` }; });
        const r = await pick({ prompt: free.length ? T("place", { c: PZ.name(c.n) }) : T("full", { c: PZ.name(c.n) }), hint: news || only || (out.length && !held ? T("moreH") : ""), tray: lot, sel, undo, opts, btns: [...(held && !lot.length ? [["end", T("end")]] : []), ["drop", T("drop"), true]] });
        if (r === "end") { move(); return; }
        if (r.sel !== undefined) { sel = r.sel; continue; }
        move(); news = ""; if (held) W[+sel[1]].c = null; else lot = lot.filter((q) => q !== c);
        if (r === "drop") { g.dis.push(c); lines.push(["lost", c]); } else {
          E.put(me(), c, r.at, r.at[0] ? lines : null); const d = E.drawFor(g, me(), r.at);
          if (d) { lot.push(d); news = T("drew", { c: PZ.name(d.n) }); } // undone, it goes back on top of the bag: the same one comes again
          const v = E.drawCh(me(), r.at); if (v) { news = T("drewV", { v }); }
          const w = E.bonusOf(me(), r.at); // version 2: this Chapter is complete
          if (w === "t" || w === "2") { const l = Array.from({ length: w === "2" ? 2 : 1 }, () => E.draw1(g)).filter(Boolean); lot.push(...l); news = T("drew", { c: l.map((q) => PZ.name(q.n)).join(", ") }); }
          if (w === "T") { tri = E.draw3(g); if (tri.length < 2) { lot.push(...tri); tri = null; } }
          if (w === "V") { const q = E.gainCh(me()); if (q) news = T("drewV", { v: q }); } if (w === "W") news = T("flipped"); if (w === "P") news = T("got3"); if (w === "K") { E.anyTile(me()); news = T("any"); } if (w === "B" && (g.tk || []).length && me().ch.some(E.noToken)) tok = 1;
        }
        sel = 0;
      } catch (e) {
        if (!(e instanceof Again) || !past.length) throw e;
        const b = JSON.parse(past.pop()); g = b.g; E.setSeed(b.seed); lot = b.lot; tri = b.tri || null; tok = b.tok || null; only = b.only; sel = 0; news = ""; lines.splice(0, lines.length, ...b.lines);
      }
    }
  }
  function deal(n, seed) { E = OUATENGINE.makeEngine(n, {}, seed || (Math.random() * 2 ** 31) | 0); g = E.newGame(); E.startRound(g); g.phase = "chapter"; g.k = 0; g.now = -1; g.gid = Math.random().toString(36).slice(2, 10); log = []; }
  function start(n, old) { // n: number of players, or "tuto"
    NET = null; SEATS = null; ME = 0; incoming = null; stepN = 0; hist = []; resume = null; tuto = n === "tuto" ? { i: 0 } : null;
    if (old) take(JSON.stringify(old)); else if (tuto) tutoDeal(); else deal(n);
    base = pack(); loop();
  }

  // ---------- online ----------
  let lobby = null, netMsg = "", copied = false, liveAt = 0, liveT = 0;
  function goOnline(what) { // {create, name, n} or {code, name}
    netMsg = T("connecting"); g = null; ask = null; lobby = null; tuto = null;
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
  function sendLive() { // the others see the turn as it goes
    if (!NET || !turn || !ask) return;
    clearTimeout(liveT); const send = () => { liveAt = Date.now(); if (NET && turn) NET.live(JSON.stringify({ n: stepN, g })); };
    if (Date.now() - liveAt > 600) send(); else liveT = setTimeout(send, 600);
  }

  // ---------- tutorial: a game fixed in advance (tutorial.js), with a single thing to click at each step ----------
  const TT = () => OUATTUTO.text[I18N.lang] || OUATTUTO.text.en, rounds = () => (tuto ? OUATTUTO.rounds : E.RN);
  function tutoDeal() {
    deal(OUATTUTO.players); g.first = 0;
    g.P.forEach((p, i) => { const h = OUATTUTO.hands[i], all = [...p.hand, ...p.deck]; E.setWriter(p, OUATTUTO.writers[i]); p.hand = h.slice(); p.deck = all.filter((v) => !h.includes(v)); });
    if (OUATTUTO.tokens) { const l = [...g.tk, ...g.tkd]; g.tk = OUATTUTO.tokens.map((n) => l.splice(l.findIndex((c) => c.n === n), 1)[0]); g.tkd = l; }
    tutoLots(); // the first round has started in deal()
  }
  function tutoLots() { // the groups of this round, with their tiles taken from the bag
    g.lots.forEach((l) => g.bag.push(...l)); g.lots = OUATTUTO.lots[g.round - 1].map((l) => l.map((n) => g.bag.splice(g.bag.findIndex((c) => c.n === n), 1)[0]));
    (OUATTUTO.draws[g.round] || []).forEach((n) => g.bag.push(g.bag.splice(g.bag.findIndex((c) => c.n === n), 1)[0]));
  }
  const tutoStep = () => (tuto && OUATTUTO.steps[tuto.i]) || [];
  function guide() { // only the thing of this step can be clicked
    if (!ask.full) { ask.full = ask.opts; ask.all = ask.btns; }
    const k = tutoStep()[1] || ""; ask.opts = k in ask.full ? { [k]: ask.full[k] } : {}; ask.btns = ask.all.filter((b) => `btn:${b[0]}` === k); ask.undo = false; ask.hint = ask.prompt = "";
    if (k && !Object.keys(ask.opts).length && !ask.btns.length) console.error("tutorial", tuto.i, k);
  }
  function coach() {
    const [n, key] = tutoStep(); if (!n || !ask) return "";
    const v = { full: E.FULL, e8: E.CH[8][2], e10: E.CH[10][2], e5: E.CH[OUATTUTO.main][2], adv1: E.adv.Q_C.v[0], adv: V2 ? E.adv.Q_C.v : E.adv.Q_C.v[1], wr1: E.WR.Andersen[1], wr2: E.WR.Andersen[2], leg: OUATENGINE.legVP(ex(OUATTUTO.leg)) }, [h, p] = TT()[n];
    return `<div class="coach" role="status"><div><b>${esc(h)}</b><p>${esc(p.replace(/\{(\w+)\}/g, (_, q) => v[q]))}</p></div><div class="b-btns">${key ? "" : `<button type="button" class="main" data-coach="next">${TT().ok}</button>`}<button type="button" class="quiet" data-coach="quit">${TT().quit}</button></div></div>`;
  }

  // ---------- drawing ----------
  const live = (k) => (ask && k in ask.opts ? ` data-key="${k}"` : ""), can = (k) => (ask && k in ask.opts ? "can" : "");
  const pv = (html, text) => { const id = `p${(pn += 1)}`; prev[id] = html + esc(text); return ` data-prev="${id}"`; };
  // a Chapter or a Writer enlarged: what it scores, then its bonus once complete (Matthieu, 30/12), or the other side of the Writer
  const pvC = (v, color) => { const d = PZ.drawText(v).trim(); return pv(`${PZ.chapter(v, color)}<p>${esc(PZ.chapterText(v))}</p>${d ? `<p class="pv-b">${esc(d)}</p>` : B2 ? `<p class="pv-b">${esc(PZ.L2().no)}</p>` : ""}`, ""); };
  const pvW = (n, flip) => pv(`${PZ.writer(n, flip)}<p>${esc(PZ.goalText(n, flip))}.${OUATENGINE.WR[n][3] ? ` ${(TW[I18N.lang] || TW.en)[4]}` : ""}</p>${B2 && !flip ? `<p class="pv-b">${esc(PZ.L2().turn)} ${esc(PZ.goalText(n, true))}.</p>` : ""}`, "");
  const tl = (c, k = "", pts = "", cls = "") => `<button type="button" class="tl ${can(k)} ${cls}"${live(k)}${pv(PZ.tile(c), PZ.about(c))} aria-label="${esc(PZ.about(c))}">${PZ.tile(c)}${pts}</button>`;
  // in the cell of a Chapter: its points for now (no list of the icons around it: Matthieu, since each Chapter counts a single element)
  const recap = (h, p) => (h.sl.some((q) => q.c) ? `<span class="rcp">${E.blockScore(h, p)}${resourceIcon("vp", "VP")}</span>` : "");
  function block(p, h, i) {
    const pos = h.v ? PZ.spaces(h.v) : ["bottom", "right"];
    const cells = h.sl.map((s, j) => { const k = p.id !== ME ? "" : s.c ? `w:${j}` : `s:${i}:${j}`, v = s.c && h.v ? E.tileScore(s.c, h, p) : 0, on = !h.v && s.c && ask && ask.sel === `r${j}`; return `<div class="b-${pos[j]}">${s.c ? `<button type="button" class="tl ${h.v ? "" : `held ${can(k)} ${on ? "sel" : ""}`}"${h.v ? "" : live(k)}${pv(PZ.tile(s.c), PZ.about(s.c))} aria-label="${esc(PZ.about(s.c))}">${PZ.mini(s.c)}${h.v && s.c.t === "A" ? `<span class="pts">${v}</span>` : ""}</button>` : `<button type="button" class="hole ${can(k)}"${live(k)}>${h.v ? PZ.need(s.t) + PZ.draws(s.d) : PZ.waits()}</button>`}</div>`; }).join("");
    return `<div class="block">${cells}<div${p.id === ME && h.v ? live(`c:${i}`) : ""} class="b-mid ${p.id === ME && h.v ? can(`c:${i}`) : ""} ${h.v ? "k-ch" : ""} ${h.v ? E.goalState(h) : ""}"${h.v ? pvC(h.v, COLORS[p.id]) : pvW(p.pre, E.flipped(p))}>${h.v ? PZ.chapter(h.v, COLORS[p.id], recap(h, p)) : PZ.writer(p.pre, E.flipped(p))}${h.tk ? `<span class="tks">${h.tk.map((c) => `<span title="${esc(PZ.tkName(c))}">${PZ.token(c)}</span>`).join("")}</span>` : ""}</div></div>`;
  }
  // under the name of the player whose book is shown: how many of each tag, side and type of tile in the whole book (Matthieu); a waiting tile does not count
  function totals(p) {
    const b = E.book(p), L = PZ.L(), one = ([ic, n, l]) => `<span class="${n ? "" : "zero"}" title="${n} ${esc(l)}">${ic}<b>${n}</b></span>`;
    return `<span class="holds"><span>${["R", "C", "F", "M"].map((x) => one([PZ.tagIcon(x), b.g[x], L.tags[x]])).join("")}</span><span>${["G", "B"].map((x) => one([resourceIcon(x === "G" ? "Good" : "Bad", ""), b.s[x], L[x]])).join("")}${["C", "L", "O", "A"].map((x, i) => one([PZ.slot(x), b.t[x], T("kinds")[i]])).join("")}</span></span>`;
  }
  const chip = (p) => { const z = g.played.find((q) => q.id === p.id), now = g.now >= 0 && g.played[g.now] && g.played[g.now].id === p.id; return `<button type="button" class="chip ${view === p.id ? "on" : ""} ${now ? "now" : ""}" data-view="${p.id}" style="--c:${DARK[p.id]}"><b>${esc(who(p.id))}</b>${SEATS && isBot(p.id) ? `<small>${T("bot")}</small>` : ""}${z ? `<span class="od">${z.v}</span>` : ""}${p.id === g.first ? `<span class="one" title="${T("first")}" role="img" aria-label="${T("first")}">${PZ.first()}</span>` : ""}<span class="sc">${E.score(p).total}${resourceIcon("vp", "VP")}</span>${view === p.id ? totals(p) : ""}</button>${NET && NET.host && SEATS[p.id].uid && isBot(p.id) ? `<button type="button" class="backin" data-back="${p.id}">${T("backin", { n: esc(who(p.id)) })}</button>` : ""}`; };
  const logHtml = (e) => `<p><b style="color:${DARK[e.id]}">${esc(who(e.id))}</b> <span class="lg-ch">${e.v}</span> ${T("took", { l: e.l.map((n) => (n[0] === "!" ? `<s>${esc(PZ.name(n.slice(1)))}</s>` : esc(PZ.name(n)))).join(", ") })}</p>`;
  function draw() {
    I18N.apply(); prev = {}; document.title = CARDS ? `Once Upon a Time · ${T("title")}` : "Once Upon a Time";
    $("plBack").textContent = `⌂ ${T("back")}`; $("plRules").textContent = T("rules"); $("plNew").textContent = T(NET ? "leave" : "fresh"); $("plNew").hidden = $("plRules").hidden = !g; $("plRound").textContent = g && g.round ? T("round", { n: g.round, t: rounds() }) : "";
    $("chips").innerHTML = ""; document.body.classList.remove("tabled"); $("bar").hidden = true;
    if (CARDS) { $("play").innerHTML = cards(); return; }
    if (!g) { $("play").innerHTML = home(); return; }
    document.body.classList.add("tabled"); $("chips").innerHTML = g.P.map(chip).join(""); const p = g.P[view];
    $("play").innerHTML = `${over ? "" : `<section><h2>${T("groups")} <small>· ${T("left", { n: g.bag.length })}</small></h2>${g.tk && g.tk.length ? `<div class="supply" title="${esc(T("tks", { n: OUATENGINE.TOKENS.length }))}">${g.tk.map((c) => `<span${pv(PZ.token(c), PZ.tkName(c))}>${PZ.token(c)}</span>`).join("")}${g.tkd.length ? `<span class="pile">${PZ.token(PZ.BACK)}<small>${g.tkd.length}</small></span>` : ""}</div>` : ""}<div class="lots">${g.lots.map((l, i) => (l ? `<div class="lot ${can(`lot:${i}`)}"${live(`lot:${i}`)}>${l.map((c) => tl(c)).join("")}</div>` : "")).join("")}</div></section>`}
      <section class="book"><h2>${view !== ME ? T("bookOf", { n: who(view) }) : T("book")}</h2><div class="blocks">${p.ch.map((h, i) => block(p, h, i)).join("")}</div></section>
      <section class="journal"><h2>${T("log")}</h2>${log.slice(0, 10).map(logHtml).join("")}<p class="tip">${T("zoom")}</p></section>`;
    bar(); sendLive();
  }
  function bar() {
    barBody(); const c = coach(); document.body.classList.toggle("tuto", Boolean(tuto && !over)); if (!c) return; $("bar").insertAdjacentHTML("afterbegin", c);
    requestAnimationFrame(() => { // the thing to click must be on the screen
      const el = document.querySelector("#play [data-key]"); if (!el) return;
      const r = el.getBoundingClientRect(), low = innerWidth < 800 ? $("bar").getBoundingClientRect().top : innerHeight; if (r.top < 70 || r.bottom > low - 10) window.scrollBy({ top: r.top - Math.max(70, (low - r.height) / 2), behavior: "instant" });
    });
  }
  // my Chapters in hand, always there to be read (Matthieu, 28/12)
  function barBody() { barMain(); const h = me().hand.slice().sort((a, b) => a - b); if (!over && !tuto && !(ask && ask.hand) && h.length) $("bar").insertAdjacentHTML("beforeend", `<div class="b-mine"><small>${T("mine")}</small><div>${h.map((v) => `<button type="button" class="hc"${pvC(v, COLORS[ME])}>${PZ.chapter(v, COLORS[ME])}</button>`).join("")}</div></div>`); }
  function barMain() {
    const el = $("bar"); el.hidden = false;
    if (over) { el.innerHTML = `<div class="b-txt"><p>${winText()}</p></div><div class="b-btns"><button type="button" data-act="score">${T("final")}</button><button type="button" class="main" data-act="new">${T("again")}</button></div>`; return; }
    if (!ask) {
      const id = NET && NET.host ? actor() : -1, away = id >= 0 && id !== ME && !isBot(id);
      el.innerHTML = `<div class="b-txt"><p>${esc(busy || "…")}</p>${log[0] ? logHtml(log[0]) : ""}</div>${away ? `<div class="b-btns"><button type="button" data-act="away">${T("away", { n: esc(who(id)) })}</button></div>` : ""}`; return;
    }
    const hand = me().hand.slice().sort((a, b) => a - b).map((v) => `<button type="button" class="hc ${can(`hand:${v}`)} ${ask.hand && !can(`hand:${v}`) ? "off" : ""}"${live(`hand:${v}`)}${pvC(v, COLORS[ME])}>${PZ.chapter(v, COLORS[ME])}</button>`).join("");
    el.innerHTML = `${ask.tray.length ? `<div class="b-tray">${ask.tray.map((c, i) => tl(c, `tray:${i}`, "", ask.sel === i ? "sel" : "wait")).join("")}</div>` : ""}<div class="b-txt"><p>${esc(ask.prompt)}</p>${ask.hint ? `<small>${esc(ask.hint)}</small>` : ""}</div>${ask.hand ? `<div class="b-hand">${hand}</div>` : ""}<div class="b-btns">${ask.btns.map(([, l, plain], i) => `<button type="button" class="${plain ? "" : "main"}" data-btn="${i}">${l}</button>`).join("")}${ask.undo ? `<button type="button" data-act="undo">↶ ${T("undo")}</button>` : ""}</div>`;
  }
  const rank = () => over.slice().sort((a, b) => b.total - a.total || a.sum - b.sum);
  function winText() { const r = rank(), top = r.filter((o) => o.total === r[0].total && o.sum === r[0].sum); return top.length > 1 ? T("tie") : top[0].id !== ME ? T("win", { n: who(top[0].id) }) : T("me"); }
  function finalScore() {
    // as on the score pad: characters, Chapters, Adventures, then the Writer with its goal
    const r = rank(), line = (head, f, c = "") => `<tr class="${c}"><th>${head}</th>${r.map((o) => `<td>${f(o)}</td>`).join("")}</tr>`;
    show(`<h2>${winText()}</h2><table class="final"><tr><th></th>${r.map((o) => `<th style="color:${DARK[o.id]}">${esc(who(o.id))}</th>`).join("")}</tr>${Array.from({ length: r[0].blocks.length - 1 }, (_, i) => `<tr>${i ? "" : `<th rowspan="${r[0].blocks.length - 1}">${T("chs")}<small class="goal">${T("chsT")}</small></th>`}${r.map((o) => { const h = g.P[o.id].ch[i + 1]; return `<td>${h && h.v ? `<span class="fin-ch" style="--c:${DARK[o.id]}">${h.v}</span>${o.blocks[i + 1] - (E.goalState(h) ? E.FULL : 0)}` : ""}</td>`; }).join("")}</tr>`).join("")}${B2 ? "" : line(`${T("chsF")} <small class="goal">${T("chsE", { n: E.FULL })}</small>`, (o) => o.m.vF)}${line(`${T("writer")}`, (o) => `${o.writer} <small class="goal">${esc(PZ.goalText(g.P[o.id].pre, E.flipped(g.P[o.id])))}</small>`)}${line(T("total"), (o) => o.total, "tot")}${r[1].total === r[0].total ? line(`${T("sumT")} <small class="goal">${T("sumI")}</small>`, (o) => (o.total === r[0].total ? o.sum : "")) : ""}</table>${tuto ? `<div class="coach"><div><b>${esc(TT().final[0])}</b><p>${esc(TT().final[1])}</p></div></div>` : ""}<div class="b-btns"><button type="button" data-act="close">${T("see")}</button><button type="button" class="main" data-act="new">${T("again")}</button></div>`);
  }
  // ---------- home, rules, list of the tiles ----------
  const ex = (n) => PZ.list().find((c) => c.n === n);
  const types = () => `<div class="pz-types">${[["C", "Pirate"], ["L", "Belle"], ["O", "Pantoufle"], ["A", "Q_C"]].map(([t, n]) => `<div>${PZ.tile(ex(n))}<b class="t">${esc(PZ.L()[t])}</b><p>${T(`t${t}`)}</p></div>`).join("")}</div>`;
  const how = () => `<ol>${T("r").map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;
  const myName = () => { try { return localStorage.getItem("ouat-name") || ""; } catch (e) { return ""; } }, setName = (n) => { try { localStorage.setItem("ouat-name", n); } catch (e) { /* not remembered */ } };
  const urlRoom = () => (location.search.match(/[?&]room=([A-Za-z0-9]+)/) || [])[1] || "", SITE = "https://stfrantic82.github.io/OnceUponATime/";
  function home() {
    if (lobby) {
      const l = lobby, total = Math.max(l.members.length, l.n);
      return `<section class="home"><h1>${T("roomT")}</h1><p class="code">${esc(l.code)}</p><p>${T("roomShare")}</p><div class="share"><input id="shareLink" readonly value="${esc(l.link)}" aria-label="${T("roomLink")}"><button type="button" data-act="copy">${T(copied ? "copied" : "copy")}</button></div>
        <ul class="members">${l.members.map((m) => `<li>${esc(m.name)}${m.host ? ` <small>${T("hostTag")}</small>` : ""}${m.me ? ` <small>${T("you")}</small>` : ""}</li>`).join("")}${Array.from({ length: total - l.members.length }, () => `<li class="free">${T("freeSeat")}</li>`).join("")}</ul>
        <div class="b-btns">${l.host ? `<button type="button" class="main" data-act="launch">${T("start")}</button>` : `<p>${T("waitHost")}</p>`}<button type="button" class="quiet" data-act="leave">${T("leave")}</button></div></section>`;
    }
    if (netMsg && NET) return `<section class="home"><p>${esc(netMsg)}</p></section>`;
    const s = saved(), code = urlRoom(), err = netMsg ? `<p class="err" role="alert">${esc(netMsg)} ${location.href.startsWith(SITE) ? "" : `<a href="${SITE}" target="_blank" rel="noopener">${T("openSite")}</a>`}</p>` : "";
    if (code || err) return `<section class="home"><h1>${T("online")}</h1>${err}<label>${T("name")}<input id="nm" maxlength="16" value="${esc(myName())}"></label><label>${T("code")}<input id="cd" maxlength="5" autocapitalize="characters" autocomplete="off" value="${esc(code.toUpperCase())}"></label><div class="b-btns"><button type="button" class="main" data-act="join">${T("join")}</button></div></section>`;
    const old = s && s.g;
    return `<section class="home"><h1>${T("solo")}</h1><p>${T("players")}</p><div class="seg">${[2, 3, 4].map((n) => `<button type="button" data-n="${n}" aria-pressed="${n === players}">${n}</button>`).join("")}</div><div class="b-btns">${old ? `<button type="button" class="main" data-act="resume">${T("resume")}</button>` : ""}<button type="button" class="${old ? "" : "main"}" data-act="start">${T("start")}</button><button type="button" class="quiet" data-act="tuto">${T("tuto")}</button><button type="button" class="quiet" data-act="rules">${T("rules")}</button></div></section>`;
  }
  function reset() {
    const was = NET, t = tuto; run += 1; turn = false; ask = null; over = null; if ($("dlg").open) $("dlg").close();
    if (was) was.leave(); if (was || t) { location.href = "index.html"; return; }
    g = null; forget(); draw();
  }
  function cards() {
    const l = PZ.list(), n = l.reduce((a, c) => a + c.k, 0);
    return `<div class="pz-home"><h1>${T("title")}${VER === 3 ? "" : ` <span class="v2-badge">Version ${VER}</span>`}</h1>
      <h2>${T("types")}</h2>${types()}<h2 id="rules">${T("h")}</h2>${how()}<p><a href="${PDF.replace("print-and-play-fr", `rules-${TXT[I18N.lang] ? I18N.lang : "en"}`)}" target="_blank" rel="noopener" style="color:#ffe7a8">${T("rpdf")}</a> · <a href="${PDF}" target="_blank" rel="noopener" style="color:#ffe7a8">${T("pdf")}</a></p>
      <h2>${T("tags5")}</h2><p>${T("tags5T")}</p>${PZ.tagKey()}<h2 id="tiles">${T("chs")}</h2><div class="pz-list">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => `<div tabindex="0"${pvC(v)}>${PZ.chapter(v)}</div>`).join("")}</div><h2>${T("wrs")}</h2><p>${T("wrsT")}</p><div class="pz-list">${Object.keys(OUATENGINE.WR).map((w) => (B2 ? [false, true] : [false]).map((f) => `<div tabindex="0"${pvW(w, f)}>${PZ.writer(w, f)}</div>`).join("")).join("")}</div>${OUATENGINE.TOKENS.length ? `<h2>${T("tks", { n: OUATENGINE.TOKENS.length })}</h2><div class="pz-list">${OUATENGINE.TOKENS.map((c) => `<div title="${esc(PZ.tkName(c))}">${PZ.token(c)}</div>`).join("")}</div>` : ""}
      <h2>${T("list", { n })}</h2>${["C", "L", "O", "A"].map((t, i) => { const q = l.filter((c) => c.t === t); return `<section class="pz-kind k-${t}"><h3>${T("kinds")[i]} <small>${q.reduce((a, c) => a + c.k, 0)}</small></h3><div class="pz-list">${q.map((c) => `<div tabindex="0"${pv(PZ.tile(c), PZ.about(c))} aria-label="${esc(PZ.about(c))}">${PZ.tile(c)}${c.k > 1 ? `<span class="cp">×${c.k}</span>` : ""}</div>`).join("")}</div></section>`; }).join("")}</div>`;
  }
  function show(html) { $("dlg").innerHTML = html; if (!$("dlg").open) $("dlg").showModal(); }
  const hide = () => { $("pzPrev").hidden = true; };
  function peek(el) { const b = $("pzPrev"); if (!el || !prev[el.dataset.prev]) return hide(); b.innerHTML = prev[el.dataset.prev]; b.hidden = false; const r = el.getBoundingClientRect(), w = b.offsetWidth, h = b.offsetHeight; b.style.left = `${Math.max(8, r.right + 12 + w < innerWidth ? r.right + 12 : r.left - w - 12)}px`; b.style.top = `${Math.max(8, Math.min(innerHeight - h - 8, r.top + r.height / 2 - h / 2))}px`; }
  document.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") peek(e.target.closest ? e.target.closest("[data-prev]") : null); });
  let hold = 0, held = false; document.addEventListener("click", (e) => { if (held) { held = false; e.stopPropagation(); e.preventDefault(); } }, true); // a long press only reads: it does not play the Chapter or the tile
  document.addEventListener("pointerdown", (e) => { const el = e.target.closest("[data-prev]"); held = false; if (e.pointerType !== "mouse" && el) hold = setTimeout(() => { held = true; peek(el); }, 380); }); ["pointerup", "pointercancel"].forEach((k) => document.addEventListener(k, () => { clearTimeout(hold); if (hold) setTimeout(hide, 900); hold = 0; }));
  document.addEventListener("click", (e) => {
    const k = e.target.closest("[data-key]"), b = e.target.closest("button, a");
    if (k && ask) { answer(ask.opts[k.dataset.key]); return; }
    if (!b) return; const d = b.dataset;
    if (d.n) { players = +d.n; draw(); } if (d.view) { view = +d.view; draw(); } if (d.btn && ask) answer(ask.btns[d.btn][0]);
    if (d.act === "start") start(players); if (d.act === "tuto") start("tuto"); if (d.act === "resume") { const s = saved(); if (s) start(s.g.N, s); else draw(); }
    if (d.coach) { if (d.coach === "quit") { location.href = "index.html"; return; } tuto.i += 1; if (ask) guide(); draw(); }
    if (d.back) { SEATS = SEATS.map((q, i) => (i === +d.back ? { ...q, kind: "human" } : q)); NET.setSeats(SEATS); poke(); if (!ask) draw(); }
    if (d.act === "away") { const id = actor(); SEATS = SEATS.map((q, i) => (i === id ? { ...q, kind: "bot" } : q)); NET.setSeats(SEATS); poke(); }
    if (d.act === "launch") NET.launch(); if (d.act === "leave") { NET.leave(); location.href = "index.html"; }
    if (d.act === "copy") { const i = $("shareLink"); i.select(); (navigator.clipboard ? navigator.clipboard.writeText(i.value) : Promise.reject()).catch(() => {}); copied = true; draw(); setTimeout(() => { copied = false; if (lobby && !g) draw(); }, 1600); }
    if (d.act === "join") { const nm = $("nm").value.trim(), cd = $("cd").value.trim(); if (!nm) { $("nm").focus(); return; } setName(nm); goOnline({ code: cd, name: nm }); } if (d.act === "close") $("dlg").close(); if (d.act === "score") finalScore();
    if (d.act === "undo" && ask) { const a = ask; ask = null; a.ko(new Again()); }
    if (d.act === "new") reset();
    if (b.id === "plNew") { if (over) reset(); else show(`<h2>${T(NET ? "sureNet" : "sure")}</h2><div class="b-btns"><button type="button" data-act="close">${T("no")}</button><button type="button" class="main" data-act="new">${T(NET ? "leave" : "yes")}</button></div>`); }
    if (b.id === "plRules" || d.act === "rules") show(`<h2>${T("rules")}</h2>${how()}${types()}<p>${T("tags5T")}</p>${PZ.tagKey()}<div class="b-btns"><button type="button" class="main" data-act="close">${T("ok")}</button></div>`);
  });
  window.addEventListener("langchange", draw); window.addEventListener("scroll", hide, { passive: true });
  window.OUATPLAY = { state: () => ({ E, g, ask, over, ME, SEATS, stepN, busy, NET }) };
  // The choice made on the home page, else the room of this tab, else the menu
  let go = null; if (!CARDS) try { go = JSON.parse(sessionStorage.getItem("ouat-go")); sessionStorage.removeItem("ouat-go"); } catch (e) { /* asked here instead */ }
  const back = CARDS ? null : OUATNET.rejoin(urlRoom());
  if (go && go.tuto) start("tuto"); else if (go && go.online) goOnline(go.online); else if (back) goOnline(back); else if (go && go.n) start((players = go.n)); else {
    draw(); const at = /^#(rules|tiles)$/.test(location.hash) && document.querySelector(location.hash); if (at) at.scrollIntoView();
  }
})();
