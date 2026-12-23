# Once Upon a Time — Récapitulatif du projet (23 décembre 2026)

Fichier de reprise : à lire au début d'une nouvelle discussion, avec `CLAUDE.md` (notes techniques détaillées, en anglais).

## 1. Le jeu

- Jeu de société de **Simone Luciani & Matthieu Verdier**, sur le thème des contes (Blanche-Neige, Alice, Peter Pan, Oz, Pinocchio…).
- 2 à 4 joueurs, 14 ans et plus, environ 40 minutes.
- Principe : à chaque manche, les joueurs jouent une carte Chapitre (sa valeur fixe l'ordre du tour et donne un effet), prennent des personnages, gagnent pièces, XP et PV, améliorent leurs personnages Légendaires et leur Écrivain avec l'XP, achètent des Objets et accomplissent des Aventures. Le plus de PV gagne.
- Livrables : une application web jouable (solo contre des bots, en local, en ligne), les règles, une présentation, une page « boîte » et un Print & Play, chacun en **français, anglais et italien**.

## 2. Où sont les choses

| Quoi | Où |
|---|---|
| Dépôt GitHub | `StFrantic82/OnceUponATime` (cloner dans `/home/claude/OnceUponATime` : les scripts y cherchent les fichiers) |
| Site en ligne | https://stfrantic82.github.io/OnceUponATime/ (page d'accueil = choix de version) |
| Artefact Claude | slug `4f6794dc-7dd7-45c5-bee3-28b919e22270` (relire sa version avec `get_artifact` avant de publier) |
| Sheet V1 (référence des cartes V1) | « Once Upon a Time - Game content », `1-T5ociuEKVqO3t9nZMQV-LYTBJ7Qmrsi1pC6fGH-Mxs` |
| Sheet V2 (référence des cartes V2) | « Once Upon a Time V2 - Game content », `1I0M8sJbO7hwBeb40rQc9wplDB-KVwD55MgUSQRxak4s` |
| Dossier Drive | `1B9dbphjQRivOuOpu5R_Fvwc5KFg3XXjL` (partagé avec le co-auteur) |
| Co-auteur sur GitHub | `magobaol77` (invité comme collaborateur le 28/11) |

## 3. Les deux versions actuelles

| | V1 (racine du dépôt) | V2 (dossier `v2/`) |
|---|---|---|
| Manches | 12 | 8 |
| Cartes Chapitre | 15 (valeurs 1–15) | 12 |
| Offre | une carte par groupe | groupes de 1–2 cartes |
| Communs | 62 cartes (21 personnages) | 53 cartes (14 personnages), en **9 familles** qui marquent en fin de partie |
| Légendaires | 43, dont 8 à double amélioration et 6 à embranchement | 37, dont 6 doubles et 5 embranchements, effets « signature » |
| Objets | 41 | 24 |
| Aventures | 21 | 16 |
| Écrivains | 8 | 8 |
| Moteur | effets reconnus **texte exact, chiffres compris** (beaucoup codés par nom de carte) | vocabulaire générique : les chiffres se changent librement dans le Sheet |

## 4. Règles de design à respecter (consignes permanentes)

- Les textes des cartes ne décrivent que le jeu : **pas de formules d'ambiance** (« il devient un vrai garçon », « la malédiction est levée »…).
- Un Légendaire a toujours une amélioration ; l'effet amélioré **s'ajoute** à l'effet de base.
- Seules les cartes Méchantes ont des effets contre les autres ; les Méchants sont bizarres ou méchants mais rapportent moins de PV.
- Pas de plafond « max X » (utiliser des taux, des paires, des paliers). Rien à mémoriser, tout doit rester visible sur la table.
- Pas de source répétable de jetons d'icône.
- Les effets qui dépendent du nombre de joueurs doivent s'adapter (« 1 pièce par joueur », « 1 PV par adversaire »).
- Ne pas changer la façon de jouer les Chapitres ni l'ordre du tour (seule la Reine de Cœur le fait). Les effets **déclenchés** par la valeur du Chapitre joué sont bienvenus. Ne pas faire rejouer l'effet d'un Chapitre (ça permet de prendre trop d'Aventures).
- Embranchement : les deux choix sont de nature différente (un décompte contre un Instant, un Ongoing ou une Activation), jamais deux décomptes. Éviter les cartes avec plusieurs décomptes sur des choses différentes.
- Deuxième niveau d'une double amélioration : un **effet Instant unique, spécial et thématique** (pas un effet permanent, qui arrive trop tard pour servir).
- Les Légendaires ont de la personnalité, on peut se faire plaisir ; ne pas les aseptiser. La Bête garde l'allusion à Belle.
- Peu de sources de pièces (sinon on achète un Objet par tour et la table déborde). Une carte de plus sur la table de temps en temps, oui ; plusieurs d'un coup, non. Retirer des cartes de temps en temps, c'est bien.
- Objets : des effets originaux, pas de redites du type « X par icône ».
- V2 : chaque tag a son style (Charme = familles et Gentil/Méchant, Force = PV directs, Ruse = pièces, Intelligence = Objets, Aventures et Chapitres, Magie = XP).
- Tout se fait en FR, EN et IT : cartes, règles, tutoriel, présentation. Les Sheets restent **entièrement en anglais**.
- Mise en page des cartes : icône du type d'effet à gauche, texte à droite, une ligne par effet ; icône ronde Gentil/Méchant en haut à droite du bandeau ; « (×N) » pour les cartes en plusieurs exemplaires.
- Après chaque changement : commit + push sur GitHub **et** publication de l'artefact. Sur un changement de cartes : régénérer Print & Play FR/EN/IT et images de boîte.
- Répondre en français.

