# Once Upon a Time — handoff notes for Claude

Board game by **Simone Luciani & Matthieu Verdier**. The owner (Matthieu) writes in French: **always answer in French**. French history of the project: `RECAP.md`.

- Repo: `StFrantic82/OnceUponATime`, cloned at `/home/claude/OnceUponATime`. Live site: https://stfrantic82.github.io/OnceUponATime/
- Claude artifact: slug `4f6794dc-7dd7-45c5-bee3-28b919e22270` (latest version `(voir get_artifact)`; re-read it with get_artifact before publishing). Served paths mirror the repo.
- **V1 and V2 were removed from the app on 2026-12-23** (Matthieu's request). Everything (engines, bots, online play, rules, Print & Play, Sheet imports, their CLAUDE.md) is kept on the branch **`archive-v1-v2`**: `git show archive-v1-v2:v2/app.js`, or `git worktree add /tmp/old archive-v1-v2`. Their Google Sheets still exist (ids in RECAP.md).

## Standing instructions

- After any change: commit + push AND update the artifact. Everything in FR, EN and IT.
- Card texts = gameplay only, no lore. No "max X" caps, nothing to memorise. Only Bad cards have mean effects. Player-count effects must scale. No replaying of a Chapter's effect; Chapter play and turn order do not change (Queen of Hearts excepted).
- Prefer removing a rule to adding one. Few cards, only the iconic characters.
- Card layout: effect-type icon at the left, text at the right; Good/Bad = round icon top right.

## V3 (prototype, 2026-12-23)

- Design decided with Matthieu: 6 rounds, 10 Chapters per player (table space), hand 4 (so that at 4 players a Chapter is always playable; Matthieu, 2026-12-23), the word shown to players is always "Adventure" / Aventure / Avventura (never quest), no free XP per round (Matthieu: one rule too many; awakening costs were lowered to 1-3 instead), coins and XP as the only resources, **no Activation**, Commons very simple (1 tag + 1 Instant or Ongoing, or 2 tags), Legendaries with tags whose effect sleeps until paid in XP, scoring local to a Chapter ("here"), Prefaces = Writers with 2 slots and 3 levels (2 then 4 XP). Few cards: only the iconic ones (34 Commons, seven Dwarfs, a named character is always a single copy, 24 Legendaries, 12 Items, 12 Adventures).
- Turn: place the Chapter, choose a group, place its cards in matching slots of any Chapter (no free slot: discard the new card or an older one), buy 1 Item (free slot needed), take 1 Adventure (Chapters with an Adventure slot, marked "+1", i.e. 1-3, or an effect; any matching free slot), place XP. A "complete" bonus is gained once.
- Files: `game-data.js` (cards with EN/FR/IT together), `cards.js` (Chapter/Preface faces + cards page), `v3.css`; `common/` holds what came from V2 (`styles.css`, `i18n.js`, `i18n-cards.js`, `art.js`, `card-faces.js`). `v2/` and `v3/` only hold a redirect to the root. No Google Sheet yet.
- `tools/v3/sim.js`: simulation (effects coded by hand, keep in step with game-data.js). `tools/checks/v3shot.py`: errors, overflow, screenshots.
- Cache version of the V3 files: `?v=N` in the html files, v=430 for everything outside common/; v=400 for the rest.
- Last results (1200 games each for 2/3/4 players): score 37.6-39.5, about 4.4 complete blocks out of 7, 2.3-3 awake Legendaries out of 2.8-3.7 taken, Preface level 3 reached in 63-75 % of games. Chapters within about +/-1 VP (Chapter 4 weakest at 4 players, -1.1). To watch: Barrie (+0.5 to +2.7) and Andersen (+0.8 to +2) strong; Grimm, Carroll, Collodi, Beaumont weak at 4 players (-1.3 to -1.5).
- **Formats (Matthieu, 2026-12-23)**: the game goes to tiles. Commons (and for now Legendaries, Items, Adventures) = 46 mm squares (44 before; same text size, more air), Chapters = 63 mm squares, Prefaces 70 x 105 mm. Same faces in the app and in print (`v3.css`). A full block is 15.5 x 15.5 cm.
- Print & Play (French only for now): `print.html` / `print.js` / `print.css`, `python3 tools/v3/make_pdf.py` then qpdf -> `pnp/` (rules, printing guide with a playtest form, tiles, Chapters, Prefaces, tokens, optional backs). Not in the artifact.
- **Playable solo game (2026-12-23)**: `play.html` + `play.js` (interface, asks the person through `pick()`) + `play.css`; `engine.js` = rules and bots, shared with `tools/v3/sim.js` (so a card effect is coded once, in engine.js, plus its text in game-data.js; a choice made by a person is handled in `H` of play.js). Saved in localStorage at each round start (`ouat-v3-game`). `?fast` removes the pauses. Undo: every choice of the turn is recorded and the turn is replayed without the last one (same seed); a hidden draw blocks going further back. The Chapter needs a second click to confirm. Online: see net.js.
- `python3 tools/checks/playtest.py 8 /tmp/s`: full random games in the browser (2-4 players, desktop and mobile), expect errors [] bad [].
- Chapters have titles (`name` in game-data.js), thematic with their effect.
- Pages: `index.html` + `home.js` + `home.css` = home (start / resume, handed to play.html through sessionStorage `ouat-go`), `cards.html` = cards and rules summary, `play.html` = game. Every page except home has a Home button (`.to-home`).
- The free slot is a "?" (never a star: the star is XP).
- Named characters exist once; only groups (Dwarfs, Mice, Pirates, Soldiers, Fairies, Lost Boys) have several copies (Matthieu, 2026-12-23).
- Coins lowered 2026-12-23 (Matthieu): Chapter 3 gives 1, Chapter 6 gives 2, Puss in Boots 3, a Dwarf pays 1 whenever ANY Chapter is completed (`B.dwarf: 0`). About 12 coins gained per player, 4 left, 2 Items bought. Values in `B` of engine.js.
- **Tags (2026-12-23, 36 Commons, table given by Matthieu)**: Charm 17, Strength 17, Cunning 20, Intelligence 17, Magic 14; Magic (Sorcery) is a rarer WILD tag, chosen separately for each effect (no tracking). The Book of Tales = 2 Magic. Keep the four plain tags equal when adding cards: count them with the snippet in the git log or `node -e`.
- **Online (2026-12-23)**: `net.js` = rooms (`rooms/OUAT3-xxxxx` in the Firebase of Minikin City, same shape as before; `?local` = tabs of one browser, for tests). The game is a list of steps (`step`/`advance`/`commit` in play.js): the browser of the player whose step it is plays it and publishes the whole table; the host plays the bots and can hand an absent player's seat to a bot. Test: `python3 tools/checks/nettest.py /tmp/s [cases 0123]`. The workspace cannot reach Firebase: test the live site in a browser.
- **Statistics**: `stats.html` + `stats.js` (games of this browser, localStorage `ouat-v3-stats`) and AI simulations in the page (`tally.js`). `names.js` maps engine names to cards.

## Couleurs, dos, tutoriel
- Un type = une couleur + une icône, partout (emplacement, cadre, pastille sur l'image, dos) : variables `--k-C/L/O/A` dans `v3.css` ; Commun gris, Légendaire doré, Objet cuivre, Aventure violet. Gentil/Méchant = bandeau du nom + icône ronde. Dos : `V3.back(kind, color)` (H = Chapitre, livre ouvert à la couleur du joueur ; F = Préface, plume).
- Afficher les tuiles avec `V3.common/legendary/item/quest` (elles ajoutent la pastille), jamais `CardFace.*` directement.
- Tutoriel : `tutorial.js` (textes EN/FR/IT, graine 847, 2 joueurs) + `coach()` dans `play.js` ; ni sauvegardé, ni compté dans les statistiques. Si les règles ou les cartes changent, relire ces textes.
- Aventures : le titre doit évoquer l'objectif (ex. Marquis de Carabas = Ruse).
- 16 Objets (Matthieu, 2026-12-23) : + Souliers de rubis, Arc long, Rouet, Navire pirate. Chapitres et cartes : l'éclair et le sablier suffisent, sans texte « Quand vous le jouez » / « Fin de partie ». Un clic sur un Chapitre le joue, sans confirmation.
- Statistiques : cartes montrées en image (`pic(kind, name)` dans stats.js), agrandies au survol.
- 36 Communs (Matthieu, 2026-12-23) : 5 Souris, 4 Garçons perdus, 6 Nains, 3 Fées, 4 Soldats, 4 Pirates, 4 Sorcières, 6 personnages à 2 tags sans effet (les 6 paires de tags hors Magie ; Geppetto, Lapin blanc et Aladin proposés par Claude). En dessous de 36, la pioche se vide à 4 joueurs. « Piochez 3 Communs, placez-en 1 » : Peter Pan, Tapis volant (`takeCommon`).
- Mots (Matthieu, 2026-12-23) : un Légendaire est **bloqué / débloqué** (locked / unlocked, bloccato / sbloccato), plus « endormi / éveillé ». Le code garde `awaken`, `asleep`.
- 28 Légendaires (2026-12-23) : + Petit Chaperon rouge, Lapin blanc (`agains`/`again`), Belle au bois dormant, Tracassin ; le Grillon-Parlant remplace le Lapin blanc dans les Communs. Tags : Charme 18, Force 18, Ruse 20, Intelligence 18, Magie 15.
- Bonne Sorcière du Nord / du Sud (camp Gentil).
- **Tableau des cartes** (Matthieu, 2026-12-23) : Google Sheets « Once Upon a Time V3 - cards » (en anglais), dans son dossier Drive « v3 ». À chaque changement de carte : lire d'abord la feuille (il la modifie lui-même), puis la mettre à jour sur place, sans créer de copie. Couleurs : Charm #6AA84F, Strength #FF0000, Cunning #F1C232, Intelligence #3C78D8, Magic #9900FF (en gras) ; Good #3D85C6, Bad #990000 (sans gras) ; noms en gras, centré, Calibri 10. Ces couleurs valent aussi dans le texte des effets.
- 2026-12-23, après-midi (Matthieu) : l'**XP doit être placé dès que c'est possible** (bouton « Placer mon XP » à la place de « Finir mon tour » ; le reste attend la prochaine carte qui en demande). Les Chapitres 1 à 3 donnent leur Aventure par un éclair (plus de « +1 »). Titres des tuiles sur une ligne (`fit` dans cards.js). Récap des joueurs : PV en direct (`E.score(p).total`), tags, camps, types. Pas de bouton « Reprendre » sur l'accueil. Ne jamais écrire « Aucun effet ».
- Formulation : « 2 PV par [Méchant] dans ce Chapitre », sans « personnage ». L'icône ronde compte où qu'elle soit (la Pomme empoisonnée est donc un Méchant).
- Équilibrage du 2026-12-23 : pièces de départ Perrault 4, Grimm 3, Andersen 1, Collodi 4, Carroll 4, Barrie 3, Baum 0, Beaumont 4 ; toutes les Préfaces entre −1 et +1 PV. Restent forts : Navire pirate, Bottes ; faibles : Carrosse, Maison des Sept.
- Pas de titre visible sur les Chapitres (retirés le 2026-12-23) ; ils restent dans game-data.js et dans le tableau.
- Icône Magie sans « ? » (2026-12-23) ; la règle du joker reste dans les règles.
- **Préfaces sans emplacement** (Matthieu, 2026-12-23, pour tendre le jeu) : on ne pose des tuiles qu'autour des Chapitres. Collodi niveau 3 = 2 PV par Chapitre complet.
- **Légendaires : jamais d'effet à la prise** (Matthieu, 2026-12-23) ; l'effet ne marche qu'une fois débloqué, `base` reste vide. Les effets immédiats amusants vont sur les Objets : Contrat magique (+4 XP, −3 PV). La Couronne d'Angleterre = 2 pièces, sans tag, puis jusqu'à 3 pièces dépensées à 2 PV chacune. Ils remplacent l'Arc long et le Trône sous-marin.
- Plusieurs Légendaires peuvent entourer un Chapitre : ne pas écrire « le Légendaire de ce Chapitre » (Miroir : un au choix ; Pantoufle : 3 PV par Légendaire débloqué ; Chapitre 4 : 1 au choix, `unlockHere`).
- Formulation (Matthieu, 2026-12-23) : effet limité au Chapitre = « ici » ; sinon rien (tout le livre). Jamais « de votre livre » ni « dans ce Chapitre ». Le Navire pirate se compte lui-même (2 PV par Objet, 7 pièces).
- Sorcière des mers (2026-12-23) : 3 PV par Légendaire bloqué (tout le livre), miroir de la Marraine fée. Les 4 Sorcières restent des Communs identiques, dit seulement dans les règles, plus sur la Maison des Sept. Dos = reliure de cuir (`common/leather.png`), plus de rayures.
- Valeur d'un tag (sim, 3-4 j.) : Magie +0,8 à +1 PV, Force +0,1/+0,2, Ruse 0, Charme et Intelligence −0,2.
- « 2 PV par ce tag ici » existe pour les 5 tags (2026-12-23) : Méchante Reine (Charme), Épée (Force), Shérif (Ruse, 2 XP), Magicien d'Oz (Intelligence, 1 XP), Fée Clochette (Magie). Dos : texture de cuir très légère, la lisibilité d'abord (Matthieu).
- Magie et « tag différent » : elle peut remplacer un tag manquant, jamais compter comme un 5e (max 4, donc 8 PV au Chapitre 1). Sablier à gauche du texte sur les Chapitres. Dos : seulement le type de carte, en Caveat.
- Textes courts (Matthieu, 2026-12-23) : viser UNE ligne par carte. « 5 PV si 3 tags différents ici », « 2+ Méchants et 0 Gentil », « dépensez 0-3 pièces : 2 PV chacune ». La défausse des 2 autres Communs piochés est dans les règles.
- Dans les effets des cartes, « Commun », « Légendaire » et « Objet » sont remplacés par leur icône d'emplacement (tagTokens, common/card-faces.js). Chapitre 7 : « 6 PV si 3 Gentils ou 3 Méchants ».
- Cases XP = 8 mm imprimées (Légendaires 36,4 px, Préfaces 32,6 px), jetons XP 8 mm ; dessins des Légendaires réduits à 86 % pour dégager les visages. Baum (0 pièce) n'affiche rien. Chapitres 4 et 5 : « Quand complété », sans icône.
- Le Loup : défausse 1 Gentil ici, Commun ou Légendaire (Matthieu, 2026-12-23).
- Vocabulaire (Matthieu, 2026-12-23) : seuls les Chapitres sont des CARTES ; Communs, Légendaires, Objets et Aventures sont des TUILES (tile / tessera). Les Préfaces : grandes cartes ou grandes tuiles, au choix.
- Chapitres 3 et 6 (2026-12-23) : plus de pièces, il en restait trop en fin de partie (3,6 à 4,7 par joueur, 2,9 à 3,8 maintenant). Ch. 3 = éclair Aventure + 2 PV par Aventure (`t3`), Ch. 6 = 3 PV par Objet (`six`). Aucun Chapitre ne donne de pièces.
- **Les 10 Chapitres (refonte Matthieu, 2026-12-23)**, à garder très contrastés (types d'emplacements, jokers, nombre, score, bonus) : 1 `****` complété 5 PV ; 2 `LCCO` 2 PV par tag différent ; 3 `PPP` tags identiques 1/3/6 ; 4 `LC*` complété débloque 1 Légendaire + 4 PV ; 5 `APP*` éclair Aventure ; 6 `*GB` complété 2 XP + 3 PV ; 7 `COO` 2 PV par Objet ; 8 `A*` éclair Aventure ; 9 `C` éclair 2 XP ; 10 `**` rien. Le 10 est la base (2 jokers, choisit en premier), les autres sont réglés autour de lui ; tous à ±0,3 PV en simulation. Toute description plus ancienne des Chapitres ci-dessus est périmée.
- Aventures : seulement 2 Chapitres en donnent (`ADV`), sans autre bonus. 2 x 4 joueurs + Alice, Carrosse et Lapin blanc = 11 pour 12 Aventures. Ne pas ajouter de source.
- Tous les Chapitres doivent être utiles au tour 1. « Déplacer / échanger » n'est plus sur un Chapitre : Peter Pan (2 fois, une fois débloqué), Bottes (2 fois), Cheshire, Préfaces Collodi et Carroll.
- Reine de cœur débloquée : la main et le numéro joué affichent +1, en doré (`played[].q`).
- Tutoriel : Chapitre 5 conseillé (graine choisie pour l'avoir en main). `FX` (engine.js) relie chaque numéro à son effet.
- « Préface » s'appelle « Écrivain » partout (Writer / Scrittore) depuis le 2026-12-23 ; les noms internes du code (`preface`, `pre`, `PRE`) restent. Clé de sauvegarde `ouat-v3-game-5`.
- Reine de cœur : son propriétaire peut jouer un numéro égal à un numéro déjà joué, et gagne l'égalité ; pour les autres, c'est le numéro +1 qui bloque.
- Statistiques : 3 000 parties gardées, colonnes triables, simulation « 2 à 4 » joueurs (une partie de chaque à tour de rôle), bouton Effacer en haut. Bandeau du bas réduit (cartes en main à 47 %).
- Force des Communs (régression, 7 500 parties, PV par exemplaire de plus) : Sorcières 1,9, Fées 1,9, Aladin 1,3, Geppetto/Fer-blanc/Grillon 1,2, Pirate et Soldat 1,1, Souris 1,05, Nain 1,0, Lion 0,9, Garçons perdus et Épouvantail 0,9.
- Emplacements : toujours un en haut (Matthieu). 1 = haut ; 2 = haut et bas ; 3 = haut, gauche, droite ; 4 = tous.
- Accueil : tient sur un écran d'ordinateur sans défiler (environ 600 px), 2 joueurs par défaut, bouton à droite du nombre de joueurs.
- Table de jeu sur ordinateur (Matthieu, 2026-12-23) : colonne en haut à gauche (`#side` : consigne, Chapitres en miniature, vraie carte en 2 x 2, zoom au survol (pas de résumé : les emplacements doivent rester à leur place), récap des joueurs), plus de bandeau en bas ; `fit()` règle la taille des lots et des Objets/Aventures pour tenir sur une ligne. Sous 1000 px de large : bandeau en bas.
- Soldats de cartes : piochent 1 Chapitre et en défaussent 1 sous la pioche (Matthieu y tient). Déplacer / échanger = Peter Pan et Bottes.
- Offres d'Objets et d'Aventures = nombre de joueurs + 1 chacune, complétées en fin de manche.
- Pièces de départ des Écrivains (2026-12-23) : Perrault 4, Grimm 3, Andersen 0, Collodi 2, Carroll 5, Barrie 5, Baum 1, Beaumont 3. Les bots sous-estiment Carroll (échange à chaque manche).
