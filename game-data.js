// Once Upon a Time V3 — card data. Each text is written once in English (used by the engine) with its
// French and Italian versions, which are added to CARD_I18N. Icon words stay in English in all languages.
(function () {
  const I = (window.CARD_I18N = window.CARD_I18N || []);
  const T = (en, fr, it) => { if (fr) I.push([en, fr, it]); return en; };
  const D = { v3: true, rounds: 6, hand: 4, common: [], legendary: [], items: [], quests: [], writers: [], actions: [], families: {} };

  // Tags: Charm, Strength, Dexterity (Cunning) and Intelligence are equally common. Sorcery (Magic) is rarer and wild.
  // ---- Commons: 1 tag and 1 small effect, or 2 tags and no effect ----
  const common = (copies, name, alignment, icons, effect) => {
    for (let i = 0; i < copies; i += 1) D.common.push({ id: `C${D.common.length + 1}`, deck: "common", name, alignment, icons, effect });
  };
  common(5, "Mice", "Good", "Charm 1", T("Instant: gain 1 XP.", "Instant: gagnez 1 XP.", "Instant: ottieni 1 XP."));
  common(4, "The Lost Boys", "Good", "Dexterity 1", T("Game End: 2 VP if 1 Adventure here.", "Game End: 2 VP si 1 Aventure ici.", "Game End: 2 VP se 1 Avventura qui."));
  common(6, "Dwarf", "Good", "Strength 1", T("Instant: gain 2 coins.", "Instant: gagnez 2 coins.", "Instant: ottieni 2 coins."));
  common(3, "The Fairies", "Good", "Sorcery 1", T("Instant: gain 1 bookmark.", "Instant: gagnez 1 marque-page.", "Instant: ottieni 1 segnalibro."));
  common(4, "Playing Card Soldier", "Bad", "Intelligence 1", T("Instant: draw 1 Chapter, put 1 back under your deck.", "Instant: piochez 1 Chapitre, remettez-en 1 sous votre pioche.", "Instant: pesca 1 Capitolo, rimettine 1 sotto il mazzo."));
  common(4, "Pirate", "Bad", "Dexterity 1", T("Instant: steal 1 coin from each opponent.", "Instant: volez 1 coin à chaque adversaire.", "Instant: ruba 1 coin a ogni avversario."));
  const witch = T("Instant: place 1 XP on your Writer.", "Instant: placez 1 XP sur votre Écrivain.", "Instant: metti 1 XP sul tuo Scrittore.");
  common(1, "Good Witch of the North", "Good", "Sorcery 1", witch);
  common(1, "Wicked Witch of the West", "Bad", "Sorcery 1", witch);
  common(1, "Good Witch of the South", "Good", "Sorcery 1", witch);
  common(1, "Wicked Witch of the East", "Bad", "Sorcery 1", witch);
  common(1, "Scarecrow", "Good", "Charm 1, Intelligence 1", "");
  common(1, "The Tin Woodman", "Good", "Charm 1, Dexterity 1", "");
  common(1, "The Cowardly Lion", "Good", "Charm 1, Strength 1", "");
  common(1, "Geppetto", "Good", "Intelligence 1, Strength 1", "");
  common(1, "The Talking Cricket", "Good", "Intelligence 1, Dexterity 1", "");
  common(1, "Aladdin", "Good", "Strength 1, Dexterity 1", "");

  // Bookmarks: 8 tokens, all visible from the start, gained with some tiles and with Collodi (engine: MARKS). C F R I = a tag, v c x = 2 VP / 2 coins / 2 XP,
  // m = move or swap once.
  D.marks = ["C", "F", "R", "I", "v", "c", "x", "m"];

  // ---- Legendaries: tags at once; the effect sleeps until its XP spaces are full ----
  const legend = (name, alignment, icons, cost, upgrade, base = "") =>
    D.legendary.push({ id: `L${D.legendary.length + 1}`, deck: "legendary", name, alignment, icons, base, upgrade, cost });
  legend("Belle", "Good", "Intelligence 1", 1, T("Ongoing: your Items cost 2 coins less.", "Ongoing: vos Objets coûtent 2 coins de moins.", "Ongoing: i tuoi Oggetti costano 2 coins in meno."));
  legend("Queen of Hearts", "Bad", "Strength 1", 1, T("Ongoing: your Chapters count as +1 for turn order and you win ties.", "Ongoing: vos Chapitres comptent +1 pour l’ordre du tour et vous gagnez les égalités.", "Ongoing: i tuoi Capitoli valgono +1 per l’ordine di turno e vinci i pareggi."));
  legend("Cheshire Cat", "Bad", "Dexterity 1, Intelligence 1", 1, T("Ongoing: at the start of your turn, you may move this tile to another Chapter.", "Ongoing: au début de votre tour, vous pouvez déplacer cette tuile vers un autre Chapitre.", "Ongoing: all’inizio del tuo turno puoi spostare questa tessera in un altro Capitolo."));
  legend("Peter Pan", "Good", "Dexterity 1", 1, T("Instant: move or swap 2 times.", "Instant: déplacez ou échangez 2 fois.", "Instant: sposta o scambia 2 volte."));
  legend("Little Mermaid", "Good", "Charm 1", 1, T("Game End: 4 VP per Item here.", "Game End: 4 VP par Objet ici.", "Game End: 4 VP per Oggetto qui."));
  legend("Mad Hatter", "Good", "Intelligence 1", 1, T("Game End: 4 VP per Adventure here.", "Game End: 4 VP par Aventure ici.", "Game End: 4 VP per Avventura qui."));
  legend("Alice", "Good", "Intelligence 1", 1, T("Instant: gain 1 XP and take 1 Adventure.", "Instant: gagnez 1 XP et prenez 1 Aventure.", "Instant: ottieni 1 XP e prendi 1 Avventura."));
  legend("Genie", "Good", "Sorcery 1", 2, T("Instant: choose three times among 1 coin, 1 XP and 1 VP.", "Instant: choisissez trois fois parmi 1 coin, 1 XP et 1 VP.", "Instant: scegli tre volte tra 1 coin, 1 XP e 1 VP."));
  legend("The Wolf", "Bad", "Strength 1", 1, T("Instant: discard 1 Good here: 5 VP.", "Instant: défaussez 1 Gentil ici : 5 VP.", "Instant: scarta 1 Buono qui: 5 VP."));
  legend("The Hunter", "Good", "Strength 1", 1, T("Instant: discard 1 Bad: 5 VP.", "Instant: défaussez 1 Méchant : 5 VP.", "Instant: scarta 1 Cattivo: 5 VP."));
  legend("Captain Hook", "Bad", "Dexterity 1", 1, T("Instant: swap 1 of your Commons with an opponent’s Common of the same side.", "Instant: échangez 1 de vos Communs avec un Commun adverse du même camp.", "Instant: scambia 1 tuo Comune con un Comune avversario della stessa fazione."));
  legend("Cinderella", "Good", "Charm 1", 1, T("Instant: take for free 1 Item with a price of 5 coins or less.", "Instant: prenez gratuitement 1 Objet dont le prix est de 5 coins ou moins.", "Instant: prendi gratis 1 Oggetto che costa 5 coins o meno."));
  legend("Robin Hood", "Good", "Strength 1, Dexterity 1", 1, T("Instant: spend 0-3 coins: 2 VP each.", "Instant: dépensez 0-3 coins : 2 VP chacune.", "Instant: spendi 0-3 coins: 2 VP l’una."));
  legend("Tinker Bell", "Good", "Sorcery 1", 1, T("Game End: 2 VP per Sorcery here.", "Game End: 2 VP par Sorcery ici.", "Game End: 2 VP per Sorcery qui."));
  legend("Snow White", "Good", "Charm 1", 1, T("Game End: 2 VP per Common here.", "Game End: 2 VP par Commun ici.", "Game End: 2 VP per Comune qui."));
  legend("The Evil Queen", "Bad", "Charm 1, Intelligence 1", 2, T("Game End: 2 VP per Charm here.", "Game End: 2 VP par Charm ici.", "Game End: 2 VP per Charm qui."));
  legend("Beast", "Bad", "Strength 1", 3, T("Game End: 6 VP if only Bad here.", "Game End: 6 VP si seul Méchant ici.", "Game End: 6 VP se unico Cattivo qui."));
  legend("Dorothy Gale", "Good", "Charm 1", 2, T("Game End: 2 VP per kind of tile here.", "Game End: 2 VP par type de tuile ici.", "Game End: 2 VP per tipo di tessera qui."));
  legend("Pinocchio", "Good", "Intelligence 1", 3, T("Game End: 7 VP if Chapter complete.", "Game End: 7 VP si Chapitre complet.", "Game End: 7 VP se Capitolo completo."));
  legend("Puss in Boots", "Good", "Dexterity 1", 2, T("Game End: 1 VP per coin you have left.", "Game End: 1 VP par coin qu’il vous reste.", "Game End: 1 VP per ogni coin che ti resta."));
  legend("Fairy Godmother", "Good", "Sorcery 1", 3, T("Game End: 2 VP per unlocked Legendary.", "Game End: 2 VP par Légendaire débloqué.", "Game End: 2 VP per ogni Leggendario sbloccato."));
  legend("Sheriff of Nottingham", "Bad", "Dexterity 1", 2, T("Game End: 2 VP per Dexterity here.", "Game End: 2 VP par Dexterity ici.", "Game End: 2 VP per Dexterity qui."));
  legend("The Wizard of Oz", "Good", "Intelligence 1", 1, T("Game End: 2 VP per Intelligence here.", "Game End: 2 VP par Intelligence ici.", "Game End: 2 VP per Intelligence qui."));
  legend("The Sea Witch", "Bad", "Sorcery 1", 1, T("Game End: 2 VP per locked Legendary.", "Game End: 2 VP par Légendaire bloqué.", "Game End: 2 VP per Leggendario bloccato."));
  legend("Little Red Riding Hood", "Good", "Charm 1", 1, T("Instant: gain 2 coins or 2 XP. Both with a Bad here.", "Instant: gagnez 2 coins ou 2 XP. Les deux avec un Méchant ici.", "Instant: ottieni 2 coins o 2 XP. Entrambi con un Cattivo qui."));
  legend("The White Rabbit", "Good", "Intelligence 1", 1, T("Instant: gain the Instant effects of the Common here again.", "Instant: regagnez les effets Instant des Commun ici.", "Instant: ottieni di nuovo gli effetti Instant dei Comune qui."));
  legend("Sleeping Beauty", "Good", "Sorcery 1", 3, T("Instant: unlock all your other Legendaries. Gain 1 VP for each.", "Instant: débloquez tous vos autres Légendaires. Gagnez 1 VP pour chacun.", "Instant: sblocca tutti i tuoi altri Leggendari. Ottieni 1 VP per ognuno."));
  legend("Rumpelstiltskin", "Bad", "Strength 1", 1, T("Ongoing: whenever you gain XP, gain as many coins.", "Ongoing: quand vous gagnez de l’XP, gagnez autant de coins.", "Ongoing: quando ottieni XP, ottieni altrettante coins."));

  // ---- Items ----
  const item = (name, cost, icons, effect) => D.items.push({ id: `O${D.items.length + 1}`, deck: "item", name, cost, icons, effect });
  item("The Book of Tales", 6, "Sorcery 2", T("Instant: gain 1 bookmark.", "Instant: gagnez 1 marque-page.", "Instant: ottieni 1 segnalibro."));
  item("The Magic Mirror", 1, "", T("Ongoing: has the tags of 1 Legendary here.", "Ongoing: a les tags d’1 Légendaire ici.", "Ongoing: ha i tag di 1 Leggendario qui."));
  item("Magic Carpet", 2, "Dexterity 1", T("Instant: draw 3 Commons, place 1.", "Instant: piochez 3 Communs, placez‑en 1.", "Instant: pesca 3 Comuni, piazzane 1."));
  item("Enchanted Rose", 4, "Charm 1", T("Ongoing: whenever you unlock a Legendary, gain 2 VP.", "Ongoing: quand vous débloquez un Légendaire, gagnez 2 VP.", "Ongoing: quando sblocchi un Leggendario, ottieni 2 VP."));
  item("Rabbit's Clock", 3, "Intelligence 1", T("Ongoing: whenever you play a Chapter of 3 or lower, gain 2 VP.", "Ongoing: quand vous jouez un Chapitre de 3 ou moins, gagnez 2 VP.", "Ongoing: quando giochi un Capitolo di 3 o meno, ottieni 2 VP."));
  item("Seven-League Boots", 4, "Dexterity 1", T("Instant: move or swap 2 times.", "Instant: déplacez ou échangez 2 fois.", "Instant: sposta o scambia 2 volte."));
  item("Magic Lamp", 6, "Sorcery 1", T("Instant: unlock 1 Legendary.", "Instant: débloquez 1 Légendaire.", "Instant: sblocca 1 Leggendario."));
  item("Pumpkin Carriage", 1, "Charm 1", T("Instant: take 1 Adventure.", "Instant: prenez 1 Aventure.", "Instant: prendi 1 Avventura."));
  item("Poisoned Apple", 3, "Strength 1, Bad 1", T("Instant: steal 1 VP from each opponent.", "Instant: volez 1 VP à chaque adversaire.", "Instant: ruba 1 VP a ogni avversario."));
  item("Glass Slipper", 4, "Charm 1", T("Game End: 4 VP per unlocked Legendary here.", "Game End: 4 VP par Légendaire débloqué ici.", "Game End: 4 VP per Leggendario sbloccato qui."));
  item("Enchanted Sword", 5, "Strength 1", T("Game End: 2 VP per Strength here.", "Game End: 2 VP par Strength ici.", "Game End: 2 VP per Strength qui."));
  item("The Crown of England", 2, "", T("Instant: spend 0-3 coins: 2 VP each.", "Instant: dépensez 0-3 coins : 2 VP chacune.", "Instant: spendi 0-3 coins: 2 VP l’una."));
  item("Ruby Slippers", 4, "Charm 1", T("Game End: 4 VP if 2 Items here.", "Game End: 4 VP si 2 Objets ici.", "Game End: 4 VP se 2 Oggetti qui."));
  item("Magic Contract", 4, "Sorcery 1", T("Instant: gain 3 XP. Game End: lose 3 VP.", "Instant: gagnez 3 XP. Game End: perdez 3 VP.", "Instant: ottieni 3 XP. Game End: perdi 3 VP."));
  item("Spinning Wheel", 4, "Intelligence 1", T("Game End: 2 VP per Common here.", "Game End: 2 VP par Commun ici.", "Game End: 2 VP per Comune qui."));
  item("Pirate Ship", 7, "Dexterity 1", T("Game End: 2 VP per Item.", "Game End: 2 VP par Objet.", "Game End: 2 VP per ogni Oggetto."));

  // ---- Adventures: a goal for the Chapter where they are placed ----
  const quest = (name, theme, scoring) => D.quests.push({ id: `Q${D.quests.length + 1}`, deck: "quest", number: D.quests.length + 1, name, theme, scoring });
  const tagQuest = (tag) => T(`2 / 3 ${tag} here: 4 / 8 VP.`, `2 / 3 ${tag} ici : 4 / 8 VP.`, `2 / 3 ${tag} qui: 4 / 8 VP.`);
  quest("The Midnight Ball", "Cinderella", tagQuest("Charm"));
  quest("The Duel with Hook", "Peter Pan", tagQuest("Strength"));
  quest("The Marquis of Carabas", "Puss in Boots", tagQuest("Dexterity"));
  quest("The Hatter's Tea Party", "Alice", tagQuest("Intelligence"));
  quest("The Fairies’ Gift", "Sleeping Beauty", T("1 / 2 Sorcery here: 3 / 7 VP.", "1 / 2 Sorcery ici : 3 / 7 VP.", "1 / 2 Sorcery qui: 3 / 7 VP."));
  quest("The Yellow Brick Road", "The Wizard of Oz", T("3 / 4 kinds here: 5 / 8 VP.", "3 / 4 types ici : 5 / 8 VP.", "3 / 4 tipi qui: 5 / 8 VP."));
  quest("The Apple's Bite", "Snow White", T("8 VP if 2+ Bad and 0 Good here.", "8 VP si 2+ Méchants et 0 Gentil ici.", "8 VP se 2+ Cattivi e 0 Buoni qui."));
  quest("A Real Boy", "Pinocchio", T("5 VP if 2+ Good and 0 Bad here.", "5 VP si 2+ Gentils et 0 Méchant ici.", "5 VP se 2+ Buoni e 0 Cattivi qui."));
  quest("The House of Seven", "Snow White", T("6 VP if 2 Commons here.", "6 VP si 2 Communs ici.", "6 VP se 2 Comuni qui."));
  quest("The King's Trident", "The Little Mermaid", T("5 VP if 1 Item here.", "5 VP si 1 Objet ici.", "5 VP se 1 Oggetto qui."));
  quest("The Hundred-Year Sleep", "Sleeping Beauty", T("5 VP if 1 unlocked Legendary here.", "5 VP si 1 Légendaire débloqué ici.", "5 VP se 1 Leggendario sbloccato qui."));
  quest("The Final Wish", "Aladdin", T("7 VP if 2 Adventures here.", "7 VP si 2 Aventures ici.", "7 VP se 2 Avventure qui."));

  // ---- Chapters. Slots: C Common, L Legendary, O Item, A Adventure, P any character, G Good, B Bad, * free ----
  const chapter = (number, name, slots, when, effect) => D.actions.push({ number, name, slots, when, effect });
  // Only two Chapters give an Adventure (engine: ADV), and nothing else: 2 x 4 players + Alice and the Carriage = 10, for 12 Adventures.
  // Slots always fill in the same order: top; top and bottom; top, left and right; all four.
  // Every Chapter is useful in the first round. The difference comes from the slots first: 4 free slots on Chapter 1, then one or none. Own strength goes down from 1 to 10.
  chapter(1, T("The Blank Page", "La page blanche", "La pagina bianca"), { top: "*", left: "*", right: "*", bottom: "*" }, "full", T("5 VP", "5 VP", "5 VP"));
  chapter(2, T("A Motley Crew", "Une drôle de troupe", "Una strana compagnia"), { top: "L", left: "C", right: "C", bottom: "O" }, "end", T("2 VP per different tag here", "2 VP par tag différent ici", "2 VP per tag diverso qui"));
  chapter(3, T("Birds of a Feather", "Qui se ressemble…", "Chi si somiglia…"), { top: "P", left: "P", right: "P" }, "end", T("1 / 2 / 3 identical tags here: 1 / 3 / 6 VP", "1 / 2 / 3 tags identiques ici : 1 / 3 / 6 VP", "1 / 2 / 3 tag identici qui: 1 / 3 / 6 VP"));
  chapter(4, T("The Hero Awakens", "Le réveil du héros", "Il risveglio dell’eroe"), { top: "L", left: "C", right: "*" }, "full", T("Unlock 1 Legendary here and gain 4 VP", "Débloquez 1 Légendaire ici et gagnez 4 VP", "Sblocca 1 Leggendario qui e ottieni 4 VP"));
  chapter(5, T("The Call to Adventure", "L’appel de l’aventure", "La chiamata all’avventura"), { top: "A", left: "P", right: "P", bottom: "*" }, "play", T("1 Adventure", "1 Aventure", "1 Avventura"));
  chapter(6, T("Good and Evil", "Le bien et le mal", "Il bene e il male"), { top: "*", left: "G", right: "B" }, "full", T("2 XP and 3 VP", "2 XP et 3 VP", "2 XP e 3 VP"));
  chapter(7, T("Market Day", "Jour de marché", "Giorno di mercato"), { top: "C", left: "O", right: "O" }, "end", T("3 VP per Item here", "3 VP par Objet ici", "3 VP per Oggetto qui"));
  chapter(8, T("On the Road", "En chemin", "In cammino"), { top: "A", bottom: "*" }, "play", T("1 Adventure", "1 Aventure", "1 Avventura"));
  chapter(9, T("The Moral of the Story", "La morale de l’histoire", "La morale della favola"), { top: "C" }, "play", T("2 XP", "2 XP", "2 XP"));
  chapter(10, T("Once Upon a Time", "Il était une fois", "C’era una volta"), { top: "*", bottom: "*" }, "", "");

  // ---- Writers: starting coins and 3 levels, no slot ----
  // coins at the start, XP to reach level 2, more XP to reach level 3 (same numbers in engine.js: PRE and XPC)
  const preface = (name, coins, cost2, cost3, level1, level2, level3) => D.writers.push({ name, coins, level1, level2, level3, cost2, cost3 });
  preface("Charles Perrault", 4, 1, 4, "The first Item you buy each round costs 1 fewer coin.", "Immediately buy an Item for 2 fewer coins.", T("3 VP for each Item.", "3 VP par Objet.", "3 VP per ogni Oggetto."));
  preface("Brothers Grimm", 2, 1, 4, T("Whenever you place a Bad, gain 1 coin.", "Quand vous placez un Méchant, gagnez 1 coin.", "Quando piazzi un Cattivo, ottieni 1 coin."), T("Reveal Commons until you have 1 Good and 1 Bad. Place them.", "Révélez des Communs jusqu’à avoir 1 Gentil et 1 Méchant. Placez-les.", "Rivela Comuni finché hai 1 Buono e 1 Cattivo. Piazzali."), T("3 VP for each Chapter with a Good and a Bad.", "3 VP par Chapitre avec un Gentil et un Méchant.", "3 VP per ogni Capitolo con un Buono e un Cattivo."));
  preface("Hans Christian Andersen", 0, 3, 5, T("The first time each round you take a Legendary, gain 1 XP.", "Votre premier Légendaire de chaque manche vous donne 1 XP.", "Il tuo primo Leggendario di ogni round ti dà 1 XP."), T("Discard up to 2 of your tiles: 2 VP each.", "Défaussez jusqu’à 2 de vos tuiles : 2 VP chacune.", "Scarta fino a 2 tue tessere: 2 VP l’una."), T("1 VP per empty slot.", "1 VP par emplacement vide.", "1 VP per spazio vuoto."));
  preface("Carlo Collodi", 1, 2, 5, T("When you are the first to choose a group, gain 1 coin per player.", "Quand vous choisissez un lot en premier, gagnez 1 coin par joueur.", "Quando scegli un gruppo per primo, ottieni 1 coin per giocatore."), T("Gain 2 bookmarks.", "Gagnez 2 marque-pages.", "Ottieni 2 segnalibri."), T("2 VP for each complete Chapter.", "2 VP par Chapitre complet.", "2 VP per ogni Capitolo completo."));
  preface("Lewis Carroll", 4, 2, 3, T("Once per round, you may spend 1 coin to move 1 tile or swap 2.", "Une fois par manche, vous pouvez dépenser 1 coin pour déplacer 1 tuile ou en échanger 2.", "Una volta per round, puoi spendere 1 coin per spostare 1 tessera o scambiarne 2."), T("Un-birthday: gain 2 coins per incomplete Chapter.", "Non-anniversaire : gagnez 2 coins par Chapitre incomplet.", "Non-compleanno: ottieni 2 coins per Capitolo incompleto."), T("3 VP for each Chapter with 3 different tags or more.", "3 VP par Chapitre ayant au moins 3 tags différents.", "3 VP per ogni Capitolo con almeno 3 tag diversi."));
  preface("J. M. Barrie", 3, 2, 3, T("Whenever you play a Chapter of 3 or lower, gain 1 XP.", "Quand vous jouez un Chapitre de 3 ou moins, gagnez 1 XP.", "Quando giochi un Capitolo di 3 o meno, ottieni 1 XP."), T("Look at the top 3 Commons, place 1 and discard the others.", "Regardez les 3 premiers Communs, placez-en 1 et défaussez les autres.", "Guarda i primi 3 Comuni, piazzane 1 e scarta gli altri."), T("2 VP for each Chapter with 2 Commons or more.", "2 VP par Chapitre ayant au moins 2 Communs.", "2 VP per ogni Capitolo con almeno 2 Comuni."));
  preface("L. Frank Baum", 2, 1, 3, T("Each round, gain 1 coin.", "À chaque manche, gagnez 1 coin.", "A ogni round, ottieni 1 coin."), T("Take 1 Adventure.", "Prenez 1 Aventure.", "Prendi 1 Avventura."), T("3 VP for each Adventure.", "3 VP par Aventure.", "3 VP per ogni Avventura."));
  preface("Leprince de Beaumont", 3, 2, 3, T("Whenever you unlock a Legendary, gain 1 coin.", "Quand vous débloquez un Légendaire, gagnez 1 coin.", "Quando sblocchi un Leggendario, ottieni 1 coin."), T("Unlock 1 Legendary for free.", "Débloquez gratuitement 1 Légendaire.", "Sblocca gratis 1 Leggendario."), T("4 VP for each unlocked Legendary.", "4 VP par Légendaire débloqué.", "4 VP per ogni Leggendario sbloccato."));
  preface("Antoine Galland", 1, 2, 3, T("Whenever you place a tile with Sorcery, gain 1 coin.", "Quand vous placez une tuile avec Sorcery, gagnez 1 coin.", "Quando piazzi una tessera con Sorcery, ottieni 1 coin."), T("Open sesame: take for free 1 Item with a price of 4 coins or less.", "Sésame : prenez gratuitement 1 Objet de 4 coins ou moins.", "Sesamo: prendi gratis 1 Oggetto da 4 coins o meno."), T("3 VP per Sorcery.", "3 VP par Sorcery.", "3 VP per Sorcery."));
  preface("Howard Pyle", 1, 3, 4, T("At the start of your turn, steal 1 coin from the richest opponent.", "Au début de votre tour, volez 1 coin à l’adversaire le plus riche.", "All’inizio del tuo turno, ruba 1 coin all’avversario più ricco."), T("Give to the poor: spend 0-3 coins, 2 VP each.", "Donnez aux pauvres : dépensez 0-3 coins, 2 VP chacune.", "Dai ai poveri: spendi 0-3 coins, 2 VP l’una."), T("1 VP per Good.", "1 VP par Gentil.", "1 VP per Buono."));

  window.GAME_DATA = D;
})();