## 5. Comment on travaille

- **Les Google Sheets sont la référence des cartes**, pour V1 comme pour V2 : Matthieu et son co-auteur les modifient, puis demandent à Claude « mets à jour (la V1 / la V2) depuis le Sheet ».
- Procédure (détails dans `CLAUDE.md`) : télécharger le Sheet en xlsx via le connecteur Drive → `tools/v1/from_sheet.py` ou `tools/v2/from_sheet.py` avec `--check` (rapport : erreurs, formulations que le moteur ne comprend pas, illustrations et traductions manquantes, changements) → coder ce qui doit l'être → import (`--accept`) → traductions FR/IT (`tools/v2/add_translations.py`, `--v1` pour la V1) → tests → simulations → Print & Play → publication.
- Chaque Sheet a un onglet « How to edit » qui explique aux auteurs ce qui est lu et comment écrire les effets.
- Outils utiles : simulations (`tools/v1/simdump.py`, `tools/v2/sim.py` + `bal.py`), parties complètes dans le navigateur (`tools/v1|v2/test4.py`, `test6.py` en ligne), tutoriel (`tools/v2/test_tuto.py`), Print & Play (`make_pdf.py`), images de boîte (`tools/checks/bx.py`, `bx2.py`). Objectif d'équilibrage : un « écart » simulé entre environ −6 et +6 points par carte.
- Limite de l'environnement : pas d'accès réseau direct à Google depuis le terminal (passer par les connecteurs), pas de serveur web en tâche de fond (ouvrir les pages en `file://`).

## 6. Ce qui a été fait (novembre–décembre 2026)

