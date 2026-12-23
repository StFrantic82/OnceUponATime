// Once Upon a Time — Puzzle version: the pictures of the tiles, Chapters and Writers, and their texts. Shared by puzzle.js and puzzle-print.js.
// One medallion at the top left: its picture is the type of the tile, its colour is the tag. Bottom left: the side. Bottom right: the points, in symbols.
window.PZ = (function () {
  const P = OUATPUZZLE, TAG = { C: "Charm", F: "Strength", R: "DexteritySq", I: "Intelligence", M: "Sorcery" }, COL = { C: "#8e3f97", F: "#d8321f", R: "#ee9a1a", I: "#2f5f9e", M: "#2fa58c" };
  const TXT = {
    en: { C: "Common", L: "Legendary", O: "Item", A: "Adventure", X: "Item or Adventure", G: "Good", B: "Bad", tags: { C: "Charm", F: "Strength", R: "Cunning", I: "Intelligence", M: "Magic" }, here: "here", per: "{v} VP per {x} here.", kt: "different tag", bO: "{v} VP per Item in your whole book.", step: "{a} {x} here: {v} VP. {b}: {w} VP.", all: "{a} {x} here: {v} VP.", pure: "{a} {x} and no {y} here: {v} VP.", pair: "1 Good and 1 Bad here: {v} VP.", ty: "kinds of tiles", dt: "different tags", leg: "{v} VP.", empty: "space",
      W: { O: "{v} VP per Item", A: "{v} VP per Adventure", L: "{v} VP per Legendary", G: "{v} VP per Good", M: "{v} VP per Magic", gb: "{v} VP per Chapter with a Good and a Bad", empty: "{v} VP per empty space", full: "{v} VP per complete Chapter", tags3: "{v} VP per Chapter with 3 different tags", com2: "{v} VP per Chapter with 2 Commons" } },
    fr: { C: "Commun", L: "Légendaire", O: "Objet", A: "Aventure", X: "Objet ou Aventure", G: "Gentil", B: "Méchant", tags: { C: "Charme", F: "Force", R: "Ruse", I: "Intelligence", M: "Magie" }, here: "ici", per: "{v} PV par {x} ici.", kt: "tag différent", bO: "{v} PV par Objet dans tout votre livre.", step: "{a} {x} ici : {v} PV. {b} : {w} PV.", all: "{a} {x} ici : {v} PV.", pure: "{a} {x} et aucun {y} ici : {v} PV.", pair: "1 Gentil et 1 Méchant ici : {v} PV.", ty: "types de tuiles", dt: "tags différents", leg: "{v} PV.", empty: "place",
      W: { O: "{v} PV par Objet", A: "{v} PV par Aventure", L: "{v} PV par Légendaire", G: "{v} PV par Gentil", M: "{v} PV par Magie", gb: "{v} PV par Chapitre avec un Gentil et un Méchant", empty: "{v} PV par emplacement vide", full: "{v} PV par Chapitre complet", tags3: "{v} PV par Chapitre avec 3 tags différents", com2: "{v} PV par Chapitre avec 2 Communs" } },
    it: { C: "Comune", L: "Leggendario", O: "Oggetto", A: "Avventura", X: "Oggetto o Avventura", G: "Buono", B: "Cattivo", tags: { C: "Fascino", F: "Forza", R: "Astuzia", I: "Intelligenza", M: "Magia" }, here: "qui", per: "{v} PV per {x} qui.", kt: "tag diverso", bO: "{v} PV per Oggetto in tutto il libro.", step: "{a} {x} qui: {v} PV. {b}: {w} PV.", all: "{a} {x} qui: {v} PV.", pure: "{a} {x} e nessun {y} qui: {v} PV.", pair: "1 Buono e 1 Cattivo qui: {v} PV.", ty: "tipi di tessere", dt: "tag diversi", leg: "{v} PV.", empty: "spazio",
      W: { O: "{v} PV per Oggetto", A: "{v} PV per Avventura", L: "{v} PV per Leggendario", G: "{v} PV per Buono", M: "{v} PV per Magia", gb: "{v} PV per Capitolo con un Buono e un Cattivo", empty: "{v} PV per spazio vuoto", full: "{v} PV per Capitolo completo", tags3: "{v} PV per Capitolo con 3 tag diversi", com2: "{v} PV per Capitolo con 2 Comuni" } },
  };
  const L = () => TXT[I18N.lang] || TXT.en, fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
  const E0 = P.makeEngine(2, {}, 1), item = E0.item, adv = E0.adv, LV = E0.LV;
  const ico = (k) => resourceIcon(k, ""), VP = `<i class="vp">${ico("vp")}</i>`, name = (n) => tc(OUATNAMES[n]);
  const plural = (n, w) => (n > 1 && /[a-zé]$/.test(w) && I18N.lang !== "it" && !/s$/.test(w) && !Object.values(L().tags).includes(w) ? `${w}s` : w);
  // ---- symbols of the rules
  const slot = (t) => (t === "X" ? `<span class="v3-slot s-X" title="${esc(L().X)}" role="img" aria-label="${esc(L().X)}">${V3.slotIcon("O").replace(/^<span[^>]*>|<\/span>$/g, "")}${V3.slotIcon("A").replace(/^<span[^>]*>|<\/span>$/g, "")}</span>` : V3.slotIcon(t));
  const sym = (a) => (a[0] === "g" ? `<i class="tg">${ico(TAG[a[1]])}</i>` : a[0] === "t" ? slot(a[1]) : a[0] === "s" ? `<i class="tg">${ico(a[1] === "G" ? "Good" : "Bad")}</i>` : a[0] === "bO" ? slot("O") : a[0] === "ty" ? `<i class="ty">${["C", "L", "O", "A"].map((k) => `<u class="u-${k}"></u>`).join("")}</i>` : TAG_ICON);
  const word = (a) => (a[0] === "g" ? L().tags[a[1]] : a[0] === "t" || a[0] === "s" ? L()[a[1]] : L()[a[0]]);
  function rule(c) {
    if (c.t === "L") return `<b>${LV}</b>${VP}`;
    if (c.t === "O") { const r = item[c.n]; return `<b>${r.v}</b>${VP}<em>/</em>${sym(r.a)}${r.a[0] === "bO" ? `<i class="bk">${V3.whenIcon.full()}</i>` : ""}`; }
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n], k = a[0], n = (x, s) => `<span><b class="n">${x}</b>${s}</span>`, eq = (x) => `<em>:</em><b>${x}</b>${VP}`;
    if (k === "g" || k === "m" || k === "ty") { const lo = k === "g" ? 2 : k === "m" ? 1 : 3, s = sym(k === "m" ? ["g", "M"] : a); return `<span class="two">${n(lo, s)}${eq(v[0])}</span><span class="two">${n(lo + 1, s)}${eq(v[1])}</span>`; }
    if (k === "pure") return `${n(a[3], sym(["s", a[1]]))}${n(0, sym(["s", a[2]]))}${eq(v)}`;
    if (k === "pair") return `${sym(["s", "G"])}${sym(["s", "B"])}${eq(v)}`;
    return `${n(a[2], sym(k === "kt" ? ["kt"] : a))}${eq(v)}`;
  }
  function text(c) { // the same rule in words
    const l = L();
    if (c.t === "L") return fill(l.leg, { v: LV });
    if (c.t === "O") { const r = item[c.n]; return r.a[0] === "bO" ? fill(l.bO, { v: r.v }) : fill(l.per, { v: r.v, x: word(r.a) }); }
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n], k = a[0];
    if (k === "g" || k === "m" || k === "ty") { const lo = k === "g" ? 2 : k === "m" ? 1 : 3; return fill(l.step, { a: lo, b: lo + 1, x: k === "ty" ? l.ty : k === "m" ? l.tags.M : word(a), v: v[0], w: v[1] }); }
    if (k === "pure") return fill(l.pure, { a: a[3], x: plural(2, l[a[1]]), y: l[a[2]], v });
    if (k === "pair") return fill(l.pair, { v });
    return fill(l.all, { a: a[2], x: k === "kt" ? l.dt : plural(a[2], word(a)), v });
  }
  const about = (c) => [`${name(c.n)} · ${L()[c.t]}`, [...c.g].map((t) => L().tags[t]).join(" + "), c.s ? L()[c.s] : "", text(c)].filter(Boolean).join(" · ");
  // ---- faces
  function medal(c) {
    const g = [...c.g].map((t) => COL[t]), bg = !g.length ? "#efe0ba" : g.length < 2 || g[0] === g[1] ? g[0] : `linear-gradient(115deg, ${g[0]} 50%, ${g[1]} 50%)`;
    return `<span class="md ${g.length ? "" : "no"}" style="background:${bg}">${V3.slotIcon(c.t).replace(/^<span[^>]*>|<\/span>$/g, "")}${c.g.length > 1 && c.g[0] === c.g[1] ? `<b>×2</b>` : ""}</span>`;
  }
  const tile = (c) => `<span class="pt pt-${c.t}"><span class="ar">${CardArt.art(OUATNAMES[c.n])}</span>${medal(c)}<span class="nm">${esc(name(c.n))}</span>${c.s ? `<span class="sd">${ico(c.s === "G" ? "Good" : "Bad")}</span>` : ""}${c.t === "C" ? "" : `<span class="ru">${rule(c)}</span>`}</span>`;
  const POS = ["top", "left", "right", "bottom"];
  const spaces = (v) => P.CH[v].map((t, i) => [POS[i], t]).filter((x) => x[1]);
  const chapter = (v, color = "#7a3a24") => `<span class="pc" style="--c:${color}">${spaces(v).map(([p, t]) => `<i class="at-${p}">${slot(t)}</i>`).join("")}<b>${v}</b></span>`;
  const goalSym = (n) => { const [k, v] = P.WR[n], one = { O: slot("O"), A: slot("A"), L: slot("L"), G: sym(["s", "G"]), M: sym(["g", "M"]), empty: `<i class="mt"></i>`, full: V3.whenIcon.full() }[k], box = (s) => `<i class="bx">${s}</i>`; return `<span class="ru"><b>${v}</b>${VP}<em>/</em>${one || box(k === "gb" ? sym(["s", "G"]) + sym(["s", "B"]) : k === "tags3" ? `<b class="n">3</b>${TAG_ICON}` : `<b class="n">2</b>${slot("C")}`)}</span>`; };
  const goalText = (n) => fill(L().W[P.WR[n][0]], { v: P.WR[n][1] });
  const writer = (n) => `<span class="pw"><i class="at-top">${slot("*")}</i>${CardFace.writerPortrait(OUATNAMES[n])}<strong>${esc(name(n))}</strong>${goalSym(n)}<small>${esc(goalText(n))}</small></span>`;
  const list = () => [...P.CHARS.map(([k, n, t, s, g]) => ({ n, t, s, g, k })), ...P.ITEMS.map((i) => ({ n: i[0], t: "O", s: "", g: i[1], k: 1 })), ...P.ADV.map((a) => ({ n: a[0], t: "A", s: "", g: "", k: 1 }))];
  return { L, tile, chapter, writer, goalSym, goalText, slot, rule, text, about, name, list, spaces, medal, COL, POS };
})();
