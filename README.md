# Ars Bellica

Jeu de stratégie historique en temps réel lent, inspiré de Rome Total War, jouable dans le navigateur. Tu choisis une civilisation et tu suis ses batailles dans l'ordre chronologique : 38 batailles en tout, de Marathon (490 av. J.-C.) aux Champs Catalauniques (451 apr. J.-C.).

| Campagne | Batailles |
|---|---|
| Rome, la République | Héraclée, Cannes, Zama, Cynoscéphales, Magnésie, Pydna, Aquae Sextiae |
| Rome, l'Empire | Pharsale, Teutobourg, Idistaviso, Watling Street, Mons Graupius, Tapae, Pont Milvius, Strasbourg, Andrinople, Champs Catalauniques |
| Grecs | Marathon, Thermopyles, Platées, Leuctres, Chéronée, Gaugamèles, Hydaspe |
| Gaulois | Allia, Sentinum, Télamon, Sabis, Aduatuca, Gergovie, Alésia |
| Celtes | Thermopyles (279), Bataille des éléphants, Ségéda, Medway, Caer Caradoc, Watling Street, Mons Graupius |

Chaque bataille a son introduction (carte, puis survol 3D du champ de bataille), son briefing, un recrutement avec un budget égal au prix de l'armée historique, un déploiement, la bataille elle-même (ordres retardés par les messagers, vue 2D ou 3D) et un bilan avec la suite historique, ou une uchronie si tu as changé l'issue. Dans les batailles perdues dans l'histoire, tu as une mission tirée de l'histoire, et la victoire reste un bonus.

## Lancer le jeu

Les données sont chargées depuis des fichiers séparés : il faut un petit serveur local.

```
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000/index.html. Pour lancer directement une bataille : `index.html?battle=cannes`.

## Organisation

```
index.html              moteur du jeu (simulation, rendu 2D et 3D, interface)
menus.js, menus.css     écran titre, civilisations, campagnes, options, progression
data/                   données : troupes, civilisations, côtes, une bataille par fichier
portraits/, models/     visuels des troupes (Midjourney) et modèle 3D
tools/                  build.py (balises de données), calibrate_budget.js, mirror_battle.py
tests/                  validate.js, autoplay.py, balance.py, tests des menus
docs/                   format des batailles, chaîne d'agents, consignes Midjourney, relectures, équilibrage
```

## Ajouter une bataille

1. Écrire `data/battles/<id>.js` au format décrit dans `docs/Format_des_batailles.md`, en suivant les cinq rôles de `docs/Chaine_agents/` (troupes, histoire, carte, objectifs, visuels).
2. `node tools/calibrate_budget.js <id>` puis `node tests/validate.js <id>`.
3. Ajouter l'identifiant à sa place chronologique dans `data/civs.js`, puis `python3 tools/build.py`.
4. `python3 tests/autoplay.py <id>` et `python3 tests/balance.py <id>` (serveur sur le port 8772).

## Visuels

Les visuels réalistes des troupes sont générés avec Midjourney. Les consignes sont dans `docs/Consignes_Midjourney_nouvelles_troupes.md` et `docs/Fiches_MJ_vague2_*.md`. Une troupe sans visuel utilise une figurine 3D proche.