**V2**
- Images de boîte propres à la V2, tutoriel revu (familles, Gentil/Méchant, deuxième rangée d'étoiles, fin de manche) avec de nouvelles étapes (amélioration gratuite, embranchement, choix).
- Sheet V2 devenu la référence, avec import automatique et rapport.

**V1**
- Sheet V1 devenu la référence (import exact, groupes par manche lus dans le Sheet).
- Pirates : amélioration de Capitaine Crochet « 2 PV par Pirate », nouvel Objet **Coffre au trésor** (les pièces volées vont dessus, 2 PV chacune).
- **11 Objets refaits** avec des effets originaux : Épée enchantée, Bottes du Chat, Anneau à vœux, Grimoire (2 XP sur les Chapitres multiples de 3), Miroir magique, Coquillage, Trident, Baleine, Chandelier enchanté, Fils de marionnette, Bourse volée (devenue Méchante).
- Cendrillon : amélioration « 2 PV par Souris » (les Sirènes gardent leur Joker). Garçons perdus : 1 PV par personnage Commun Gentil que personne n'a pris en fin de manche.
- **Doubles améliorations et embranchements** portés depuis la V2 : 8 doubles (Pinocchio, la Bête, Cendrillon, Blanche-Neige, la Petite Sirène, Alice, Dorothy, Wendy) et 6 embranchements (Chat de Cheshire, Reine de Cœur, Génie, Robin des Bois, Petit Chaperon rouge, Sorcier maléfique). Les cartes qui comptent les Légendaires améliorés comptent maintenant les « entièrement améliorés ».
- **Économie** : +1 pièce sur les Objets à 1–3 pièces ; Flacon « Bois-moi », Panier de friandises et Cor de Sherwood refaits. Objets achetés par joueur : 6,2 → 4,9.
- **Aventures** : 4 retirées (Maison des Sept, Pays imaginaire, Marquis de Carabas, Trident du Roi), 25 → 21. Il en faut au moins 20 pour une partie à 4.
- Nombres de cartes affichés (règles, Print & Play, boîte) calculés depuis les données.

## 7. Équilibre et points ouverts

**V1** (900 parties simulées, 1er décembre)
- Score moyen 55 PV ; 4,9 Objets par joueur ; Aventures à 4,9 PV en moyenne, 3 % à 0.
- Les plus fortes : Le Dernier Vœu (6,8 PV) et Voler les riches (6,7 PV) — à rendre moins généreuses ? L'Ordre de la Reine est la plus faible (3,3 PV).
- Légendaires en haut de fourchette : la Petite Sirène (+5,6), le Chat de Cheshire (+5,2).
- Environ 38 % des pièces viennent des cartes Chapitre : c'est le levier restant pour freiner l'argent.
- Les bots améliorent encore 5,4 Légendaires sur 6 : pour forcer des choix d'XP, augmenter le coût des deuxièmes niveaux.

**V2** (1 200 parties simulées, 28 novembre)
- Trop fortes : Rumpelstiltskin (+10,6), Grand-mère (+10,2), Trône sous-marin (+9,3), Pomme empoisonnée (+9,1) ; Aventures : Le Dernier Vœu (+12,6), La Morsure de la pomme (+9,1).
- Trop faibles : Belle-mère (−7,9), Blanche-Neige et le Shérif (−5,3), la Belle au bois dormant (−5,0) ; Aventure Le Marquis de Carabas (−6,9).
- Encore à faire : quelques libellés « Good/Bad » en toutes lettres dans l'interface, le test `test_rules_app` bloqué par le choix de version.

## 8. Repartir sur une nouvelle version

Pistes techniques si la nouvelle version vit à côté des deux autres :
- Copier `v2/` (moteur le plus générique) vers un nouveau dossier, par exemple `v3/`, et l'ajouter au choix de version (`version-pick.js`).
- Créer un Sheet dédié (copie du Sheet V2) et un `tools/v3/from_sheet.py` sur le modèle de `tools/v2/from_sheet.py`.
- Garder les règles de design de la section 4 et les outils de la section 5 (simulations, tests, Print & Play).

Phrase de démarrage pour la nouvelle discussion :

> Clone le dépôt `StFrantic82/OnceUponATime` dans `/home/claude/OnceUponATime`, lis `RECAP.md` puis `CLAUDE.md`, et aide-moi à concevoir une nouvelle version du jeu.

## 9. V3 : la seule version de l'app (23 décembre 2026)

- **La V1 et la V2 ont été retirées de l'app.** Elles sont conservées en entier sur la branche GitHub `archive-v1-v2` ; leurs Google Sheets ne bougent pas. Les sections 2 à 8 ci-dessus décrivent ces anciennes versions.
- Principe de la V3 : les Chapitres joués restent devant soi et les cartes prises se placent dans leurs emplacements. 6 manches, 10 Chapitres par joueur, plus d'effets Activation, Préfaces à la place des Écrivains.
- État : les cartes sont visibles dans l'app en FR, EN et IT. On peut jouer en solo contre des bots (`play.html`), pas encore en ligne à plusieurs.
- Détails et derniers chiffres : `CLAUDE.md`.
- Formats : tuiles carrées de 44 mm autour de Chapitres carrés de 63 mm. Print & Play de test en français dans `pnp/`.


## 23 décembre 2026, soir

Après le retour de Simone, une version sans pièces, sans XP et sans effets immédiats est née (« Puzzle », puis « version simple »). Matthieu l’a retenue comme seule version. L’ancienne V3 complète reste sur la branche `archive-v3-normale`.
