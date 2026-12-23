// Once Upon a Time — the pictures of the tiles, Chapters and Writers, and their texts. Shared by play.js and print.js.
// A tile: a band with the tags, the name and the side, the picture with the type, the points below.
window.PZ = (function () {
  const P = OUATENGINE, TAG = { C: "Charm", F: "Strength", R: "DexteritySq", I: "Intelligence", M: "Sorcery" }, COL = { C: "#8e3f97", F: "#d8321f", R: "#ee9a1a", I: "#2f5f9e", M: "#2fa58c" };
  const TXT = {
    en: { ch: { full: "{v} VP if complete.", C: "{v} VP if only Commons.", L: "{v} VP if only Legendaries.", X: "{v} VP if only Items and Adventures.", G: "{v} VP if only Good characters.", B: "{v} VP if only Bad characters.", kinds: "{v} VP if one tile of each kind.", same: "{v} VP if 3 times the same tag.", five: "{v} VP if all 5 tags." }, C: "Common", L: "Legendary", O: "Item", A: "Adventure", G: "Good", B: "Bad", tags: { C: "Charm", F: "Strength", R: "Cunning", I: "Intelligence", M: "Magic" }, here: "here", sets: "Sets off:", own: "{v} VP if you have {x} in your book.", or: "or", gA: "{a} {x} in your book: {v} VP. {b}: {w} VP.", nA: "{a} {x} in your book: {v} VP.", each: "{a} of each kind of tile in your book: {v} VP.", more: "More Bad than Good in your book: {v} VP.", even: "As many Good as Bad in your book: {v} VP.", goals: "{a} successful Chapters (they score their VP): {v} VP.", eachS: "of each kind", goalsS: "successful Chapters", wild: "Counts as anything for the objective of its Chapter.",  leg: "{v} VP.", empty: "space", wait: "A tile can wait here",
      W: { O: "{v} VP per Item", A: "{v} VP per Adventure", L: "{v} VP per Legendary", G: "{v} VP per Good", M: "{v} VP per Magic", gb: "{v} VP per Chapter with a Good and a Bad", empty: "{v} VP per empty space", full: "{v} VP per complete Chapter", tags3: "{v} VP per Chapter with 3 different tags", com2: "{v} VP per Chapter with 2 Commons" } },
    fr: { ch: { full: "{v} PV si complet.", C: "{v} PV si que des Communs.", L: "{v} PV si que des Légendaires.", X: "{v} PV si que des Objets et Aventures.", G: "{v} PV si que des Gentils.", B: "{v} PV si que des Méchants.", kinds: "{v} PV si une tuile de chaque type.", same: "{v} PV si 3 fois le même tag.", five: "{v} PV si les 5 tags." }, C: "Commun", L: "Légendaire", O: "Objet", A: "Aventure", G: "Gentil", B: "Méchant", tags: { C: "Charme", F: "Force", R: "Ruse", I: "Intelligence", M: "Magie" }, here: "ici", sets: "Débloque :", own: "{v} PV si vous avez {x} dans votre livre.", or: "ou", gA: "{a} {x} dans votre livre : {v} PV. {b} : {w} PV.", nA: "{a} {x} dans votre livre : {v} PV.", each: "{a} tuiles de chaque type dans votre livre : {v} PV.", more: "Plus de Méchants que de Gentils dans votre livre : {v} PV.", even: "Autant de Gentils que de Méchants dans votre livre : {v} PV.", goals: "{a} Chapitres réussis (ils rapportent leurs PV) : {v} PV.", eachS: "de chaque type", goalsS: "Chapitres réussis", wild: "Joker pour l’objectif de son Chapitre.",  leg: "{v} PV.", empty: "place", wait: "Une tuile peut attendre ici",
      W: { O: "{v} PV par Objet", A: "{v} PV par Aventure", L: "{v} PV par Légendaire", G: "{v} PV par Gentil", M: "{v} PV par Magie", gb: "{v} PV par Chapitre avec un Gentil et un Méchant", empty: "{v} PV par emplacement vide", full: "{v} PV par Chapitre complet", tags3: "{v} PV par Chapitre avec 3 tags différents", com2: "{v} PV par Chapitre avec 2 Communs" } },
    it: { ch: { full: "{v} PV se completo.", C: "{v} PV se solo Comuni.", L: "{v} PV se solo Leggendari.", X: "{v} PV se solo Oggetti e Avventure.", G: "{v} PV se solo Buoni.", B: "{v} PV se solo Cattivi.", kinds: "{v} PV se una tessera di ogni tipo.", same: "{v} PV se 3 volte lo stesso tag.", five: "{v} PV se tutti i 5 tag." }, C: "Comune", L: "Leggendario", O: "Oggetto", A: "Avventura", G: "Buono", B: "Cattivo", tags: { C: "Fascino", F: "Forza", R: "Astuzia", I: "Intelligenza", M: "Magia" }, here: "qui", sets: "Attiva:", own: "{v} PV se hai {x} nel tuo libro.", or: "o", gA: "{a} {x} nel tuo libro: {v} PV. {b}: {w} PV.", nA: "{a} {x} nel tuo libro: {v} PV.", each: "{a} tessere di ogni tipo nel tuo libro: {v} PV.", more: "Più Cattivi che Buoni nel tuo libro: {v} PV.", even: "Tanti Buoni quanti Cattivi nel tuo libro: {v} PV.", goals: "{a} Capitoli riusciti (danno i loro PV): {v} PV.", eachS: "di ogni tipo", goalsS: "Capitoli riusciti", wild: "Jolly per l’obiettivo del suo Capitolo.",  leg: "{v} PV.", empty: "spazio", wait: "Una tessera può aspettare qui",
      W: { O: "{v} PV per Oggetto", A: "{v} PV per Avventura", L: "{v} PV per Leggendario", G: "{v} PV per Buono", M: "{v} PV per Magia", gb: "{v} PV per Capitolo con un Buono e un Cattivo", empty: "{v} PV per spazio vuoto", full: "{v} PV per Capitolo completo", tags3: "{v} PV per Capitolo con 3 tag diversi", com2: "{v} PV per Capitolo con 2 Comuni" } },
  };
  const L = () => TXT[I18N.lang] || TXT.en, fill = (s, v) => s.replace(/\{(\w)\}/g, (_, k) => v[k]);
  const E0 = P.makeEngine(2, {}, 1), item = E0.item, adv = E0.adv, legv = P.legVP, flat = (c) => (c.t === "C" ? P.COMVP - P.icons(c) : legv(c));
  const ico = (k) => resourceIcon(k, ""), VP = `<i class="vp">${ico("vp")}</i>`, name = (n) => tc(OUATNAMES[n]);
  const plural = (n, w) => (n < 2 || I18N.lang === "it" || Object.values(L().tags).includes(w) ? w : I18N.lang === "en" ? { Common: "Commons", Legendary: "Legendaries", Good: "Good icons", Bad: "Bad icons" }[w] || w : `${w}s`);
  // ---- symbols of the rules
  const slot = (t) => V3.slotIcon(t);
  const sym = (a) => (a[0] === "g" ? `<i class="tg">${ico(TAG[a[1]])}</i>` : a[0] === "t" ? slot(a[1]) : a[0] === "s" ? `<i class="tg">${ico(a[1] === "G" ? "Good" : "Bad")}</i>` : a[0] === "ty" ? `<i class="ty">${["C", "L", "O", "A"].map((k) => `<u class="u-${k}"></u>`).join("")}</i>` : TAG_ICON);
  const word = (a) => (a[0] === "g" ? L().tags[a[1]] : a[0] === "t" || a[0] === "s" ? L()[a[1]] : L()[a[0]]);
  // the characters of the tale of an Item: their portraits
  const heads = (a) => `<span class="hds">${a.map((n) => `<span class="hd" title="${esc(tc(OUATNAMES[n]))}">${CardArt.art(OUATNAMES[n])}</span>`).join("")}</span>`;
  function rule(c) {
    if (c.t === "L" || c.t === "C") return flat(c) ? `<b>${flat(c)}</b>${VP}` : "";
    if (c.t === "O") { const r = item[c.n]; return `<b>${r.v}</b>${VP}${heads(r.a)}`; }
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n], k = a[0], n = (x, s) => `<span><b class="n">${x}</b>${s}</span>`, eq = (x) => `<em>:</em><b>${x}</b>${VP}`, side = (x) => sym(["s", x]);
    if (k === "g") return `<span class="two">${n(a[2], sym(a))}${eq(v[0])}</span><span class="two">${n(a[3], sym(a))}${eq(v[1])}</span>`;
    return `${k === "each" ? n(a[1], sym(["ty"])) : k === "more" ? `${side("B")}<em>&gt;</em>${side("G")}` : k === "even" ? `${side("G")}<em>=</em>${side("B")}` : k === "goals" ? n(a[1], V3.whenIcon.full()) : n(a[2], sym(a))}${eq(v)}`;
  }
  function text(c) { // the same rule in words
    const l = L();
    if (c.t === "L" || c.t === "C") { const k = P.links(c.n); return [flat(c) ? fill(l.leg, { v: flat(c) }) : "", k.length ? `${l.sets} ${k.map(name).join(", ")}.` : ""].filter(Boolean).join(" "); }
    if (c.t === "O") { const r = item[c.n]; const w = r.a.map(name), z = w.pop(); return `${fill(l.own, { v: r.v, x: `${w.join(", ")} ${l.or} ${z}` })} ${l.wild}`; }
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n], k = a[0];
    if (k === "g") return fill(l.gA, { a: a[2], b: a[3], x: word(a), v: v[0], w: v[1] });
    return k === "t" || k === "s" ? fill(l.nA, { a: a[2], x: plural(a[2], word(a)), v }) : fill(l[k], { a: a[1], v });
  }
  const about = (c) => [`${name(c.n)} · ${L()[c.t]}`, [...c.g].map((t) => L().tags[t]).join(" + "), [...c.s].map((s) => L()[s]).join(" + "), text(c)].filter(Boolean).join(" · ");
  // ---- faces. The sentences use the words that the card faces turn into icons (VP, Strength, Good...)
  const WORD = { C: "Charm", F: "Strength", R: "Dexterity", I: "Intelligence", M: "Sorcery" }, SI = { en: "if", fr: "si", it: "se" };
  const things = (a) => (a[0] === "g" ? WORD[a[1]] : a[0] === "t" || a[0] === "s" ? L()[a[1]] : L()[a[0]]);
  function phrase(c) {
    const l = L(), si = SI[I18N.lang] || SI.en;
    if (c.t === "L" || c.t === "C") return flat(c) ? `${flat(c)} VP` : "";
    if (c.t === "O") { const q = item[c.n]; return `${q.v} VP`; }
    if (c.t !== "A") return "";
    const { a, v } = adv[c.n], k = a[0];
    if (k === "g") return `${a[2]} / ${a[3]} ${things(a)}${I18N.lang === "fr" ? " :" : ":"} ${v.join(" / ")} VP.`;
    return `${v} VP ${si} ${k === "each" ? `${a[1]} ${l.eachS}` : k === "more" ? `${l.B} > ${l.G}` : k === "even" ? `${l.G} = ${l.B}` : k === "goals" ? `${a[1]} ${l.goalsS}` : `${a[2]} ${things(a)}`}`;
  }
  const tagRow = (g) => [...g].map((t) => skillIcon(WORD[t])).join("");
  function tile(c) {
    // beyond three icons beside the name, the tags go on the picture
    const two = c.s.length > 1, many = c.g.length > 2 || c.g.length + c.s.length > 3, card = { name: OUATNAMES[c.n], alignment: c.s[0] === "G" ? "Good" : c.s ? "Bad" : "", icons: many ? "" : Object.entries([...c.g].reduce((o, t) => ({ ...o, [WORD[t]]: (o[WORD[t]] || 0) + 1 }), {})).map(([k, n]) => `${k} ${n}`).join(", "), effect: phrase(c), scoring: phrase(c), theme: "", number: "" };
    let html = c.t === "A" ? V3.quest(card) : V3.common(card).replace(/<span class="v3-type">.*?<\/span><\/?|<span class="v3-type">[\s\S]*?<\/svg><\/span><\/span>/, `<span class="v3-type">${V3.slotIcon(c.t)}</span>`);
    if (c.t === "O") html = html.replace(/(<div class="fc-text"[^>]*>)[\s\S]*?(<\/div>)/, `$1<p class="own">${rule(c)}</p>$2`);
    if (c.n === "DernierVoeu") html = html.replace('class="fc-text', 'class="fc-text long');
    if (two) html = html.replace("</header>", `<span class="fc-align-ico">${ico(c.s[1] === "G" ? "Good" : "Bad")}</span></header>`);
    return `<span class="pzt pzt-${c.t} ${c.s ? "" : "nos"} ${two ? "two-s" : ""} ${c.s === "GB" ? "mix" : ""}">${many ? html.replace('<div class="fc-art">', `<div class="fc-art"><span class="pz-tags">${tagRow(c.g)}</span>`) : html}</span>`;
  }
  // small tile in a book: the tags, the side, and the points or the name
  const mini = (c) => `<span class="mini mi-${c.t}">${CardArt.art(OUATNAMES[c.n])}<span class="mi-tags">${tagRow(c.g)}</span>${c.s ? `<span class="mi-side">${[...c.s].map((s) => ico(s === "G" ? "Good" : "Bad")).join("")}</span>` : ""}${c.t === "C" ? `<span class="mi-name">${esc(name(c.n))}</span>` : ""}${rule(c) ? `<span class="ru">${rule(c)}</span>` : ""}</span>`;
  // how many of each tag are in the bag, the most frequent first
  const tagCount = () => { const n = {}; list().forEach((c) => [...c.g].forEach((t) => { n[t] = (n[t] || 0) + c.k; })); return Object.entries(n).sort((a, b) => b[1] - a[1]); };
  const tagKey = () => `<div class="pz-freq">${tagCount().map(([t, n]) => `<span>${skillIcon(WORD[t])}<b>${esc(L().tags[t])}</b> ×${n}</span>`).join("")}</div>`;
  const POS = ["top", "left", "right", "bottom"];
  // Chapter: a number, an arrow for each space (any tile fits), and its objective in icons
  const spaces = (v) => ({ 2: ["top", "bottom"], 3: ["top", "left", "right"], 4: POS })[P.CH[v][0]];
  const OA = `<i class="oa">${V3.slotIcon("O").replace(/^<span[^>]*>|<\/span>$/g, "")}${V3.slotIcon("A").replace(/^<span[^>]*>|<\/span>$/g, "")}</i>`;
  const goalOf = (v) => { const [n, k] = P.CH[v], rep = (x) => x.repeat(n); return { "": "", full: V3.whenIcon.full(), P: rep(slot("P")), C: rep(slot("C")), L: rep(slot("L")), X: rep(OA), G: rep(sym(["s", "G"])), B: rep(sym(["s", "B"])), kinds: ["C", "L", "O", "A"].map(slot).join(""), same: `<b class="n">3</b><b class="eq">=</b>${TAG_ICON}`, five: ["R", "C", "F", "I", "M"].map((t) => sym(["g", t])).join("") }[k]; };
  const chapterText = (v) => { const [, k, n] = P.CH[v]; return k ? fill(L().ch[k], { v: n }) : ""; };
  const chapter = (v, color = "#7a3a24") => { const [, k, n] = P.CH[v]; return `<span class="pc" style="--c:${color}">${spaces(v).map((p) => `<i class="sp at-${p}"></i>`).join("")}<b>${v}</b>${k ? `<span class="go go-${k}"><span><b>${n}</b>${VP}</span><span>${goalOf(v)}</span></span>` : ""}</span>`; };
  const goalSym = (n) => { const [k, v] = P.WR[n], one = { O: slot("O"), A: slot("A"), L: slot("L"), G: sym(["s", "G"]), M: sym(["g", "M"]), empty: `<i class="mt"></i>`, full: V3.whenIcon.full() }[k], box = (s) => `<i class="bx">${s}</i>`; return `<span class="ru"><b>${v}</b>${VP}<em>/</em>${one || box(k === "gb" ? sym(["s", "G"]) + sym(["s", "B"]) : k === "tags3" ? `<b class="n">3</b>${TAG_ICON}` : `<b class="n">2</b>${slot("C")}`)}</span>`; };
  const goalText = (n) => fill(L().W[P.WR[n][0]], { v: P.WR[n][1] });
  const CLOCK = `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11.500" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 9v7.500l5 3" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;
  const waits = () => `<span class="v3-slot s-W" title="${esc(L().wait)}" role="img" aria-label="${esc(L().wait)}">${CLOCK}</span>`;
  const writer = (n) => `<span class="pw"><i class="at-right">${waits()}</i>${CardFace.writerPortrait(OUATNAMES[n])}<strong>${esc(name(n))}</strong>${goalSym(n)}<small>${esc(goalText(n))}</small></span>`;
  const list = () => [...P.CHARS.map(([k, n, t, s, g]) => ({ n, t, s, g, k })), ...P.ITEMS.map((i) => ({ n: i[0], t: "O", s: "", g: i[1], k: 1 })), ...P.ADV.map((a) => ({ n: a[0], t: "A", s: "", g: "", k: 1 }))];
  return { L, tagIcon: (t) => skillIcon(WORD[t]), tagCount, tagKey, tile, mini, waits, legv, chapter, chapterText, writer, goalSym, goalText, slot, rule, text, about, name, list, spaces, COL, POS };
})();
