// Once Upon a Time — Print & Play (A4, real size, French). Tiles 44 mm, Chapters and Writers 63 mm.
(function () {
  I18N.setLang("fr", false); document.documentElement.lang = "fr";
  const SETS = PZ.PLAYERS, ten = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const sheet = (title, html) => `<section class="sheet"><header>${title}</header>${html}</section>`;
  const grid = (cls, list, cols, mm) => `<div class="grid" style="grid-template-columns:repeat(${cols},${mm}mm)">${list.map((h) => (h ? `<div class="cut ${cls}">${h}</div>` : "<div></div>")).join("")}</div>`;
  const pages = (title, cls, list, cols, rows, mm) => Array.from({ length: Math.ceil(list.length / (cols * rows)) }, (_, i) => sheet(title, grid(cls, list.slice(i * cols * rows, (i + 1) * cols * rows), cols, mm)));
  const lines = ["Personnages", "Chapitres", `Complets × ${OUATENGINE.FULL}`, "Aventures"].map((n) => [n, ""]).concat([["Écrivain", "wr"], ["Total", "tot"]]);
  const pad = `<div class="pad"><b class="pad-t">Once Upon a Time</b><table><tr class="nm"><th>Nom</th>${"<td></td>".repeat(4)}</tr>${lines.map(([n, c]) => `<tr class="${c}"><th>${n}</th>${"<td></td>".repeat(4)}</tr>`).join("")}</table></div>`;
  const tiles = PZ.list().flatMap((c) => Array(c.k).fill(PZ.tile(c)));
  // Backs: no words, one picture for each kind: a castle (tiles), an open book (Chapters), a quill (Writers)
  const CASTLE = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2.5 29.500V14.500L6 7l3.500 7.500V18h2v-2h2v2h5v-2h2v2h2v-3.500L26 7l3.500 7.500v15H20V25a4 4 0 0 0-8 0v4.500z"/><path d="M11.500 10L16 1.500 20.500 10H19.500v4.500h-7V10z"/></svg>`.replace(/\.500/g, ".5");
  const back = (k, c) => V3.back(k, c).replace(/<b>.*?<\/b>/, "");
  const tileBack = back("H", "#5a4632").replace(/<svg viewBox="0 0 32 32"[\s\S]*?<\/svg>/, CASTLE);
  const writers = Object.keys(OUATENGINE.WR).map(PZ.writer), writerBack = back("F", "#5a4632");
  document.getElementById("sheets").innerHTML = [...pages("Tuiles (44 × 44 mm)", "t", tiles, 4, 6, 44), ...SETS.flatMap((c, i) => pages(`Chapitres du joueur ${i + 1}`, "c", ten.map((v) => PZ.chapter(v, c[0])), 3, 4, 63)), ...pages("Écrivains", "c", writers.slice(0, 12), 3, 4, 63),
    // the last 4 Writers, the token and the backs of these 4 Writers on one sheet (Matthieu)
    sheet("4 derniers Écrivains, leurs dos (facultatif) et jeton Premier joueur", grid("c", [...writers.slice(12), PZ.first(), "", ...Array(4).fill(writerBack)], 3, 63)),
    sheet("Carnet de score (à découper)", `<div class="pads">${pad.repeat(4)}</div>`),
    ...pages("Dos des tuiles, facultatif (à imprimer 4 fois)", "t bkt", Array(24).fill(tileBack), 4, 6, 44), ...SETS.flatMap((c, i) => pages(`Dos des Chapitres du joueur ${i + 1}, facultatif`, "c", Array(12).fill(back("H", c[1])), 3, 4, 63)), ...pages("Dos des 12 premiers Écrivains, facultatif", "c", Array(12).fill(writerBack), 3, 4, 63)].join("");
  document.fonts.ready.then(() => { document.body.dataset.overflow = JSON.stringify([...document.querySelectorAll(".sheet")].filter((s) => s.scrollHeight > s.clientHeight + 1).map((s) => `${s.innerText.slice(0, 30)} ${s.scrollHeight}>${s.clientHeight}`)); document.body.dataset.ready = "1"; });
})();
