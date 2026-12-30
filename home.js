// Once Upon a Time — home page. The choice made here is handed to play.html through sessionStorage ("ouat-go").
(function () {
  const TXT = {
    en: { tag: "Gather the heroes and villains of the classic tales around your Chapters, and write the best story.", online: "Play online with friends", name: "Your name", create: "Create a room", code: "Room code", join: "Join", stats: "Statistics", statsD: "The game, my games and AI simulations", play: "Play against bots", n: "Number of players", pl: "players", start: "New game", tuto: "Tutorial", tutoD: "New here? Learn by playing a guided game.", cards: "Cards and tiles", cardsD: "All the Chapters, Writers and tiles", rpdf: "Rules to download", rpdfD: "Illustrated PDF, 4 pages", rules: "Rules", rulesD: "A round, the Chapters, the tiles", pdf: "Print & Play", pdfD: "PDF to print, in French" },
    fr: { tag: "Réunissez les héros et les méchants des contes autour de vos Chapitres, et écrivez la plus belle histoire.", online: "Jouer en ligne avec des amis", name: "Votre nom", create: "Créer une salle", code: "Code de la salle", join: "Rejoindre", stats: "Statistiques", statsD: "Le jeu, mes parties et simulations IA", play: "Jouer contre des bots", n: "Nombre de joueurs", pl: "joueurs", start: "Nouvelle partie", tuto: "Tutoriel", tutoD: "Première partie ? Apprenez en jouant, pas à pas.", cards: "Cartes et tuiles", cardsD: "Tous les Chapitres, Écrivains et tuiles", rpdf: "Règles à télécharger", rpdfD: "PDF illustré, 4 pages", rules: "Règles", rulesD: "Une manche, les Chapitres, les tuiles", pdf: "Print & Play", pdfD: "Le PDF à imprimer" },
    it: { tag: "Riunisci gli eroi e i cattivi delle fiabe attorno ai tuoi Capitoli e scrivi la storia più bella.", online: "Gioca online con gli amici", name: "Il tuo nome", create: "Crea una stanza", code: "Codice della stanza", join: "Entra", stats: "Statistiche", statsD: "Il gioco, le mie partite e simulazioni IA", play: "Gioca contro i bot", n: "Numero di giocatori", pl: "giocatori", start: "Nuova partita", tuto: "Tutorial", tutoD: "Prima partita? Impara giocando, passo passo.", cards: "Carte e tessere", cardsD: "Tutti i Capitoli, gli Scrittori e le tessere", rpdf: "Regole da scaricare", rpdfD: "PDF illustrato, 4 pagine", rules: "Regole", rulesD: "Un round, i Capitoli, le tessere", pdf: "Print & Play", pdfD: "PDF da stampare, in francese" },
  };
  // the versions of the game, chosen here (Matthieu, 30/12): the choice is kept in this browser and read by engine.js on every page
  const VER = {
    en: { t: "Version of the game", 1: ["Version 1", "Each Chapter scores around itself"], 2: ["Version 2", "Chapters score in the whole book, with bonuses"], 3: ["Version 3", "Each Chapter scores around itself, with bonuses"], n: "new" },
    fr: { t: "Version du jeu", 1: ["Version 1", "Chaque Chapitre compte autour de lui"], 2: ["Version 2", "Les Chapitres comptent dans tout le livre, avec des bonus"], 3: ["Version 3", "Chaque Chapitre compte autour de lui, avec des bonus"], n: "nouvelle" },
    it: { t: "Versione del gioco", 1: ["Versione 1", "Ogni Capitolo conta attorno a sé"], 2: ["Versione 2", "I Capitoli contano in tutto il libro, con dei bonus"], 3: ["Versione 3", "Ogni Capitolo conta attorno a sé, con dei bonus"], n: "nuova" },
  }, ver = OUATENGINE.VER, V = (h) => { const [p, a] = h.split("#"); return `${p}?ver=${ver}${a ? `#${a}` : ""}`; };
  let players = 2, name = "", code = "";
  try { name = localStorage.getItem("ouat-name") || ""; } catch (e) { /* asked again */ }
  function draw() {
    I18N.apply();
    const T = TXT[I18N.lang] || TXT.en, W = VER[I18N.lang] || VER.en, P2 = ver > 1 ? `v${ver}-` : "";
    const link = (href, k, more = "") => `<a href="${href}"${more}><b>${T[k]}</b><span>${T[`${k}D`]}</span></a>`;
    const seg = `<span class="hm-seg" role="group" aria-label="${T.n}">${[2, 3, 4].map((n) => `<button type="button" data-n="${n}" aria-pressed="${n === players}">${n}</button>`).join("")}<i>${T.pl}</i></span>`;
    const fan = ["Loup", "Pirate", "Belle", "Q_C", "Pantoufle"].map((n) => `<div>${PZ.tile(PZ.list().find((c) => c.n === n))}</div>`).join("");
    document.getElementById("home").innerHTML = `<div class="hm-fan" aria-hidden="true">${fan}</div>
      <h1 class="biglogo">Once Upon a Time</h1><p class="authors">Simone Luciani &amp; Matthieu Verdier</p><p class="hm-tag">${T.tag}</p>
      <div class="hm-ver" role="group" aria-label="${W.t}">${[1, 2, 3].map((k) => `<button type="button" data-ver="${k}" aria-pressed="${k === ver}"><b>${W[k][0]}${k === 3 ? ` <i>${W.n}</i>` : ""}</b><span>${W[k][1]}</span></button>`).join("")}</div>
      <div class="hm-two"><section class="hm-play"><h2>${T.play}</h2><div class="hm-row">${seg}<a class="hm-main" href="${V("play.html")}" data-go="start">${T.start}</a></div>
          <a class="hm-tuto" href="${V("play.html")}" data-go="tuto"><b>${T.tuto}</b><span>${T.tutoD}</span></a></section>
        <section class="hm-play"><h2>${T.online}</h2><input id="hmName" maxlength="16" aria-label="${T.name}" placeholder="${T.name}" value="${esc(name)}">
          <div class="hm-row">${seg}<button type="button" class="hm-main" data-net="create">${T.create}</button></div>
          <div class="hm-row"><input id="hmCode" maxlength="5" autocapitalize="characters" autocomplete="off" aria-label="${T.code}" placeholder="${T.code}" value="${esc(code)}"><button type="button" data-net="join">${T.join}</button></div></section>
      </div>
      <nav class="hm-links">${link(V("cards.html"), "cards")}${link(V("cards.html#rules"), "rules")}${link(V("stats.html"), "stats")}${link(`https://stfrantic82.github.io/OnceUponATime/pnp/once-upon-a-time-${P2}rules-${TXT[I18N.lang] ? I18N.lang : "en"}.pdf`, "rpdf", ' target="_blank" rel="noopener"')}${link(`https://stfrantic82.github.io/OnceUponATime/pnp/once-upon-a-time-${P2}print-and-play-fr.pdf`, "pdf", ' target="_blank" rel="noopener"')}</nav>`;
  }
  document.addEventListener("click", (e) => {
    const vb = e.target.closest("[data-ver]"); if (vb) { if (+vb.dataset.ver !== ver) { try { localStorage.setItem("ouat-version", vb.dataset.ver); } catch (err) { /* the address carries it */ } location.href = `index.html?ver=${vb.dataset.ver}${/[?&]local\b/.test(location.search) ? "&local" : ""}`; } return; }
    const n = e.target.closest("[data-n]"), go = e.target.closest("[data-go]");
    if (n) { players = Number(n.dataset.n); draw(); }
    const hand = (v) => { try { sessionStorage.setItem("ouat-go", JSON.stringify(v)); } catch (err) { /* play.html asks again */ } };
    if (go) hand(go.dataset.go === "tuto" ? { tuto: 1 } : { n: players });
    const net = e.target.closest("[data-net]"); if (!net) return;
    if (!name.trim()) { document.getElementById("hmName").focus(); return; }
    try { localStorage.setItem("ouat-name", name.trim()); } catch (err) { /* not remembered */ }
    if (net.dataset.net === "join" && code.trim().length < 5) { document.getElementById("hmCode").focus(); return; }
    hand({ online: net.dataset.net === "create" ? { create: 1, name: name.trim(), n: players } : { code: code.trim(), name: name.trim() } });
    location.href = `${V("play.html")}${/[?&]local\b/.test(location.search) ? "&local" : ""}`;
  });
  document.addEventListener("input", (e) => { if (e.target.id === "hmName") name = e.target.value; if (e.target.id === "hmCode") code = e.target.value.toUpperCase(); });
  window.addEventListener("langchange", draw);
  window.addEventListener("pageshow", draw);
})();
