// Once Upon a Time — the tutorial: a short 2-player game of 3 rounds, fixed in advance. The player never chooses: each step lights up a single thing to click
// (Matthieu), which shows a part of the game. key: the thing to click (data-key of play.js, or btn:end / btn:drop); without a key, the step is only read.
// {full}, {e8}, {e5}, {adv1}, {adv}, {leg}: VP taken from the engine. After each change of the tiles or Chapters: python3 tools/checks/tutorial.py
window.OUATTUTO = {
  players: 2, rounds: 3, main: 5, leg: "BelleBois", writers: ["Andersen", "Collodi"],
  hands: [[8, 5, 10, 4], [1, 9, 3, 2]], bot: [1, 9, 3], botLot: [1, 0, 1], // the Chapters of Léa, and the group that she takes
  lots: [[["Lampe", "BelleBois"], ["Souris", "Alice"]], [["Q_F", "Chaperon"], ["Pantoufle", "BlancheNeige"]], [["Q_C", "FerBlanc", "Cendrillon"], ["GarconPerdu", "Crochet"]]],
  draws: { 1: ["Souris"] }, // the tile drawn in this round, thanks to the draw symbol
  steps: [["hello"], ["writer"], ["play8", "hand:8"], ["lot", "lot:0"], ["item", "s:1:1"], ["leg", "s:1:0"], ["common", "s:1:2"], ["done"], ["end1", "btn:end"],
    ["play5", "hand:5"], ["wait", "s:0:0"], ["double", "s:2:2"], ["end2", "btn:end"],
    ["play10", "hand:10"], ["lot2", "lot:0"], ["adv", "s:2:1"], ["fifth", "s:2:0"], ["good", "s:3:1"], ["held", "w:0"], ["item2", "s:3:0"], ["end3", "btn:end"]],
  text: {
    fr: {
      ok: "Compris", quit: "Quitter le tutoriel",
      hello: ["Bienvenue !", "Vous écrivez un livre de contes. Voici une petite partie de 3 manches contre Léa. Laissez-vous guider : à chaque étape, cliquez sur ce qui s’allume."],
      writer: ["Votre Écrivain", "Andersen rapporte 2 PV par Charme, dans tout votre livre. Charme est un des 5 tags : son icône est une rose. À chaque partie, vous en recevez un au hasard."],
      play8: ["Jouez un Chapitre", "Le Chapitre 8 a 3 places : Légendaire, Objet, et une place « ? » pour toute tuile. Il rapporte {e8} PV par Légendaire autour de lui. Cliquez dessus."],
      lot: ["Prenez un lot", "Vous avez joué 8, et Léa 1 : le plus grand numéro choisit son lot en premier. Celui-ci a un Objet et un Légendaire, parfaits pour votre Chapitre. Prenez-le."],
      common: ["Un Commun", "Les Souris ont un tag Charme (en haut à gauche), et elles sont Gentilles (juste à côté). Mettez-les sur la place « ? »."],
      item: ["Un Objet, et une pioche", "Seul un Objet va sur une place Objet (le coffre). Et cette place a le symbole + : en y plaçant la Lampe, vous piochez 1 tuile du sac."],
      leg: ["Un Légendaire", "Vous avez pioché les Souris : vous les placerez juste après. La Belle au bois dormant vaut {leg} PV à elle seule, et {e8} de plus ici. Mettez-la sur la place Légendaire."],
      end1: ["Fin du tour", "Toutes vos tuiles sont placées. Finissez votre tour."],
      play5: ["Nouvelle manche", "Chacun joue un nouveau Chapitre. Le 5 rapporte {e5} PV par Charme autour de lui, et Andersen aime aussi les Charmes. Jouez-le."],
      done: ["Chapitre complet !", "Toutes ses places sont prises : il devient vert. À la fin, chaque Chapitre complet rapporte {full} PV de plus."],
      wait: ["Une tuile en attente", "Léa a joué 9 : elle a choisi en premier, et vous avez le lot qui reste. Vous n’avez plus de place Objet : faites attendre la Pantoufle à côté de votre Écrivain, pour un prochain Chapitre. Tant qu’elle attend, elle ne compte pas."],
      double: ["Des icônes en double", "Blanche-Neige a 2 tags Charme : ils comptent tous les deux, pour le Chapitre 5 comme pour Andersen. Mettez-la sur sa place « ? »."],
      end2: ["À compléter", "Le Chapitre 5 attend encore un Commun et une Aventure. Finissez votre tour."],
      play10: ["Choisir en premier", "Le 10 rapporte peu, mais personne ne joue plus grand : vous choisirez votre lot avant Léa. Et il a une place Objet. Jouez-le."],
      lot2: ["Le bon lot", "Un Commun, une Aventure et Cendrillon : exactement ce qu’il vous faut. Prenez-le."],
      item2: ["Le dernier Objet", "Mettez-la sur la place Objet : le Chapitre 10 est complet lui aussi."],
      good: ["Encore un Charme", "Mettez Cendrillon sur la place « ? » du Chapitre 10 : elle vaut des PV à elle seule, et son Charme compte pour Andersen."],
      held: ["La tuile en attente", "C’est le moment de placer la Pantoufle. Cliquez dessus."],
      adv: ["Une Aventure", "C’est un défi pour tout votre livre, en 2 paliers : ici, {adv1} PV si vous avez 3 Charmes, ou {adv} PV si vous en avez 5. Vous en avez déjà 4. Placez-la sur le Chapitre 5."],
      end3: ["Dernier clic", "Finissez votre tour. On va compter les points."],
      fifth: ["Le 5e Charme", "Mettez le Bûcheron sur la place Commun du Chapitre 5 : son Charme y rapporte {e5} PV, le Chapitre est complet, et votre Aventure passe à {adv} PV !"],
      final: ["Vous savez jouer !", "On additionne les personnages, les Chapitres, les Aventures et l’Écrivain. Une vraie partie dure 6 manches. Le Chapitre 3 a un autre symbole : il fait piocher 1 Chapitre de plus. Et c’est vous qui choisissez tout."],
    },
    en: {
      ok: "Got it", quit: "Leave the tutorial",
      hello: ["Welcome!", "You are writing a book of tales. Here is a short game of 3 rounds against Léa. Let us guide you: at each step, click what lights up."],
      writer: ["Your Writer", "Andersen gives 2 VP per Charm, in your whole book. Charm is one of the 5 tags: its icon is a rose. You get a random one in each game."],
      play8: ["Play a Chapter", "Chapter 8 has 3 spaces: Legendary, Item, and a “?” space for any tile. It scores {e8} VP per Legendary around it. Click it."],
      lot: ["Take a group", "You played 8, and Léa 1: the highest number chooses its group first. This one has an Item and a Legendary, perfect for your Chapter. Take it."],
      common: ["A Common", "The Mice have a Charm tag (top left), and they are Good (right next to it). Put them on the “?” space."],
      item: ["An Item, and a draw", "Only an Item fits an Item space (the chest). And this space has the + symbol: when you place the Lamp there, you draw 1 tile from the bag."],
      leg: ["A Legendary", "You drew the Mice: you will place them right after. Sleeping Beauty is worth {leg} VP by herself, and {e8} more here. Put her on the Legendary space."],
      end1: ["End of the turn", "All your tiles are placed. End your turn."],
      play5: ["A new round", "Everyone plays a new Chapter. The 5 scores {e5} VP per Charm around it, and Andersen likes Charm too. Play it."],
      done: ["Complete Chapter!", "All its spaces are taken: it turns green. At the end, each complete Chapter scores {full} more VP."],
      wait: ["A waiting tile", "Léa played 9: she chose first, and you get the group that is left. You have no Item space left: let the Slipper wait beside your Writer, for a later Chapter. While it waits, it does not count."],
      double: ["Double icons", "Snow White has 2 Charm tags: both count, for Chapter 5 and for Andersen. Put her on its “?” space."],
      end2: ["To be completed", "Chapter 5 still needs a Common and an Adventure. End your turn."],
      play10: ["Choosing first", "The 10 scores little, but nobody plays higher: you will choose your group before Léa. And it has an Item space. Play it."],
      lot2: ["The right group", "A Common, an Adventure and Cinderella: just what you need. Take it."],
      item2: ["The last Item", "Put it on the Item space: Chapter 10 is complete too."],
      good: ["One more Charm", "Put Cinderella on the “?” space of Chapter 10: she is worth VP by herself, and her Charm counts for Andersen."],
      held: ["The waiting tile", "Now is the time to place the Slipper. Click it."],
      adv: ["An Adventure", "It is a challenge for your whole book, in 2 steps: here, {adv1} VP if you have 3 Charm, or {adv} VP if you have 5. You already have 4. Place it on Chapter 5."],
      end3: ["Last click", "End your turn. We will count the points."],
      fifth: ["The 5th Charm", "Put the Tin Woodman on the Common space of Chapter 5: his Charm scores {e5} VP there, the Chapter is complete, and your Adventure goes up to {adv} VP!"],
      final: ["You know how to play!", "We add up the characters, the Chapters, the Adventures and the Writer. A real game lasts 6 rounds. Chapter 3 has another symbol: it lets you draw 1 more Chapter. And you make all the choices."],
    },
    it: {
      ok: "Capito", quit: "Esci dal tutorial",
      hello: ["Benvenuto!", "Stai scrivendo un libro di fiabe. Ecco una breve partita di 3 round contro Léa. Lasciati guidare: a ogni passo, clicca ciò che si illumina."],
      writer: ["Il tuo Scrittore", "Andersen dà 2 PV per Fascino, in tutto il libro. Fascino è uno dei 5 tag: la sua icona è una rosa. A ogni partita ne ricevi uno a caso."],
      play8: ["Gioca un Capitolo", "Il Capitolo 8 ha 3 spazi: Leggendario, Oggetto, e uno spazio «?» per qualsiasi tessera. Dà {e8} PV per Leggendario attorno a lui. Cliccalo."],
      lot: ["Prendi un gruppo", "Hai giocato 8, e Léa 1: il numero più alto sceglie per primo il gruppo. Questo ha un Oggetto e un Leggendario, perfetti per il tuo Capitolo. Prendilo."],
      common: ["Un Comune", "I Topi hanno un tag Fascino (in alto a sinistra), e sono Buoni (proprio accanto). Mettili sullo spazio «?»."],
      item: ["Un Oggetto, e una pesca", "Solo un Oggetto va su uno spazio Oggetto (il baule). E questo spazio ha il simbolo +: piazzando lì la Lampada, peschi 1 tessera dal sacchetto."],
      leg: ["Un Leggendario", "Hai pescato i Topi: li piazzerai subito dopo. La Bella addormentata vale {leg} PV da sola, e altri {e8} qui. Mettila sullo spazio Leggendario."],
      end1: ["Fine del turno", "Tutte le tue tessere sono piazzate. Finisci il turno."],
      play5: ["Un nuovo round", "Ognuno gioca un nuovo Capitolo. Il 5 dà {e5} PV per Fascino attorno a lui, e anche Andersen ama il Fascino. Giocalo."],
      done: ["Capitolo completo!", "Tutti i suoi spazi sono occupati: diventa verde. Alla fine, ogni Capitolo completo dà {full} PV in più."],
      wait: ["Una tessera in attesa", "Léa ha giocato 9: ha scelto per prima, e tu hai il gruppo rimasto. Non hai più spazi Oggetto: fai aspettare la Scarpetta accanto allo Scrittore, per un prossimo Capitolo. Finché aspetta, non conta."],
      double: ["Icone doppie", "Biancaneve ha 2 tag Fascino: contano entrambi, per il Capitolo 5 e per Andersen. Mettila sul suo spazio «?»."],
      end2: ["Da completare", "Al Capitolo 5 mancano ancora un Comune e un’Avventura. Finisci il turno."],
      play10: ["Scegliere per primi", "Il 10 dà poco, ma nessuno gioca più alto: sceglierai il gruppo prima di Léa. E ha uno spazio Oggetto. Giocalo."],
      lot2: ["Il gruppo giusto", "Un Comune, un’Avventura e Cenerentola: proprio ciò che ti serve. Prendilo."],
      item2: ["L’ultimo Oggetto", "Mettila sullo spazio Oggetto: anche il Capitolo 10 è completo."],
      good: ["Ancora un Fascino", "Metti Cenerentola sullo spazio «?» del Capitolo 10: vale PV da sola, e il suo Fascino conta per Andersen."],
      held: ["La tessera in attesa", "È il momento di piazzare la Scarpetta. Cliccala."],
      adv: ["Un’Avventura", "È una sfida per tutto il libro, con 2 soglie: qui, {adv1} PV se hai 3 Fascino, o {adv} PV se ne hai 5. Ne hai già 4. Piazzala sul Capitolo 5."],
      end3: ["Ultimo clic", "Finisci il turno. Contiamo i punti."],
      fifth: ["Il 5º Fascino", "Metti il Boscaiolo sullo spazio Comune del Capitolo 5: il suo Fascino dà {e5} PV, il Capitolo è completo, e la tua Avventura sale a {adv} PV!"],
      final: ["Ora sai giocare!", "Si sommano i personaggi, i Capitoli, le Avventure e lo Scrittore. Una vera partita dura 6 round. Il Capitolo 3 ha un altro simbolo: fa pescare 1 Capitolo in più. E scegli tutto tu."],
    },
  },
};
// The 4 tags version: the same lesson with its own tiles (Chapter 2 and Heart instead of Chapter 5 and Charm)
if (OUATENGINE.V4) {
  Object.assign(OUATTUTO, { main: 2, leg: "Cendrillon", hands: [[8, 2, 10, 4], [1, 9, 3, 5]],
    lots: [[["Pantoufle", "Cendrillon"], ["Souris", "Alice"]], [["Q_F", "Chaperon"], ["Bottes", "Belle"]], [["Q_C", "FerBlanc", "BlancheNeige"], ["GarconPerdu", "Crochet"]]],
    steps: [["hello"], ["writer"], ["play8", "hand:8"], ["lot", "lot:0"], ["item", "s:1:1"], ["leg", "s:1:0"], ["common", "s:1:2"], ["done"], ["end1", "btn:end"],
    ["play5", "hand:2"], ["wait", "s:0:0"], ["double", "s:2:1"], ["end2", "btn:end"],
    ["play10", "hand:10"], ["lot2", "lot:0"], ["adv", "s:2:2"], ["fifth", "s:2:3"], ["good", "s:2:0"], ["held", "w:0"], ["item2", "s:3:0"], ["end3", "btn:end"]] });
  const T4 = {
    "fr": {
      "writer": [
        "Votre Écrivain",
        "Andersen rapporte 2 PV par Cœur, dans tout votre livre. Cœur est un des 4 tags. À chaque partie, vous recevez un Écrivain au hasard."
      ],
      "item": [
        "Un Objet, et une pioche",
        "Seul un Objet va sur une place Objet (le coffre). Et cette place a le symbole + : en y plaçant la Pantoufle, vous piochez 1 tuile du sac."
      ],
      "leg": [
        "Un Légendaire",
        "Vous avez pioché les Souris : vous les placerez juste après. Cendrillon vaut {leg} PV à elle seule, et {e8} de plus ici. Mettez-la sur la place Légendaire."
      ],
      "common": [
        "Un Commun",
        "Les Souris ont un tag Cœur (en haut à gauche), et elles sont Gentilles (juste à côté). Mettez-les sur la place « ? »."
      ],
      "play5": [
        "Nouvelle manche",
        "Chacun joue un nouveau Chapitre. Le 2 rapporte {e5} PV par Cœur autour de lui, et Andersen aime aussi les Cœurs. Jouez-le."
      ],
      "wait": [
        "Une tuile en attente",
        "Léa a joué 9 : elle a choisi en premier, et vous avez le lot qui reste. Vous n’avez plus de place Objet : faites attendre les Bottes à côté de votre Écrivain, pour un prochain Chapitre. Tant qu’elles attendent, elles ne comptent pas."
      ],
      "double": [
        "Des icônes en double",
        "Belle a 2 tags Cœur : ils comptent tous les deux, pour le Chapitre 2 comme pour Andersen. Mettez-la sur sa place Légendaire."
      ],
      "end2": [
        "À compléter",
        "Le Chapitre 2 a encore 3 places libres. Vous pourrez les remplir plus tard. Finissez votre tour."
      ],
      "lot2": [
        "Le bon lot",
        "Une Aventure, un Commun et Blanche-Neige : exactement ce qu’il vous faut. Prenez-le."
      ],
      "adv": [
        "Une Aventure",
        "C’est un défi pour tout votre livre, en 2 paliers : ici, {adv1} PV si vous avez 4 Cœurs, ou {adv} PV si vous en avez 6. Vous en avez déjà 5. Placez-la sur une place « ? » du Chapitre 2."
      ],
      "fifth": [
        "Le 6e Cœur",
        "Le Bûcheron a 1 Cœur, il rapporte {e5} PV ici, et votre Aventure passe à {adv} PV ! Mettez-le sur l’autre place « ? » du Chapitre 2."
      ],
      "good": [
        "Une place Gentil",
        "Cette place demande une icône Gentil, et Blanche-Neige en a 3. Mettez-la ici : le Chapitre 2 est complet."
      ],
      "held": [
        "La tuile en attente",
        "C’est le moment de placer les Bottes. Cliquez dessus."
      ],
      "item2": [
        "Le dernier Objet",
        "Mettez-les sur la place Objet du Chapitre 10."
      ]
    },
    "en": {
      "writer": [
        "Your Writer",
        "Andersen gives 2 VP per Heart, in your whole book. Heart is one of the 4 tags. You get a random Writer in each game."
      ],
      "item": [
        "An Item, and a draw",
        "Only an Item fits an Item space (the chest). And this space has the + symbol: when you place the Slipper there, you draw 1 tile from the bag."
      ],
      "leg": [
        "A Legendary",
        "You drew the Mice: you will place them right after. Cinderella is worth {leg} VP by herself, and {e8} more here. Put her on the Legendary space."
      ],
      "common": [
        "A Common",
        "The Mice have a Heart tag (top left), and they are Good (right next to it). Put them on the “?” space."
      ],
      "play5": [
        "A new round",
        "Everyone plays a new Chapter. The 2 scores {e5} VP per Heart around it, and Andersen likes Heart too. Play it."
      ],
      "wait": [
        "A waiting tile",
        "Léa played 9: she chose first, and you get the group that is left. You have no Item space left: let the Boots wait beside your Writer, for a later Chapter. While they wait, they do not count."
      ],
      "double": [
        "Double icons",
        "Belle has 2 Heart tags: both count, for Chapter 2 and for Andersen. Put her on its Legendary space."
      ],
      "end2": [
        "To be completed",
        "Chapter 2 still has 3 free spaces. You can fill them later. End your turn."
      ],
      "lot2": [
        "The right group",
        "An Adventure, a Common and Snow White: just what you need. Take it."
      ],
      "adv": [
        "An Adventure",
        "It is a challenge for your whole book, in 2 steps: here, {adv1} VP if you have 4 Heart, or {adv} VP if you have 6. You already have 5. Place it on a “?” space of Chapter 2."
      ],
      "fifth": [
        "The 6th Heart",
        "The Tin Woodman has 1 Heart: he scores {e5} VP here, and your Adventure goes up to {adv} VP! Put him on the other “?” space of Chapter 2."
      ],
      "good": [
        "A Good space",
        "This space asks for a Good icon, and Snow White has 3. Put her here: Chapter 2 is complete."
      ],
      "held": [
        "The waiting tile",
        "Now is the time to place the Boots. Click them."
      ],
      "item2": [
        "The last Item",
        "Put them on the Item space of Chapter 10."
      ]
    },
    "it": {
      "writer": [
        "Il tuo Scrittore",
        "Andersen dà 2 PV per Cuore, in tutto il libro. Cuore è uno dei 4 tag. A ogni partita ricevi uno Scrittore a caso."
      ],
      "item": [
        "Un Oggetto, e una pesca",
        "Solo un Oggetto va su uno spazio Oggetto (il baule). E questo spazio ha il simbolo +: piazzando lì la Scarpetta, peschi 1 tessera dal sacchetto."
      ],
      "leg": [
        "Un Leggendario",
        "Hai pescato i Topi: li piazzerai subito dopo. Cenerentola vale {leg} PV da sola, e altri {e8} qui. Mettila sullo spazio Leggendario."
      ],
      "common": [
        "Un Comune",
        "I Topi hanno un tag Cuore (in alto a sinistra), e sono Buoni (proprio accanto). Mettili sullo spazio «?»."
      ],
      "play5": [
        "Un nuovo round",
        "Ognuno gioca un nuovo Capitolo. Il 2 dà {e5} PV per Cuore attorno a lui, e anche Andersen ama il Cuore. Giocalo."
      ],
      "wait": [
        "Una tessera in attesa",
        "Léa ha giocato 9: ha scelto per prima, e tu hai il gruppo rimasto. Non hai più spazi Oggetto: fai aspettare gli Stivali accanto allo Scrittore, per un prossimo Capitolo. Finché aspettano, non contano."
      ],
      "double": [
        "Icone doppie",
        "Belle ha 2 tag Cuore: contano entrambi, per il Capitolo 2 e per Andersen. Mettila sul suo spazio Leggendario."
      ],
      "end2": [
        "Da completare",
        "Il Capitolo 2 ha ancora 3 spazi liberi. Potrai riempirli più tardi. Finisci il turno."
      ],
      "lot2": [
        "Il gruppo giusto",
        "Un’Avventura, un Comune e Biancaneve: proprio ciò che ti serve. Prendilo."
      ],
      "adv": [
        "Un’Avventura",
        "È una sfida per tutto il libro, con 2 soglie: qui, {adv1} PV se hai 4 Cuore, o {adv} PV se ne hai 6. Ne hai già 5. Piazzala su uno spazio «?» del Capitolo 2."
      ],
      "fifth": [
        "Il 6º Cuore",
        "Il Boscaiolo ha 1 Cuore: qui dà {e5} PV, e la tua Avventura sale a {adv} PV! Mettilo sull’altro spazio «?» del Capitolo 2."
      ],
      "good": [
        "Uno spazio Buono",
        "Questo spazio chiede un’icona Buono, e Biancaneve ne ha 3. Mettila qui: il Capitolo 2 è completo."
      ],
      "held": [
        "La tessera in attesa",
        "È il momento di piazzare gli Stivali. Cliccali."
      ],
      "item2": [
        "L’ultimo Oggetto",
        "Mettili sullo spazio Oggetto del Capitolo 10."
      ]
    }
  };
  Object.keys(T4).forEach((l) => Object.assign(OUATTUTO.text[l], T4[l]));
}
