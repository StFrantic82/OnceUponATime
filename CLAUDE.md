# Once Upon a Time — notes de reprise pour Claude

Jeu de **Simone Luciani & Matthieu Verdier**. Matthieu écrit en français : **toujours répondre en français**, court. Histoire du projet : `RECAP.md`.

- Dépôt `StFrantic82/OnceUponATime`, cloné dans `/home/claude/OnceUponATime`. Site : https://stfrantic82.github.io/OnceUponATime/ (GitHub Pages, branche main).
- Artefact Claude : slug `4f6794dc-7dd7-45c5-bee3-28b919e22270` (relire sa version avec get_artifact avant de le mettre à jour). Mêmes chemins que le dépôt, sans `pnp/` ni `tools/`.
- **Un seul jeu depuis le 2026-12-23 au soir** (Matthieu) : l'ancienne V3 avec pièces, XP et tuiles à pouvoirs a été retirée, et ce qui s'appelait « version Puzzle » puis « version simple » est maintenant le jeu, sans nom de version. L'ancienne est complète (code, CLAUDE.md, simulations, PDF) sur la branche **`archive-v3-normale`** ; V1 et V2 sur `archive-v1-v2`. Son Google Sheet « Once Upon a Time V3 - cards » (`12oiUNdbJ464hLX3pxnzwtRnNN6FCDXth8YG52xgre94`) décrit l'ancienne version : ne plus y toucher.
- **Drive de Matthieu, dossier « v3 »** : tableau « Once Upon a Time - tiles » (`1vEUDaDmZJkUvTwEqmkrO2VwSRGcweR241O-9IEoLucM` : Commons, Legendaries, Items, Adventures, Chapters, Writers, Balance avec formules) et document « Once Upon a Time - Règles et liste des tuiles » (id avec search_files). À chaque changement de tuile ou de règle : lire d'abord le tableau (Matthieu peut le modifier), puis mettre les deux à jour **sur place**, sans copie. `tools/drive/data.py` donne le contenu à jour en json ; les PV des Légendaires y sont des formules (8 − icônes − Objets liés). Couleurs : Charm #6AA84F, Strength #FF0000, Cunning #F1C232, Intelligence #3C78D8, Magic #9900FF ; Good #3D85C6, Bad #990000 ; Calibri 10, centré.

## Consignes permanentes de Matthieu

- Après chaque changement : l'appli en FR / EN / IT, les règles, le tutoriel, le PDF, les simulations, ces notes ; puis commit + push, attendre la mise en ligne du site, mettre à jour l'artefact.
- Dire « mis à jour » pour l'artefact, jamais « publié ».
- Vocabulaire : seuls les Chapitres sont des **cartes** ; Communs, Légendaires, Objets, Aventures sont des **tuiles** ; Écrivain / Writer / Scrittore ; Aventure, jamais quête. « ici » = dans le même Chapitre. Jamais « Aucun effet ».
- Le moins d'informations possible : une ligne par tuile, des icônes plutôt que des mots. Enlever une règle plutôt qu'en ajouter une.
- Un personnage nommé n'existe qu'en un exemplaire ; seuls les groupes (Souris, Nains, Fées, Pirates, Soldats, Garçons perdus) sont multiples.
- Places d’un Chapitre : toujours une en haut. 2 = haut et bas ; 3 = haut, gauche, droite ; 4 = toutes.
- Un type = une couleur et une icône partout (`--k-C/L/O/A` dans `v3.css`) : Commun gris, Légendaire doré, Objet cuivre, Aventure violet ; Gentil / Méchant = bandeau du nom + icône ronde.

## Le jeu

