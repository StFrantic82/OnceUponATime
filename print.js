// Once Upon a Time V3 — Print & Play of the test prototype (A4, real size, French only for now).
// All the cards that go around a Chapter are 44 mm tiles, and Chapters 63 mm squares, so that a full block stays small on the table.
(function () {
  I18N.setLang("fr", false);
  document.documentElement.lang = "fr";
  const D = GAME_DATA;
  const SETS = ["#7a3a24", "#2f5d8a", "#3f7a32", "#6b4a8a"];
  const S = V3.slotIcon;
  const K = {
    sq: { w: 44, h: 44, nw: 200, cols: 4, rows: 6 },
    ch: { w: 63, h: 63, nw: 236, cols: 3, rows: 4 },
    pr: { w: 70, h: 105, nw: 285, cols: 2, rows: 2 },
  };
  const cell = (k, html) => `<div class="cell" style="width:${K[k].w}mm;height:${K[k].h}mm" data-nw="${K[k].nw}">${html}</div>`;
  const sheet = (title, html, cls = "") => `<section class="sheet ${cls}"><header class="sheet-head">${title}</header>${html}</section>`;
  function pages(k, faces, title, mirror) {
    const { cols, rows, w } = K[k], per = cols * rows, out = [];
    for (let i = 0; i < faces.length; i += per) {
      const cells = faces.slice(i, i + per).map((f) => cell(k, f));
      if (mirror) for (let r = 0; r < cells.length; r += cols) { while (cells.length < r + cols) cells.push(`<div class="cell empty" style="width:${w}mm"></div>`); cells.splice(r, cols, ...cells.slice(r, r + cols).reverse()); }
      out.push(sheet(title, `<div class="grid" style="grid-template-columns:repeat(${cols},${w}mm)">${cells.join("")}</div>`));
    }
    return out;
  }
  const back = (label, color) => `<div class="card-back" style="background-color:${color}"><div class="back-frame"><b>Once Upon<br>a Time</b><small>${label}</small></div></div>`;
  const ico = resourceIcon;
  const small = (n) => ({ C: S("C"), L: S("L") })[n];
  const lot = (c, l) => `<span class="lot">${small("C").repeat(c)}${small("L").repeat(l)}</span>`;

  const rules = sheet("Règles de la partie de test", `<div class="rules">
    <h1>Once Upon a Time</h1>
    <p>Chaque Chapitre que vous jouez reste devant vous. Placez autour de lui des personnages, des Objets et des Aventures. Après 6 manches, le plus de points de victoire (${ico("vp", "PV")}) gagne.</p>
    <div class="cols"><div>
    <h2>Mise en place</h2><ul>
      <li>Mélangez séparément les Communs, les Légendaires, les Objets et les Aventures.</li>
      <li>Révélez des Objets et des Aventures : <b>nombre de joueurs + 1</b> de chaque.</li>
      <li>Chacun pioche 2 Préfaces, en garde 1 et prend les pièces indiquées.</li>
      <li>Chacun mélange ses 10 Chapitres et en pioche 3.</li>
      <li>Désignez le premier joueur au hasard.</li></ul>
    <h2>Une manche</h2><ol>
      <li><b>Révélez les lots</b> selon le nombre de joueurs :
        <table class="lots"><tr><th>2 joueurs</th><td>${lot(0, 1)}${lot(2, 0)}${lot(1, 1)}</td></tr><tr><th>3 joueurs</th><td>${lot(0, 1)}${lot(2, 0)}${lot(1, 1)}${lot(2, 0)}</td></tr><tr><th>4 joueurs</th><td>${lot(0, 1)}${lot(2, 0)}${lot(1, 1)}${lot(2, 0)}${lot(0, 1)}</td></tr></table></li>
      <li><b>Jouez un Chapitre</b>, à partir du premier joueur, dans le sens horaire. Vous ne pouvez pas jouer un numéro déjà joué cette manche, sauf si vous n’avez pas d’autre choix.</li>
      <li><b>Jouez les tours</b>, du plus grand Chapitre au plus petit. En cas d’égalité, le plus proche du premier joueur passe devant.</li>
      <li><b>Fin de manche</b> : défaussez les personnages restants, complétez les Objets et les Aventures, et piochez 1 Chapitre. Qui a joué le plus grand Chapitre devient premier joueur.</li></ol>
    </div><div>
    <h2>Votre tour</h2><ol>
      <li><b>Posez votre Chapitre</b> devant vous. Son effet ${ico("instant", "Instant")} s’applique une fois, au moment de votre choix pendant ce tour.</li>
      <li><b>Prenez un lot</b> et placez ses cartes dans des emplacements compatibles, autour de n’importe quel Chapitre ou de votre Préface. Si aucun n’est libre, défaussez la nouvelle carte, ou une ancienne pour prendre sa place. Une carte défaussée sans être placée ne donne rien.</li>
      <li><b>Achetez 1 Objet</b> si vous voulez. Il lui faut un emplacement libre.</li>
      <li><b>Prenez 1 Aventure</b> si votre Chapitre montre « +1 » à côté de son emplacement Aventure, ou si un effet le permet. Placez-la dans n’importe quel emplacement compatible libre.</li>
      <li><b>Placez votre XP</b> (${ico("xp", "XP")}) sur votre Préface ou sur vos Légendaires endormis. L’XP placée ne bouge plus. Le reste attend dans votre réserve.</li></ol>
    <h2>À savoir</h2><ul>
      <li><b>Chapitre complet</b> : dès que toutes ses places sont prises, posez un marque-page dessus et gagnez son effet ${"« Quand il est complet »"}. Une seule fois par Chapitre.</li>
      <li><b>Tag Magie</b> ${skillIcon("Sorcery")} : c’est un joker. Pour chaque effet, il compte comme le tag de votre choix.</li>
      <li><b>Légendaire</b> : ses tags comptent tout de suite. Son effet s’éveille quand ses cases XP sont pleines. S’il est défaussé, son XP est perdue.</li>
      <li><b>« Ici »</b> et <b>« ce Chapitre »</b> désignent le Chapitre, ou la Préface, où se trouve la carte.</li>
      <li><b>Échanger ou déplacer</b> : la carte doit convenir à son nouvel emplacement.</li></ul>
    <h2>Fin de partie</h2>
    <p>Après 6 manches, additionnez vos jetons ${ico("vp", "PV")}, puis chaque Chapitre avec les cartes qui l’entourent (${ico("endgame", "Fin")}), et le niveau 3 de votre Préface. En cas d’égalité, la victoire est partagée.</p>
    </div></div>
    <h2>Les emplacements</h2><div class="keys">${[["C", "Commun"], ["L", "Légendaire"], ["P", "Commun ou Légendaire"], ["G", "Personnage Gentil"], ["B", "Personnage Méchant"], ["O", "Objet"], ["A", "Aventure"], ["*", "N’importe quelle carte"]].map(([s, n]) => `<span>${S(s)}${n}</span>`).join("")}</div>
  </div>`, "rules-sheet");

  const guide = sheet("Impression et observations", `<div class="rules">
    <h1>Avant de découper</h1>
    <p>Imprimez en couleur sur du papier A4 épais, à <b>100 %</b> (« taille réelle »). Cette barre doit mesurer 10 cm :</p><div class="ruler"></div>
    <ul><li>Pages <b>@F@</b> : le matériel à découper, en recto seul. Collez les tuiles sur du carton fin pour les manipuler plus facilement. De petits cubes remplacent bien les jetons XP.</li><li>Pages <b>@B@</b> : les dos, facultatifs. Imprimez chaque page au verso de la page du même type (recto verso, bord long). Sans les dos, utilisez des protège-cartes opaques.</li></ul>
    <h2>Le matériel</h2><p>${D.common.length} Communs, 24 Légendaires, 12 Objets et 12 Aventures (tuiles de 44 × 44 mm) ; 40 Chapitres, 10 par joueur (63 × 63 mm) ; 8 Préfaces (70 × 105 mm) ; 40 pièces, 40 XP, 30 PV de valeur 1, 10 PV de valeur 5, 28 marque-pages, 1 jeton Premier joueur.</p>
    <h2>Un bloc sur la table</h2>
    <div class="block-demo">${[["L", "top"], ["C", "left"], ["C", "right"], ["A", "bottom"]].map(([s, p]) => `<div class="bd bd-${p}">${S(s)}</div>`).join("")}<div class="bd bd-mid">Chapitre 1</div><p>Un bloc à 4 cartes mesure <b>15,1 × 15,1 cm</b>. Les blocs sans carte en haut ou en bas sont plus petits.</p></div>
    <h2>À observer pendant la partie</h2>
    <table class="notes">${["Durée de la partie, et nombre de joueurs", "Place prise par un joueur (largeur × profondeur)", "Les 7 blocs restent-ils lisibles de l’autre côté de la table ?", "Combien de fois a-t-on défaussé une carte faute de place ?", "Chapitres jamais joués, ou toujours joués", "Légendaires restés endormis", "Le décompte final : durée, erreurs", "Moment le plus amusant, moment le plus long"].map((q) => `<tr><th>${q}</th><td></td></tr>`).join("")}</table>
  </div>`, "rules-sheet");

  const tok = (cls, html, n) => `<div class="tok ${cls}">${html}</div>`.repeat(n);
  const mark = `<svg viewBox="0 0 20 28"><path d="M3 1h14v25l-7-6-7 6z" fill="#3f8f4c" stroke="#24592c"/><path d="M6 10l3 3 5-6" fill="none" stroke="#fff" stroke-width="2.4"/></svg>`;
  const tokens = [
    sheet("Pièces et points de victoire", `<div class="toks">${tok("t18", ico("coins", "pièce"), 40)}${tok("t18", ico("vp", "PV"), 30)}${tok("t18 five", `${ico("vp", "PV")}<b>5</b>`, 10)}</div>`),
    sheet("XP, marque-pages et Premier joueur", `<div class="toks">${tok("t12", ico("xp", "XP"), 40)}</div><div class="toks">${tok("mark", mark, 28)}</div><div class="toks"><div class="tok first"><b>1</b>Premier joueur</div></div>
      <table class="score"><tr><th>Partie de test</th>${"<td></td>".repeat(4)}</tr>${["Préface choisie", "Jetons PV", "Chapitre joué, manche 1", "Manche 2", "Manche 3", "Manche 4", "Manche 5", "Manche 6", "Préface : ses cartes et son niveau 3", "Total"].map((r) => `<tr><th>${r}</th>${"<td></td>".repeat(4)}</tr>`).join("")}</table><p class="tip">Pour chaque manche, notez le numéro du Chapitre et tous les PV de son bloc.</p>`),
  ];
  const itemsAdv = [...D.items.map((c) => CardFace.item(c)), ...D.quests.map((c) => CardFace.quest(c))];
  const chapters = SETS.map((c) => D.actions.map((a) => V3.chapter(a).replace('class="v3-chapter"', `class="v3-chapter" style="background:${c}"`)));
  const fronts = [...pages("sq", D.common.map((c) => CardFace.common(c)), "Communs"), ...pages("sq", D.legendary.map((c) => V3.legendary(c)), "Légendaires"), ...pages("sq", itemsAdv, "Objets et Aventures"), ...chapters.flatMap((set, i) => pages("ch", set, `Chapitres du joueur ${i + 1}`)), ...pages("pr", D.writers.map(V3.preface), "Préfaces"), ...tokens];
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const backs = [...pages("sq", rep(24, () => back("Commun", "#5a4030")), "Dos des Communs (à imprimer 2 fois)", true), ...pages("sq", rep(24, () => back("Légendaire", "#1f3f63")), "Dos des Légendaires", true), ...pages("sq", rep(24, (i) => (i < 12 ? back("Objet", "#8a5a2b") : back("Aventure", "#6b4a8a"))), "Dos des Objets et des Aventures", true), ...SETS.flatMap((c, i) => pages("ch", rep(10, () => back("Chapitre", c)), `Dos des Chapitres du joueur ${i + 1}`, true))];
  const f0 = 3, f1 = 2 + fronts.length;
  document.getElementById("sheets").innerHTML = [rules, guide.replace("@F@", `${f0} à ${f1}`).replace("@B@", `${f1 + 1} à ${f1 + backs.length}`), ...fronts, ...backs].join("");

  document.fonts.ready.then(() => {
    const MM = 96 / 25.4, bad = [];
    for (const c of document.querySelectorAll(".cell[data-nw]")) {
      const el = c.firstElementChild, nw = +c.dataset.nw, k = (parseFloat(c.style.width) * MM) / nw;
      Object.assign(el.style, { width: `${nw}px`, height: `${(parseFloat(c.style.height) * MM) / k}px`, minHeight: "0", transform: `scale(${k})` });
      const over = () => el.scrollHeight > el.clientHeight + 1;
      for (let i = 0; i < 8 && over(); i += 1) for (const x of el.querySelectorAll(".fc-side, .fc-text, .writer-level-box")) x.style.fontSize = `${parseFloat(getComputedStyle(x).fontSize) - 0.4}px`;
      const mid = el.querySelector(".v3-mid");
      if (over() || (mid && mid.scrollHeight > mid.clientHeight + 1)) bad.push(el.innerText.slice(0, 40));
    }
    for (const s of document.querySelectorAll(".sheet")) if (s.scrollHeight > s.clientHeight + 1) bad.push(`page ${s.innerText.slice(0, 40)} ${s.scrollHeight}>${s.clientHeight}`);
    document.body.dataset.overflow = JSON.stringify(bad);
    document.body.dataset.ready = "1";
  });
})();
