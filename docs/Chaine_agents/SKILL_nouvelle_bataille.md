---
name: nouvelle-bataille
description: Ajoute une bataille antique au jeu « Légions et Phalanges » (troupes, récit, carte, objectifs, consignes Midjourney) sous forme d'un seul fichier de données, testé puis mis en ligne.
---

# Ajouter une bataille au jeu « Légions et Phalanges »

Le jeu est un artifact HTML multi-fichiers (« Cynoscéphales, prototype de bataille », slug `3e247179-ff96-4683-9ba5-3ce58cdb529a`). Une copie se trouve aussi dans `~/Documents/Rome_jeu_de_strategie/04_Jeu`. Le moteur lit tout dans des fichiers de données : une nouvelle bataille = un fichier `data/battles/<id>.js`, sans toucher au moteur.

## Entrées à obtenir
- La bataille (nom, date), la civilisation jouée (`rome`, `grecs`, `gaulois`, `celtes` ou une nouvelle), sa phase s'il y en a (Rome : `republique` ou `empire`) et sa place dans l'ordre chronologique de la campagne.
- Si l'utilisateur ne précise pas le camp, prendre celui de la civilisation de la campagne visée.

## Étapes
1. Récupérer les fichiers du jeu : lister les fichiers de l'artifact (`list_files`) et lire `index.html`, `data/*.js`, `data/battles/*.js` (`read_file`), ou les copier depuis le dossier Documents. Les mettre dans un dossier de travail avec `tests/validate.js` (copie de `scripts/validate.js`).
2. Lire `references/SCHEMA.md` (le format, obligatoire) et une bataille existante comme modèle (`data/battles/cynoscephales.js`).
3. Enchaîner les cinq rôles, dans l'ordre, en suivant chaque fichier de `references/roles/` :
   1. `troupes.md` : ordres de bataille, clés existantes réutilisées, troupes nouvelles dans `data/troops_extra_<civ>.js` ;
   2. `histoire.md` : briefing, intro, suite historique et uchronies ;
   3. `carte.md` : relief, terrain, positions, ailes, caméras ;
   4. `objectifs.md` : objectifs, seuils, conseils ;
   5. `visuels.md` : consignes Midjourney des nouvelles troupes.
   Pour une bataille importante, on peut confier chaque rôle à un agent distinct puis faire relire l'ensemble par un agent relecteur qui ne l'a pas écrit.
4. Caler le budget sur le prix de l'armée historique : `node tools/calibrate_budget.js <id>` (copie de `scripts/calibrate_budget.js`), puis `node tests/validate.js <id>` jusqu'à zéro erreur. Pour jouer une bataille existante de l'autre côté, `scripts/mirror_battle.py` retourne la carte (le joueur est toujours au sud).
5. Tester dans le navigateur : servir le dossier (`python3 -m http.server`), ouvrir `index.html?battle=<id>`, jouer la bataille en accéléré (hooks `window.__cyno` : `tick`, `S`, `endBattle`), vérifier qu'il n'y a aucune erreur de console et regarder les captures (briefing, déploiement, intro 3D, bataille, fin). Vérifier que la bataille ne se gagne pas en moins de 3 minutes en avançant tout droit.
6. Ajouter l'identifiant, à sa place chronologique, à la campagne dans `data/civs.js` (et dans `phases[].campaign` pour Rome) et la balise `<script src="data/battles/<id>.js">` dans `index.html` entre `<!-- DATA:BEGIN -->` et `<!-- DATA:END -->`.
7. Mettre à jour l'artifact en n'envoyant que les fichiers modifiés (`publish_files` en mode patch, après `list_files` ; relire la version en ligne avant). Copier les mêmes fichiers dans `~/Documents/Rome_jeu_de_strategie/04_Jeu` si l'ordinateur est joignable, et les consignes Midjourney dans `01_Consignes`.

## Règles d'écriture
Français sobre, tutoiement du joueur, phrases courtes, exactitude historique prudente, aucun tiret long « — » ni « -- ».