6 manches, 10 Chapitres par joueur (4 en main), 92 tuiles. Né du retour de Simone : Chapitres et puzzle, enchère au cœur, tuiles très simples.
- Ni pièces, ni XP, ni effets immédiats.
- **Tout ne regarde pas la même chose** (Matthieu, 23/12 au soir) : seul l’objectif d’un Chapitre regarde les tuiles **autour de lui** ; Objets, Aventures et Écrivain regardent **tout le livre**. Le mot « ici » n’est donc plus sur les tuiles.
- **Chapitres** (`CH` dans engine.js) : 2 à 4 places **libres** (toute tuile va partout, plus d’emplacements typés) et un objectif générique, qui ne ressemble à rien d’autre dans le jeu : « X PV si… », seulement si le Chapitre est **complet**. 1 complet 8 ; 2 les 5 tags 20 ; 3 que des Gentils 15 ; 4 une tuile de chaque type 12 ; 5 que des Objets et Aventures 11 ; 6 que des Communs 11 ; 7 trois fois le même tag 10 ; 8 que des Légendaires 13 ; 9 que des Méchants 8 ; 10 aucun (il choisit en premier). 4 places pour 1 à 4, 3 pour 5 à 8, 2 pour 9 et 10.
- **Commun** : 2 éléments (`COMVP`) : 1 tag + camp pour ceux en plusieurs exemplaires (Fées : Magie + 1 PV) ; les 10 uniques échangent l’un des deux contre un 2e tag, un 2e camp ou 1 PV. **Jamais deux tuiles identiques sous des noms différents** (Matthieu).
- **Légendaire** : 0 à 3 tags et 0 à 2 icônes Gentil/Méchant, « GB » pour les ambivalents ; **8 PV, moins 1 par icône, moins 1 par Objet qu’il débloque** (`legVP`, idée de Matthieu : ceux qui ouvrent beaucoup de combos valent moins). Déclencheurs à 3 Objets : Méchante Reine, Marraine fée, Peter Pan.
- **Objet** (idée de Matthieu) : 1 tag + des PV une seule fois si **au moins un des personnages montrés** (portraits, 2 ou 3, liés à son conte) est dans le livre ; plus ces personnages ont d’exemplaires, moins il rapporte. **Pas de joker** pour l’objectif du Chapitre (Matthieu : trop compliqué, c’est un **jeu familial**).
- **Aventure** : sans tag, un défi sur tout le livre (`ADV`) : tags à deux paliers, 2 tuiles de chaque type, plus de Méchants que de Gentils, 7 Gentils, 6 Communs, autant de Gentils que de Méchants, 5 Légendaires, 3 **Chapitres réussis** (complets, objectif rempli ; ne pas écrire « 3 objectifs », Matthieu : on ne sait pas ce que c’est).
- Face : bandeau (tags, nom, camp), dessin avec le type, bandeau bas des points (Matthieu : Darwin n'était qu'une inspiration, ne pas copier). Au-delà de 2 tags, les tags passent sur le dessin.
- Lots : un seul sac, un seul dos ; autant de lots que de joueurs ; un lot se ferme dès qu'un Légendaire sort, ou à 3 tuiles. Le dernier prend le lot restant.
- Écrivain : 1 objectif pour tout le livre + **1 place d’attente** (idée de Matthieu) : une tuile peut y attendre et se placer à un tour suivant ; en attente, elle ne compte pour rien (ni PV, ni tag, ni objectif). **Magie est un tag comme les autres** (pas un joker, Matthieu). **Hiérarchie de fréquence** (Matthieu : équiprobable ou hiérarchisé) dans le sac : Ruse 28, Charme 24, Force 20, Intelligence 16, Magie 12 ; plus un tag est rare, plus il rapporte (paliers des Aventures). Garder ces nombres si on change un tag, et **un tag doit coller au personnage** (Matthieu). Icônes Gentil/Méchant : environ 2/3 contre 1/3 (41 / 25). **Décompte par lignes** (Matthieu) : Personnages, Chapitres, Objets, Aventures, Écrivain, Total, dans l’appli comme sur le carnet du PDF. **Dos sans aucun mot** (Matthieu : pas de titre du jeu) : une icône par type, château pour les tuiles, livre ouvert pour les Chapitres (une couleur par joueur), plume pour les Écrivains. Vérifier les tags et les doublons avec `node tools/check-tiles.js`. On peut **toujours défausser** une tuile, même si une place existe (Matthieu).

## Fichiers

- `index.html` + `home.js/css` : accueil (tient sur un écran sans défiler). Le choix passe à `play.html` par sessionStorage `ouat-go`.
- `engine.js` : règles et bots (`OUATENGINE`). `faces.js` : dessins et textes des tuiles, Chapitres, Écrivains (`PZ`). `game.css` : leur style et la table. `play.html/js/css` : partie seul, en ligne, reprise (`ouat-simple-game-N` : changer N si la forme de la partie change). `cards.html` : cartes et règles, même `play.js` (`data-page="cards"`). `tutorial.js` : textes, donne fixe (graine 4064 : la revérifier avec `node tools/seed.js` si les tuiles ou les Chapitres changent).
- Case du Chapitre dans la partie (Matthieu) : numéro, PV du moment, tags et camps présents autour (`recap()` dans play.js). Lots sur fond clair (Matthieu : écran sombre).
- `net.js` : salles en ligne (Firebase de Minikin City ; `?local` = onglets d'un même navigateur, pour les tests).
- `stats.html/js/css`, `tally.js` : mes parties (`ouat-simple-stats`) et simulations entre bots.
- `rules.html/js/css` + `python3 tools/make_rules.py` : règles illustrées, 4 pages, FR / EN / IT (`pnp/once-upon-a-time-rules-xx.pdf`). **À relire à chaque changement de règle** ; l’exemple est compté par le moteur.
- `print.html/js/css` + `python3 tools/make_pdf.py` (après make_rules) : Print & Play en français, qui commence par ces règles.
- Repris de l'ancienne version : `cards.js` (`V3` : icônes, dos), `game-data.js` (noms et traductions), `names.js`, `v3.css`, `common/`.
- Tests : `node tools/sim.js joueurs parties graine` (équilibre), `node tools/check-tiles.js` (tags, doublons), `python3 tools/checks/nettest.py - 0123` (en ligne).
- Version du cache : `?v=N` dans tous les html, à augmenter à chaque changement.
