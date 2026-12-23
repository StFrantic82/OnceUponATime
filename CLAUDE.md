# Once Upon a Time — notes de reprise pour Claude

Jeu de **Simone Luciani & Matthieu Verdier**. Matthieu écrit en français : **toujours répondre en français**, court. Histoire du projet : `RECAP.md`.

- Dépôt `StFrantic82/OnceUponATime`, cloné dans `/home/claude/OnceUponATime`. Site : https://stfrantic82.github.io/OnceUponATime/ (GitHub Pages, branche main).
- Artefact Claude : slug `4f6794dc-7dd7-45c5-bee3-28b919e22270` (relire sa version avec get_artifact avant de le mettre à jour). Mêmes chemins que le dépôt, sans `pnp/` ni `tools/`.
- **Un seul jeu depuis le 2026-12-23 au soir** (Matthieu) : l'ancienne V3 avec pièces, XP et tuiles à pouvoirs a été retirée, et ce qui s'appelait « version Puzzle » puis « version simple » est maintenant le jeu, sans nom de version. L'ancienne est complète (code, CLAUDE.md, simulations, PDF) sur la branche **`archive-v3-normale`** ; V1 et V2 sur `archive-v1-v2`. Son Google Sheet « Once Upon a Time V3 - cards » (`12oiUNdbJ464hLX3pxnzwtRnNN6FCDXth8YG52xgre94`) décrit l'ancienne version : ne plus y toucher.
- **Drive de Matthieu, dossier « v3 »** : tableau « Once Upon a Time - tiles » (`1vEUDaDmZJkUvTwEqmkrO2VwSRGcweR241O-9IEoLucM` : Commons, Legendaries, Items, Adventures, Chapters, Writers, Balance avec formules) et document « Once Upon a Time - Règles et liste des tuiles » (id avec search_files). À chaque changement de tuile ou de règle : lire d'abord le tableau (Matthieu peut le modifier), puis mettre les deux à jour **sur place**, sans copie. `tools/drive/data.py` donne le contenu à jour en json ; les PV des Légendaires y sont des formules (5 − icônes). Couleurs : Charm #6AA84F, Strength #FF0000, Cunning #F1C232, Intelligence #3C78D8, Magic #9900FF ; Good #3D85C6, Bad #990000 ; Calibri 10, centré.

## Consignes permanentes de Matthieu

- Après chaque changement : l'appli en FR / EN / IT, les règles, le tutoriel, le PDF, les simulations, ces notes ; puis commit + push, attendre la mise en ligne du site, mettre à jour l'artefact.
- Dire « mis à jour » pour l'artefact, jamais « publié ».
- Vocabulaire : seuls les Chapitres sont des **cartes** ; Communs, Légendaires, Objets, Aventures sont des **tuiles** ; Écrivain / Writer / Scrittore ; Aventure, jamais quête. « ici » = dans le même Chapitre. Jamais « Aucun effet ».
- Le moins d'informations possible : une ligne par tuile, des icônes plutôt que des mots. Enlever une règle plutôt qu'en ajouter une.
- Un personnage nommé n'existe qu'en un exemplaire ; seuls les groupes (Souris, Nains, Fées, Pirates, Soldats, Garçons perdus) sont multiples.
- Places d’un Chapitre : toujours une en haut. 2 = haut et bas ; 3 = haut, gauche, droite ; 4 = toutes.
- Un type = une couleur et une icône partout (`--k-C/L/O/A` dans `v3.css`) : Commun gris, Légendaire doré, Objet cuivre, Aventure violet ; Gentil / Méchant = bandeau du nom + icône ronde.

## Le jeu

