// Once Upon a Time V3 — home page: first the choice of the version (#normal or #simple), then that version’s own menu. The choice made here is handed to play.html through sessionStorage ("ouat-go").
(function () {
  const TXT = {
    en: { pick: "Choose your version", change: "Change version", v1: "Normal version", v1D: "The full game: coins, XP, and tiles with powers.", v2: "Simple version", v2D: "No coins, no XP: just take tiles and place them well.", tag: "Gather the heroes and villains of the classic tales around your Chapters, and write the best story.", online: "Play online with friends", name: "Your name", create: "Create a room", code: "Room code", join: "Join", stats: "Statistics", statsD: "My games and AI simulations", play: "Play against bots", n: "Number of players", pl: "players", start: "New game", tuto: "Tutorial", tutoD: "New here? Learn by playing a guided game.", cards: "Cards and tiles", cardsD: "All the Chapters, Writers and tiles", rules: "Rules", rulesD: "A turn, the slots, how a Chapter works", pdf: "Print & Play", pdfD: "PDF to print, in French" },
    fr: { pick: "Choisissez votre version", change: "Changer de version", v1: "Version normale", v1D: "Le jeu complet : des pièces, de l’XP et des tuiles à pouvoirs.", v2: "Version simple", v2D: "Ni pièces ni XP : prenez des tuiles et placez-les bien.", tag: "Réunissez les héros et les méchants des contes autour de vos Chapitres, et écrivez la plus belle histoire.", online: "Jouer en ligne avec des amis", name: "Votre nom", create: "Créer une salle", code: "Code de la salle", join: "Rejoindre", stats: "Statistiques", statsD: "Mes parties et simulations IA", play: "Jouer contre des bots", n: "Nombre de joueurs", pl: "joueurs", start: "Nouvelle partie", tuto: "Tutoriel", tutoD: "Première partie ? Apprenez en jouant, pas à pas.", cards: "Cartes et tuiles", cardsD: "Tous les Chapitres, Écrivains et tuiles", rules: "Règles", rulesD: "Le tour, les emplacements, le fonctionnement d’un Chapitre", pdf: "Print & Play", pdfD: "Le PDF à imprimer" },
    it: { pick: "Scegli la tua versione", change: "Cambia versione", v1: "Versione normale", v1D: "Il gioco completo: monete, XP e tessere con poteri.", v2: "Versione semplice", v2D: "Niente monete né XP: prendi tessere e piazzale bene.", tag: "Riunisci gli eroi e i cattivi delle fiabe attorno ai tuoi Capitoli e scrivi la storia più bella.", online: "Gioca online con gli amici", name: "Il tuo nome", create: "Crea una stanza", code: "Codice della stanza", join: "Entra", stats: "Statistiche", statsD: "Le mie partite e simulazioni IA", play: "Gioca contro i bot", n: "Numero di giocatori", pl: "giocatori", start: "Nuova partita", tuto: "Tutorial", tutoD: "Prima partita? Impara giocando, passo passo.", cards: "Carte e tessere", cardsD: "Tutti i Capitoli, gli Scrittori e le tessere", rules: "Regole", rulesD: "Il turno, gli spazi, come funziona un Capitolo", pdf: "Print & Play", pdfD: "PDF da stampare, in francese" },
  };
  let ver = "", players = 2, name = "", code = "";
  try { name = localStorage.getItem("ouat-name") || ""; } catch (e) { /* asked again */ }
  const find = (list, name) => list.find((c) => c.name === name);
  function draw() {
    I18N.apply();
    const T = TXT[I18N.lang] || TXT.en, D = GAME_DATA;
    const link = (href, k, more = "") => `<a href="${href}"${more}><b>${T[k]}</b><span>${T[`${k}D`]}</span></a>`;
    const seg = `<span class="hm-seg" role="group" aria-label="${T.n}">${[2, 3, 4].map((n) => `<button type="button" data-n="${n}" aria-pressed="${n === players}">${n}</button>`).join("")}<i>${T.pl}</i></span>`;
    const tiles = { normal: () => [V3.common(find(D.common, "Pirate")), V3.legendary(find(D.legendary, "Alice")), V3.quest(find(D.quests, "The Final Wish"))], simple: () => ["Loup", "Belle", "Epee"].map((n) => PZ.tile(PZ.list().find((c) => c.n === n))) };
    const fan = (v) => `<span class="hm-three" aria-hidden="true">${tiles[v]().map((h) => `<span>${h}</span>`).join("")}</span>`;
    const top = (more) => `<h1 class="biglogo">Once Upon a Time</h1><p class="authors">Simone Luciani &amp; Matthieu Verdier</p>${more}`;
    // Both versions have the same menu
    const menu = (k, game, cards, stats, pdf) => `${fan(ver)}${top(`<div class="hm-what"><b>${T[k]}</b><button type="button" data-ver="">${T.change}</button></div>`)}
        <div class="hm-two"><section class="hm-play"><h2>${T.play}</h2><div class="hm-row">${seg}<a class="hm-main" href="${game}" data-go="start">${T.start}</a></div>
            <a class="hm-tuto" href="${game}" data-go="tuto"><b>${T.tuto}</b><span>${T.tutoD}</span></a></section>
          <section class="hm-play"><h2>${T.online}</h2><input id="hmName" maxlength="16" aria-label="${T.name}" placeholder="${T.name}" value="${esc(name)}">
            <div class="hm-row">${seg}<button type="button" class="hm-main" data-net="create">${T.create}</button></div>
            <div class="hm-row"><input id="hmCode" maxlength="5" autocapitalize="characters" autocomplete="off" aria-label="${T.code}" placeholder="${T.code}" value="${esc(code)}"><button type="button" data-net="join">${T.join}</button></div></section>
        </div>
        <nav class="hm-links">${link(cards, "cards")}${link(`${cards}#rules`, "rules")}${link(stats, "stats")}${link(`https://stfrantic82.github.io/OnceUponATime/pnp/${pdf}`, "pdf", ' target="_blank" rel="noopener"')}</nav>`;
    const page = {
      "": () => `${top(`<p class="hm-tag">${T.tag}</p>`)}<h2 class="hm-pick">${T.pick}</h2>
        <div class="hm-two hm-vers">${[["normal", "v1"], ["simple", "v2"]].map(([v, k]) => `<button type="button" data-ver="${v}">${fan(v)}<b>${T[k]}</b><span>${T[`${k}D`]}</span></button>`).join("")}</div>`,
      normal: () => menu("v1", "play.html", "cards.html", "stats.html", "once-upon-a-time-v3-print-and-play-fr.pdf"),
      simple: () => menu("v2", "puzzle.html", "puzzle-cards.html", "puzzle-stats.html", "once-upon-a-time-simple-print-and-play-fr.pdf"),
    };
    document.getElementById("home").className = `hm-${ver || "pick"}`;
    document.getElementById("home").innerHTML = page[ver]();
  }
  const read = () => { const h = location.hash.slice(1); ver = h === "normal" || h === "simple" ? h : ""; };
  document.addEventListener("click", (e) => {
    const n = e.target.closest("[data-n]"), go = e.target.closest("[data-go]");
    if (n) { players = Number(n.dataset.n); draw(); }
    const v = e.target.closest("[data-ver]"); if (v) { ver = v.dataset.ver; try { history.pushState(null, "", ver ? `#${ver}` : location.pathname + location.search); } catch (err) { /* the page still changes */ } draw(); scrollTo(0, 0); const f = document.querySelector("#home a, #home button"); if (f) f.focus({ preventScroll: true }); }
    const hand = (v) => { try { sessionStorage.setItem("ouat-go", JSON.stringify(v)); } catch (err) { /* play.html asks again */ } };
    if (go) hand(go.dataset.go === "tuto" ? { tuto: 1 } : { n: players });
    const net = e.target.closest("[data-net]"); if (!net) return;
    if (!name.trim()) { document.getElementById("hmName").focus(); return; }
    try { localStorage.setItem("ouat-name", name.trim()); } catch (err) { /* not remembered */ }
    if (net.dataset.net === "join" && code.trim().length < 5) { document.getElementById("hmCode").focus(); return; }
    hand({ online: net.dataset.net === "create" ? { create: 1, name: name.trim(), n: players } : { code: code.trim(), name: name.trim() } });
    const simple = net.dataset.net === "create" ? ver === "simple" : /^s/i.test(code.trim()); // the code of a room tells its version
    location.href = `${simple ? "puzzle" : "play"}.html${/[?&]local\b/.test(location.search) ? "?local" : ""}`;
  });
  document.addEventListener("input", (e) => { if (e.target.id === "hmName") name = e.target.value; if (e.target.id === "hmCode") code = e.target.value.toUpperCase(); });
  window.addEventListener("langchange", draw);
  ["pageshow", "popstate", "hashchange"].forEach((k) => window.addEventListener(k, () => { read(); draw(); }));
})();
