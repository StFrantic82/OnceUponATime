// Once Upon a Time V3 — home page. The choice made here is handed to play.html through sessionStorage ("ouat-go").
(function () {
  const TXT = {
    en: { ver: "Version", v1: "Normal", v2: "Puzzle", puz: "Puzzle version (prototype)", puzD: "No coins, no XP: Simone’s ideas, ready to try.", tag: "Gather the heroes and villains of the classic tales around your Chapters, and write the best story.", online: "Play online with friends", name: "Your name", create: "Create a room", code: "Room code", join: "Join", stats: "Statistics", statsD: "My games and AI simulations", play: "Play against bots", n: "Number of players", pl: "players", start: "New game", tuto: "Tutorial", tutoD: "New here? Learn by playing a guided game.", cards: "Cards and tiles", cardsD: "All the Chapters, Writers and tiles", rules: "Rules", rulesD: "A turn, the slots, how a Chapter works", pdf: "Print & Play", pdfD: "PDF to print, in French" },
    fr: { ver: "Version", v1: "Normale", v2: "Puzzle", puz: "Version Puzzle (prototype)", puzD: "Ni pièces ni XP : les idées de Simone, prêtes à tester.", tag: "Réunissez les héros et les méchants des contes autour de vos Chapitres, et écrivez la plus belle histoire.", online: "Jouer en ligne avec des amis", name: "Votre nom", create: "Créer une salle", code: "Code de la salle", join: "Rejoindre", stats: "Statistiques", statsD: "Mes parties et simulations IA", play: "Jouer contre des bots", n: "Nombre de joueurs", pl: "joueurs", start: "Nouvelle partie", tuto: "Tutoriel", tutoD: "Première partie ? Apprenez en jouant, pas à pas.", cards: "Cartes et tuiles", cardsD: "Tous les Chapitres, Écrivains et tuiles", rules: "Règles", rulesD: "Le tour, les emplacements, le fonctionnement d’un Chapitre", pdf: "Print & Play", pdfD: "Le PDF à imprimer" },
    it: { ver: "Versione", v1: "Normale", v2: "Puzzle", puz: "Versione Puzzle (prototipo)", puzD: "Niente monete né XP: le idee di Simone, da provare.", tag: "Riunisci gli eroi e i cattivi delle fiabe attorno ai tuoi Capitoli e scrivi la storia più bella.", online: "Gioca online con gli amici", name: "Il tuo nome", create: "Crea una stanza", code: "Codice della stanza", join: "Entra", stats: "Statistiche", statsD: "Le mie partite e simulazioni IA", play: "Gioca contro i bot", n: "Numero di giocatori", pl: "giocatori", start: "Nuova partita", tuto: "Tutorial", tutoD: "Prima partita? Impara giocando, passo passo.", cards: "Carte e tessere", cardsD: "Tutti i Capitoli, gli Scrittori e le tessere", rules: "Regole", rulesD: "Il turno, gli spazi, come funziona un Capitolo", pdf: "Print & Play", pdfD: "PDF da stampare, in francese" },
  };
  let puzzle = false, players = 2, name = "", code = "";
  try { name = localStorage.getItem("ouat-name") || ""; } catch (e) { /* asked again */ }
  const find = (list, name) => list.find((c) => c.name === name);
  function draw() {
    I18N.apply();
    const T = TXT[I18N.lang] || TXT.en, D = GAME_DATA;
    const link = (href, k, more = "") => `<a href="${href}"${more}><b>${T[k]}</b><span>${T[`${k}D`]}</span></a>`;
    const seg = `<span class="hm-seg" role="group" aria-label="${T.n}">${[2, 3, 4].map((n) => `<button type="button" data-n="${n}" aria-pressed="${n === players}">${n}</button>`).join("")}<i>${T.pl}</i></span>`;
    document.getElementById("home").innerHTML = `
      <div class="hm-fan" aria-hidden="true"><div>${V3.legendary(find(D.legendary, "Cheshire Cat"))}</div><div>${V3.common(find(D.common, "Pirate"))}</div><div>${V3.legendary(find(D.legendary, "Alice"))}</div><div>${V3.quest(find(D.quests, "The Final Wish"))}</div><div>${V3.legendary(find(D.legendary, "The Wolf"))}</div></div>
      <h1 class="biglogo">Once Upon a Time</h1>
      <p class="authors">Simone Luciani &amp; Matthieu Verdier</p>
      <p class="hm-tag">${T.tag}</p>
      <div class="hm-two">
        <section class="hm-play"><h2>${T.play}</h2><div class="hm-row"><span class="hm-seg hm-ver" role="group" aria-label="${T.ver}">${[["", T.v1], ["1", T.v2]].map(([v, n]) => `<button type="button" data-ver="${v}" aria-pressed="${Boolean(v) === puzzle}">${n}</button>`).join("")}</span></div><div class="hm-row">${seg}<a class="hm-main" href="${puzzle ? "puzzle.html" : "play.html"}" data-go="start">${T.start}</a></div>
          <a class="hm-tuto" href="play.html" data-go="tuto"><b>${T.tuto}</b><span>${T.tutoD}</span></a></section>
        <section class="hm-play"><h2>${T.online}</h2><input id="hmName" maxlength="16" aria-label="${T.name}" placeholder="${T.name}" value="${esc(name)}">
          <div class="hm-row">${seg}<button type="button" class="hm-main" data-net="create">${T.create}</button></div>
          <div class="hm-row"><input id="hmCode" maxlength="5" autocapitalize="characters" autocomplete="off" aria-label="${T.code}" placeholder="${T.code}" value="${esc(code)}"><button type="button" data-net="join">${T.join}</button></div></section>
      </div>
      <nav class="hm-links">${link("puzzle.html", "puz")}${link("cards.html", "cards")}${link("cards.html#rules", "rules")}${link("stats.html", "stats")}${link("https://stfrantic82.github.io/OnceUponATime/pnp/once-upon-a-time-v3-print-and-play-fr.pdf", "pdf", ' target="_blank" rel="noopener"')}</nav>`;
  }
  document.addEventListener("click", (e) => {
    const n = e.target.closest("[data-n]"), go = e.target.closest("[data-go]");
    if (n) { players = Number(n.dataset.n); draw(); }
    const ver = e.target.closest("[data-ver]"); if (ver) { puzzle = Boolean(ver.dataset.ver); draw(); }
    const hand = (v) => { try { sessionStorage.setItem("ouat-go", JSON.stringify(v)); } catch (err) { /* play.html asks again */ } };
    if (go) hand(go.dataset.go === "tuto" ? { tuto: 1 } : { n: players });
    const net = e.target.closest("[data-net]"); if (!net) return;
    if (!name.trim()) { document.getElementById("hmName").focus(); return; }
    try { localStorage.setItem("ouat-name", name.trim()); } catch (err) { /* not remembered */ }
    if (net.dataset.net === "join" && code.trim().length < 5) { document.getElementById("hmCode").focus(); return; }
    hand({ online: net.dataset.net === "create" ? { create: 1, name: name.trim(), n: players } : { code: code.trim(), name: name.trim() } });
    location.href = `play.html${/[?&]local\b/.test(location.search) ? "?local" : ""}`;
  });
  document.addEventListener("input", (e) => { if (e.target.id === "hmName") name = e.target.value; if (e.target.id === "hmCode") code = e.target.value.toUpperCase(); });
  window.addEventListener("langchange", draw);
  window.addEventListener("pageshow", draw);
})();
