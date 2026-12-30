# Ajouter une bataille : la chaîne d'agents

Objectif : qu'une nouvelle bataille ne demande qu'un fichier de données, sans toucher au moteur.

## Les cinq rôles

| ordre | rôle | fichier | produit |
|---|---|---|---|
| 1 | Troupes | `troupes.md` | les deux armées (clés existantes réutilisées, nouvelles troupes si besoin) |
| 2 | Histoire | `histoire.md` | contexte, briefing, introduction, suite historique et uchronies |
| 3 | Carte | `carte.md` | relief, terrain, positions ennemies, comportement des ailes, caméras de l'intro |
| 4 | Objectifs | `objectifs.md` | objectifs chiffrés, conditions de victoire, conseils |
| 5 | Visuels | `visuels.md` | consignes Midjourney pour les nouvelles troupes |

Les rôles 1 à 4 écrivent dans `data/battles/<id>.js` (et `data/troops_extra_<civ>.js` pour une troupe nouvelle). Le rôle 5 complète le champ `mj` des troupes et le document de consignes visuelles.

## Lancer la chaîne pour une bataille

Donner à un agent :
1. `SCHEMA.md` (le format, obligatoire) ;
2. les cinq fichiers de rôle ;
3. l'identifiant, la bataille, la civilisation jouée et sa place dans la campagne ;
4. une bataille existante comme modèle (`data/battles/cynoscephales.js`).

L'agent enchaîne les rôles dans l'ordre, puis lance `node tests/validate.js <id>` jusqu'à zéro erreur, et `python3 tests/autoplay.py <id>` pour vérifier que la bataille se joue jusqu'au bout sans erreur.

Ensuite : ajouter l'identifiant à la campagne dans `data/civs.js`, et la balise `<script src="data/battles/<id>.js">` dans `index.html` (ou lancer `python3 tools/build.py` qui la régénère).
