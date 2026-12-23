// Once Upon a Time V3 — home page. The choice made here is handed to play.html through sessionStorage ("ouat-go").
(function () {
  const TXT = {
    en: { tag: "Gather the heroes and villains of the classic tales around your Chapters, and write the best story.", play: "Play against bots", n: "Number of players", start: "New game", resume: "Resume my game", cards: "The cards", cardsD: "All the tiles, Chapters and Prefaces", rules: "Rules", rulesD: "A turn, the slots, how a Chapter works", pdf: "Print & Play", pdfD: "PDF to print, in French", proto: "Prototype V3" },
    fr: { tag: "Réunissez les héros et les méchants des contes autour de vos Chapitres, et écrivez la plus belle histoire.", play: "Jouer contre des bots", n: "Nombre de joueurs", start: "Nouvelle partie", resume: "Reprendre ma partie", cards: "Les cartes", cardsD: "Toutes les tuiles, les Chapitres et les Préfaces", rules: "Règles", rulesD: "Le tour, les emplacements, le fonctionnement d’un Chapitre", pdf: "Print & Play", pdfD: "Le PDF à imprimer", proto: "Prototype V3" },
    it: { tag: "Riunisci gli eroi e i cattivi delle fiabe attorno ai tuoi Capitoli e scrivi la storia più bella.", play: "Gioca contro i bot", n: "Numero di giocatori", start: "Nuova partita", resume: "Riprendi la partita", cards: "Le carte", cardsD: "Tutte le tessere, i Capitoli e le Prefazioni", rules: "Regole", rulesD: "Il turno, gli spazi, come funziona un Capitolo", pdf: "Print & Play", pdfD: "PDF da stampare, in francese", proto: "Prototipo V3" },
  };
  let players = 3;
  const find = (list, name) => list.find((c) => c.name === name);
  function saved() { try { return Boolean(JSON.parse(localStorage.getItem("ouat-v3-game")).g); } catch (e) { return false; } }
  function draw() {
    I18N.apply();
    const T = TXT[I18N.lang] || TXT.en, D = GAME_DATA, old = saved();
    const link = (href, k, more = "") => `<a href="${href}"${more}><b>${T[k]}</b><span>${T[`${k}D`]}</span></a>`;
    document.getElementById("home").innerHTML = `
      <div class="hm-fan" aria-hidden="true"><div>${V3.legendary(find(D.legendary, "Cheshire Cat"))}</div><div>${CardFace.common(find(D.common, "Pirate"))}</div><div>${V3.legendary(find(D.legendary, "Alice"))}</div><div>${CardFace.quest(find(D.quests, "The Final Wish"))}</div><div>${V3.legendary(find(D.legendary, "The Wolf"))}</div></div>
      <h1 class="biglogo">Once Upon a Time</h1>
      <p class="authors">Simone Luciani &amp; Matthieu Verdier · ${T.proto}</p>
      <p class="hm-tag">${T.tag}</p>
      <section class="hm-play"><h2>${T.play}</h2><p id="nLabel">${T.n}</p><div class="hm-seg" role="group" aria-labelledby="nLabel">${[2, 3, 4].map((n) => `<button type="button" data-n="${n}" aria-pressed="${n === players}">${n}</button>`).join("")}</div>
        <div class="hm-go">${old ? `<a class="main" href="play.html" data-go="resume">${T.resume}</a>` : ""}<a class="${old ? "" : "main"}" href="play.html" data-go="start">${T.start}</a></div></section>
      <nav class="hm-links">${link("cards.html", "cards")}${link("cards.html#rules", "rules")}${link("https://stfrantic82.github.io/OnceUponATime/pnp/once-upon-a-time-v3-print-and-play-fr.pdf", "pdf", ' target="_blank" rel="noopener"')}</nav>`;
  }
  document.addEventListener("click", (e) => {
    const n = e.target.closest("[data-n]"), go = e.target.closest("[data-go]");
    if (n) { players = Number(n.dataset.n); draw(); }
    if (go) { try { sessionStorage.setItem("ouat-go", go.dataset.go === "resume" ? "resume" : String(players)); } catch (err) { /* play.html asks again */ } }
  });
  window.addEventListener("langchange", draw);
  window.addEventListener("pageshow", draw);
})();
