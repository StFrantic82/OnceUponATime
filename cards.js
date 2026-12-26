// Once Upon a Time V3 — helpers for the card faces shared with V2 (common/card-faces.js), Chapter and Writer faces, and the cards page.
const ICON_FILES = { Charm: "tag-charm", Strength: "tag-strength", Dexterity: "tag-ruse", DexteritySq: "tag-ruse-square", Intelligence: "tag-intelligence", Sorcery: "tag-magic", coins: "coin", xp: "xp", vp: "vp", Good: "good", Bad: "evil", ongoing: "effect-type-ongoing", instant: "effect-type-instant", activation: "effect-type-activation", endgame: "effect-type-endgame" };
if (window.OUAT4) { Object.assign(ICON_FILES, { Charm: "tag4-heart", Strength: "tag4-courage", Dexterity: "tag4-cunning", DexteritySq: "tag4-cunning", Sorcery: "tag4-magic" }); } // the 4 tags version: the icons drawn by Matthieu
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function resourceIcon(kind, label) { return `<img class="game-icon" src="${window.OUATROOT || ""}assets/icons/print/${ICON_FILES[kind]}.png" alt="${esc(label)}">`; }
function skillIcon(icon) { return `<span class="skill-tag txt-tag sk-${icon.toLowerCase()}">${resourceIcon(icon === "Dexterity" ? "DexteritySq" : icon, icon)}</span>`; }
function formatGameText(text) {
  let s = window.tagTokens(text);
  for (const [w, k] of [["Game End", "endgame"], ["Ongoing", "ongoing"], ["Instant", "instant"]]) s = s.replace(new RegExp(`\\b${w}\\b`, "g"), resourceIcon(k, w));
  for (const tag of ["Strength", "Dexterity", "Intelligence", "Sorcery", "Charm"]) s = s.replace(new RegExp(`\\b${tag}\\b`, "g"), skillIcon(tag));
  return s.replace(/\b(?:bookmarks?|marque-pages?|segnalibr[oi])\b/g, MARK_ICON).replace(/\bVP\b/g, resourceIcon("vp", "VP")).replace(/\bXP\b/g, resourceIcon("xp", "XP")).replace(/\bcoins?\b/g, resourceIcon("coins", "coins")).replace(/\u0002/g, "<span>").replace(/\u0003/g, "</span>");
}
// Bookmark: a beige ribbon, alone in the texts, with its bonus on the token
const RIBBON = `<path d="M3 1.500h22v36l-11-8-11 8z" fill="#f1dfb8" stroke="#6b4423" stroke-width="1.800" stroke-linejoin="round"/><path d="M5.600 1.500v31.500M22.400 1.500v31.500" stroke="#c79a4b" stroke-width="1"/>`;
const MARK_ICON = `<svg class="mark-ico" viewBox="0 0 28 40" role="img" aria-label="bookmark">${RIBBON.replace("#f1dfb8", "#d9a95c").replace("#c79a4b", "#fff3d6").replace("1.800", "2.600")}</svg>`;
function iconAmount(card, icon) { const m = String(card.icons || "").match(new RegExp(`${icon}\\s*(\\d+)`)); return m ? Number(m[1]) : 0; }

