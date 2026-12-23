// Once Upon a Time V3 — home page. The choice made here is handed to play.html through sessionStorage ("ouat-go").
(function () {
  const TXT = {
    en: { tag: "Gather the heroes and villains of the classic tales around your Chapters, and write the best story.", online: "Play online with friends", name: "Your name", create: "Create a room", code: "Room code", join: "Join", stats: "Statistics", statsD: "My games and AI simulations", play: "Play against bots", n: "Number of players", start: "New game", resume: "Resume my game", tuto: "Tutorial", tutoD: "New here? Learn by playing a guided game.", cards: "The cards", cardsD: "All the tiles, Chapters and Prefaces", rules: "Rules", rulesD: "A turn, the slots, how a Chapter works", pdf: "Print & Play", pdfD: "PDF to print, in French" },
    fr: { tag: "Réunissez les héros et les méchants des contes autour de vos Chapitres, et écrivez la plus belle histoire.", online: "Jouer en ligne avec des amis", name: "Votre nom", create: "Créer une salle", code: "Code de la salle", join: "Rejoindre", stats: "Statistiques", statsD: "Mes parties et simulations IA", play: "Jouer contre des bots", n: "Nombre de joueurs", start: "Nouvelle partie", resume: "Reprendre ma partie", tuto: "Tutoriel", tutoD: "Première partie ? Apprenez en jouant, pas à pas.", cards: "Les cartes", cardsD: "Toutes les tuiles, les Chapitres et les Préfaces", rules: "Règles", rulesD: "Le tour, les emplacements, le fonctionnement d’un Chapitre", pdf: "Print & Play", pdfD: "Le PDF à imprimer" },
    it: { tag: "Riunisci gli eroi e i cattivi delle fiabe attorno ai tuoi Capitoli e scrivi la storia più bella.", online: "Gioca online con gli amici", name: "Il tuo nome", create: "Crea una stanza", code: "Codice della stanza", join: "Entra", stats: "Statistiche", statsD: "Le mie partite e simulazioni IA", play: "Gioca contro i bot", n: "Numero di giocatori", start: "Nuova partita", resume: "Riprendi la partita", tuto: "Tutorial", tutoD: "Prima partita? Impara giocando, passo passo.", cards: "Le carte", cardsD: "Tutte le tessere, i Capitoli e le Prefazioni", rules: "Regole", rulesD: "Il turno, gli spazi, come funziona un Capitolo", pdf: "Print & Play", pdfD: "PDF da stampare, in francese" },
  };
  let players = 3, name = "", code = "";
  try { name = localStorage.getItem("ouat-name") || ""; } catch (e) { /* asked again */ }
  const find = (list, name) => list.find((c) => c.name === name);
  function saved() { try { return Boolean(JSON.parse(localStorage.getItem("ouat-v3-game")).g); } catch (e) { return false; } }
  function draw() {
    I18N.apply();
    const T = TXT[I18N.lang] || TXT.en, D = GAME_DATA, old = saved();
    const link = (href, k, more = "") => `<a href="${href}"${more}><b>${T[k]}</b><span>${T[`${k}D`]}</span></a>`;
    document.getElementById("home").innerHTML = `
      <div class="hm-fan" aria-hidden="true"><div>${V3.legendary(find(D.legendary, "Cheshire Cat"))}</div><div>${V3.common(find(D.common, "Pirate"))}</div><div>${V3.legendary(find(D.legendary, "Alice"))}</div><div>${V3.quest(find(D.quests, "The Final Wish"))}</div><div>${V3.legendary(find(D.legendary, "The Wolf"))}</div></div>
      <h1 class="biglogo">Once Upon a Time</h1>
      <p class="authors">Simone Luciani &amp; Matthieu Verdier</p>
      <p class="hm-tag">${T.tag}</p>
      <a class="hm-tuto" href="play.html" data-go="tuto"><b>${T.tuto}</b><span>${T.tutoD}</span></a>
      <section class="hm-play"><h2>${T.play}</h2><p id="nLabel">${T.n}</p><div class="hm-seg" role="group" aria-labelledby="nLabel">${[2, 3, 4].map((n) => `<button type="button" data-n="${n}" aria-pressed="${n === players}">${n}</button>`).join("")}</div>
        <div class="hm-go">${old ? `<a class="main" href="play.html" data-go="resume">${T.resume}</a>` : ""}<a class="${old ? "" : "main"}" href="play.html" data-go="start">${T.start}</a></div>
        <div class="hm-net"><h2>${T.online}</h2><label>${T.name}<input id="hmName" maxlength="16" value="${esc(name)}"></label><div class="hm-go"><button type="button" class="main" data-net="create">${T.create}</button></div><div class="hm-join"><label>${T.code}<input id="hmCode" maxlength="5" autocapitalize="characters" autocomplete="off" value="${esc(code)}"></label><button type="button" data-net="join">${T.join}</button></div></div></section>
      <nav class="hm-links">${link("cards.html", "cards")}${link("cards.html#rules", "rules")}${link("stats.html", "stats")}${link("https://stfrantic82.github.io/OnceUponATime/pnp/once-upon-a-time-v3-print-and-play-fr.pdf", "pdf", ' target="_blank" rel="noopener"')}</nav>`;
  }
  document.addEventListener("click", (e) => {
    const n = e.target.closest("[data-n]"), go = e.target.closest("[data-go]");
    if (n) { players = Number(n.dataset.n); draw(); }
    const hand = (v) => { try { sessionStorage.setItem("ouat-go", JSON.stringify(v)); } catch (err) { /* play.html asks again */ } };
    if (go) hand(go.dataset.go === "tuto" ? { tuto: 1 } : go.dataset.go === "resume" ? { resume: 1 } : { n: players });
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
