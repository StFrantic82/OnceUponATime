// Once Upon a Time — card faces.
// Uses formatGameText / resourceIcon / iconAmount from app.js and t / tc from i18n.js (resolved at render time).
(function () {
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const ICONS = ["Charm", "Strength", "Dexterity", "Intelligence", "Sorcery"];
  const TAG = 29; // px, size of a square skill tag

  // "Tag token" in card texts becomes a small square token icon with the four skill colours.
  const TAG_ICON = `<span class="tagtok-ico" role="img" aria-label="Tag"><i></i><i></i><i></i><i></i><i></i></span>`;
  // Adventure: the purple flag, the same picture as the Adventure slot of the Chapters (SLOT.A in cards.js).
  const QUEST_ICON = `<svg class="quest-ico" viewBox="0 0 34 34" role="img" aria-label="Adventure"><rect x="1" y="1" width="32" height="32" rx="8" fill="#6b4a8a" stroke="#5a3a1c" stroke-width="1.6"/><rect x="2.8" y="2.8" width="28.4" height="28.4" rx="6.4" fill="none" stroke="#fff3d0" stroke-width="1.8"/><g transform="translate(4 4) scale(.8125)" fill="#fff8e6"><path d="M9 28V4" stroke="#fff8e6" stroke-width="2.6" stroke-linecap="round"/><path d="M10 5h15l-4 5 4 5H10z"/></g></svg>`;
  // Common and Legendary: the same pictures as their slots on the Chapters (SLOT.C and SLOT.L in cards.js).
  const kindIcon = (word, color, inner) => `<svg class="quest-ico" viewBox="0 0 34 34" role="img" aria-label="${word}"><title>${word}</title><rect x="1" y="1" width="32" height="32" rx="8" fill="${color}" stroke="#5a3a1c" stroke-width="1.6"/><rect x="2.8" y="2.8" width="28.4" height="28.4" rx="6.4" fill="none" stroke="#fff3d0" stroke-width="1.8"/><g transform="translate(4 4) scale(.8125)" fill="#fff8e6">${inner}</g></svg>`;
  const COMMON_ICON = (w) => kindIcon(w, "#66727a", '<circle cx="16" cy="11" r="5.2"/><path d="M6.5 26q0-8.5 9.5-8.5t9.5 8.5z"/>');
  const LEGEND_ICON = (w) => kindIcon(w, "#c98a12", '<circle cx="16" cy="14" r="5.2"/><path d="M6.5 29q0-8.5 9.5-8.5t9.5 8.5z"/><path d="M9.5 10.5L8 3.2l4.4 3 3.6-4.7 3.6 4.7 4.4-3-1.5 7.3z"/>');
  const ITEM_ICON = (w) => kindIcon(w, "#b4552d", '<path d="M5 13q0-6 6-6h10q6 0 6 6v2H5z"/><path d="M5 17h22v8H5z"/><rect x="14" y="13.5" width="4" height="6" rx="1" fill="#5a3010"/>');
  window.QUEST_ICON = QUEST_ICON;
  window.TAG_ICON = TAG_ICON;
  // Free upgrade: the dashed XP space with its star, ticked.
  const FREEUP_ICON = `<svg class="freeup-ico" viewBox="0 0 24 24" role="img" aria-label="free upgrade"><title>free upgrade</title><rect x="1.5" y="1.5" width="21" height="21" rx="4" fill="#fff8e6" stroke="#b8862e" stroke-width="1.8" stroke-dasharray="3.2 2.2"/><path d="M12 4.6l2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5-4.5 2.5 1-5-3.7-3.4 5-.6z" fill="#f3c64a" stroke="#c9922a" stroke-width=".8" opacity=".85"/><circle cx="17.6" cy="17.6" r="5.4" fill="#3f8f4c" stroke="#fff" stroke-width="1.2"/><path d="M15 17.7l1.8 1.8 3.4-3.6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  window.FREEUP_ICON = FREEUP_ICON;

  // "set of four icons" becomes the four square tags in a row (a placeholder, drawn at the end of formatGameText).
  const SET4 = "\u0001SET4\u0001";
  // "Good card", "carte Méchante", "carta Buona"…: the icon alone says it, the word "card" goes.
  function dropCardWord(text) {
    return String(text || "")
      .replace(/\b(Good–Bad pairs?) of cards\b/g, "$1")
      .replace(/\b(Good|Bad)\s+cards?\b/g, "$1")
      .replace(/\b(paires?) de cartes\s+(?=Gentil|Méchant)/g, "$1 ")
      .replace(/\b[Cc]artes?\s+(Gentil(?:le)?s?|Méchant(?:e)?s?)\b/g, "$1")
      .replace(/\b(coppi[ae]) di carte\s+(?=Buon|Cattiv)/g, "$1 ")
      .replace(/\b[Cc]art[ae]\s+(Buon[oaei]|Cattiv[oaei])\b/g, "$1");
  }

  function alignWordIcon(kind, word, punct = "", glued = false) {
    const inner = kind === "neutral" ? '<span class="fc-neutral-dot">N</span>' : resourceIcon(kind === "good" ? "Good" : "Bad", word);
    const icon = `<span class="al-ico al-${kind}" title="${word}">${inner}</span>`;
    // The icon stays on the line of the word before it, and of the punctuation after it.
    return glued || punct ? `<span class="nb">${glued ? "\u00a0" : ""}${icon}${punct}</span>` : icon;
  }

  function tagTokens(text) {
    return dropCardWord(text)
      // Common / Legendary / Item: the picture of the slot replaces the word, "a Legendary" becomes "1 [icon]".
      .replace(/(?:\b(an?|une?|una|uno) |\b(un’))?( ?)\b(Commons?|Communs?|Comun[ei]|Legendar(?:y|ies)|Légendaires?|Leggendari[o]?|Items?|Objets?|Oggett[oi]|Adventures?|Aventures?|Avventur[ae])\b([.,;:!?)]?)/g, (_, a1, a2, sp, w, p) => `${a1 || a2 ? "1" : ""}<span class="nb">${a1 || a2 || sp ? "\u00a0" : ""}${/^A/.test(w) ? QUEST_ICON : (/^C/.test(w) ? COMMON_ICON : /^L/i.test(w) ? LEGEND_ICON : ITEM_ICON)(w)}${p}</span>`)
      // Caps ("max 14 VP") go on their own line, in brackets (drawn at the end of formatGameText).
      .replace(/[,.;]?\s*\b(max(?:imum)?|massimo)\s+(\d+)(\s*(?:VP|PV|XP|coins?))?\s*\.?/gi, (_, word, n, unit) => `.\u0002(${word.toLowerCase()} ${n}${unit || ""})\u0003 `)
      // Good / Bad / Neutral in the text: the round icon of the card corner replaces the word.
      .replace(/ ?\b(Good|Gentil(?:le)?s?|Buon[oaei])\b([.,;:!?)»]?)/g, (m, w, p) => alignWordIcon("good", w, p, m.startsWith(" ")))
      .replace(/ ?\b(Bad|Méchant(?:e)?s?|Cattiv[oaei])\b(?!\s+(?:Reine|Sorcière))([.,;:!?)»]?)/g, (m, w, p) => alignWordIcon("bad", w, p, m.startsWith(" ")))
      .replace(/ ?\b(Neutral|Neutre|Neutrale)\b([.,;:!?)»]?)/g, (m, w, p) => alignWordIcon("neutral", w, p, m.startsWith(" ")))
      .replace(/\bplace XP on a Character so that it levels up\b/gi, FREEUP_ICON)
      .replace(/\bplac(?:ez|er) de l[’']XP sur un Personnage de manière à l[’']améliorer\b/gi, FREEUP_ICON)
      .replace(/\bpiazza(?:re)? XP su un Personaggio in modo da potenziarlo\b/gi, FREEUP_ICON)
      .replace(/\b(?:all )?(?:four|five|4|5)(?: different)? icons\b/gi, SET4)
      .replace(/\b(take|takes|prenez|prend|prendre|prendi|prende)\s+(1|an?|une|una|un’)\s*(?:Quest|Quête|Missione|Adventure|Aventure|Avventura)\b/gi, (_, verb, n) => `${verb} ${/^\d$/.test(n) ? n : "1"} ${QUEST_ICON}`)
      .replace(/\b(?:des (?:quatre|cinq) icônes|de [45] icônes différentes)/gi, `de ${SET4}`)
      .replace(/\b(?:delle (?:quattro|cinque) icone|di [45] icone diverse)/gi, `di ${SET4}`)
      .replace(/\b(\d+|a|one|two)\s+Tag tokens?/gi, (_, n) => `${/^\d$/.test(n) ? n : { a: "1", one: "1", two: "2" }[n.toLowerCase()]} ${TAG_ICON}`)
      .replace(/\btwo tokens\b/gi, `2 ${TAG_ICON}`)
      .replace(/\b(\d+|un|deux)\s+jetons?\s+d[’']ic[ôo]ne/gi, (_, n) => `${({ un: "1", deux: "2" })[n.toLowerCase()] || n} ${TAG_ICON}`)
      .replace(/\b(\d+|deux)\s+jetons\b/gi, (_, n) => `${n === "deux" ? "2" : n} ${TAG_ICON}`)
      .replace(/\b(\d+|un|due)\s+segnalin[oi]\s+icona/gi, (_, n) => `${({ un: "1", due: "2" })[n.toLowerCase()] || n} ${TAG_ICON}`)
      .replace(/\b(\d+|due)\s+segnalini\b/gi, (_, n) => `${n === "due" ? "2" : n} ${TAG_ICON}`);
  }
  window.tagTokens = tagTokens;
  // Rules and presentation texts: the same icons replace Good / Bad / Neutral.
  window.alignWords = (text) =>
    dropCardWord(text)
      .replace(/ ?\b(Good|Gentil(?:le)?s?|Buon[oaei])\b([.,;:!?)»]?)/g, (m, w, p) => alignWordIcon("good", w, p, m.startsWith(" ")))
      .replace(/ ?\b(Bad|Méchant(?:e)?s?|Cattiv[oaei])\b(?!\s+(?:Reine|Sorcière))([.,;:!?)»]?)/g, (m, w, p) => alignWordIcon("bad", w, p, m.startsWith(" ")))
      .replace(/ ?\b(Neutral|Neutre|Neutrale)\b([.,;:!?)»]?)/g, (m, w, p) => alignWordIcon("neutral", w, p, m.startsWith(" ")));

  function skillList(card) {
    const out = [];
    for (const icon of ICONS) {
      const n = iconAmount(card, icon);
      for (let i = 0; i < n; i += 1) out.push(icon);
    }
    // Joker tag (the Sirens): counts as the tag of your choice.
    if (/\bWild\b/.test(card.icons || "")) out.push("Wild");
    return out;
  }

  function skillTags(list) {
    if (!list.length) return "";
    return `<div class="fc-skills">${list.map((icon) => (icon === "Wild" ? `<span class="skill-tag sk-wild">${TAG_ICON}</span>` : `<span class="skill-tag sk-${icon.toLowerCase()}">${resourceIcon(icon === "Dexterity" ? "DexteritySq" : icon, icon)}</span>`)).join("")}</div>`;
  }

  // Font size for a card name so it fits beside the tags on one or two lines.
  function nameStyle(name, innerWidth, tagCount, max, tagSize = TAG) {
    const avail = innerWidth - (tagCount ? tagCount * (tagSize + (tagSize < TAG ? 2 : 3)) + 6 : 0) - 12;
    const len = Math.max(1, String(name).length);
    const oneLine = avail / (len * 0.52);
    if (oneLine >= max) return `font-size:${max}px`;
    const twoLines = avail / (Math.ceil(len / 2 + 2) * 0.52);
    const size = Math.max(10, Math.min(max, Math.max(oneLine, twoLines)));
    return `font-size:${size.toFixed(1)}px`;
  }

  function alignFoot(alignment) {
    if (!alignment) return "";
    const key = alignment.toLowerCase();
    const icon = alignment === "Good" || alignment === "Bad" ? resourceIcon(alignment, t(key)) : `<span class="fc-neutral-dot">N</span>`;
    return `<footer class="fc-foot fc-foot-${key}">${icon}<span>${esc(t(key))}</span></footer>`;
  }

  // Icons shown as tags at the start of a legendary's base text are removed from the text.
  function stripIconPrefix(text) {
    return String(text || "")
      .replace(/^\s*((Charm|Strength|Dexterity|Intelligence|Sorcery)(\s*\d+)?\s*[,.]?\s*)+/i, "")
      .trim();
  }

  // Good / Bad / Neutral: a round icon at the top right of the card, in the name band.
  function alignIcon(alignment) {
    if (!alignment) return "";
    const key = alignment.toLowerCase();
    const icon = alignment === "Good" || alignment === "Bad" ? resourceIcon(alignment, t(key)) : `<span class="fc-neutral-dot">N</span>`;
    return `<span class="fc-align-ico fc-align-${key}" title="${esc(t(key))}">${icon}</span>`;
  }

  // How many identical copies of a Common card the game has.
  function copiesOf(card) {
    if (card.deck !== "common") return 1;
    return (window.GAME_DATA.common || []).filter((c) => c.name === card.name && c.effect === card.effect).length;
  }

  function head(card, innerWidth, max, extra = "", alignment = card.alignment) {
    const skills = skillList(card);
    const copies = copiesOf(card);
    if (copies > 1) extra += ` <span class="fc-copies">(×${copies})</span>`;
    const name = tc(card.name) + (copies > 1 ? ` (×${copies})` : "");
    innerWidth -= alignment ? 34 : 0;
    // Four tags or more stay at the top, beside the name, but smaller.
    const many = skills.length >= 4;
    const tags = many ? skillTags(skills).replace('class="fc-skills"', 'class="fc-skills many"') : skillTags(skills);
    return `<header class="fc-head ${many ? "many-tags" : ""}">${tags}<div class="fc-name" style="${nameStyle(name, innerWidth, skills.length, max, many ? 16.5 : TAG)}">${esc(tc(card.name))}${extra}</div>${alignIcon(alignment)}</header>`;
  }

  // Round VP mark (not a tag): the card grants VP during the game or at Game End.
  // Round VP badge: only for cards that produce VP tokens during the game (Instant, Activation or
  // Ongoing effects). Cards that only score at Game End do not get it.
  function givesVpInPlay(card) {
    return [card.effect, card.base, String(card.upgrade || "").replace(/^Cost\s+\d+\s+XP\.\s*/i, "")].some((text) =>
      String(text || "")
        .split(/(?=\b(?:Instant|Activation|Ongoing|Game End)\s*:)/i)
        .some((part) => !/^Game End\s*:/i.test(part) && /\bVP\b/i.test(part)));
  }

  function vpMark(card) {
    return givesVpInPlay(card) ? `<span class="fc-vpmark" title="VP">${resourceIcon("vp", "VP")}</span>` : "";
  }

  // Layout helpers: keep "2 [icon]" and "[icon]." together so that an icon is never alone on a line.
  const ICON_HTML = '(?:<img\\b[^>]*>|<span class="(?:skill-tag|set4|tagtok-ico|ac-quest)[^"]*"[^>]*>(?:<span[^>]*>.*?<\\/span>|<img\\b[^>]*>|<i><\\/i>|<svg[\\s\\S]*?<\\/svg>)*<\\/span>|<svg\\b[\\s\\S]*?<\\/svg>)';
  const GLUE_NUM = new RegExp(`(\\d+(?:\\s*\\/\\s*\\d+)*)\\s*(${ICON_HTML})(\\s*[.,;:!?)])?`, "g");
  const GLUE_PUNCT = new RegExp(`(${ICON_HTML})\\s*([.,;:!?)])`, "g");
  // Card names quoted in a text ("if you have Cinderella") are in bold, in the colour of their side:
  // blue for a Good card, red for a Bad one, dark brown for a neutral one.
  const NAME_ALIASES = {
    "The Merry Men": ["Merry Men", "Joyeux Compagnons", "Joyeux Compagnon", "Allegri Compagni", "Allegro Compagno"],
    Dwarf: ["Dwarves", "Dwarf", "Nains", "Nain", "Nani", "Nano"],
    Pirate: ["Pirates", "Pirate", "Pirati", "Pirata"],
    Mice: ["Mice", "Souris", "Topolini"],
    "The Lost Boys": ["Lost Boys", "Garçons perdus", "Bimbi Sperduti"],
    "Playing Card Soldier": ["Playing Card Soldier", "Soldat de cartes", "Soldato di carte"],
    "The Fairies": ["Fairies", "Fées", "Fate"],
    "Tinker Bell": ["Tinker Bell", "Fée Clochette", "Trilli"],
  };
  const ARTICLE = /^(?:the|le|la|les|l[’']|il|lo|i|gli|un|une|uno|una)\s*/i;
  let nameIndex = null;
  let nameIndexLang = null;
  function cardNameIndex() {
    const lang = (window.I18N && window.I18N.lang) || "en";
    if (nameIndex && nameIndexLang === lang) return nameIndex;
    const data = window.GAME_DATA || {};
    const entries = new Map();
    const add = (label, side) => {
      const core = String(label || "").replace(ARTICLE, "").trim();
      if (core.length >= 4 && !entries.has(core.toLowerCase())) entries.set(core.toLowerCase(), { core, side });
    };
    for (const card of [...(data.common || []), ...(data.legendary || []), ...(data.items || [])]) {
      const side = card.deck === "item" || card.cost != null ? (/\bBad\b/.test(card.icons || "") ? "bad" : "neutral") : card.alignment === "Good" ? "good" : card.alignment === "Bad" ? "bad" : "neutral";
      add(card.name, side);
      add(tc(card.name), side);
      (NAME_ALIASES[card.name] || []).forEach((alias) => add(alias, side));
    }
    const list = [...entries.values()].sort((x, y) => y.core.length - x.core.length);
    const esc2 = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    nameIndex = { list, regex: new RegExp(`(?<![\\p{L}\\p{N}])(${list.map((x) => esc2(x.core)).join("|")})(?![\\p{L}\\p{N}])`, "giu"), bySide: new Map(list.map((x) => [x.core.toLowerCase(), x.side])) };
    nameIndexLang = lang;
    return nameIndex;
  }

  function gtext(text) {
    // Card names are set aside first (so that nothing inside them is turned into an icon), then put back in colour.
    const idx = cardNameIndex();
    const held = [];
    const marked = String(text || "").replace(idx.regex, (m) => {
      held.push(`<b class="w-${idx.bySide.get(m.toLowerCase()) || "neutral"} w-name">${esc(m)}</b>`);
      return `\u0004${held.length - 1}\u0004`;
    });
    // French punctuation: no line break before ":" ";" "!" "?" nor inside « ».
    return formatGameText(marked.replace(/ ([:;!?»])/g, "\u00a0$1").replace(/« /g, "«\u00a0"))
      .replace(/\u0004(\d+)\u0004/g, (_, i) => held[Number(i)])
      // The VP feather has air around it: its number sits closer to it.
      .replace(GLUE_NUM, (_, n, icon, p) => (/alt="VP"/.test(icon) ? `<span class="nb vpn">${n}${icon}${(p || "").trim()}</span>` : `<span class="nb">${n}&nbsp;${icon}${(p || "").trim()}</span>`))
      .replace(GLUE_PUNCT, (m, icon, p) => (m.includes('class="nb"') ? m : `<span class="nb">${icon}${p}</span>`));
  }

  // Effects: the icon of each effect type stands at the left, its text at the right (one row per effect).
  function fxText(text) {
    const TYPES = { Instant: "instant", Activation: "activation", Ongoing: "ongoing", "Game End": "endgame" };
    const parts = String(text || "").split(/(?=\b(?:Instant|Activation|Ongoing|Game End)\s*:)/).map((p) => p.trim()).filter(Boolean);
    return parts
      .map((part) => {
        const m = part.match(/^(Instant|Activation|Ongoing|Game End)\s*:\s*/);
        if (!m) return `<p class="fx-plain">${gtext(part)}</p>`;
        const body = part.slice(m[0].length);
        const capital = body.charAt(0).toLocaleUpperCase() + body.slice(1);
        return `<div class="fx-row"><span class="fx-ico">${resourceIcon(TYPES[m[1]], m[1])}</span><p class="fx-txt">${gtext(capital)}</p></div>`;
      })
      .join("");
  }

  // Tiered Adventures ("3 / 4 / 6 Charm icons: 2 / 4 / 6 VP."): thresholds on one line, rewards on the next.
  function questText(scoring, labelOverride = "") {
    const m = String(scoring).match(/^(\d+(?:\s*\/\s*\d+)+)\s*([^:]*?)\s*:\s*(\d+(?:\s*\/\s*\d+)+)\s*(VP|PV)\s*\.\s*(.*)$/);
    const hourglass = resourceIcon("endgame", "Game End");
    if (!m) return `<p>${hourglass} ${gtext(scoring)}</p>`;
    const [, tiers, what, gains, , rest] = m;
    const cells = (list) => list.split("/").map((x) => `<b>${x.trim()}</b>`).join("");
    // The thing counted goes at the left of its row: "Charm icons" is just the Charm tag.
    const label = String(what).replace(/^(?:icônes?|icone|icons?)\s+(?=(?:Charm|Strength|Dexterity|Intelligence|Sorcery)\b)/i, "").replace(/\b(Charm|Strength|Dexterity|Intelligence|Sorcery)\s+icons?$/i, "$1");
    // An effect type or the VP badge is shown by its icon alone.
    const effectWord = (label.match(/\b(Activation|Ongoing|Instant|Game End)\b/) || [])[1];
    const labelHtml = labelOverride ? labelOverride : effectWord ? gtext(effectWord) : /\bbadge\b|distintivo/i.test(label) ? `<span class="fc-vpmark guide-vpmark">${resourceIcon("vp", "VP")}</span>` : gtext(label);
    return `<div class="q-tiers"><span class="q-hg">${hourglass}</span>
      <div class="q-grid" style="--n:${tiers.split("/").length}"><span class="q-label q-what">${labelHtml}</span><span class="q-spacer"></span>${cells(tiers)}<span class="q-label q-gain">${resourceIcon("vp", "VP")}</span>${cells(gains).replace(/<b>/g, '<b class="q-gain">')}</div></div>${rest ? `<p class="q-rest">${gtext(rest)}</p>` : ""}`;
  }

  // A Common card may end with a tiered Game End clause: it is shown as the small table of the Adventures.
  function commonText(effect, name) {
    if (!effect) return "";
    const text = tc(effect);
    const m = text.match(/^(.*?)\s*Game End\s*:\s*(\d+(?:\s*\/\s*\d+)+\s[^:]*:\s*\d+(?:\s*\/\s*\d+)+\s*(?:VP|PV)\s*\.)\s*$/);
    if (!m) return fxText(text);
    return `${m[1] ? fxText(m[1]) : ""}${questText(m[2], `<span class="mini-card-ico">♠</span>`)}`;
  }

  // V2: the family a Common card belongs to (its set to collect), as a ribbon on the art.
  function familyRibbon(card) {
    const fam = card.family && (window.GAME_DATA.families || {})[card.family];
    return fam ? `<span class="fc-family"><span class="mini-card-ico">♠</span>${esc(tc(fam.label))}</span>` : "";
  }

  function common(card, opts = {}) {
    const align = (card.alignment || "neutral").toLowerCase();
    return `<article class="fcard fc-common fc-${align} ${opts.cls || ""}">
      ${head(card, 160, 15)}
      <div class="fc-art">${CardArt.art(card.name)}${vpMark(card)}${familyRibbon(card)}</div>
      <div class="fc-text">${commonText(card.effect, card.name)}</div>
    </article>`;
  }

  // Dashed space to stack XP tokens before levelling up (printed cards and Writer tiles).
  // One dashed star space per XP needed: the number of spaces shows the cost. Filled spaces hold placed XP.
  function xpStep(n = 1, filled = 0) {
    const boxes = Array.from({ length: Math.max(1, n) }, (_, i) => `<span class="xp-box ${i < filled ? "on" : ""}">${resourceIcon("xp", "XP")}</span>`).join("");
    return `<div class="xp-step xp-n${Math.max(1, n)}"><span class="xp-boxes">${boxes}</span></div>`;
  }


  // Small framed portraits for the Writer tiles (a painting in a gilded frame).
  const PORTRAITS = {
    "Charles Perrault": { bg: "#7a3a3a", skin: "#f1c8a4", hair: "#5b3a22", wig: true, coat: "#2f4a7a", collar: "#fff" },
    "Brothers Grimm": { bg: "#3f5a3a", skin: "#efc6a0", hair: "#4a2f1c", coat: "#2b2b3a", collar: "#fff", two: true },
    "Hans Christian Andersen": { bg: "#2f5d8a", skin: "#f0caa6", hair: "#8a6038", side: true, coat: "#3a2c25", collar: "#fff", bow: "#1d1d1d" },
    "Carlo Collodi": { bg: "#8a5a2a", skin: "#eec19a", hair: "#2c2420", mustache: "#2c2420", coat: "#3d3a52", collar: "#fff" },
    "Lewis Carroll": { bg: "#6b4a8a", skin: "#f3d0b0", hair: "#3a2a20", wavy: true, coat: "#22222c", collar: "#fff", bow: "#5a1a2a" },
    "J. M. Barrie": { bg: "#2f6a6a", skin: "#efc8a2", hair: "#3b2d22", mustache: "#3b2d22", coat: "#3a3328", collar: "#fff" },
    "L. Frank Baum": { bg: "#3f7a32", skin: "#efc6a0", hair: "#b0b0b0", mustache: "#9a9a9a", coat: "#2a3a2a", collar: "#fff" },
    "Leprince de Beaumont": { bg: "#9a3f5a", skin: "#f4d2b6", hair: "#6a4428", woman: true, coat: "#c07a9a", collar: "#fbe9f0" },
    "Antoine Galland": { bg: "#1f7a78", skin: "#efc49c", hair: "#cfc6b4", wig: true, coat: "#8a2f3a", collar: "#fff" },
    "E. T. A. Hoffmann": { bg: "#3a2a38", skin: "#efcfae", hair: "#2a1d18", side: true, coat: "#1f1a24", collar: "#fff", bow: "#5a2330" },
    "Andrew Lang": { bg: "#2f6f8a", skin: "#f1cfb0", hair: "#b9b2a6", side: true, coat: "#4a5a3a", collar: "#fff" },
    "Giambattista Basile": { bg: "#a8622a", skin: "#e8b98c", hair: "#3a2618", wig: true, coat: "#5a2a2a", collar: "#fff" },
    "Countess of Ségur": { bg: "#3f7a8a", skin: "#f6dcc4", hair: "#d8cfc4", woman: true, coat: "#4a4a78", collar: "#fbf3e4" },
    "Jean de La Fontaine": { bg: "#8a5a1e", skin: "#f3d2b3", hair: "#6b4a2e", wig: true, coat: "#3f5a34", collar: "#fff" },
    "Madame d’Aulnoy": { bg: "#5b4a86", skin: "#f4d2b6", hair: "#3e2a22", woman: true, coat: "#3f7a6a", collar: "#fbe9f0" },
    "Howard Pyle": { bg: "#56702a", skin: "#f0caa6", hair: "#8d8578", side: true, coat: "#4a3524", collar: "#fff", bow: "#8a2b1e" },
  };

  function bust(p, x, scale = 1) {
    const g = (inner) => `<g transform="translate(${x} 0) scale(${scale})">${inner}</g>`;
    const hair = p.woman
      ? `<ellipse cx="0" cy="34" rx="17" ry="18" fill="${p.hair}"/><circle cx="0" cy="15" r="9" fill="${p.hair}"/>`
      : p.wig
        ? `<path d="M-19 40 Q-22 22 0 18 Q22 22 19 40 Q23 56 14 62 L-14 62 Q-23 56 -19 40Z" fill="${p.hair}"/>`
        : p.wavy
          ? `<path d="M-15 38 Q-17 22 0 21 Q17 22 15 38 Q18 46 12 48 L-12 48 Q-18 46 -15 38Z" fill="${p.hair}"/>`
          : `<path d="M-14 36 Q-15 22 0 22 Q15 22 ${p.side ? 16 : 14} 36 Q8 28 -14 36Z" fill="${p.hair}"/>`;
    const face = `<ellipse cx="0" cy="40" rx="12" ry="14" fill="${p.skin}"/>
      <circle cx="-4.5" cy="38" r="1.4" fill="#2a1a12"/><circle cx="4.5" cy="38" r="1.4" fill="#2a1a12"/>
      <path d="M-3.5 46 Q0 48.5 3.5 46" stroke="#8a4a3a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
      <circle cx="-7" cy="44" r="2" fill="#e8998a" opacity=".45"/><circle cx="7" cy="44" r="2" fill="#e8998a" opacity=".45"/>`;
    const mustache = p.mustache ? `<path d="M-7 44.5 Q-3 42 0 44 Q3 42 7 44.5 Q3 46 0 45 Q-3 46 -7 44.5Z" fill="${p.mustache}"/>` : "";
    const body = `<path d="M-24 80 Q-24 58 0 56 Q24 58 24 80Z" fill="${p.coat}"/>
      <path d="M-7 57 L0 66 L7 57 Q0 55 -7 57Z" fill="${p.collar}"/>
      ${p.bow ? `<path d="M-5 60 L0 62 L5 60 L5 65 L0 63 L-5 65Z" fill="${p.bow}"/>` : ""}`;
    const front = p.wavy ? `<path d="M-12 32 Q-6 24 0 27 Q6 24 12 32 Q6 28 0 31 Q-6 28 -12 32Z" fill="${p.hair}"/>` : "";
    return g(`${p.woman || p.wig ? hair : ""}${body}${face}${mustache}${p.woman || p.wig ? "" : hair}${front}`);
  }

  function writerPortrait(name) {
    const p = PORTRAITS[name] || PORTRAITS["Charles Perrault"];
    const figures = p.two ? bust(p, 34, 0.82) + bust({ ...p, hair: "#6a4a2c", coat: "#3a2c2c" }, 64, 0.86) : bust(p, 50);
    return `<svg class="portrait" viewBox="0 0 100 100" aria-hidden="true">
      <defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d488"/><stop offset=".5" stop-color="#b8862e"/><stop offset="1" stop-color="#f0c96a"/></linearGradient></defs>
      <rect x="2" y="2" width="96" height="96" rx="6" fill="url(#gold)" stroke="#7a5414" stroke-width="2"/>
      <rect x="11" y="11" width="78" height="78" rx="3" fill="${p.bg}" stroke="#7a5414" stroke-width="1.5"/>
      <svg x="11" y="11" width="78" height="78" viewBox="0 0 100 80" preserveAspectRatio="xMidYMax slice"><rect width="100" height="80" fill="${p.bg}"/><ellipse cx="50" cy="30" rx="40" ry="30" fill="#fff" opacity=".08"/>${figures}</svg>
      <circle cx="6.5" cy="6.5" r="2" fill="#fff3c8"/><circle cx="93.5" cy="6.5" r="2" fill="#fff3c8"/><circle cx="6.5" cy="93.5" r="2" fill="#fff3c8"/><circle cx="93.5" cy="93.5" r="2" fill="#fff3c8"/>
    </svg>`;
  }

  // Each Writer is also a player colour.
  const WRITER_COLORS = {
    "Charles Perrault": "#b5452a",
    "Brothers Grimm": "#3f7a32",
    "Hans Christian Andersen": "#2f6aa8",
    "Carlo Collodi": "#c8811e",
    "Lewis Carroll": "#6b4a8a",
    "J. M. Barrie": "#1f8a8a",
    "L. Frank Baum": "#8a8a1e",
    "Leprince de Beaumont": "#b0477a",
    "Antoine Galland": "#c2561a",
    "Howard Pyle": "#5a6b3a",
  };
  const writerColor = (name) => WRITER_COLORS[name] || "#5a3b6e";

  // Writer tile: name and framed portrait, three levels, star spaces (XP) between them.
  // opts.level: current level (0 = just showing the card), opts.xpPlaced: XP on the next step.
  function writer(card, opts = {}) {
    const level = opts.level || 0;
    const levels = [
      { n: 1, type: "ongoing", text: card.level1 },
      { n: 2, type: "instant", text: card.level2, cost: card.cost2 },
      { n: 3, type: "endgame", text: card.level3, cost: card.cost3 },
    ];
    const filledFor = (n, cost) => (level >= n ? cost : level === n - 1 ? opts.xpPlaced || 0 : 0);
    return `<article class="writer-card wcard ${opts.cls || ""}" style="--wcol:${writerColor(card.name)}">
      ${opts.notch || ""}
      <div class="writer-card-header"><div class="writer-title"><div class="writer-name">${esc(tc(card.name))}</div>${card.coins ? `<div class="writer-coins" title="${esc(t("startCoins"))}">${card.coins}${resourceIcon("coins", "coins")}</div>` : ""}${level ? `<div class="writer-level">${esc(t("levelN", { n: level }))}</div>` : ""}</div>${writerPortrait(card.name)}</div>
      <div class="writer-levels">${levels
        .map((l, i) => `${i ? xpStep(l.cost, filledFor(l.n, l.cost)) : ""}<div class="writer-level-box ${level && l.n > level ? "locked" : ""}"><strong>${resourceIcon(l.type, l.type)} ${esc(t("levelN", { n: l.n }))}</strong>${gtext(tc(l.text))}</div>`)
        .join("")}</div>
      ${opts.extra || ""}
    </article>`;
  }

  function legendary(card, opts = {}) {
    const align = (card.alignment || "neutral").toLowerCase();
    const costOf = (text) => Number((String(text || "").match(/Cost (\d+) XP/i) || [])[1] || 4);
    const strip = (text) => String(text || "").replace(/^Cost\s+\d+\s+XP\.\s*/i, "");
    const cost = opts.cost ?? costOf(card.upgrade);
    const cost2 = card.upgrade2 ? opts.cost2 ?? costOf(card.upgrade2) : 0;
    const xp1 = card.upgraded ? cost : card.xpOn || 0;
    const xp2 = card.upgraded2 ? cost2 : card.upgraded ? card.xpOn || 0 : 0;
    // Branch: two upgrades side by side, only one is chosen when the upgrade completes.
    const upBlock = card.upgradeAlt
      ? `<div class="fc-branch">
          <div class="fc-side fc-up fc-up-a ${card.upgraded && card.branch !== "b" ? "on" : ""} ${card.branch === "b" ? "off" : ""}">${fxText(tc(strip(card.upgrade)))}</div>
          <span class="fc-or" aria-hidden="true"></span>
          <div class="fc-side fc-up fc-up-b ${card.upgraded && card.branch === "b" ? "on" : ""} ${card.branch === "a" ? "off" : ""}">${fxText(tc(strip(card.upgradeAlt)))}</div>
        </div>`
      : `<div class="fc-side fc-up ${card.upgraded ? "on" : ""}">${fxText(tc(strip(card.upgrade)))}</div>`;
    const up2Block = card.upgrade2
      ? `${xpStep(cost2, xp2)}<div class="fc-side fc-up fc-up2 ${card.upgraded2 ? "on" : ""}">${fxText(tc(strip(card.upgrade2)))}</div>`
      : "";
    return `<article class="fcard fc-legendary fc-${align} ${card.upgraded ? "is-upgraded" : ""} ${card.upgrade2 ? "has-up2" : ""} ${card.upgradeAlt ? "has-branch" : ""} ${opts.cls || ""}">
      ${head(card, 204, 16)}
      <div class="fc-art">${CardArt.art(card.name)}${vpMark(card)}</div>
      <div class="fc-side fc-base">${fxText(stripIconPrefix(tc(card.base)))}</div>
      ${xpStep(cost, xp1)}
      ${upBlock}
      ${up2Block}
    </article>`;
  }

  function item(card, opts = {}) {
    const price = opts.price ?? card.cost;
    const bad = /\bBad\b/.test(card.icons || "");
    return `<article class="fcard fc-item ${opts.cls || ""}">
      ${head(card, 188, 14, "", /\bBad\b/.test(card.icons || "") ? "Bad" : "")}
      <div class="fc-art">${CardArt.art(card.name)}${vpMark(card)}
        ${card.stash ? `<span class="fc-stash">${card.stash}${resourceIcon("coins", "coins")}</span>` : ""}
        <span class="fc-price ${opts.original != null && opts.original !== price ? "less" : ""}" ${opts.original != null && opts.original !== price ? `title="${opts.original} → ${price}"` : ""}>${price}${resourceIcon("coins", "coins")}</span>
      </div>
      <div class="fc-text">${card.effect ? fxText(tc(card.effect)) : ""}</div>
    </article>`;
  }

  function quest(card, opts = {}) {
    const name = tc(card.name);
    return `<article class="fcard fc-quest ${opts.cls || ""}">
      <div class="fc-art">${CardArt.art(card.name)}<span class="fc-qnum">${card.number}</span></div>
      <div class="fc-qbody">
        <header class="fc-name" style="${nameStyle(name, 170, 0, 15)}">${esc(name)}</header>
        <div class="fc-theme">${esc(tc(card.theme))}</div>
        <div class="fc-text">${questText(tc(card.scoring))}</div>
      </div>
    </article>`;
  }

  function character(card, opts) {
    return card.deck === "legendary" ? legendary(card, opts) : common(card, opts);
  }

  // ---------- Chapter cards: a page from the storybook ----------
  function actionLines(effect) {
    const text = String(effect || "").trim();
    if (!text) return [];
    return text.split("+").map((part) => {
      const p = part.trim();
      let m;
      if ((m = p.match(/^(\d+)\s*coins?$/i))) return `<span class="ac-big">${m[1]}</span>${resourceIcon("coins", "coins")}`;
      if ((m = p.match(/^(\d+)\s*XP$/i))) return `<span class="ac-big">${m[1]}</span>${resourceIcon("xp", "XP")}`;
      if (/Draft (a )?Quest/i.test(p)) return `<span class="ac-quest" title="${esc(t("takeAQuest"))}">${QUEST_ICON}</span>`;
      // Convention: 1 gear = activate 1 card, 3 gears = activate all your cards with an Activation effect.
      if (/Activate all/i.test(p)) return `<span class="ac-gears" title="${esc(t("activateAll"))}">${resourceIcon("activation", t("activateAll")).repeat(3)}</span>`;
      if (/Activate a single/i.test(p)) return `<span class="ac-gears" title="${esc(t("activateOne"))}">${resourceIcon("activation", t("activateOne"))}</span>`;
      if ((m = p.match(/Free level up (?:to )?(\d+)/i))) return `<span class="ac-big">${m[1]}</span>${FREEUP_ICON}`;
      if (/Draw 1 Chapter/i.test(p)) return `<span class="ac-draw">${esc(t("drawTuck"))}</span>`;
      if (/free level up/i.test(p)) return FREEUP_ICON;
      return formatGameText(p);
    });
  }

  function action(card, opts = {}) {
    const lines = actionLines(card.effect);
    return `<div class="acard ${lines.length >= 3 ? "ac-long" : ""} ${opts.cls || ""}">
      <div class="ac-page">
        <div class="ac-head"><span class="ac-label">${esc(t("chapter"))}</span><span class="ac-num">${card.number}</span></div>
        <div class="ac-rule"></div>
        <div class="ac-effect">${lines.map((l) => `<div class="ac-line">${l}</div>`).join(`<div class="ac-and">&amp;</div>`)}</div>
        <div class="ac-foot">~ ${card.number} ~</div>
      </div>
    </div>`;
  }

  // Iconography summary (end of the rules, last page of the Print & Play).
  function iconGuide() {
    const gear = resourceIcon("activation", "Activation");
    const rows = [
      [skillTags(["Charm", "Strength", "Dexterity", "Intelligence", "Sorcery"]), "ico_tags"],
      [TAG_ICON, "ico_tagToken"],
      [`<span class="fc-skills"><span class="skill-tag sk-wild">${TAG_ICON}</span></span>`, "ico_wild"],
      [`<span class="set4 guide-set4">${skillTags(["Charm", "Strength", "Dexterity", "Intelligence", "Sorcery"])}</span>`, "ico_set4"],
      [resourceIcon("coins", "coins"), "ico_coin"],
      [resourceIcon("xp", "XP"), "ico_xp"],
      [`<span class="xp-box">${resourceIcon("xp", "XP")}</span>`, "ico_xpSpace"],
      [FREEUP_ICON, "ico_freeUp"],
      [resourceIcon("vp", "VP"), "ico_vp"],
      [`<span class="fc-vpmark guide-vpmark">${resourceIcon("vp", "VP")}</span>`, "ico_vpMark"],
      [resourceIcon("instant", "Instant"), "ico_instant"],
      [resourceIcon("ongoing", "Ongoing"), "ico_ongoing"],
      [gear, "ico_activation"],
      [gear.repeat(3), "ico_activateAll"],
      [resourceIcon("endgame", "Game End"), "ico_endgame"],
      [QUEST_ICON, "ico_adventure"],
      [`${resourceIcon("Good", "Good")} ${resourceIcon("Bad", "Bad")}`, "ico_goodBad"],
    ];
    return `<div class="icon-guide">${rows.map(([icon, key]) => `<div class="ig-row"><span class="ig-icon">${icon}</span><span class="ig-text">${esc(t(key))}</span></div>`).join("")}</div>`;
  }

  window.CardFace = { common, legendary, item, quest, character, action, xpStep, writer, writerPortrait, writerColor, iconGuide, givesVpInPlay };
})();