const V3 = (function () {
  const L = {
    en: { chapter: "Chapter", preface: "Writer", C: "Common", L: "Legendary", O: "Item", A: "Adventure", P: "Any character", G: "Good character", B: "Bad character", "*": "Any tile", play: "When you play it", full: "When completed", end: "Game End",
      title: "Cards and tiles", home: "Home", tags: ["Charm", "Strength", "Cunning", "Intelligence", "Magic (wild)"], play_btn: "Play a game", pdf: "Print & Play (PDF, in French)",
      h_book: "Your book grows around your Chapters", p_book: "Each Chapter you play stays in front of you. The tiles you take go into its slots. Here, Chapter 2 is complete.",
      h_turn: "Your turn", turn: ["Place the Chapter you played, then choose a group. The highest Chapter chooses first.", "Place its tiles in matching slots, in any Chapter. If none is free, discard the new tile, or an older one to take its place.", "You may buy 1 Item, if a matching slot is free.", "Take 1 Adventure if the instant effect of your Chapter gives one (Chapters 1 to 3), or if another effect allows it. Place it in any matching slot.", "Place all your XP on your Writer or your locked Legendaries. If no space is free, keep it: it goes on the next free XP space."],
      note: "6 rounds. Each player has the same 10 Chapters, starts with 4 in hand and draws 1 per round. The effect of a complete Chapter is gained only once. A bookmark goes on the Chapter of the tile that gives it: you gain its bonus at once, or its tag for the rest of the game. Magic is a wild tag: for each effect, it counts as the tag of your choice. It is not a 5th different tag: 4 at most. “Here” means the Chapter where the tile is; otherwise an effect counts your whole book. There are 4 kinds of tiles: Common, Legendary, Item and Adventure.",
      i_now: "once, when played", i_on: "always active", i_end: "at the end of the game", key: "The slots", h_chapters: "Chapters", s_chapters: "10 per player", h_prefaces: "Writers", s_prefaces: "10 Writers, one per player.", h_commons: "Commons", h_legends: "Legendaries", s_legends: "Their tags count at once. Their effect is locked until its XP spaces are full.", h_items: "Items", h_backs: "The backs", s_backs: "Each kind has its colour: on the slot, around the front of the tile, and on its back. The Chapters have one colour per player.", h_marks: "Bookmarks", s_marks: "8 tokens, all visible from the start. When an effect gives you one, choose among those left and put it on the Chapter of that tile.", marks: { C: "Charm: 1 more tag here", F: "Strength: 1 more tag here", R: "Cunning: 1 more tag here", I: "Intelligence: 1 more tag here", v: "2 VP", c: "2 coins", x: "2 XP", m: "Move or swap once" }, h_quests: "Adventures", s_quests: "Each one scores only for the Chapter where it is placed.", cards: "{n} tiles" },
    fr: { chapter: "Chapitre", preface: "Écrivain", C: "Commun", L: "Légendaire", O: "Objet", A: "Aventure", P: "Personnage au choix", G: "Personnage gentil", B: "Personnage méchant", "*": "Tuile au choix", play: "Quand vous le jouez", full: "Quand complété", end: "Fin de partie",
      title: "Cartes et tuiles", home: "Accueil", tags: ["Charme", "Force", "Ruse", "Intelligence", "Magie (joker)"], play_btn: "Jouer une partie", pdf: "Print & Play (PDF)",
      h_book: "Votre livre grandit autour de vos Chapitres", p_book: "Chaque Chapitre joué reste devant vous. Les tuiles prises vont dans ses emplacements. Ici, le Chapitre 2 est complet.",
      h_turn: "Votre tour", turn: ["Posez le Chapitre joué, puis choisissez un lot. Le plus grand Chapitre choisit en premier.", "Placez ses tuiles dans des emplacements compatibles, dans n’importe quel Chapitre. Si aucun n’est libre, défaussez la nouvelle tuile, ou une ancienne pour prendre sa place.", "Vous pouvez acheter 1 Objet, si un emplacement compatible est libre.", "Prenez 1 Aventure si l’effet immédiat de votre Chapitre en donne une (Chapitres 1 à 3), ou si un autre effet le permet. Placez-la dans n’importe quel emplacement compatible.", "Placez tout votre XP sur votre Écrivain ou vos Légendaires bloqués. S’il ne reste aucune case, gardez-le : il ira sur la prochaine case XP libre."],
      note: "6 manches. Chaque joueur a les 10 mêmes Chapitres, commence avec 4 en main et en pioche 1 par manche. L’effet d’un Chapitre complet ne se gagne qu’une fois. Un marque-page se pose sur le Chapitre de la tuile qui le donne : vous gagnez son bonus tout de suite, ou son tag jusqu’à la fin. Magie est un tag joker : pour chaque effet, il compte comme le tag de votre choix. Ce n’est pas un 5e tag différent : 4 au maximum. « Ici » veut dire : dans le Chapitre où se trouve la carte. Sinon, l’effet compte tout votre livre. Il y a 4 types de tuiles : Commun, Légendaire, Objet et Aventure.",
      i_now: "une fois, quand on la joue", i_on: "toujours actif", i_end: "à la fin de la partie", key: "Les emplacements", h_chapters: "Chapitres", s_chapters: "10 par joueur", h_prefaces: "Écrivains", s_prefaces: "10 Écrivains, un par joueur.", h_commons: "Communs", h_legends: "Légendaires", s_legends: "Leurs tags comptent tout de suite. Leur effet est bloqué tant que ses cases XP ne sont pas remplies.", h_items: "Objets", h_backs: "Les dos", s_backs: "Chaque type a sa couleur : sur l’emplacement, autour de la tuile et sur son dos. Les Chapitres ont une couleur par joueur.", h_marks: "Marque-pages", s_marks: "8 jetons, tous visibles dès le début. Quand un effet vous en donne un, choisissez parmi ceux qui restent et posez-le sur le Chapitre de cette tuile.", marks: { C: "Charme : 1 tag de plus ici", F: "Force : 1 tag de plus ici", R: "Ruse : 1 tag de plus ici", I: "Intelligence : 1 tag de plus ici", v: "2 PV", c: "2 pièces", x: "2 XP", m: "Déplacez ou échangez 1 fois" }, h_quests: "Aventures", s_quests: "Chacune ne marque que pour le Chapitre où elle est placée.", cards: "{n} tuiles" },
    it: { chapter: "Capitolo", preface: "Scrittore", C: "Comune", L: "Leggendario", O: "Oggetto", A: "Avventura", P: "Personaggio a scelta", G: "Personaggio buono", B: "Personaggio cattivo", "*": "Tessera a scelta", play: "Quando lo giochi", full: "Quando completato", end: "Fine partita",
      title: "Carte e tessere", home: "Home", tags: ["Fascino", "Forza", "Astuzia", "Intelligenza", "Magia (jolly)"], play_btn: "Gioca una partita", pdf: "Print & Play (PDF, in francese)",
      h_book: "Il tuo libro cresce attorno ai Capitoli", p_book: "Ogni Capitolo giocato resta davanti a te. Le tessere prese vanno nei suoi spazi. Qui il Capitolo 2 è completo.",
      h_turn: "Il tuo turno", turn: ["Metti in gioco il Capitolo giocato, poi scegli un gruppo. Il Capitolo più alto sceglie per primo.", "Piazza le sue tessere in spazi compatibili, in qualsiasi Capitolo. Se nessuno è libero, scarta la nuova tessera, oppure una vecchia per prenderne il posto.", "Puoi comprare 1 Oggetto, se c’è uno spazio compatibile libero.", "Prendi 1 Avventura se l’effetto immediato del tuo Capitolo ne dà una (Capitoli da 1 a 3), o se un altro effetto lo permette. Piazzala in qualsiasi spazio compatibile.", "Piazza tutti i tuoi XP sullo Scrittore o sui Leggendari bloccati. Se non c’è alcuno spazio libero, tienili: andranno sul prossimo spazio XP libero."],
      note: "6 round. Ogni giocatore ha gli stessi 10 Capitoli, inizia con 4 in mano e ne pesca 1 per round. L’effetto di un Capitolo completo si ottiene una sola volta. Un segnalibro va sul Capitolo della tessera che lo dà: ottieni subito il suo bonus, oppure il suo tag fino alla fine. Magia è un tag jolly: per ogni effetto, vale come il tag che preferisci. Non è un 5° tag diverso: 4 al massimo. «Qui» vuol dire: nel Capitolo in cui si trova la carta. Altrimenti l’effetto conta tutto il tuo libro. Ci sono 4 tipi di tessere: Comune, Leggendario, Oggetto e Avventura.",
      i_now: "una volta, quando si gioca", i_on: "sempre attivo", i_end: "a fine partita", key: "Gli spazi", h_chapters: "Capitoli", s_chapters: "10 per giocatore", h_prefaces: "Scrittori", s_prefaces: "10 Scrittori, uno per giocatore.", h_commons: "Comuni", h_legends: "Leggendari", s_legends: "I loro tag contano subito. Il loro effetto è bloccato finché gli spazi XP non sono pieni.", h_items: "Oggetti", h_backs: "I dorsi", s_backs: "Ogni tipo ha il suo colore: sullo spazio, attorno alla tessera e sul dorso. I Capitoli hanno un colore per giocatore.", h_marks: "Segnalibri", s_marks: "8 segnalini, tutti visibili dall’inizio. Quando un effetto te ne dà uno, scegli tra quelli rimasti e mettilo sul Capitolo di quella tessera.", marks: { C: "Fascino: 1 tag in più qui", F: "Forza: 1 tag in più qui", R: "Astuzia: 1 tag in più qui", I: "Intelligenza: 1 tag in più qui", v: "2 PV", c: "2 monete", x: "2 XP", m: "Sposta o scambia 1 volta" }, h_quests: "Avventure", s_quests: "Ognuna conta solo per il Capitolo in cui è piazzata.", cards: "{n} tessere" },
  };
  const l = (k) => (L[I18N.lang] || L.en)[k];
  const svg = (inner) => `<svg viewBox="0 0 32 32" aria-hidden="true">${inner}</svg>`;
  const who = (y) => `<circle cx="16" cy="${y}" r="5.2"/><path d="M6.5 ${y + 15}q0-8.5 9.5-8.5t9.5 8.5z"/>`;
  const crown = `<path d="M9.5 10.5L8 3.2l4.4 3 3.6-4.7 3.6 4.7 4.4-3-1.5 7.3z"/>`;
  const SLOT = {
    C: svg(who(11)), L: svg(`${who(14)}${crown}`), P: svg(`<g transform="translate(-4 1) scale(.86)">${who(11)}</g><g transform="translate(9 3) scale(.8)" opacity=".75">${who(12)}</g>`),
    O: svg(`<path d="M5 13q0-6 6-6h10q6 0 6 6v2H5z"/><path d="M5 17h22v8H5z"/><rect x="14" y="13.5" width="4" height="6" rx="1" fill="#5a3010"/>`),
    A: svg(`<path d="M9 28V4" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M10 5h15l-4 5 4 5H10z"/>`),
    "*": svg(`<text x="16" y="26.5" text-anchor="middle" font-family="Alegreya, Georgia, serif" font-weight="800" font-size="31">?</text>`),
  };
  const slotIcon = (s) => `<span class="v3-slot s-${s === "*" ? "any" : s}" title="${esc(l(s))}" role="img" aria-label="${esc(l(s))}">${s === "G" ? resourceIcon("Good", l(s)) : s === "B" ? resourceIcon("Bad", l(s)) : SLOT[s]}</span>`;
  // Backs: the colour and the picture of the slot. H = Chapter (an open book), F = Writer (a quill).
  const BACK = { C: SLOT.C, L: SLOT.L, O: SLOT.O, A: SLOT.A,
    H: svg(`<path d="M4 7q6-3 12 1 6-4 12-1v18q-6-3-12 1-6-4-12-1z"/><path d="M16 8v18" stroke="var(--c)" stroke-width="1.6"/><path d="M7.5 12q3-1 5.500.300M7.500 16q3-1 5.500.300M19 12.300q2.500-1.300 5.500-.300M19 16.300q2.500-1.300 5.500-.300" stroke="var(--c)" stroke-width="1.300" fill="none" stroke-linecap="round"/>`.replace(/(\.\d)00\b/g, "$1")),
    F: svg(`<path d="M27 3Q11 5 8 22l-3 7 2 .5 2.500-5.500Q23 23 27 3z"/><path d="M9 24Q15 13 23 7" stroke="var(--c)" stroke-width="1.400" fill="none"/>`.replace(/(\.\d)00\b/g, "$1")) };
  const CORNER = `<path d="M2 2h20q-1 9-9 9 0 8-11 11zM6 6v9q4-3 3-6 4 0 6-3z" fill-rule="evenodd"/>`;
  const corners = [1, 2, 3, 4].map((n) => `<svg class="co co${n}" viewBox="0 0 24 24" aria-hidden="true">${CORNER}</svg>`).join("");
  const back = (k, color) => `<div class="v3-back bk-${k}" ${color ? `style="--c:${color}"` : ""}><div>${corners}${BACK[k]}<b>${esc(l({ C: "C", L: "L", O: "O", A: "A", H: "chapter", F: "preface" }[k]))}</b></div></div>`;
  // Titles fit on one line: the size follows the width of the letters (Alegreya 800, in hundredths of em; capitals about 63)
  const WIDTHS = {"0":49,"1":37,"2":49,"3":44,"4":48,"5":43,"6":47,"7":43,"8":48,"9":47,"a":49,"b":52,"c":43,"d":54,"e":47,"f":35,"g":51,"h":55,"i":30,"j":28,"k":53,"l":27,"m":84,"n":57,"o":53,"p":54,"q":52,"r":43,"s":41,"t":33,"u":55,"v":48,"w":75,"x":51,"y":47,"z":46," ":16};
  const fit = (html, c, k) => {
    const name = tc(c.name).normalize("NFD").replace(/[\u0300-\u036f]/g, ""), copies = k === "C" ? GAME_DATA.common.filter((o) => o.name === c.name).length : 1, tags = (c.icons || "").split(", ").filter((x) => x && !x.startsWith("Bad")).reduce((a, x) => a + (Number(x.split(" ")[1]) || 1), 0);
    const em = [...name].reduce((a, ch) => a + (WIDTHS[ch] || (ch === "W" ? 98 : /[MNH]/.test(ch) ? 78 : /[A-Z]/.test(ch) ? 64 : /[’'.,-]/.test(ch) ? 26 : 60)), copies > 1 ? 145 : 0) / 98, room = k === "A" ? 181 : 185 - 25 * tags - (c.alignment || /Bad/.test(c.icons || "") ? 26 : 0);
    return html.replace(/class="fc-name" style="[^"]*"/, `class="fc-name" style="font-size:${Math.min(16, Math.floor((room / em) * 10) / 10)}px !important"`);
  };
  const badge = (html, k, c) => fit(html, c, k).replace('<div class="fc-art">', `<div class="fc-art"><span class="v3-type">${slotIcon(k)}</span>`);
  const book = `<svg class="when-book" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4.5q4-2 8 .8 4-2.8 8-.8v14q-4-1.8-8 1-4-2.8-8-1z" fill="#fff8e6" stroke="#8a5a2b" stroke-width="1.6"/><path d="M7.5 11.5l3.2 3.2 6-6.5" fill="none" stroke="#3f8f4c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const whenIcon = { play: () => resourceIcon("instant", l("play")), full: () => book, end: () => resourceIcon("endgame", l("end")) };
  const glue = (html) => html.replace(/(\d+)\s*(<img[^>]*>)/g, '<span class="nb">$1$2</span>');

  // Bookmark token: C F R I = that tag, v c x = 2 VP, 2 coins or 2 XP, m = move or swap once
  const MARK_TAG = { C: "Charm", F: "Strength", R: "DexteritySq", I: "Intelligence" }, MARK_RES = { v: "vp", c: "coins", x: "xp" };
  const MOVE = `<svg class="mv" viewBox="0 0 32 32" aria-hidden="true"><path d="M4 11h17V5l8 8.500-8 8V16H4zM28 21v5H11v5l-8-7.500 8-7.500v5z" fill="#7a3a16" stroke="none" stroke-linejoin="round"/></svg>`;
  const mark = (m) => `<span class="v3-mark" title="${esc(l("marks")[m])}" role="img" aria-label="${esc(l("marks")[m])}"><svg class="rb" viewBox="0 0 28 40" preserveAspectRatio="none" aria-hidden="true">${RIBBON}</svg><span class="in">${MARK_TAG[m] ? resourceIcon(MARK_TAG[m], "") : m === "m" ? MOVE : `<b>2</b>${resourceIcon(MARK_RES[m], "")}`}</span></span>`;
  const isTiers = (c) => c.effect.startsWith("1 / 2"); // the small table of identical tags
  function effect(c) {
    const tiers = isTiers(c) ? tc(c.effect).match(/^([\d /]+)(.*?)\s*:\s*([\d /]+)VP$/) : null;
    const cells = (x) => x.split("/").map((n) => `<b>${n.trim()}</b>`).join("");
    const text = tiers ? `<span class="v3-tier-what">${whenIcon.end()} ${esc(tiers[2].trim())}</span><span class="v3-tiers" style="--n:${tiers[1].split("/").length}">${cells(tiers[1])}</span><span class="v3-tiers gain" style="--n:${tiers[1].split("/").length}">${cells(tiers[3])}${resourceIcon("vp", "VP")}</span>` : glue(formatGameText(tc(c.effect)));
    return `${c.when ? `<div class="v3-eff ${/^\d+ \w+$/.test(c.effect) ? "big" : ""}">${text}</div>` : ""}`;
  }
  // plus: the Queen of Hearts adds 1 to the number
  function chapter(c, plus = 0) {
    return `<article class="v3-chapter"><div class="v3-page">
      ${Object.entries(c.slots).map(([pos, s]) => `<span class="v3-at at-${pos}">${slotIcon(s)}</span>`).join("")}
      <span class="v3-num ${plus ? "plus" : ""}" aria-label="${esc(l("chapter"))} ${c.number + plus}">${c.number + plus}</span><div class="v3-mid">
      ${c.when && c.when !== "end" ? `<span class="v3-when">${c.when === "full" ? `<em>${esc(l("full"))}</em>` : whenIcon[c.when]()}</span>` : ""}${c.when === "end" && !isTiers(c) ? effect(c).replace(/^(<div class="v3-eff[^>]*>)(<span class="nb[^>]*>.*?<\/span>)/, `$1<span class="v3-gain">${whenIcon.end()}$2</span>`) : effect(c)}</div>
    </div></article>`;
  }
  const preface = (w, o) => CardFace.writer(w, { ...(typeof o === "object" ? o : {}), cls: "v3-preface" });
  const legendary = (c, up, xp = 0) => badge(CardFace.legendary({ ...c, upgraded: Boolean(up), xpOn: xp }, { cost: c.cost, cls: c.base ? "" : "v3-asleep" }), "L", c);
  const common = (c) => badge(CardFace.common(c), "C", c), item = (c, o) => badge(CardFace.item(c, o), "O", c), quest = (c) => badge(CardFace.quest(c), "A", c);
  const uniq = (list) => list.filter((c, i) => list.findIndex((x) => x.name === c.name) === i);
  const find = (list, name) => list.find((c) => c.name === name);

  function render() {
    const D = GAME_DATA;
    const n = (k) => l("cards").replace("{n}", k);
    const section = (id, title, sub, html, cls) => `<section id="${id}"><h2>${esc(title)}</h2><p class="v3-sub">${esc(sub)}</p><div class="v3-grid ${cls}">${html}</div></section>`;
    document.title = `Once Upon a Time · ${l("title")}`;
    document.getElementById("v3Title").textContent = l("title");
    document.getElementById("v3Home").textContent = `⌂ ${l("home")}`;
    document.getElementById("v3Nav").innerHTML = `<a class="v3-play" href="play.html">${esc(l("play_btn"))}</a>` + ["chapters", "prefaces", "commons", "legends", "items", "quests", "marks", "backs"].map((k) => `<a href="#${k}">${esc(l(`h_${k}`))}</a>`).join("") + `<a class="v3-pdf" href="https://stfrantic82.github.io/OnceUponATime/pnp/once-upon-a-time-v3-print-and-play-fr.pdf" target="_blank" rel="noopener">${esc(l("pdf"))}</a>`;
    document.getElementById("v3Main").innerHTML = `
      <section class="v3-intro" id="rules"><div class="v3-spread">
          <div class="sp top">${legendary(find(D.legendary, "Snow White"), true)}</div><div class="sp left">${common(find(D.common, "Dwarf"))}</div>
          <div class="sp mid">${chapter(D.actions[1])}</div><div class="sp right">${common(find(D.common, "Scarecrow"))}</div>
          <div class="sp bottom">${quest(find(D.quests, "The Yellow Brick Road"))}</div></div>
        <div class="v3-how"><h2>${esc(l("h_book"))}</h2><p>${esc(l("p_book"))}</p><h3>${esc(l("h_turn"))}</h3><ol>${l("turn").map((x) => `<li>${esc(x)}</li>`).join("")}</ol><p>${esc(l("note"))}</p><p class="v3-tags">${["Charm", "Strength", "Dexterity", "Intelligence", "Sorcery"].map((t, i) => `<span>${skillIcon(t)} ${esc(l("tags")[i])}</span>`).join("")}</p>
          <p class="v3-tags">${[["instant", "i_now"], ["ongoing", "i_on"], ["endgame", "i_end"]].map(([k, t]) => `<span>${resourceIcon(k, "")} ${esc(l(t))}</span>`).join("")}</p>
          <h3>${esc(l("key"))}</h3><ul class="v3-key">${["C", "L", "P", "G", "B", "O", "A", "*"].map((s) => `<li>${slotIcon(s)}${esc(l(s))}</li>`).join("")}</ul></div></section>
      ${section("chapters", l("h_chapters"), l("s_chapters"), D.actions.map((a) => chapter(a)).join(""), "g-ch")}
      ${section("prefaces", l("h_prefaces"), l("s_prefaces"), D.writers.map(preface).join(""), "g-pr")}
      ${section("commons", l("h_commons"), n(D.common.length), uniq(D.common).map(common).join(""), "g-co")}
      ${section("legends", l("h_legends"), `${n(D.legendary.length)}. ${l("s_legends")}`, D.legendary.map((c) => legendary(c)).join(""), "g-le")}
      ${section("items", l("h_items"), n(D.items.length), D.items.map((c) => item(c)).join(""), "g-it")}
      ${section("quests", l("h_quests"), `${n(D.quests.length)}. ${l("s_quests")}`, D.quests.map(quest).join(""), "g-qu")}
      ${section("marks", l("h_marks"), l("s_marks"), D.marks.map((m) => `<figure class="v3-mk">${mark(m)}<figcaption>${esc(l("marks")[m])}</figcaption></figure>`).join(""), "g-mk")}
      ${section("backs", l("h_backs"), l("s_backs"), `${["#7a3a24", "#2f5d8a", "#3f7a32", "#6b4a8a"].map((c) => back("H", c)).join("")}${back("F")}${back("C")}${back("L")}${back("O")}${back("A")}`, "g-ba")}`;
  }
  return { mark, chapter, effect, isTiers, whenIcon, preface, legendary, common, item, quest, back, slotIcon, label: l, render };
})();
if (document.getElementById("v3Main")) {
  window.addEventListener("langchange", V3.render);
  I18N.apply();
  V3.render();
}
