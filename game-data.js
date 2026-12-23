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
  common(4, "The Lost Boys", "Good", "Dexterity 1", T("Instant: gain 2 coins.", "Instant: gagnez 2 coins.", "Instant: ottieni 2 coins."));
  common(6, "Dwarf", "Good", "Strength 1", T("Ongoing: whenever you complete a Chapter, gain 1 coin.", "Ongoing: quand vous complétez un Chapitre, gagnez 1 coin.", "Ongoing: quando completi un Capitolo, ottieni 1 coin."));
  common(3, "The Fairies", "Good", "Sorcery 1", T("Ongoing: whenever you take a Legendary, gain 1 XP.", "Ongoing: quand vous prenez un Légendaire, gagnez 1 XP.", "Ongoing: quando prendi un Leggendario, ottieni 1 XP."));
  common(4, "Playing Card Soldier", "Bad", "Intelligence 1", T("Instant: draw 1 Chapter, then put 1 from your hand under your deck.", "Instant: piochez 1 Chapitre, puis remettez-en 1 de votre main sous votre pioche.", "Instant: pesca 1 Capitolo, poi rimettine 1 dalla mano sotto il mazzo."));
  common(4, "Pirate", "Bad", "Dexterity 1", T("Instant: steal 1 coin from each opponent.", "Instant: volez 1 coin à chaque adversaire.", "Instant: ruba 1 coin a ogni avversario."));
  const witch = T("Instant: place 1 XP on your Preface.", "Instant: placez 1 XP sur votre Préface.", "Instant: metti 1 XP sulla tua Prefazione.");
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

  // ---- Legendaries: tags at once; the effect sleeps until its XP spaces are full ----
  const legend = (name, alignment, icons, cost, upgrade, base = "") =>
    D.legendary.push({ id: `L${D.legendary.length + 1}`, deck: "legendary", name, alignment, icons, base, upgrade, cost });
  legend("Belle", "Good", "Intelligence 1", 1, T("Ongoing: your Items cost 1 coin less.", "Ongoing: vos Objets coûtent 1 coin de moins.", "Ongoing: i tuoi Oggetti costano 1 coin in meno."));
  legend("Queen of Hearts", "Bad", "Strength 1", 1, T("Ongoing: your Chapters count as +1 for turn order and you win ties.", "Ongoing: vos Chapitres comptent +1 pour l’ordre du tour et vous gagnez les égalités.", "Ongoing: i tuoi Capitoli valgono +1 per l’ordine di turno e vinci i pareggi."));
  legend("Cheshire Cat", "Bad", "Dexterity 1, Intelligence 1", 1, T("Ongoing: at the start of your turn, you may move this card to another Chapter.", "Ongoing: au début de votre tour, vous pouvez déplacer cette carte vers un autre Chapitre.", "Ongoing: all’inizio del tuo turno puoi spostare questa carta in un altro Capitolo."));
  legend("Peter Pan", "Good", "Dexterity 1", 1, T("Instant: draw 3 Commons, place 1 and discard the others.", "Instant: piochez 3 Communs, placez-en 1 et défaussez les autres.", "Instant: pesca 3 Comuni, piazzane 1 e scarta gli altri."));
  legend("Little Mermaid", "Good", "Charm 1", 1, T("Ongoing: whenever you take an Adventure, gain 1 coin and 1 XP.", "Ongoing: quand vous prenez une Aventure, gagnez 1 coin et 1 XP.", "Ongoing: quando prendi un’Avventura, ottieni 1 coin e 1 XP."));
  legend("Mad Hatter", "Good", "Intelligence 1", 2, T("Ongoing: whenever you play the lowest Chapter of the round, gain 1 VP per opponent.", "Ongoing: quand vous jouez le plus petit Chapitre de la manche, gagnez 1 VP par adversaire.", "Ongoing: quando giochi il Capitolo più basso del round, ottieni 1 VP per avversario."));
  legend("Alice", "Good", "Intelligence 1", 1, T("Instant: take 1 Adventure.", "Instant: prenez 1 Aventure.", "Instant: prendi 1 Avventura."));
  legend("Genie", "Good", "Sorcery 1", 2, T("Instant: choose three times among 1 coin, 1 XP and 1 VP.", "Instant: choisissez trois fois parmi 1 coin, 1 XP et 1 VP.", "Instant: scegli tre volte tra 1 coin, 1 XP e 1 VP."));
  legend("The Wolf", "Bad", "Strength 1", 1, T("Instant: discard 1 Good Common from this Chapter to gain 5 VP.", "Instant: défaussez 1 Commun Gentil de ce Chapitre pour gagner 5 VP.", "Instant: scarta 1 Comune Buono da questo Capitolo per ottenere 5 VP."));
  legend("The Hunter", "Good", "Strength 1", 1, T("Instant: discard 1 Bad character from your book to gain 6 VP.", "Instant: défaussez 1 personnage Méchant de votre livre pour gagner 6 VP.", "Instant: scarta 1 personaggio Cattivo dal tuo libro per ottenere 6 VP."));
  legend("Captain Hook", "Bad", "Dexterity 1", 2, T("Instant: swap 1 of your Commons with an opponent’s Common of the same side.", "Instant: échangez 1 de vos Communs avec un Commun adverse du même camp.", "Instant: scambia 1 tuo Comune con un Comune avversario della stessa fazione."));
  legend("Cinderella", "Good", "Charm 1", 1, T("Instant: take for free 1 Item with a price of 4 coins or less.", "Instant: prenez gratuitement 1 Objet dont le prix est de 4 coins ou moins.", "Instant: prendi gratis 1 Oggetto che costa 4 coins o meno."));
  legend("Robin Hood", "Good", "Strength 1, Dexterity 1", 1, T("Instant: spend up to 3 coins. Gain 2 VP for each.", "Instant: dépensez jusqu’à 3 coins. Gagnez 2 VP pour chacune.", "Instant: spendi fino a 3 coins. Ottieni 2 VP per ognuna."));
  legend("Tinker Bell", "Good", "Sorcery 1", 1, T("Game End: 2 VP for each Sorcery in this Chapter.", "Game End: 2 VP par Sorcery dans ce Chapitre.", "Game End: 2 VP per Sorcery in questo Capitolo."));
  legend("Snow White", "Good", "Charm 1", 2, T("Game End: 2 VP for each Good character in this Chapter.", "Game End: 2 VP par personnage Gentil de ce Chapitre.", "Game End: 2 VP per personaggio Buono in questo Capitolo."));
  legend("The Evil Queen", "Bad", "Charm 1, Intelligence 1", 2, T("Game End: 2 VP for each Charm in this Chapter.", "Game End: 2 VP par Charm dans ce Chapitre.", "Game End: 2 VP per Charm in questo Capitolo."));
  legend("Beast", "Bad", "Strength 1", 3, T("Game End: 6 VP if this is the only Bad character in this Chapter.", "Game End: 6 VP si c’est le seul personnage Méchant de ce Chapitre.", "Game End: 6 VP se è l’unico personaggio Cattivo in questo Capitolo."));
  legend("Dorothy Gale", "Good", "Charm 1", 3, T("Game End: 2 VP for each different tag in this Chapter.", "Game End: 2 VP par tag différent dans ce Chapitre.", "Game End: 2 VP per ogni tag diverso in questo Capitolo."));
  legend("Pinocchio", "Good", "Intelligence 1", 3, T("Game End: 7 VP if this Chapter is complete.", "Game End: 7 VP si ce Chapitre est complet.", "Game End: 7 VP se questo Capitolo è completo."));
  legend("Puss in Boots", "Good", "Dexterity 1", 2, T("Game End: 1 VP for every 2 coins.", "Game End: 1 VP pour 2 coins.", "Game End: 1 VP ogni 2 coins."), T("Instant: gain 3 coins.", "Instant: gagnez 3 coins.", "Instant: ottieni 3 coins."));
  legend("Fairy Godmother", "Good", "Sorcery 1", 3, T("Game End: 1 VP for each of your unlocked Legendaries.", "Game End: 1 VP par Légendaire débloqué dans votre livre.", "Game End: 1 VP per ogni Leggendario sbloccato nel tuo libro."), T("Instant: unlock another Legendary.", "Instant: débloquez un autre Légendaire.", "Instant: sblocca un altro Leggendario."));
  legend("Sheriff of Nottingham", "Bad", "Dexterity 1", 1, T("Game End: 1 VP for each Bad character in this Chapter.", "Game End: 1 VP par personnage Méchant de ce Chapitre.", "Game End: 1 VP per personaggio Cattivo in questo Capitolo."), "Instant: steal 1 coin from each opponent.");
  legend("The Wizard of Oz", "Good", "Intelligence 1", 2, T("Game End: 2 VP for each Common in this Chapter.", "Game End: 2 VP par Commun de ce Chapitre.", "Game End: 2 VP per Comune in questo Capitolo."), T("Instant: draw 2 Commons, place 1 and discard the other.", "Instant: piochez 2 Communs, placez-en 1 et défaussez l’autre.", "Instant: pesca 2 Comuni, piazzane 1 e scarta l’altro."));
  legend("The Sea Witch", "Bad", "Sorcery 1", 2, T("Game End: you do not lose these 4 VP.", "Game End: vous ne perdez pas ces 4 VP.", "Game End: non perdi questi 4 VP."), T("Instant: gain 4 XP. Game End: lose 4 VP.", "Instant: gagnez 4 XP. Game End: perdez 4 VP.", "Instant: ottieni 4 XP. Game End: perdi 4 VP."));
  legend("Little Red Riding Hood", "Good", "Charm 1", 1, T("Instant: gain 2 coins or 2 XP. Both if there is a Bad character here.", "Instant: gagnez 2 coins ou 2 XP. Les deux avec un Méchant ici.", "Instant: ottieni 2 coins o 2 XP. Entrambi con un Cattivo qui."));
  legend("The White Rabbit", "Good", "Intelligence 1", 2, T("Instant: gain once more the effect of one of your Chapters.", "Instant: gagnez une nouvelle fois l’effet d’un de vos Chapitres.", "Instant: ottieni di nuovo l’effetto di un tuo Capitolo."));
  legend("Sleeping Beauty", "Good", "Sorcery 1", 3, T("Instant: unlock all your other Legendaries. Gain 2 VP for each.", "Instant: débloquez tous vos autres Légendaires. Gagnez 2 VP pour chacun.", "Instant: sblocca tutti i tuoi altri Leggendari. Ottieni 2 VP per ognuno."));
  legend("Rumpelstiltskin", "Bad", "Strength 1", 2, T("Game End: 2 VP for each XP you have left.", "Game End: 2 VP par XP qu’il vous reste.", "Game End: 2 VP per ogni XP che ti resta."));

  // ---- Items ----
  const item = (name, cost, icons, effect) => D.items.push({ id: `O${D.items.length + 1}`, deck: "item", name, cost, icons, effect });
  item("The Book of Tales", 7, "Sorcery 2", "");
  item("The Magic Mirror", 3, "", T("Ongoing: has the tags of the Legendary in this Chapter.", "Ongoing: possède les tags du Légendaire de ce Chapitre.", "Ongoing: ha i tag del Leggendario di questo Capitolo."));
  item("Magic Carpet", 3, "Dexterity 1", T("Instant: draw 3 Commons, place 1 and discard the others.", "Instant: piochez 3 Communs, placez-en 1 et défaussez les autres.", "Instant: pesca 3 Comuni, piazzane 1 e scarta gli altri."));
  item("Enchanted Rose", 4, "Charm 1", T("Ongoing: whenever you unlock a Legendary, gain 2 VP.", "Ongoing: quand vous débloquez un Légendaire, gagnez 2 VP.", "Ongoing: quando sblocchi un Leggendario, ottieni 2 VP."));
  item("Rabbit's Clock", 3, "Intelligence 1", T("Ongoing: whenever you play a Chapter of 3 or lower, gain 2 VP.", "Ongoing: quand vous jouez un Chapitre de 3 ou moins, gagnez 2 VP.", "Ongoing: quando giochi un Capitolo di 3 o meno, ottieni 2 VP."));
  item("Seven-League Boots", 4, "Dexterity 1", T("Instant: move or swap cards up to 2 times.", "Instant: déplacez ou échangez des cartes jusqu’à 2 fois.", "Instant: sposta o scambia carte fino a 2 volte."));
  item("Magic Lamp", 5, "Sorcery 1", T("Instant: unlock 1 Legendary.", "Instant: débloquez 1 Légendaire.", "Instant: sblocca 1 Leggendario."));
  item("Pumpkin Carriage", 5, "Charm 1", "Instant: take 1 Adventure.");
  item("Poisoned Apple", 3, "Strength 1, Bad 1", T("Instant: steal 1 VP from each opponent.", "Instant: volez 1 VP à chaque adversaire.", "Instant: ruba 1 VP a ogni avversario."));
  item("Glass Slipper", 4, "Charm 1", T("Game End: 4 VP if the Legendary in this Chapter is unlocked.", "Game End: 4 VP si le Légendaire de ce Chapitre est débloqué.", "Game End: 4 VP se il Leggendario di questo Capitolo è sbloccato."));
  item("Enchanted Sword", 4, "Strength 1", T("Game End: 2 VP for each Strength in this Chapter.", "Game End: 2 VP par Strength dans ce Chapitre.", "Game End: 2 VP per Strength in questo Capitolo."));
  item("Undersea Throne", 5, "Intelligence 1", T("Game End: 4 VP if this Chapter is complete with 4 cards.", "Game End: 4 VP si ce Chapitre est complet avec 4 cartes.", "Game End: 4 VP se questo Capitolo è completo con 4 carte."));
  item("Ruby Slippers", 4, "Charm 1", T("Game End: 1 VP for each complete Chapter in your book.", "Game End: 1 VP par Chapitre complet de votre livre.", "Game End: 1 VP per ogni Capitolo completo del tuo libro."));
  item("Long Bow", 3, "Strength 1", T("Game End: 2 VP for each Bad character in this Chapter.", "Game End: 2 VP par personnage Méchant de ce Chapitre.", "Game End: 2 VP per personaggio Cattivo in questo Capitolo."));
  item("Spinning Wheel", 3, "Intelligence 1", "Instant: gain 2 XP.");
  item("Pirate Ship", 5, "Dexterity 1", T("Game End: 2 VP for each other Item in your book.", "Game End: 2 VP par autre Objet de votre livre.", "Game End: 2 VP per ogni altro Oggetto del tuo libro."));

  // ---- Adventures: a goal for the Chapter where they are placed ----
  const quest = (name, theme, scoring) => D.quests.push({ id: `Q${D.quests.length + 1}`, deck: "quest", number: D.quests.length + 1, name, theme, scoring });
  const tagQuest = (tag) => T(`2 / 3 ${tag} icons: 4 / 8 VP.`, `2 / 3 icônes ${tag} : 4 / 8 VP.`, `2 / 3 icone ${tag}: 4 / 8 VP.`);
  quest("The Midnight Ball", "Cinderella", tagQuest("Charm"));
  quest("The Duel with Hook", "Peter Pan", tagQuest("Strength"));
  quest("The Marquis of Carabas", "Puss in Boots", tagQuest("Dexterity"));
  quest("The Hatter's Tea Party", "Alice", tagQuest("Intelligence"));
  quest("The Fairies’ Gift", "Sleeping Beauty", T("1 / 2 Sorcery icons: 3 / 7 VP.", "1 / 2 icônes Sorcery : 3 / 7 VP.", "1 / 2 icone Sorcery: 3 / 7 VP."));
  quest("The Yellow Brick Road", "The Wizard of Oz", T("5 VP if there are 3 different tags here.", "5 VP s’il y a 3 tags différents ici.", "5 VP se qui ci sono 3 tag diversi."));
  quest("The Apple's Bite", "Snow White", T("7 VP if there are at least 2 characters here, all Bad.", "7 VP s’il y a au moins 2 personnages ici, tous Méchants.", "7 VP se qui ci sono almeno 2 personaggi, tutti Cattivi."));
  quest("A Real Boy", "Pinocchio", T("4 VP if there are at least 2 characters here, all Good.", "4 VP s’il y a au moins 2 personnages ici, tous Gentils.", "4 VP se qui ci sono almeno 2 personaggi, tutti Buoni."));
  quest("The House of Seven", "Snow White", T("5 VP if there are 2 identical Commons here (Witches are identical).", "5 VP s’il y a 2 Communs identiques ici (les Sorcières sont identiques).", "5 VP se qui ci sono 2 Comuni identici (le Streghe sono identiche)."));
  quest("The King's Trident", "The Little Mermaid", T("4 VP if there is an Item here.", "4 VP s’il y a un Objet ici.", "4 VP se qui c’è un Oggetto."));
  quest("The Hundred-Year Sleep", "Sleeping Beauty", T("5 VP if there is an unlocked Legendary here.", "5 VP s’il y a un Légendaire débloqué ici.", "5 VP se qui c’è un Leggendario sbloccato."));
  quest("The Final Wish", "Aladdin", T("4 VP if this Chapter is complete.", "4 VP si ce Chapitre est complet.", "4 VP se questo Capitolo è completo."));

  // ---- Chapters. Slots: C Common, L Legendary, O Item, A Adventure, P any character, G Good, B Bad, * free ----
  const chapter = (number, name, slots, when, effect) => D.actions.push({ number, name, slots, when, effect });
  chapter(1, T("A Motley Crew", "Une drôle de troupe", "Una strana compagnia"), { top: "L", left: "C", right: "C", bottom: "A" }, "end", T("2 VP for each different tag", "2 VP par tag différent", "2 VP per tag diverso"));
  chapter(2, T("Birds of a Feather", "Qui se ressemble…", "Chi si somiglia…"), { top: "A", left: "P", right: "P", bottom: "O" }, "end", T("1 / 2 / 3 identical tags: 1 / 3 / 6 VP", "1 / 2 / 3 tags identiques : 1 / 3 / 6 VP", "1 / 2 / 3 tag identici: 1 / 3 / 6 VP"));
  chapter(3, T("The Traveller’s Purse", "La bourse du voyageur", "La borsa del viandante"), { left: "P", right: "*", bottom: "A" }, "play", T("1 coin", "1 coin", "1 coin"));
  chapter(4, T("The Hero Awakens", "Le réveil du héros", "Il risveglio dell’eroe"), { top: "L", left: "*", right: "*" }, "full", T("Unlock this Legendary and gain 2 VP", "Débloquez ce Légendaire et gagnez 2 VP", "Sblocca questo Leggendario e ottieni 2 VP"));
  chapter(5, T("Good and Evil", "Le bien et le mal", "Il bene e il male"), { left: "G", right: "B", bottom: "*" }, "full", T("3 XP and 3 VP", "3 XP et 3 VP", "3 XP e 3 VP"));
  chapter(6, T("Market Day", "Jour de marché", "Giorno di mercato"), { left: "C", right: "*", bottom: "O" }, "play", T("2 coins", "2 coins", "2 coins"));
  chapter(7, T("All for One", "Tous pour un", "Tutti per uno"), { top: "P", left: "P", right: "P" }, "end", T("5 VP if the 3 characters are on the same side", "5 VP si les 3 personnages sont du même camp", "5 VP se i 3 personaggi sono della stessa fazione"));
  chapter(8, T("The Moral of the Story", "La morale de l’histoire", "La morale della favola"), { left: "C", right: "C", bottom: "*" }, "play", T("2 XP", "2 XP", "2 XP"));
  chapter(9, T("A Twist in the Tale", "Coup de théâtre", "Colpo di scena"), { top: "L", bottom: "*" }, "play", T("Move 1 card or swap 2 cards", "Déplacez 1 carte ou échangez 2 cartes", "Sposta 1 carta o scambia 2 carte"));
  chapter(10, T("The Blank Page", "La page blanche", "La pagina bianca"), { left: "*", right: "*" }, "", "");

  // ---- Prefaces (the Writers): 2 slots, 3 levels ----
  const preface = (name, slots, coins, level1, level2, level3) => D.writers.push({ name, slots, coins, level1, level2, level3, cost2: 2, cost3: 4 });
  preface("Charles Perrault", { left: "O", right: "*" }, 2, "The first Item you buy each round costs 1 fewer coin.", "Immediately buy an Item for 2 fewer coins.", T("3 VP for each Item in your book.", "3 VP par Objet dans votre livre.", "3 VP per ogni Oggetto nel tuo libro."));
  preface("Brothers Grimm", { left: "G", right: "B" }, 2, T("Whenever you place a Bad character, gain 1 coin.", "Quand vous placez un personnage Méchant, gagnez 1 coin.", "Quando piazzi un personaggio Cattivo, ottieni 1 coin."), T("Gain 1 XP for each Chapter with a Good and a Bad character.", "Gagnez 1 XP par Chapitre ayant un personnage Gentil et un Méchant.", "Ottieni 1 XP per ogni Capitolo con un personaggio Buono e uno Cattivo."), T("3 VP for each Chapter with a Good and a Bad character.", "3 VP par Chapitre ayant un personnage Gentil et un Méchant.", "3 VP per ogni Capitolo con un personaggio Buono e uno Cattivo."));
  preface("Hans Christian Andersen", { left: "L", right: "*" }, 1, T("The first time each round you take a Legendary, gain 1 XP.", "Votre premier Légendaire de chaque manche vous donne 1 XP.", "Il tuo primo Leggendario di ogni round ti dà 1 XP."), T("You may discard up to 2 of your cards: gain 2 coins and 2 XP for each.", "Vous pouvez défausser jusqu’à 2 de vos cartes : gagnez 2 coins et 2 XP pour chacune.", "Puoi scartare fino a 2 tue carte: ottieni 2 coins e 2 XP per ognuna."), T("2 VP for each Legendary.", "2 VP par Légendaire.", "2 VP per Leggendario."));
  preface("Carlo Collodi", { left: "P", right: "*" }, 4, T("When you are the first to choose a group, gain 1 coin per player.", "Quand vous choisissez un lot en premier, gagnez 1 coin par joueur.", "Quando scegli un gruppo per primo, ottieni 1 coin per giocatore."), T("Move or swap cards up to 2 times.", "Déplacez ou échangez des cartes jusqu’à 2 fois.", "Sposta o scambia carte fino a 2 volte."), T("3 VP for each complete Chapter with 2 slots.", "3 VP par Chapitre complet à 2 emplacements.", "3 VP per ogni Capitolo completo con 2 spazi."));
  preface("Lewis Carroll", { left: "P", right: "P" }, 4, T("Once per round, you may swap 2 cards of the same type.", "Une fois par manche, vous pouvez échanger 2 cartes de même type.", "Una volta per round, puoi scambiare 2 carte dello stesso tipo."), T("Draw 2 Chapters, then put 2 from your hand under your deck.", "Piochez 2 Chapitres, puis remettez-en 2 de votre main sous votre pioche.", "Pesca 2 Capitoli, poi rimettine 2 dalla mano sotto il mazzo."), T("3 VP for each Chapter with 3 different tags or more.", "3 VP par Chapitre ayant au moins 3 tags différents.", "3 VP per ogni Capitolo con almeno 3 tag diversi."));
  preface("J. M. Barrie", { left: "C", right: "*" }, 1, T("Whenever you play a Chapter of 3 or lower, gain 1 XP.", "Quand vous jouez un Chapitre de 3 ou moins, gagnez 1 XP.", "Quando giochi un Capitolo di 3 o meno, ottieni 1 XP."), T("Look at the top 3 Commons, place 1 and discard the others.", "Regardez les 3 premiers Communs, placez-en 1 et défaussez les autres.", "Guarda i primi 3 Comuni, piazzane 1 e scarta gli altri."), T("2 VP for each Chapter with 2 Commons or more.", "2 VP par Chapitre ayant au moins 2 Communs.", "2 VP per ogni Capitolo con almeno 2 Comuni."));
  preface("L. Frank Baum", { left: "P", right: "*" }, 1, T("Each round, gain 1 coin.", "À chaque manche, gagnez 1 coin.", "A ogni round, ottieni 1 coin."), T("Gain 1 XP for each different tag in your book.", "Gagnez 1 XP par tag différent dans votre livre.", "Ottieni 1 XP per ogni tag diverso nel tuo libro."), T("2 VP for each tag you have 4 times or more.", "2 VP par tag que vous avez au moins 4 fois.", "2 VP per ogni tag che hai almeno 4 volte."));
  preface("Leprince de Beaumont", { left: "L", right: "C" }, 2, T("Whenever you unlock a Legendary, gain 1 coin.", "Quand vous débloquez un Légendaire, gagnez 1 coin.", "Quando sblocchi un Leggendario, ottieni 1 coin."), T("Unlock 1 Legendary for free.", "Débloquez gratuitement 1 Légendaire.", "Sblocca gratis 1 Leggendario."), T("4 VP for each unlocked Legendary.", "4 VP par Légendaire débloqué.", "4 VP per ogni Leggendario sbloccato."));

  window.GAME_DATA = D;
})();
