// Once Upon a Time — the pictures of the tiles, Chapters and Writers, and their texts. Shared by play.js and print.js.
// A tile: a band with the tags, the name and the side, the picture with the type, the points below.
window.PZ = (function () {
  const P = OUATENGINE, TAG = { C: "Charm", F: "Strength", R: "DexteritySq", I: "Intelligence", M: "Sorcery" }, COL = { C: "#8e3f97", F: "#d8321f", R: "#ee9a1a", I: "#2f5f9e", M: "#2fa58c" };
  P.ADV.forEach((x) => { OUATNAMES[x[0]] = "Adventure"; }); // one name and one picture for all of them (Matthieu)
  const TXT = {
    en: { chN: "Chapter", dr: "Place a tile on the space with the + symbol: draw 1 tile.", chT: "{w} VP per {x}.", C: "Common", L: "Legendary", O: "Item", A: "Adventure", G: "Good", B: "Bad", tags: { C: "Charm", F: "Strength", R: "Cunning", I: "Intelligence", M: "Magic" }, here: "here", two: "{x} in your book: {v} VP. {b}: {w} VP.", ad: { each: ["{a} tile of each kind", "{a} tiles of each kind"], tags: ["{a} of each tag", "{a} of each tag"], full: ["", "{a} complete Chapters (no empty space)"], gb: ["", "{a} pairs of a Good and a Bad"], lc: ["", "{a} pairs of a Legendary and a Common"], oa: ["", "{a} pairs of an Item and an Adventure"], same: ["", "{a} times the same tag"], more: ["{a} more Bad than Good", "{a} more Bad than Good"], all: ["", "{a} tiles"] }, leg: "{v} VP.", empty: "space", wait: "A tile can wait here",
      W: { O: "{v} VP per Item", adv1: "{v} VP per Chapter with an Adventure", L: "{v} VP per Legendary", bad2: "{v} VP per Chapter with 2 Bad", F: "{v} VP per Strength", R: "{v} VP per Cunning", I: "{v} VP per Intelligence", M: "{v} VP per Magic", gb: "{v} VP per Chapter with a Good and a Bad", C: "{v} VP per Charm", full: "{v} VP per complete Chapter", tags2: "{v} VP per Chapter with 2 different tags", com2: "{v} VP per Chapter with 2 Commons", ty3: "{v} VP per Chapter with 3 kinds of tiles", low: "{v} VP per Chapter numbered 1 to 5", high: "{v} VP per Chapter numbered 6 to 10" } },
    fr: { chN: "Chapitre", dr: "Placez une tuile sur la place avec le symbole + : piochez 1 tuile.", chT: "{w} PV par {x}.", C: "Commun", L: "Légendaire", O: "Objet", A: "Aventure", G: "Gentil", B: "Méchant", tags: { C: "Charme", F: "Force", R: "Ruse", I: "Intelligence", M: "Magie" }, here: "ici", two: "{x} dans votre livre : {v} PV. {b} : {w} PV.", ad: { each: ["{a} tuile de chaque type", "{a} tuiles de chaque type"], tags: ["{a} de chaque tag", "{a} de chaque tag"], full: ["", "{a} Chapitres complets (sans place vide)"], gb: ["", "{a} paires d’un Gentil et d’un Méchant"], lc: ["", "{a} paires d’un Légendaire et d’un Commun"], oa: ["", "{a} paires d’un Objet et d’une Aventure"], same: ["", "{a} fois le même tag"], more: ["{a} Méchant de plus que de Gentils", "{a} Méchants de plus que de Gentils"], all: ["", "{a} tuiles"] }, leg: "{v} PV.", empty: "place", wait: "Une tuile peut attendre ici",
      W: { O: "{v} PV par Objet", adv1: "{v} PV par Chapitre avec une Aventure", L: "{v} PV par Légendaire", bad2: "{v} PV par Chapitre avec 2 Méchants", F: "{v} PV par Force", R: "{v} PV par Ruse", I: "{v} PV par Intelligence", M: "{v} PV par Magie", gb: "{v} PV par Chapitre avec un Gentil et un Méchant", C: "{v} PV par Charme", full: "{v} PV par Chapitre complet", tags2: "{v} PV par Chapitre avec 2 tags différents", com2: "{v} PV par Chapitre avec 2 Communs", ty3: "{v} PV par Chapitre avec 3 types de tuiles", low: "{v} PV par Chapitre de 1 à 5", high: "{v} PV par Chapitre de 6 à 10" } },
    it: { chN: "Capitolo", dr: "Piazza una tessera sullo spazio con il simbolo +: pesca 1 tessera.", chT: "{w} PV per {x}.", C: "Comune", L: "Leggendario", O: "Oggetto", A: "Avventura", G: "Buono", B: "Cattivo", tags: { C: "Fascino", F: "Forza", R: "Astuzia", I: "Intelligenza", M: "Magia" }, here: "qui", two: "{x} nel tuo libro: {v} PV. {b}: {w} PV.", ad: { each: ["{a} tessera di ogni tipo", "{a} tessere di ogni tipo"], tags: ["{a} di ogni tag", "{a} di ogni tag"], full: ["", "{a} Capitoli completi (senza spazi vuoti)"], gb: ["", "{a} coppie di un Buono e un Cattivo"], lc: ["", "{a} coppie di un Leggendario e un Comune"], oa: ["", "{a} coppie di un Oggetto e un’Avventura"], same: ["", "{a} volte lo stesso tag"], more: ["{a} Cattivo in più dei Buoni", "{a} Cattivi in più dei Buoni"], all: ["", "{a} tessere"] }, leg: "{v} PV.", empty: "spazio", wait: "Una tessera può aspettare qui",
      W: { O: "{v} PV per Oggetto", adv1: "{v} PV per Capitolo con un’Avventura", L: "{v} PV per Leggendario", bad2: "{v} PV per Capitolo con 2 Cattivi", F: "{v} PV per Forza", R: "{v} PV per Astuzia", I: "{v} PV per Intelligenza", M: "{v} PV per Magia", gb: "{v} PV per Capitolo con un Buono e un Cattivo", C: "{v} PV per Fascino", full: "{v} PV per Capitolo completo", tags2: "{v} PV per Capitolo con 2 tag diversi", com2: "{v} PV per Capitolo con 2 Comuni", ty3: "{v} PV per Capitolo con 3 tipi di tessere", low: "{v} PV per Capitolo da 1 a 5", high: "{v} PV per Capitolo da 6 a 10" } },
  };
  const L = () => TXT[I18N.lang] || TXT.en, fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
  const E0 = P.makeEngine(2, {}, 1), adv = E0.adv, legv = P.legVP, flat = (c) => (c.t === "C" ? P.COMVP - P.icons(c) : legv(c));
  const ico = (k) => resourceIcon(k, ""), VP = `<i class="vp">${ico("vp")}</i>`, name = (n) => (adv[n] ? L().A : tc(OUATNAMES[n]));
  const plural = (n, w) => (n < 2 || Object.values(L().tags).includes(w) ? w : I18N.lang === "it" ? { Comune: "Comuni", Leggendario: "Leggendari", Oggetto: "Oggetti", Avventura: "Avventure", Buono: "Buoni", Cattivo: "Cattivi" }[w] || w : I18N.lang === "en" ? { Common: "Commons", Legendary: "Legendaries", Item: "Items", Adventure: "Adventures", Good: "Good icons", Bad: "Bad icons" }[w] || w : `${w}s`);
  // ---- symbols of the rules
  const slot = (t) => V3.slotIcon(t);
  // the draw symbol, on 3 Chapters: a tile and a plus
  const drawIcon = `<i class="dr"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4.500" fill="#5a4632" stroke="#fff8e6" stroke-width="2.500"/><path d="M12 6.500v11M6.500 12h11" stroke="#ffd98a" stroke-width="3.500" stroke-linecap="round"/></svg></i>`.replace(/\.500/g, ".5");
  const sym = (a) => (a[0] === "g" ? `<i class="tg">${ico(TAG[a[1]])}</i>` : a[0] === "t" ? slot(a[1]) : a[0] === "s" ? `<i class="tg">${ico(a[1] === "G" ? "Good" : "Bad")}</i>` : a[0] === "ty" ? `<i class="ty">${["C", "L", "O", "A"].map((k) => `<u class="u-${k}"></u>`).join("")}</i>` : TAG_ICON);
  // what an Adventure counts, in icons: all of them read "icon: low / high" (Matthieu)
  const counted = (a) => { const k = a[0], g = sym(["s", "G"]), b = sym(["s", "B"]); return k === "g" || k === "t" || k === "s" ? sym(a) : k === "each" ? `<i class="k4">${["C", "L", "O", "A"].map(slot).join("")}</i>` : k === "tags" ? TAG_ICON : k === "same" ? `<b class="eq">=</b>${TAG_ICON}` : k === "full" ? V3.whenIcon.full() : k === "gb" ? g + b : k === "lc" ? slot("L") + slot("C") : k === "oa" ? slot("O") + slot("A") : k === "more" ? `${b}<b class="eq">−</b>${g}` : slot("*"); };
  const word = (a) => (a[0] === "g" ? L().tags[a[1]] : a[0] === "t" || a[0] === "s" ? L()[a[1]] : L()[a[0]]);
  function rule(c) {
    if (c.t === "L" || c.t === "C") return flat(c) ? `<b>${flat(c)}</b>${VP}` : "";
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n];
    return `<span class="adt"><span>${counted(a)}</span><b>${a[2]}</b><b>${a[3]}</b><span class="g">${VP}</span><b class="g">${v[0]}</b><b class="g">${v[1]}</b></span>`; // the same table as on the tile
  }
  const what = (a) => (L().ad[a[0]] ? fill(L().ad[a[0]][a[2] > 1 ? 1 : 0], { a: a[2] }) : `${a[2]} ${plural(a[2], word(a))}`);
  function text(c) { // the same rule in words
    const l = L();
    if (c.t === "L" || c.t === "C") return flat(c) ? fill(l.leg, { v: flat(c) }) : "";
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n], x = what(a);
    return fill(l.two, { x, v: v[0], b: a[3], w: v[1] });
  }
  const about = (c) => [c.t === "A" ? L().A : `${name(c.n)} · ${L()[c.t]}`, [...c.g].map((t) => L().tags[t]).join(" + "), [...c.s].map((s) => L()[s]).join(" + "), text(c)].filter(Boolean).join(" · ");
  // ---- faces. The sentences use the words that the card faces turn into icons (VP, Strength, Good...)
  const WORD = { C: "Charm", F: "Strength", R: "Dexterity", I: "Intelligence", M: "Sorcery" };
  function phrase(c) {
    if (c.t === "L" || c.t === "C") return flat(c) ? `${flat(c)} VP` : "";
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n];
    return `${a[2]} / ${a[3]} Charm: ${v.join(" / ")} VP.`; // "Charm" is then replaced by the icons of what is counted
  }
  const tagRow = (g) => [...g].map((t) => skillIcon(WORD[t])).join("");
  function tile(c) {
    // beyond three icons beside the name, the tags go on the picture
    const two = c.s.length > 1, many = c.g.length > 2 || c.g.length + c.s.length > 3, card = { name: OUATNAMES[c.n], alignment: c.s[0] === "G" ? "Good" : c.s ? "Bad" : "", icons: many ? "" : Object.entries([...c.g].reduce((o, t) => ({ ...o, [WORD[t]]: (o[WORD[t]] || 0) + 1 }), {})).map(([k, n]) => `${k} ${n}`).join(", "), effect: phrase(c), scoring: phrase(c), theme: "", number: "" };
    let html = c.t === "A" ? V3.quest(card) : V3.common(card).replace(/<span class="v3-type">.*?<\/span><\/?|<span class="v3-type">[\s\S]*?<\/svg><\/span><\/span>/, `<span class="v3-type">${V3.slotIcon(c.t)}</span>`);
    if (c.t === "A") html = html.replace(/(<header class="fc-name"[^>]*>)[^<]*/, `$1${L().A}`).replace(/(<span class="q-label q-what">)[\s\S]*?(<\/span><span class="q-spacer">)/, (_, x, y) => x + counted(adv[c.n].a) + y);
    if (two) html = html.replace("</header>", `<span class="fc-align-ico">${ico(c.s[1] === "G" ? "Good" : "Bad")}</span></header>`);
    return `<span class="pzt pzt-${c.t} ${c.s ? "" : "nos"} ${two ? "two-s" : ""} ${c.s === "GB" ? "mix" : ""}">${many ? html.replace('<div class="fc-art">', `<div class="fc-art"><span class="pz-tags">${tagRow(c.g)}</span>`) : html}</span>`;
  }
  // small tile in a book: the tags, the side, and the points or the name
  const mini = (c) => `<span class="mini mi-${c.t}${c.g.length > 2 ? " mi-3" : ""}">${CardArt.art(OUATNAMES[c.n])}<span class="mi-tags">${tagRow(c.g)}</span>${c.s ? `<span class="mi-side">${[...c.s].map((s) => ico(s === "G" ? "Good" : "Bad")).join("")}</span>` : ""}${c.t === "C" ? `<span class="mi-name">${esc(name(c.n))}</span>` : ""}${rule(c) ? `<span class="ru">${rule(c)}</span>` : ""}</span>`;
  // how many of each tag are in the bag, the most frequent first
  const tagCount = () => { const n = {}; list().forEach((c) => [...c.g].forEach((t) => { n[t] = (n[t] || 0) + c.k; })); return Object.entries(n).sort((a, b) => b[1] - a[1]); };
  const tagKey = () => `<div class="pz-freq">${tagCount().map(([t, n]) => `<span>${skillIcon(WORD[t])}<b>${esc(L().tags[t])}</b></span>`).join("")}</div>`;
  const POS = ["top", "left", "right", "bottom"];
  // Chapter: a notch for each space with the icon of what goes there; in the middle its number and its VP for each of its element around it; now: its points in the game
  const spaces = (v) => ({ 2: ["top", "bottom"], 3: ["top", "left", "right"], 4: POS })[P.CH[v][0].length];
  const chapterText = (v) => { const [, k, n] = P.CH[v]; return fill(L().chT, { w: n, x: word([...k]) }); };
  const drawText = (v) => (P.CH[v][3] === undefined ? "" : ` ${L().dr}`);
  // the number of a Chapter is set in an ornament, like the head of a chapter in an old book: no text on the card (Matthieu)
  const HALF = `<path d="M45 33C36 35 33 23 22 22C12 21 6 28 9 35C11 40 19 40 19 34C19 31 15 30 14 33"/><path d="M40 35C36 43 28 45 23 41"/><path d="M50 13C46 7 38 7 37 12C36.500 15 40 16.500 41 14"/><path d="M50 53C44 49 36 49 30 53"/><path class="f" d="M31 25C31 18 26 14 19 14C20 20 24 25 31 25Z"/><path class="f" d="M33 39C35 45 32 49 27 51C25 46 27 41 33 39Z"/><circle class="f" cx="5" cy="24" r="1.800"/><circle class="f" cx="26" cy="54.500" r="1.500"/>`.replace(/\.(\d)00/g, ".$1");
  const FLEURON = `<svg viewBox="0 0 140 60" aria-hidden="true"><g>${HALF}</g><g transform="matrix(-1 0 0 1 140 0)">${HALF}</g><path class="f" d="M70 3L74.500 9L70 15L65.500 9Z"/><path class="f" d="M70 50.500L73 54L70 57.500L67 54Z"/><path d="M53 9.500H62M78 9.500H87M54 54H64M76 54H86"/></svg>`.replace(/\.500/g, ".5");
  const chapter = (v, color = "#7a3a24", now = "") => { const [sl, k, n, d] = P.CH[v]; return `<span class="pc" style="--c:${color}" role="img" aria-label="${L().chN} ${v}">${spaces(v).map((p, i) => `<i class="at-${p}">${slot(sl[i])}${i === d ? drawIcon : ""}</i>`).join("")}<span class="ct">${FLEURON}<b>${v}</b></span><span class="go"><b>${n}</b>${VP}<em>×</em>${sym([...k])}</span>${now}</span>`; };
  const goalSym = (n) => { const [k, v] = P.WR[n], one = { O: slot("O"), L: slot("L"), F: sym(["g", "F"]), R: sym(["g", "R"]), I: sym(["g", "I"]), M: sym(["g", "M"]), C: sym(["g", "C"]), full: V3.whenIcon.full() }[k], box = (s) => `<i class="bx">${s}</i>`; return `<span class="ru"><b>${v}</b>${VP}<em>×</em>${one || box(k === "gb" ? sym(["s", "G"]) + sym(["s", "B"]) : k === "tags2" ? `<b class="n">2</b>${TAG_ICON}` : k === "adv1" ? slot("A") : k === "bad2" ? `<b class="n">2</b>${sym(["s", "B"])}` : k === "ty3" ? `<b class="n">3</b>${sym(["ty"])}` : k === "low" ? `<b class="n num">1-5</b>` : k === "high" ? `<b class="n num">6-10</b>`: `<b class="n">2</b>${slot("C")}`)}</span>`; };
  const goalText = (n) => fill(L().W[P.WR[n][0]], { v: P.WR[n][1] });
  const CLOCK = `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11.500" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 9v7.500l5 3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
  const waits = () => `<span class="v3-slot s-W" title="${esc(L().wait)}" role="img" aria-label="${esc(L().wait)}">${CLOCK}</span>`;
  // First player token (no words): an inkwell and its quill, on gold
  const first = () => `<svg class="p1" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30.5" fill="#f2b632" stroke="#7a3a16" stroke-width="3"/><circle cx="32" cy="32" r="24.5" fill="#ffe7a8" stroke="#c98a14" stroke-width="1.5"/><path d="M34 33C35 22 41 13 51 9c1 10-3 19-13 24z" fill="#fff" stroke="#2a170c" stroke-width="2" stroke-linejoin="round"/><path d="M31 41C36 29 42 19 50 10" fill="none" stroke="#2a170c" stroke-width="2" stroke-linecap="round"/><path d="M22 33h17v5c5 2 7 5 7 9v3q0 3-3 3H18q-3 0-3-3v-3c0-4 2-7 7-9z" fill="#2f4d8a" stroke="#2a170c" stroke-width="2.4" stroke-linejoin="round"/><path d="M20 44c1-2 2-3 4-4" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".75"/></svg>`;
  const writer = (n) => `<span class="pw"><i class="at-right">${waits()}</i>${CardFace.writerPortrait(OUATNAMES[n])}<strong>${esc(name(n))}</strong>${goalSym(n)}<small>${esc(goalText(n))}</small></span>`;
  const list = () => [...P.CHARS.map(([k, n, t, s, g]) => ({ n, t, s, g, k })), ...P.ITEMS.map((i) => ({ n: i[1], t: "O", s: i[3], g: i[2], k: i[0] })), ...P.ADV.map((a) => ({ n: a[0], t: "A", s: "", g: "", k: 1 }))];
  return { what, counted, first, L, tagIcon: (t) => skillIcon(WORD[t]), tagCount, tagKey, tile, mini, waits, legv, chapter, chapterText, drawText, drawIcon, writer, goalSym, goalText, slot, rule, text, about, name, list, spaces, COL, POS };
})();
