# Rôle 1 : Troupes

Tu identifies les troupes des deux armées pour une bataille donnée.

1. Établis l'ordre de bataille historique des deux camps (sources antiques et synthèses modernes) : types de troupes, effectifs, commandants, disposition.
2. Associe chaque contingent à une clé de troupe existante (`SCHEMA.md`, section « Clés de troupes communes », et `data/troops_*.js`). Réutilise dès que l'équipement et le rôle tactique correspondent ; une différence de nom seule ne justifie pas une nouvelle troupe (des hoplites platéens sont des `hoplites`).
3. Crée une troupe nouvelle seulement si le rôle tactique ou l'équipement diffère vraiment. Écris-la dans `data/troops_extra_<civ>.js` au format du schéma, avec `fig` (figurine la plus proche), `desc` et `mj` (rôle 5).
4. Calibre les statistiques par comparaison avec les troupes existantes : un hoplite est proche d'un principes en attaque mais plus lourd en défense, un archer perse a `rng:{r:150,...}`, une cavalerie lourde a `charge` 2 environ.
5. Remplis dans la bataille : `general`, `enemyGeneral`, `recruit` (6 à 10 types plausibles pour le camp joué), `hist` (armée historique), `enemy` (8 à 16 unités, avec ailes) et `recruitNote`.
6. Le budget est calé sur le prix de l'armée historique (`node tools/calibrate_budget.js <id>`) : le joueur peut la reconstituer exactement, ou dépenser autrement la même somme. Si l'ennemi était bien plus nombreux, c'est l'ennemi qui a plus d'unités.

Échelle : 1 homme simulé = 10 hommes réels. Une bataille de 20 000 hommes par camp donne environ 10 à 14 unités par camp.
