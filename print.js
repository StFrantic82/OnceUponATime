// Once Upon a Time V3 — Print & Play of the test prototype (A4, real size, French only for now).
// All the pieces that go around a Chapter are 46 mm tiles, and Chapters 63 mm squares, so that a full block stays small on the table.
(function () {
  I18N.setLang("fr", false);
  document.documentElement.lang = "fr";
  const D = GAME_DATA;
  const SETS = ["#7a3a24", "#2f5d8a", "#3f7a32", "#6b4a8a"];
  const S = V3.slotIcon;
  const K = {
    sq: { w: 46, h: 46, nw: 209, cols: 4, rows: 6 },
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
  const back = V3.back;
  const ico = resourceIcon;
  const small = (n) => ({ C: S("C"), L: S("L") })[n];
  const lot = (c, l) => `<span class="lot">${small("C").repeat(c)}${small("L").repeat(l)}</span>`;

  const rules = sheet("Règles de la partie de test", `<div class="rules">
    <h1>Once Upon a Time</h1>
    <p>Chaque Chapitre que vous jouez reste devant vous. Placez autour de lui des personnages, des Objets et des Aventures. Après 6 manches, le plus de points de victoire (${ico("vp", "PV")}) gagne.</p>
    <div class="cols"><div>
    <h2>Mise en place</h2><ul>
      <li>Mélangez séparément les Communs, les Légendaires, les Objets et les Aventures.</li>
      <li>Révélez des Objets et des Aventures : <b>nombre de joueurs + 1</b> de chaque. Posez les 8 marque-pages à côté.</li>
      <li>Chacun pioche 2 Écrivains, en garde 1 et prend les pièces indiquées.</li>
      <li>Chacun mélange ses 10 Chapitres et en pioche 4.</li>
      <li>Désignez le premier joueur au hasard.</li></ul>
    <h2>Une manche</h2><ol>
      <li><b>Révélez les lots</b> selon le nombre de joueurs :
        <table class="lots"><tr><th>2 joueurs</th><td>${lot(0, 1)}${lot(2, 0)}${lot(1, 1)}</td></tr><tr><th>3 joueurs</th><td>${lot(0, 1)}${lot(2, 0)}${lot(1, 1)}${lot(1, 1)}</td></tr><tr><th>4 joueurs</th><td>${lot(0, 1)}${lot(1, 1)}${lot(0, 2)}${lot(2, 0)}${lot(2, 0)}</td></tr></table></li>
      <li><b>Jouez un Chapitre</b>, à partir du premier joueur, dans le sens horaire. Vous ne pouvez pas jouer un numéro déjà joué cette manche.</li>
      <li><b>Jouez les tours</b>, du plus grand Chapitre au plus petit. En cas d’égalité, le plus proche du premier joueur passe devant.</li>
      <li><b>Fin de manche</b> : défaussez les personnages restants, complétez les Objets et les Aventures, et piochez 1 Chapitre. Qui a joué le plus grand Chapitre devient premier joueur.</li></ol>
    <h2>Fin de partie</h2>
    <p>Après 6 manches, additionnez vos jetons ${ico("vp", "PV")}, puis les effets de fin de partie (${ico("endgame", "Fin")}) de vos Chapitres et de vos tuiles, et le niveau 3 de votre Écrivain. Égalité : victoire partagée.</p>
    <h2>Les marque-pages</h2>
    <p>Quand vous en gagnez un, prenez-le parmi ceux qui restent et posez-le sur le Chapitre de la tuile (Collodi : au choix). Il ajoute son tag au Chapitre, ou donne aussitôt 1 ${ico("vp", "PV")}, ${ico("coins", "pièce")} ou ${ico("xp", "XP")} par tag différent de ce Chapitre, ou 1 déplacement ou échange.</p>
    </div><div>
    <h2>Votre tour</h2><ol>
      <li><b>Posez votre Chapitre</b> devant vous. Son effet ${ico("instant", "Instant")} s’applique une fois, au moment de votre choix pendant ce tour.</li>
      <li><b>Prenez un lot</b> et placez ses tuiles dans des emplacements compatibles, autour de n’importe quel Chapitre. Si aucun n’est libre, défaussez la nouvelle tuile, ou une ancienne pour prendre sa place. Une tuile défaussée sans être placée ne donne rien.</li>
      <li><b>Achetez 1 Objet</b> si vous voulez. Il lui faut un emplacement libre.</li>
      <li><b>Prenez 1 Aventure</b> si l’effet immédiat de votre Chapitre, ou un autre effet, vous en donne une. Placez-la dans n’importe quel emplacement compatible libre.</li>
      <li><b>Placez tout votre XP</b> (${ico("xp", "XP")}) sur votre Écrivain ou sur vos Légendaires bloqués. L’XP placé ne bouge plus. S’il ne reste aucune case, gardez-le : il ira sur la prochaine case XP libre.</li></ol>
    <h2>À savoir</h2><ul>
      <li><b>Chapitre complet</b> : dès que toutes ses places sont prises, gagnez son effet ${"« Quand complété »"}. Posez un repère ✓ dessus : c’est une seule fois par Chapitre.</li>
      <li><b>Tag Magie</b> ${skillIcon("Sorcery")} : c’est un joker. Pour chaque effet, il compte comme le tag de votre choix, sans être un 5<sup>e</sup> tag différent.</li>
      <li><b>Légendaire</b> : ses tags comptent tout de suite. Son effet se débloque quand ses cases XP sont pleines. S’il est défaussé, son XP est perdu.</li>
      <li><b>Piocher 3 Communs</b> : placez-en 1, défaussez les autres.</li>
      <li><b>« Ici »</b> : dans le Chapitre où se trouve la tuile. Sinon, l’effet compte tout votre livre.</li>
      <li><b>Types de tuiles</b> : il y en a 4 : Commun, Légendaire, Objet et Aventure.</li>
      <li><b>Échanger ou déplacer</b> : la tuile doit convenir à son nouvel emplacement.</li></ul>
    </div></div>
    <h2>Les emplacements</h2><div class="keys">${[["C", "Commun"], ["L", "Légendaire"], ["P", "Commun ou Légendaire"], ["G", "Personnage Gentil"], ["B", "Personnage Méchant"], ["O", "Objet"], ["A", "Aventure"], ["*", "N’importe quelle tuile"]].map(([s, n]) => `<span>${S(s)}${n}</span>`).join("")}</div>
  </div>`, "rules-sheet");

  const guide = sheet("Impression et observations", `<div class="rules">
    <h1>Avant de découper</h1>
    <p>Imprimez en couleur sur du papier A4 épais, à <b>100 %</b> (« taille réelle »). Cette barre doit mesurer 10 cm :</p><div class="ruler"></div>
    <ul><li>Pages <b>@F@</b> : le matériel à découper, en recto seul. Collez les tuiles sur du carton fin pour les manipuler plus facilement. De petits cubes remplacent bien les jetons XP.</li><li>Pages <b>@B@</b> : les dos, facultatifs. Imprimez chaque page au verso de la page du même type (recto verso, bord long). Sans les dos, utilisez des protège-cartes opaques.</li></ul>
    <h2>Le matériel</h2><p>${D.common.length} Communs, ${D.legendary.length} Légendaires, ${D.items.length} Objets et 12 Aventures (tuiles de 46 × 46 mm) ; 40 Chapitres, 10 par joueur (63 × 63 mm) ; 8 Écrivains (70 × 105 mm) ; 40 pièces, 40 XP, 30 PV de valeur 1, 10 PV de valeur 5, 8 marque-pages, 28 repères ✓, 1 jeton Premier joueur.</p>
    <h2>Un bloc sur la table</h2>
    <div class="block-demo">${[["L", "top"], ["C", "left"], ["C", "right"], ["O", "bottom"]].map(([s, p]) => `<div class="bd bd-${p}">${S(s)}</div>`).join("")}<div class="bd bd-mid">Chapitre 2</div><p>Un bloc à 4 tuiles mesure <b>15,5 × 15,5 cm</b>. Les blocs sans tuile en haut ou en bas sont plus petits.</p></div>
    <h2>À observer pendant la partie</h2>
    <table class="notes">${["Durée de la partie, et nombre de joueurs", "Place prise par un joueur (largeur × profondeur)", "Les 6 blocs restent-ils lisibles de l’autre côté de la table ?", "Combien de fois a-t-on défaussé une tuile faute de place ?", "Chapitres jamais joués, ou toujours joués", "Légendaires restés bloqués", "Le décompte final : durée, erreurs", "Moment le plus amusant, moment le plus long"].map((q) => `<tr><th>${q}</th><td></td></tr>`).join("")}</table>
  </div>`, "rules-sheet");

  const tok = (cls, html, n) => `<div class="tok ${cls}">${html}</div>`.repeat(n);
  const tokens = [
    sheet("Pièces et points de victoire", `<div class="toks">${tok("t18", ico("coins", "pièce"), 40)}${tok("t18", ico("vp", "PV"), 30)}${tok("t18 five", `${ico("vp", "PV")}<b>5</b>`, 10)}</div>`),
    sheet("XP, marque-pages, repères et Premier joueur", `<div class="toks">${tok("t12", ico("xp", "XP"), 40)}</div><div class="toks">${D.marks.map((m) => tok("mark", V3.mark(m), 1)).join("")}</div><div class="toks">${tok("t12 okk", "✓", 28)}</div><div class="toks"><div class="tok first"><b>1</b>Premier joueur</div></div>
      <table class="score"><tr><th>Partie de test</th>${"<td></td>".repeat(4)}</tr>${["Écrivain choisi", "Jetons PV", "Chapitre joué, manche 1", "Manche 2", "Manche 3", "Manche 4", "Manche 5", "Manche 6", "Écrivain : son niveau 3", "Total"].map((r) => `<tr><th>${r}</th>${"<td></td>".repeat(4)}</tr>`).join("")}</table><p class="tip">Pour chaque manche, notez le numéro du Chapitre et tous les PV de son bloc.</p>`),
  ];
  // Commons, Legendaries, Items and Adventures follow each other, so that their 92 tiles fill 4 sheets; the backs follow the same order
  const tiles3 = [["C", D.common, V3.common], ["L", D.legendary, V3.legendary], ["O", D.items, V3.item], ["A", D.quests, V3.quest]].flatMap(([k, list, face]) => list.map((c) => [k, face(c)]));
  const chapters = SETS.map((c) => D.actions.map((a) => V3.chapter(a).replace('class="v3-chapter"', `class="v3-chapter" style="background:${c}"`)));
  const fronts = [...pages("sq", tiles3.map((x) => x[1]), "Communs, Légendaires, Objets et Aventures"), ...chapters.flatMap((set, i) => pages("ch", set, `Chapitres du joueur ${i + 1}`)), ...pages("pr", D.writers.map(V3.preface), "Écrivains"), ...tokens];
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const backs = [...pages("sq", tiles3.map((x) => back(x[0])), "Dos des Communs, Légendaires, Objets et Aventures", true), ...SETS.flatMap((c, i) => pages("ch", rep(10, () => back("H", c)), `Dos des Chapitres du joueur ${i + 1}`, true)), ...pages("pr", rep(4, () => back("F")), "Dos des Écrivains (à imprimer 2 fois)", true)];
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
