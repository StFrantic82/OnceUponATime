// Once Upon a Time — Puzzle version: the pictures of the tiles, Chapters and Writers, and their texts. Shared by puzzle.js and puzzle-print.js.
// The tiles keep the layout of the normal version: a band with the tags, the name and the side, the picture with the type, the points below.
window.PZ = (function () {
  const P = OUATPUZZLE, TAG = { C: "Charm", F: "Strength", R: "DexteritySq", I: "Intelligence", M: "Sorcery" }, COL = { C: "#8e3f97", F: "#d8321f", R: "#ee9a1a", I: "#2f5f9e", M: "#2fa58c" };
  const TXT = {
    en: { C: "Common", L: "Legendary", O: "Item", A: "Adventure", X: "Item or Adventure", G: "Good", B: "Bad", tags: { C: "Charm", F: "Strength", R: "Cunning", I: "Intelligence", M: "Magic" }, here: "here", per: "{v} VP per {x} here.", kt: "different tag", bO: "{v} VP per Item in your whole book.", step: "{a} {x} here: {v} VP. {b}: {w} VP.", all: "{a} {x} here: {v} VP.", pure: "{a} {x} and no {y} here: {v} VP.", pair: "1 Good and 1 Bad here: {v} VP.", ty: "kinds of tiles", dt: "different tags", leg: "{v} VP.", empty: "space", wait: "A tile can wait here",
      W: { O: "{v} VP per Item", A: "{v} VP per Adventure", L: "{v} VP per Legendary", G: "{v} VP per Good", M: "{v} VP per Magic", gb: "{v} VP per Chapter with a Good and a Bad", empty: "{v} VP per empty space", full: "{v} VP per complete Chapter", tags3: "{v} VP per Chapter with 3 different tags", com2: "{v} VP per Chapter with 2 Commons" } },
    fr: { C: "Commun", L: "Légendaire", O: "Objet", A: "Aventure", X: "Objet ou Aventure", G: "Gentil", B: "Méchant", tags: { C: "Charme", F: "Force", R: "Ruse", I: "Intelligence", M: "Magie" }, here: "ici", per: "{v} PV par {x} ici.", kt: "tag différent", bO: "{v} PV par Objet dans tout votre livre.", step: "{a} {x} ici : {v} PV. {b} : {w} PV.", all: "{a} {x} ici : {v} PV.", pure: "{a} {x} et aucun {y} ici : {v} PV.", pair: "1 Gentil et 1 Méchant ici : {v} PV.", ty: "types de tuiles", dt: "tags différents", leg: "{v} PV.", empty: "place", wait: "Une tuile peut attendre ici",
      W: { O: "{v} PV par Objet", A: "{v} PV par Aventure", L: "{v} PV par Légendaire", G: "{v} PV par Gentil", M: "{v} PV par Magie", gb: "{v} PV par Chapitre avec un Gentil et un Méchant", empty: "{v} PV par emplacement vide", full: "{v} PV par Chapitre complet", tags3: "{v} PV par Chapitre avec 3 tags différents", com2: "{v} PV par Chapitre avec 2 Communs" } },
    it: { C: "Comune", L: "Leggendario", O: "Oggetto", A: "Avventura", X: "Oggetto o Avventura", G: "Buono", B: "Cattivo", tags: { C: "Fascino", F: "Forza", R: "Astuzia", I: "Intelligenza", M: "Magia" }, here: "qui", per: "{v} PV per {x} qui.", kt: "tag diverso", bO: "{v} PV per Oggetto in tutto il libro.", step: "{a} {x} qui: {v} PV. {b}: {w} PV.", all: "{a} {x} qui: {v} PV.", pure: "{a} {x} e nessun {y} qui: {v} PV.", pair: "1 Buono e 1 Cattivo qui: {v} PV.", ty: "tipi di tessere", dt: "tag diversi", leg: "{v} PV.", empty: "spazio", wait: "Una tessera può aspettare qui",
      W: { O: "{v} PV per Oggetto", A: "{v} PV per Avventura", L: "{v} PV per Leggendario", G: "{v} PV per Buono", M: "{v} PV per Magia", gb: "{v} PV per Capitolo con un Buono e un Cattivo", empty: "{v} PV per spazio vuoto", full: "{v} PV per Capitolo completo", tags3: "{v} PV per Capitolo con 3 tag diversi", com2: "{v} PV per Capitolo con 2 Comuni" } },
  };
  const L = () => TXT[I18N.lang] || TXT.en, fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
  const E0 = P.makeEngine(2, {}, 1), item = E0.item, adv = E0.adv, legv = (c) => E0.LEGV[P.icons(c)];
  const ico = (k) => resourceIcon(k, ""), VP = `<i class="vp">${ico("vp")}</i>`, name = (n) => tc(OUATNAMES[n]);
  const plural = (n, w) => (n > 1 && /[a-zé]$/.test(w) && I18N.lang !== "it" && !/s$/.test(w) && !Object.values(L().tags).includes(w) ? `${w}s` : w);
  // ---- symbols of the rules
  const slot = (t) => (t === "X" ? `<span class="v3-slot s-X" title="${esc(L().X)}" role="img" aria-label="${esc(L().X)}">${V3.slotIcon("O").replace(/^<span[^>]*>|<\/span>$/g, "")}${V3.slotIcon("A").replace(/^<span[^>]*>|<\/span>$/g, "")}</span>` : V3.slotIcon(t));
  const sym = (a) => (a[0] === "g" ? `<i class="tg">${ico(TAG[a[1]])}</i>` : a[0] === "t" ? slot(a[1]) : a[0] === "s" ? `<i class="tg">${ico(a[1] === "G" ? "Good" : "Bad")}</i>` : a[0] === "bO" ? slot("O") : a[0] === "ty" ? `<i class="ty">${["C", "L", "O", "A"].map((k) => `<u class="u-${k}"></u>`).join("")}</i>` : TAG_ICON);
  const word = (a) => (a[0] === "g" ? L().tags[a[1]] : a[0] === "t" || a[0] === "s" ? L()[a[1]] : L()[a[0]]);
  function rule(c) {
    if (c.t === "L") return `<b>${legv(c)}</b>${VP}`;
    if (c.t === "O") { const r = item[c.n]; return `<b>${r.v}</b>${VP}<em>/</em>${sym(r.a)}${r.a[0] === "bO" ? `<i class="bk">${V3.whenIcon.full()}</i>` : ""}`; }
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n], k = a[0], n = (x, s) => `<span><b class="n">${x}</b>${s}</span>`, eq = (x) => `<em>:</em><b>${x}</b>${VP}`;
    if (k === "g" || k === "m") { const lo = k === "g" ? 2 : 1, s = sym(k === "m" ? ["g", "M"] : a); return `<span class="two">${n(lo, s)}${eq(v[0])}</span><span class="two">${n(lo + 1, s)}${eq(v[1])}</span>`; }
    if (k === "pure") return `${n(a[3], sym(["s", a[1]]))}${n(0, sym(["s", a[2]]))}${eq(v)}`;
    if (k === "pair") return `${sym(["s", "G"])}${sym(["s", "B"])}${eq(v)}`;
    return `${n(a[2], sym(k === "kt" ? ["kt"] : a))}${eq(v)}`;
  }
  function text(c) { // the same rule in words
    const l = L();
    if (c.t === "L") return fill(l.leg, { v: legv(c) });
    if (c.t === "O") { const r = item[c.n]; return r.a[0] === "bO" ? fill(l.bO, { v: r.v }) : fill(l.per, { v: r.v, x: word(r.a) }); }
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n], k = a[0];
    if (k === "g" || k === "m") { const lo = k === "g" ? 2 : 1; return fill(l.step, { a: lo, b: lo + 1, x: k === "m" ? l.tags.M : word(a), v: v[0], w: v[1] }); }
    if (k === "pure") return fill(l.pure, { a: a[3], x: plural(2, l[a[1]]), y: l[a[2]], v });
    if (k === "pair") return fill(l.pair, { v });
    return fill(l.all, { a: a[2], x: k === "kt" ? l.dt : k === "ty" ? l.ty : plural(a[2], word(a)), v });
  }
  const about = (c) => [`${name(c.n)} · ${L()[c.t]}`, [...c.g].map((t) => L().tags[t]).join(" + "), [...c.s].map((s) => L()[s]).join(" + "), text(c)].filter(Boolean).join(" · ");
  // ---- faces. The sentences use the words that the card faces turn into icons (VP, Strength, Good...)
  const WORD = { C: "Charm", F: "Strength", R: "Dexterity", I: "Intelligence", M: "Sorcery" }, OF = { en: ["per", "here", "if"], fr: ["par", "ici", "si"], it: ["per", "qui", "se"] };
  const things = (a) => (a[0] === "g" ? WORD[a[1]] : a[0] === "t" || a[0] === "s" ? L()[a[1]] : L()[a[0]]);
  function phrase(c) {
    const l = L(), [per, here, si] = OF[I18N.lang] || OF.en;
    if (c.t === "L") return `${legv(c)} VP`;
    if (c.t === "O") { const q = item[c.n]; return q.a[0] === "bO" ? `${q.v} VP ${per} ${l.O}` : `${q.v} VP ${per} ${things(q.a)} ${here}`; }
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n], k = a[0];
    if (k === "g" || k === "m") return `${k === "g" ? "2 / 3" : "1 / 2"} ${k === "m" ? WORD.M : things(a)} ${here}${I18N.lang === "fr" ? " :" : ":"} ${v.join(" / ")} VP.`;
    if (k === "pure") return `${v} VP ${si} ${a[3]} ${l[a[1]]} ${{ en: "and", fr: "et", it: "e" }[I18N.lang] || "and"} 0 ${l[a[2]]} ${here}`;
    if (k === "pair") return `${v} VP ${si} 1 ${l.G} + 1 ${l.B} ${here}`;
    return `${v} VP ${si} ${a[2]} ${k === "kt" ? l.dt : k === "ty" ? l.ty.split(" ")[0] : things(a)} ${here}`;
  }
  const tagRow = (g) => [...g].map((t) => skillIcon(WORD[t])).join("");
  function tile(c) {
    // beyond three icons beside the name, the tags go on the picture
    const two = c.s.length > 1, many = c.g.length > 2 || c.g.length + c.s.length > 3, card = { name: OUATNAMES[c.n], alignment: c.s[0] === "G" ? "Good" : c.s ? "Bad" : "", icons: many ? "" : Object.entries([...c.g].reduce((o, t) => ({ ...o, [WORD[t]]: (o[WORD[t]] || 0) + 1 }), {})).map(([k, n]) => `${k} ${n}`).join(", "), effect: phrase(c), scoring: phrase(c), theme: "", number: "" };
    let html = c.t === "A" ? V3.quest(card) : V3.common(card).replace(/<span class="v3-type">.*?<\/span><\/?|<span class="v3-type">[\s\S]*?<\/svg><\/span><\/span>/, `<span class="v3-type">${V3.slotIcon(c.t)}</span>`);
    if (two) html = html.replace("</header>", `<span class="fc-align-ico">${ico(c.s[1] === "G" ? "Good" : "Bad")}</span></header>`);
    return `<span class="pzt pzt-${c.t} ${c.s ? "" : "nos"} ${two ? "two-s" : ""} ${c.s === "GB" ? "mix" : ""}">${many ? html.replace('<div class="fc-art">', `<div class="fc-art"><span class="pz-tags">${tagRow(c.g)}</span>`) : html}</span>`;
  }
  // small tile in a book: the tags, the side, and the points or the name
  const mini = (c) => `<span class="mini mi-${c.t}">${CardArt.art(OUATNAMES[c.n])}<span class="mi-tags">${tagRow(c.g)}</span>${c.s ? `<span class="mi-side">${[...c.s].map((s) => ico(s === "G" ? "Good" : "Bad")).join("")}</span>` : ""}${c.t === "C" ? `<span class="mi-name">${esc(name(c.n))}</span>` : `<span class="ru">${rule(c)}</span>`}</span>`;
  // how many of each tag are in the bag, the most frequent first
  const tagCount = () => { const n = {}; list().forEach((c) => [...c.g].forEach((t) => { n[t] = (n[t] || 0) + c.k; })); return Object.entries(n).sort((a, b) => b[1] - a[1]); };
  const tagKey = () => `<div class="pz-freq">${tagCount().map(([t, n]) => `<span>${skillIcon(WORD[t])}<b>${esc(L().tags[t])}</b> ×${n}</span>`).join("")}</div>`;
  const POS = ["top", "left", "right", "bottom"];
  const spaces = (v) => P.CH[v].map((t, i) => [POS[i], t]).filter((x) => x[1]);
  const chapter = (v, color = "#7a3a24") => `<span class="pc" style="--c:${color}">${spaces(v).map(([p, t]) => `<i class="at-${p}">${slot(t)}</i>`).join("")}<b>${v}</b></span>`;
  const goalSym = (n) => { const [k, v] = P.WR[n], one = { O: slot("O"), A: slot("A"), L: slot("L"), G: sym(["s", "G"]), M: sym(["g", "M"]), empty: `<i class="mt"></i>`, full: V3.whenIcon.full() }[k], box = (s) => `<i class="bx">${s}</i>`; return `<span class="ru"><b>${v}</b>${VP}<em>/</em>${one || box(k === "gb" ? sym(["s", "G"]) + sym(["s", "B"]) : k === "tags3" ? `<b class="n">3</b>${TAG_ICON}` : `<b class="n">2</b>${slot("C")}`)}</span>`; };
  const goalText = (n) => fill(L().W[P.WR[n][0]], { v: P.WR[n][1] });
  const CLOCK = `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11.500" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 9v7.500l5 3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
  const waits = () => `<span class="v3-slot s-W" title="${esc(L().wait)}" role="img" aria-label="${esc(L().wait)}">${CLOCK}</span>`;
  const writer = (n) => `<span class="pw"><i class="at-right">${waits()}</i>${CardFace.writerPortrait(OUATNAMES[n])}<strong>${esc(name(n))}</strong>${goalSym(n)}<small>${esc(goalText(n))}</small></span>`;
  const list = () => [...P.CHARS.map(([k, n, t, s, g]) => ({ n, t, s, g, k })), ...P.ITEMS.map((i) => ({ n: i[0], t: "O", s: "", g: i[1], k: 1 })), ...P.ADV.map((a) => ({ n: a[0], t: "A", s: "", g: "", k: 1 }))];
  return { L, tagCount, tagKey, tile, mini, waits, legv, chapter, writer, goalSym, goalText, slot, rule, text, about, name, list, spaces, COL, POS };
})();