6 manches, 10 Chapitres par joueur (4 en main), 88 tuiles (36 Communs, 28 Légendaires, 8 Objets, 16 Aventures). Né du retour de Simone : Chapitres et puzzle, enchère au cœur, tuiles très simples.
- Ni pièces, ni XP, ni effets immédiats.
- **Tout ne regarde pas la même chose** (Matthieu, 23/12 au soir) : seul l’objectif d’un Chapitre (et donc les Objets) regarde les tuiles **autour de lui** ; Aventures et Écrivain regardent **tout le livre**. Le mot « ici » n’est plus sur les tuiles.
- **Chapitres** (`CH` dans engine.js : places, objectif, PV, combien) : 2 à 4 places **libres** et un objectif générique, qui ne ressemble à rien d’autre dans le jeu. Il est **réussi** dès que le compte y est (**le Chapitre n’a pas besoin d’être complet** ; on compte les icônes, donc Blanche-Neige = 2 Gentils). 1 : 4 tuiles 8 PV ; 2 : les 5 tags 13 ; 3 : 4 Gentils 11 ; 4 : les 4 types 9 ; 5 : 2 Aventures 8 ; 6 : 3 Communs 9 ; 7 : 3 fois le même tag 8 ; 8 : 3 Légendaires 10 ; 9 : 2 Méchants 4 ; 10 : un Gentil et un Méchant 3 (Matthieu voulait un objectif sur chaque Chapitre ; les grands numéros choisissent en premier, donc rapportent peu). PV baissés parce que les Objets les rendent faciles (Matthieu). 4 places pour 1 à 4, 3 pour 5 à 8, 2 pour 9 et 10.
- **Commun** : 2 éléments (`COMVP`) : 1 tag + camp pour ceux en plusieurs exemplaires (Fées : Magie + 1 PV) ; les 10 uniques échangent l’un des deux contre un 2e tag, un 2e camp ou 1 PV. **Jamais deux tuiles identiques sous des noms différents** (Matthieu).
- **Légendaire** : 0 à 3 tags et 0 à 2 icônes Gentil/Méchant, « GB » pour les ambivalents ; 5 PV, moins 1 par icône : rien d’écrit sur ceux à 5 icônes (Matthieu : moins d’infos, plus simple à compter en vrai).
- **Objet** (idée de Matthieu) : **« −1 » : il en faut un de moins pour réussir ce Chapitre**, plus un seul petit élément qui compte normalement. **8 Objets, les plus emblématiques, tous différents** (Matthieu ; 16 puis 12 étaient trop) : Pantoufle de verre Charme, Bottes de sept lieues Force, Tapis volant Ruse, Miroir magique Intelligence, Lampe magique Magie, Souliers de rubis Gentil, Pomme empoisonnée Méchant, Rose enchantée 1 PV. Essayé et retiré le même soir : « N PV par X ici », PV si un personnage du conte est dans le livre (trop compliqué, **jeu familial**), joker, effets uniques.
- **Aventure** : 16, sans tag, un défi sur tout le livre (`ADV`) : 3 / 5 fois un tag (4 / 9 PV, pareil pour les 5 tags), 2 tuiles de chaque type, 2 de chaque tag, 7 Gentils, 5 Méchants, plus de Méchants que de Gentils, autant de l’un que de l’autre, 6 Communs, 5 Légendaires, 2 Objets, 3 Aventures, 4 Chapitres complets. Pas de « N Chapitres réussis » (Matthieu : c’est du « win more »).
- Face : bandeau (tags, nom, camp), dessin avec le type, bandeau bas des points (Matthieu : Darwin n'était qu'une inspiration, ne pas copier). Au-delà de 2 tags, les tags passent sur le dessin.
- Lots : un seul sac, un seul dos ; autant de lots que de joueurs ; un lot se ferme dès qu'un Légendaire sort, ou à 3 tuiles. Le dernier prend le lot restant.
- **16 Écrivains** : un par tag, 2 PV chacun (Matthieu) : Andersen Charme, Pyle Force, La Fontaine Ruse, d’Aulnoy Intelligence, Galland Magie ; Hoffmann 2 PV par Chapitre avec un Méchant (2 PV par Méchant était trop fort) ; Basile Chapitres 1 à 5, Ségur Chapitres 6 à 10 (idée de Matthieu), Lang 3 types de tuiles dans un Chapitre ; les 7 autres dans `WR`.
- Écrivain : 1 objectif pour tout le livre + **1 place d’attente** (idée de Matthieu) : une tuile peut y attendre et se placer à un tour suivant ; en attente, elle ne compte pour rien (ni PV, ni tag, ni objectif). **Magie est un tag comme les autres** (pas un joker, Matthieu). **Les 5 tags sont égaux : 18 de chaque dans le sac** (Matthieu n’aimait pas la répartition 28/21/18/14/13). Garder l’égalité si on change un tag, et **un tag doit coller au personnage** (Matthieu). Icônes Gentil/Méchant : environ 2/3 contre 1/3 (41 / 27). **Décompte par lignes** (Matthieu) : Personnages et Objets, Chapitres, Aventures, Écrivain, Total, dans l’appli comme sur le carnet du PDF. **Dos sans aucun mot** (Matthieu : pas de titre du jeu) : une icône par type, château pour les tuiles, livre ouvert pour les Chapitres (une couleur par joueur), plume pour les Écrivains. Vérifier les tags et les doublons avec `node tools/check-tiles.js`. On peut **toujours défausser** une tuile, même si une place existe (Matthieu).

## Fichiers

- `index.html` + `home.js/css` : accueil (tient sur un écran sans défiler). Le choix passe à `play.html` par sessionStorage `ouat-go`.
- `engine.js` : règles et bots (`OUATENGINE`). `faces.js` : dessins et textes des tuiles, Chapitres, Écrivains (`PZ`). `game.css` : leur style et la table. `play.html/js/css` : partie seul, en ligne, reprise (`ouat-simple-game-N` : changer N si la forme de la partie change). `cards.html` : cartes et règles, même `play.js` (`data-page="cards"`). `tutorial.js` : partie de 3 manches entièrement écrite (mains, lots, coups de Léa), **un seul clic possible à chaque étape** (Matthieu : guider, pas de choix) ; la vérifier avec `python3 tools/checks/tutorial.py` après tout changement de tuile ou de Chapitre.
- Case du Chapitre dans la partie (Matthieu) : numéro, PV du moment, tags et camps présents autour (`recap()` dans play.js). Lots sur fond clair (Matthieu : écran sombre).
- `net.js` : salles en ligne (Firebase de Minikin City ; `?local` = onglets d'un même navigateur, pour les tests).
- `stats.html/js/css`, `tally.js` : mes parties (`ouat-simple-stats`) et simulations entre bots.
- `rules.html/js/css` + `python3 tools/make_rules.py` : règles illustrées, 4 pages, FR / EN / IT (`pnp/once-upon-a-time-rules-xx.pdf`). **À relire à chaque changement de règle** ; l’exemple est compté par le moteur.
- `print.html/js/css` + `python3 tools/make_pdf.py` (après make_rules) : Print & Play en français, qui commence par ces règles.
- Repris de l'ancienne version : `cards.js` (`V3` : icônes, dos), `game-data.js` (noms et traductions), `names.js`, `v3.css`, `common/`.
- Tests : `node tools/sim.js joueurs parties graine` (équilibre), `node tools/check-tiles.js` (tags, doublons), `python3 tools/checks/nettest.py - 0123` (en ligne).
- Version du cache : `?v=N` dans tous les html, à augmenter à chaque changement.
