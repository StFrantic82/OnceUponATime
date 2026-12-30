// Once Upon a Time — Print & Play (A4, real size, French). Tiles 44 mm, Chapters and Writers 63 mm.
(function () {
  I18N.setLang("fr", false); document.documentElement.lang = "fr";
  const SETS = PZ.PLAYERS, ten = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const back0 = (k) => V3.back(k).match(/<svg viewBox[\s\S]*?<\/svg>/)[0]; // the picture of a back, alone
  const sheet = (title, html) => `<section class="sheet"><header>${title}</header>${html}</section>`;
  const grid = (cls, list, cols, mm) => `<div class="grid" style="grid-template-columns:repeat(${cols},${mm}mm)">${list.map((h) => (h ? `<div class="cut ${cls}">${h}</div>` : "<div></div>")).join("")}</div>`;
  const pages = (title, cls, list, cols, rows, mm) => Array.from({ length: Math.ceil(list.length / (cols * rows)) }, (_, i) => sheet(title, grid(cls, list.slice(i * cols * rows, (i + 1) * cols * rows), cols, mm)));
  // The score pad (Matthieu, 27/12): one line for each of the 6 Chapters, one for the complete Chapters (28/12), one for the Writer, one for the total; the small box takes the number of the Chapter (useful for a tie)
  const VP = resourceIcon("vp", "PV"), CARD = `<svg class="p-ch" viewBox="0 0 40 40" aria-hidden="true"><g stroke="#7a5a34" stroke-width="1.4"><rect x="2" y="2" width="36" height="36" rx="3" fill="#fbf1d9"/><path d="M12 2v5h16V2M12 38v-5h16v5M2 12h5v16H2M38 12h-5v16h5" fill="#ecd9ae"/></g><rect x="13" y="13" width="14" height="14" rx="1.500" fill="#7a3a24"/><rect x="15" y="15" width="10" height="10" fill="none" stroke="#f3dfae" stroke-width="1"/></svg>`.replace("1.500", "1.5");
  const QUILL = back0("F").replace("<svg ", '<svg class="p-qu" ');
  const what = [[VP, "de ses tuiles"], ...(OUATENGINE.V2 ? [[PZ.slot("A"), "ses Aventures"], [`${VP}<em>×</em>`, "ses éléments, livre entier"]] : [[`${VP}<em>×</em>`, "ses éléments"], [PZ.slot("A"), "ses Aventures"]])].map(([a, b]) => `<li><span>${a}</span>${b}</li>`).join("");
  const four = (cls, inner = "") => SETS.map((c) => `<td class="${cls}" style="--c:${c[0]};--d:${c[1]}">${inner}</td>`).join("");
  const pad = `<div class="pad"><b class="pad-t">Once Upon a Time</b><table><tr class="nm"><th>Nom</th>${four("p-n")}</tr>${Array.from({ length: 6 }, (_, i) => `<tr class="ch">${i ? "" : `<th rowspan="6">${CARD}<b>Chapitres</b><ul>${what}</ul></th>`}${four("p-c", "<i></i>")}</tr>`).join("")}${OUATENGINE.V2 ? "" : `<tr class="co"><th><span class="p-l">${V3.whenIcon.full()}<span>Complets<small>${OUATENGINE.FULL}${VP} chacun</small></span></span></th>${four("")}</tr>`}<tr class="wr"><th><span class="p-l">${QUILL}Écrivain</span></th>${four("")}</tr><tr class="tot"><th><span class="p-l">${VP}Total</span></th>${four("")}</tr></table></div>`;
  const tiles = PZ.list().flatMap((c) => Array(c.k).fill(PZ.tile(c)));
  // Backs: no words, one picture for each kind: a castle (tiles), an open book (Chapters), a quill (Writers)
  const CASTLE = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M2.5 29.500V14.500L6 7l3.500 7.500V18h2v-2h2v2h5v-2h2v2h2v-3.500L26 7l3.500 7.500v15H20V25a4 4 0 0 0-8 0v4.500z"/><path d="M11.500 10L16 1.500 20.500 10H19.500v4.500h-7V10z"/></svg>`.replace(/\.500/g, ".5");
  const back = (k, c) => V3.back(k, c).replace(/<b>.*?<\/b>/, "");
  const tileBack = back("H", "#5a4632").replace(/<svg viewBox="0 0 32 32"[\s\S]*?<\/svg>/, CASTLE);
  const V2 = OUATENGINE.V2, keys = Object.keys(OUATENGINE.WR), writers = keys.map((w) => PZ.writer(w)), golden = keys.map((w) => PZ.writer(w, true)), mirror = (l) => l.map((_, i) => l[i - (i % 3) + 2 - (i % 3)]), writerBack = back("F", "#5a4632");
  document.getElementById("sheets").innerHTML = [...pages("Tuiles (44 × 44 mm)", "t", tiles, 4, 6, 44), ...SETS.flatMap((c, i) => pages(`Chapitres du joueur ${i + 1}`, "c", ten.map((v) => PZ.chapter(v, c[0])), 3, 4, 63)), ...pages(V2 ? "Écrivains, face claire" : "Écrivains", "c", writers.slice(0, 12), 3, 4, 63), ...(V2 ? pages("Les mêmes Écrivains, face dorée (à coller au dos, ou à imprimer en recto verso)", "c", mirror(golden.slice(0, 12)), 3, 4, 63) : []),
    // the last 4 Writers, the token and the backs of these 4 Writers on one sheet (Matthieu)
    sheet(V2 ? "4 derniers Écrivains, leurs faces dorées (à coller au dos) et jeton Premier joueur" : "4 derniers Écrivains, leurs dos (facultatif) et jeton Premier joueur", grid("c", [...writers.slice(12), PZ.first(), "", ...(V2 ? golden.slice(12) : Array(4).fill(writerBack))], 3, 63)),
    sheet("Carnet de score (à découper)", `<div class="pads">${pad.repeat(4)}</div>`),
    ...pages("Dos des tuiles, facultatif (à imprimer 4 fois)", "t bkt", Array(24).fill(tileBack), 4, 6, 44), ...SETS.flatMap((c, i) => pages(`Dos des Chapitres du joueur ${i + 1}, facultatif`, "c", Array(12).fill(back("H", c[1])), 3, 4, 63)), ...(V2 ? [] : pages("Dos des 12 premiers Écrivains, facultatif", "c", Array(12).fill(writerBack), 3, 4, 63))].join("");
  document.fonts.ready.then(() => { document.body.dataset.overflow = JSON.stringify([...document.querySelectorAll(".sheet")].filter((s) => s.scrollHeight > s.clientHeight + 1).map((s) => `${s.innerText.slice(0, 30)} ${s.scrollHeight}>${s.clientHeight}`)); document.body.dataset.ready = "1"; });
})();
