# Équilibrage des batailles

Banc d'essai : `tests/balance.py` (serveur `python3 -m http.server 8772` dans le dossier du jeu).
Chaque bataille est jouée avec l'armée historique, trois politiques simples du joueur et trois graines
(Math.random remplacé par un générateur à graine ; graines 2 et 3 : unités décalées de 15 au plus et attente
tirée entre 45 et 75 s). Une partie complète prend moins d'une seconde, sans rendu ni capture.

- **naïve** : formation suggérée, signal « Avancer » dès le début, plus aucun ordre ;
- **historique** : `formations.historique` si elle existe, attente de 60 s, signal « Avancer », puis l'infanterie de front
  marche sur l'ennemi visible le plus proche et la cavalerie est lancée sur l'aile ennemie la plus proche de son côté ;
- **défensive** : formation suggérée, aucun ordre, riposte au contact seulement.

Commandes utiles : `python3 tests/balance.py zama pydna --seeds 1,2,3,4,5 --pol historique --trace`
(`--trace` affiche la chronologie des déroutes, `--json` enregistre les résultats).

## Résultats avant et après (graines 1, 2, 3)

V = victoire, D = défaite, N = temps écoulé (indécis). Durée en temps de jeu.

| bataille | politique | avant | après |
|---|---|---|---|
| zama | naive | V 7:05 V 2:30 V 7:02 | D 8:35 D 8:15 D 7:46 |
|  | historique | V 2:21 V 2:18 V 2:18 | V 5:08 V 3:32 D 5:09 |
|  | defensive | D 6:43 D 7:18 D 6:55 | D 5:21 D 6:02 D 6:14 |
| cynoscephales | naive | D 6:21 D 6:03 D 6:44 | D 6:21 D 6:03 D 6:44 |
|  | historique | V 5:41 V 5:41 V 7:39 | V 5:41 V 5:41 V 7:39 |
|  | defensive | D 6:59 D 6:00 D 6:28 | D 6:59 D 6:00 D 6:28 |
| pydna | naive | D 4:39 D 7:13 D 5:57 | D 7:48 D 4:12 D 6:34 |
|  | historique | D 5:35 D 3:54 D 8:14 | V 3:45 D 4:15 D 5:14 |
|  | defensive | D 4:54 D 4:38 D 4:58 | D 5:16 D 5:32 D 5:38 |
| marathon | naive | D 4:06 V 3:20 V 6:06 | D 4:06 V 6:07 V 6:56 |
|  | historique | V 2:50 V 2:44 V 2:39 | V 3:08 V 4:24 V 2:51 |
|  | defensive | D 4:11 V 5:14 D 3:18 | D 4:11 V 5:38 D 3:18 |
| leuctres | naive | D 3:06 D 3:17 D 2:21 | D 3:26 D 7:13 D 3:01 |
|  | historique | D 3:00 D 3:10 D 4:01 | D 8:27 V 9:18 V 9:10 |
|  | defensive | D 3:18 D 3:16 D 3:06 | D 5:49 D 7:21 D 7:54 |
| gaugameles | naive | V 1:38 V 1:48 V 1:16 | D 3:10 D 3:32 D 3:29 |
|  | historique | V 1:42 V 1:40 V 1:34 | V 2:50 V 2:53 V 2:36 |
|  | defensive | V 2:27 V 2:42 V 2:22 | V 4:22 V 5:03 V 5:47 |
| allia | naive | N 10:00 N 10:00 N 10:00 | V 6:34 V 6:39 V 6:07 |
|  | historique | V 2:11 V 2:10 V 2:20 | V 2:44 V 2:36 V 2:47 |
|  | defensive | N 10:00 N 10:00 N 10:00 | D 7:49 V 7:49 V 7:50 |
| gergovie | naive | D 4:20 D 4:01 D 4:23 | D 4:31 D 6:19 D 7:59 |
|  | historique | D 3:07 D 3:22 D 2:35 | V 5:23 D 6:07 D 4:59 |
|  | defensive | D 2:45 D 2:27 D 2:38 | D 5:10 D 5:23 D 5:06 |
| telamon | naive | D 5:24 D 4:53 D 4:50 | D 4:40 D 3:35 D 5:08 |
|  | historique | V 4:00 V 3:32 V 5:15 | D 3:18 V 6:41 D 6:05 |
|  | defensive | D 4:47 D 5:27 D 5:04 | D 4:42 D 4:40 D 4:20 |
| elephants | naive | D 3:24 D 3:32 D 3:25 | D 3:24 D 3:29 D 3:25 |
|  | historique | V 2:42 V 2:38 V 2:37 | V 3:00 D 3:07 D 2:56 |
|  | defensive | D 4:19 D 4:18 D 4:14 | D 4:19 D 4:18 D 4:14 |
| watling | naive | D 6:29 N 10:00 D 6:59 | D 6:34 N 10:00 D 6:57 |
|  | historique | V 2:52 V 3:49 D 4:09 | V 3:33 V 4:58 D 4:03 |
|  | defensive | D 8:51 D 8:36 D 9:08 | D 7:44 D 8:09 D 8:27 |
| mons_graupius | naive | V 1:35 V 1:47 V 1:32 | D 7:25 D 7:40 D 7:37 |
|  | historique | V 2:24 V 3:06 V 2:49 | D 4:04 V 4:23 D 5:07 |
|  | defensive | D 4:19 D 4:02 D 4:38 | D 4:07 D 3:47 D 4:13 |

Objectifs vérifiés après réglage :
- aucune victoire naïve avant 3:00 (avant : Gaugamèles 1:16 à 1:48, Mons Graupius 1:32 à 1:47, Zama 2:30) ;
- aucune défaite avant 2:56 (avant : Leuctres 2:21, Gergovie 2:27) ;
- victoires historiques : la politique « historique » gagne au moins une partie sur trois partout
  (Pydna, Leuctres et Gergovie : 0 sur 3 avant) ;
- défaites historiques : la victoire reste possible mais minoritaire (Télamon 1/3, éléphants 1/3, Watling 2/3,
  Mons Graupius 1/3 ; avant : 3/3 partout sauf Watling 2/3), et demande en général 45 à 60 % de pertes ennemies ;
- une seule aile au plus reste hors combat dans une partie gagnée (Pydna : la cavalerie de Persée, 5 % de l'armée,
  qui s'est enfuie sans combattre dans l'histoire ; Marathon : la cavalerie perse, 2 %).

## Réglages modifiés

Seuls les fichiers `data/battles/*.js` ont changé. Cynoscéphales n'a pas été touchée.

| bataille | réglages |
|---|---|
| Zama | réserve d'Hannibal `advanceAt` 300 → 200 ; `enemyBreak` 0,33 → 0,25 (il faut aussi battre les vétérans d'Italie) |
| Pydna | phalange `advanceAt` 50 → 90 ; deux blocs abaissés (vétéran → régulier, élite → vétéran) ; `enemyBreak` 0,33 → 0,40 |
| Marathon | `enemyBreak` 0,33 → 0,28 |
| Leuctres | centre allié `advanceAt` 0 → 240 (defend), gauche alliée `advanceAt` 0 → 360 (hold) ; 3e bataillon spartiate élite → vétéran (périèques) ; un hoplite allié régulier → recrue ; `enemyBreak` 0,45 → 0,40 |
| Gaugamèles | centre perse `advanceAt` 0 → 120 (defend) ; deux kardakes de ligne recrue → régulier ; réserve `arriveAt` 150 → 60, `formAt` 130, `advanceAt` 140 ; `enemyBreak` 0,45 → 0,30 |
| L'Allia | gauche `advanceAt` 240, réserve `advanceAt` 300 (elles ne bougeaient jamais) ; 2 unités légères recrue → régulier ; `enemyBreak` 0,45 → 0,33 |
| Gergovie | assaut : 5 légions vétérans → 4 régulières, dont 2 placées en retrait (y 330) pour arriver par petits groupes, `advanceAt` 15 → 40 ; César et la Xe `advanceAt` 240 (hold) ; diversion : légion régulier → recrue, un escadron germain vétéran → régulier |
| Télamon | hastati et principes de Papus régulier → vétéran ; armée d'Atilius + 1 hastati et + 1 triarii (une armée consulaire complète) ; `enemyBreak` 0,33 → 0,25 |
| Éléphants | les deux phalanges régulier → vétéran ; `enemyBreak` 0,33 → 0,28 |
| Watling Street | auxiliaires ouest et est `advanceAt` 300 (ils ne bougeaient jamais), régulier → vétéran ; 5e légion régulier → vétéran ; `enemyBreak` 0,33 → 0,25 |
| Mons Graupius | cavalerie de réserve `advanceAt` 170, légions `advanceAt` 260 (hold) ; `enemyBreak` 0,5 → 0,35 |

Textes mis à jour parce qu'ils citaient un chiffre changé : l'encadré « Victoire » de Zama, Pydna, Marathon, Leuctres,
Gaugamèles, l'Allia, Télamon, éléphants, Watling Street et Mons Graupius (seuil et, pour Mons Graupius, la phrase sur
les légions) ; les fiches ennemies « Légionnaires » de Gergovie (8 → 7 unités), « Hastati » (3 → 4) et « Triarii »
(1 → 2) de Télamon ; une unité de l'assaut retirée de la scène d'intro de Gergovie et deux autres déplacées comme sur
le terrain. Trois messages de mise en mouvement ajoutés, faute de nom d'aile lisible par défaut : réserve et légions
de Mons Graupius, César à Gergovie.

## Remarques pour la suite

- Dans le moteur, `behavior:'defend'` ou `'hold'` avec `advanceAt:0` veut dire « avance tout de suite » : c'était le cas
  du centre de Gaugamèles et des alliés de Leuctres, sans doute pas voulu. Pour une aile qui reste en place, ne pas
  mettre d'`advanceAt`, ou une valeur tardive.
- Une aile qui ne combat jamais garde ses hommes dans le décompte : le seuil `enemyBreak` est alors presque inatteignable,
  ou bien atteint dès que le reste s'effondre. Mieux vaut lui donner un `advanceAt`.
- Les déroutes en chaîne (−7 de moral aux voisins) font tomber vite les armées de recrues : un seuil bas (0,25 à 0,30)
  ou des unités régulières évitent les victoires en deux minutes.
- Limites du moteur qui pèsent sur l'équilibre : une colonne profonde (Leuctres) ne pousse pas plus fort qu'une unité
  seule ; un mur de pierres (Gergovie) ralentit mais ne désorganise que la phalange. Ces deux batailles restent
  serrées (victoire de la politique historique vers 5:00 à 9:00).
- L'Allia, Gaugamèles et Marathon se gagnent encore en 2:40 à 3:00 avec la politique historique : c'est conforme aux
  sources (déroutes rapides), mais on peut baisser encore `enemyBreak` si on veut des parties plus longues.

## Deuxième vague

Douze batailles des nouvelles campagnes (grecs, gaulois, celtes), jouées avec l'armée historique, les trois politiques et
huit graines (1 à 8). Notation : victoires/défaites/temps écoulé sur 8, puis la victoire la plus rapide et la défaite la
plus rapide. Seuls `data/battles/<id>.js` ont changé.

| bataille | issue réelle | politique | avant | après |
|---|---|---|---|---|
| Thermopyles (480) | défaite | historique | 1V/7D, V 7:15 | 2V/6D, V 5:38 |
|  |  | naïve | 0V, D 4:11 | inchangé |
| Platées | victoire | historique | 6V/2D, V 3:46 | inchangé |
| Chéronée | victoire | historique | 7V/1D, V 3:19 | inchangé |
| Hydaspe | victoire | historique | 6V/2D, V 4:06 | inchangé (défensive : D 2:46 au plus tôt) |
| Sentinum | défaite | historique | 3V/5D, V 2:17 (les 3 avant 3:00, réserve et Campaniens jamais engagés) | 3V/5D, V 2:43 (1 avant 3:00) |
|  |  | naïve | 1V/7D, V 7:03 | 0V/8D, D 7:04 |
| Le Sabis | défaite | historique | 3V/5D, V 4:27 | inchangé |
| Aduatuca | victoire | historique | 7V/1D, V 2:20 (4 avant 3:00) | 7V/1D, V 2:42 (1 avant 3:00) |
| Alésia | défaite | historique | 2V/6D, V 4:53 | inchangé |
| Thermopyles (279) | défaite | historique | 3V/5D, V 4:44 (sentier et cavalerie jamais engagés) | 3V/5D, V 5:47 |
|  |  | naïve | 0V/4D/4N, D 2:01 | inchangé |
| Ségéda | victoire | historique | 6V/2D, V 1:58 (2 avant 3:00) | 3V/5D, V 2:15 (1 avant 3:00) |
|  |  | naïve | 0V/8D, D 1:59 | 0V/8D, D 2:00 |
| La Medway | défaite | historique | 3V/5D, V 4:08 | inchangé |
|  |  | naïve | 0V/8D, D 1:25 | inchangé (voir plus bas) |
| Caer Caradoc | défaite | historique | 2V/6D, V 2:34 (les 2 avant 3:00), D 2:25 | 3V/5D, V 3:53, D 3:19 |
|  |  | naïve | 0V/8D, D 1:45 | 0V/8D, D 1:47 (une graine, les autres après 2:00) |

Réglages modifiés :

| bataille | réglages |
|---|---|
| Thermopyles (480) | `enemyBreak` 0,15 → 0,18 |
| Sentinum | réserve de Fabius `advanceAt` 200 → 100 ; cavalerie campanienne `advanceAt` 300 → 140 ; `enemyBreak` 0,28 → 0,22 |
| Aduatuca | `enemyBreak` 0,20 → 0,15 |
| Thermopyles (279) | Phocéens du sentier `advanceAt` 300 (ils ne bougeaient jamais) ; cavalerie de réserve `advanceAt` 240 ; `enemyBreak` 0,35 → 0,30 |
| Ségéda | tête de colonne `advanceAt` 50 → 65 ; `enemyBreak` 0,25 → 0,22 |
| Caer Caradoc | légions en deux vagues : 3 unités à `advanceAt` 50, 2 unités (nouvelle aile `reserve`, toutes deux vétérans, placées en retrait vers y 170) à `advanceAt` 110 ; auxiliaires et archers `advanceAt` 20 → 30 ; `enemyBreak` 0,30 → 0,22 |
| Platées, Chéronée, Hydaspe, Sabis, Alésia, Medway | aucun changement |

Textes mis à jour parce qu'ils citaient un seuil changé : encadré « Victoire » des Thermopyles (480 et 279), de Sentinum,
d'Aduatuca, de Ségéda et de Caer Caradoc. À Caer Caradoc : fiche « Légionnaires » complétée (deux unités en retrait),
message et renseignement de la nouvelle aile, deux légions déplacées dans la scène d'introduction comme sur le terrain.
Aux Thermopyles (279) : messages de mise en mouvement des Phocéens et de la cavalerie.

Remarques :
- La Medway et Caer Caradoc gardent des défaites naïves avant 2:00. Dans les deux cas, la politique naïve fait l'erreur
  grossière que la bataille punit : jeter toute l'armée, chars en tête, dans la rivière contre les Bataves et les légions
  (Medway), ou quitter le mur et descendre la colline (Caer Caradoc). La politique défensive tient jusqu'à 5:00 et 4:00.
  Les essais pour retarder ces défaites (Bataves plus loin ou plus tard, centre romain reculé, auxiliaires plus lents)
  faisaient tomber la politique historique à 0 victoire sur 8.
- Caer Caradoc est très sensible à l'horaire des auxiliaires : `advanceAt` 30 donne 3 victoires sur 8, 38 ou 45 n'en
  donne plus aucune.
- Alésia garde `enemyBreak` 0,45 : la ligne intérieure (aile `interieur`) combat dans 7 parties historiques sur 8,
  elle n'est donc pas une réserve passive.


## Batailles romaines, République et Empire

Même banc (`tests/balance.py`, serveur sur un autre port via `GAME_URL`), graines 1 à 4, armée historique.
Pour les défaites historiques et les batailles instables, 8 graines ont aussi été jouées avec la politique historique.
Une politique d'essai « tenir » (comme la défensive, mais toutes les unités en posture « tenir ») a servi pour
Watling Street et Mons Graupius, dans une copie du banc hors du dépôt. Zama, Cynoscéphales et Pydna n'ont pas été touchées.

| bataille | politique | avant | après |
|---|---|---|---|
| heraclee | naive | D 5:32 D 5:38 D 5:16 D 5:04 | D 5:32 D 5:38 D 5:16 D 5:04 |
|  | historique | V 4:43 D 4:49 D 5:24 V 4:24 | V 4:43 D 4:49 D 5:24 V 4:24 |
|  | defensive | D 5:51 D 5:38 D 5:53 D 5:22 | D 5:51 D 5:38 D 5:53 D 5:22 |
| cannes | naive | D 4:51 D 6:10 D 4:17 D 4:39 | D 4:51 D 6:10 D 4:17 D 4:39 |
|  | historique | V 5:14 D 3:51 D 4:02 D 4:24 | V 5:14 D 3:51 D 4:02 D 4:24 |
|  | defensive | D 4:56 D 3:38 D 4:45 D 4:31 | D 4:56 D 3:38 D 4:45 D 4:31 |
| magnesie | naive | D 4:38 V 3:11 D 5:04 D 4:46 | D 4:38 V 3:11 D 5:04 D 4:46 |
|  | historique | D 4:20 V 3:34 V 2:46 D 3:50 | D 4:20 V 3:34 V 2:46 D 3:50 |
|  | defensive | D 4:37 D 5:18 D 6:36 D 4:36 | D 4:37 D 5:18 D 6:36 D 4:36 |
| aquae_sextiae | naive | D 3:14 D 5:55 D 2:46 D 6:15 | D 4:59 D 4:33 D 6:55 D 4:45 |
|  | historique | V 2:43 V 2:35 V 2:31 V 2:48 | V 4:02 V 3:21 V 3:18 V 3:50 |
|  | defensive | D 4:53 D 3:23 D 4:47 D 4:54 | D 4:36 D 4:45 D 4:49 D 5:30 |
| pharsale | naive | D 6:57 V 7:25 D 3:19 D 4:03 | D 6:57 V 7:25 D 3:19 D 4:03 |
|  | historique | V 4:10 D 5:52 V 4:09 V 4:12 | V 4:10 D 5:52 V 4:09 V 4:12 |
|  | defensive | D 8:35 D 8:24 D 8:26 D 8:36 | D 8:35 D 8:24 D 8:26 D 8:36 |
| teutobourg | naive | D 3:32 D 3:52 D 3:34 D 4:17 | D 2:46 D 4:39 D 2:53 D 3:17 |
|  | historique | V 4:49 V 5:17 V 4:57 V 3:40 | D 5:43 V 5:59 V 5:27 D 4:13 |
|  | defensive | D 3:28 D 3:18 D 5:45 V 3:41 | D 3:12 D 3:10 D 3:22 D 4:50 |
| idistaviso | naive | D 5:42 D 5:19 D 5:44 D 5:14 | D 5:42 D 5:19 D 5:44 D 5:14 |
|  | historique | V 3:38 V 3:48 V 4:02 V 3:35 | V 3:38 V 3:48 V 4:02 V 3:35 |
|  | defensive | V 4:38 D 5:44 D 5:26 D 5:23 | V 4:38 D 5:44 D 5:26 D 5:23 |
| watling_rome | naive | V 1:35 D 2:11 V 1:31 D 2:13 | V 3:56 D 5:10 V 4:08 D 8:04 |
|  | historique | V 2:00 V 1:47 V 2:06 D 2:27 | V 2:53 V 3:17 V 3:05 V 3:11 |
|  | defensive | V 2:59 D 3:13 D 3:08 D 2:53 | D 6:18 V 5:07 D 7:33 D 5:59 |
| mons_graupius_rome | naive | D 4:52 D 4:50 D 4:56 D 4:23 | D 4:45 D 4:15 D 4:20 D 4:07 |
|  | historique | V 2:42 V 2:19 V 2:48 V 2:30 | V 3:24 V 2:58 V 3:13 V 3:14 |
|  | defensive | D 5:55 D 5:36 D 6:23 D 6:55 | D 5:29 D 5:27 D 5:20 D 6:01 |
| tapae | naive | D 3:57 D 6:16 D 8:37 V 7:24 | D 3:51 D 5:36 D 5:20 D 5:47 |
|  | historique | V 2:49 V 2:37 V 2:48 V 2:53 | V 3:20 V 3:17 V 4:12 V 3:31 |
|  | defensive | D 8:03 D 5:53 D 5:41 V 7:45 | D 5:27 D 5:15 D 5:00 D 5:45 |
| pont_milvius | naive | V 9:24 N 10:00 V 5:32 D 5:06 | D 9:02 D 6:15 V 5:42 D 5:06 |
|  | historique | V 7:41 V 7:05 V 3:36 V 3:31 | V 8:06 D 7:06 V 4:01 V 4:08 |
|  | defensive | V 7:52 D 7:53 D 9:03 N 10:00 | N 10:00 D 7:17 D 7:31 D 8:46 |
| strasbourg | naive | D 5:09 D 3:36 D 3:31 D 3:52 | D 5:01 D 3:36 D 3:31 D 3:23 |
|  | historique | V 2:58 V 5:34 V 2:57 V 3:03 | V 6:59 D 5:19 V 3:43 V 3:56 |
|  | defensive | D 4:09 D 4:02 D 3:57 D 4:39 | D 3:48 D 4:01 D 3:45 D 4:27 |
| andrinople | naive | D 3:24 D 4:34 V 4:06 D 3:51 | D 3:24 D 4:34 V 4:06 D 3:51 |
|  | historique | D 3:21 D 3:30 V 3:29 V 3:32 | D 3:21 D 3:30 V 3:29 V 3:32 |
|  | defensive | D 4:59 D 5:10 D 4:51 D 5:43 | D 4:59 D 5:10 D 4:51 D 5:43 |
| champs_catalauniques | naive | D 4:44 D 4:36 D 5:38 D 4:23 | D 4:29 D 4:41 D 4:16 D 5:27 |
|  | historique | D 3:17 D 2:56 V 3:59 D 3:09 | D 7:47 D 4:08 V 3:40 V 3:38 |
|  | defensive | D 2:58 D 3:34 D 3:55 D 5:16 | D 2:58 D 3:27 D 3:41 D 3:14 |

Bilan après réglage (4 graines) :
- aucune victoire naïve avant 3:00 (la plus rapide : Magnésie 3:11 ; avant : Watling Street 1:31 et 1:35) ;
- aucune défaite avant 2:00 (la plus rapide : Teutobourg 2:46, politique naïve) ;
- la politique historique gagne en moins de 3:00 au plus une fois sur quatre (Magnésie 2:46, Watling 2:53, Mons Graupius 2:58) ;
  avant : Aquae Sextiae, Tapae, Mons Graupius toujours, Watling Street 3 fois ;
- victoires historiques : la politique historique gagne entre 2 et 4 parties sur 4. Aquae Sextiae, Idistaviso, Watling Street,
  Mons Graupius et Tapae restent gagnées à chaque fois, mais il faut maintenant battre la seconde vague ou la réserve ;
- défaites historiques, sur 8 graines : Héraclée 2/8, Cannes 1/8, Teutobourg 3/8 (avant 4/4), Andrinople 4/8 ;
- Strasbourg : l'embuscade alamane combat dans toutes les parties (avant : 1 sur 4) ; Champs Catalauniques : plus de
  victoire naïve en 1:43 ou 2:07 (graine 6), la politique historique gagne 4 parties sur 8 ;
- Watling Street : pertes romaines de la politique historique 18 à 23 % (avant 31 à 51 %) ; en posture « tenir », la ligne
  gagne les 4 parties avec 23 à 39 % de pertes (avant : 3 défaites sur 4). Les 400 morts de Tacite restent hors de portée du moteur.

### Réglages modifiés

| bataille | réglages |
|---|---|
| Aquae Sextiae | seconde vague `advanceAt` 60 → 160 (elle arrive quand la première a été repoussée) |
| Teutobourg | bande de l'ouest `advanceAt` 240 → 150 ; deux bandes du talus régulier → vétéran ; `enemyBreak` 0,33 → 0,25 |
| Watling Street (romain) | masse bretonne resserrée sur l'entrée du défilé (x 550 à 1050) ; les 4 bandes du fond forment une seconde vague (aile `arriere`, y 110, régulier, `advanceAt` 140) ; première ligne en recrues sauf le centre ; chars et cavaliers régulier → recrue, cavaliers ramenés de x 300/1300 à 420/1180 ; `enemyBreak` 0,50 → 0,25 |
| Mons Graupius (romain) | sommet `advanceAt` 150 → 130, gradins 170 → 140 ; `enemyBreak` 0,40 → 0,20 |
| Tapae | deux troupes de falx et deux de guerriers daces de seconde ligne régulier → vétéran ; Daces des bois de l'ouest `advanceAt` 320 → 200 ; `enemyBreak` 0,33 → 0,20 |
| Pont Milvius | garde prétorienne `advanceAt` 420 → 300 ; `enemyBreak` 0,33 → 0,25 |
| Strasbourg | embuscade `advanceAt` 200 → 110 ; `enemyBreak` 0,33 → 0,25 |
| Champs Catalauniques | une réserve (aile `reserve`, `advanceAt` 150) : une bande de Gépides et une d'Ostrogoths de plus (16 → 18 unités) |

Héraclée, Cannes, Magnésie, Pharsale, Idistaviso et Andrinople remplissaient déjà les objectifs : pas de changement.
À Magnésie, les chars à faux ne touchent jamais la ligne : ils sont mis en fuite par les tirs avant le contact, comme dans Tite-Live.

Textes mis à jour parce qu'ils citaient un seuil changé : encadré « Victoire » de Teutobourg, Watling Street (romain),
Mons Graupius (romain), Tapae, Pont Milvius et Strasbourg ; fiches « Ostrogoths » et « Gépides » des Champs Catalauniques
(3 → 4 unités, ~9 600 h.).

Remarques :
- Dans ce moteur, tenir une ligne immobile coûte plus cher qu'attaquer : l'unité au contact de deux ou trois ennemis perd
  vite son moral, sans bonus de charge ni pilum. Des pertes vraiment faibles en défensive demanderaient un bonus de terrain
  (défilé, flancs couverts) dans le moteur.
- Les déroutes en chaîne des armées de recrues (Bretons, Teutons) rendent les victoires très rapides : une seconde vague
  éloignée avec un `advanceAt` tardif allonge mieux la bataille qu'un seuil plus bas.

## Troisième passe : Empire

Après la nouvelle fin de partie (rupture après 15 s sous le seuil, 0,30 par défaut), les missions (`bonusBreak` 0,15)
et les protections (`shield`, `armor`). Même banc (`tests/balance.py`, `GAME_URL` sur le port 8792), armée historique.
Avant = fichiers de la deuxième passe, graines 1 à 4 ; après = graines 1 à 4, plus 8 graines pour la politique historique
et pour les missions. Notation : victoires (V), missions accomplies (M), défaites (D), puis la plus rapide de chaque issue.

| bataille | politique | avant | après |
|---|---|---|---|
| Pharsale | naïve | 1V/3D, V 7:39, D 3:04 | 0V/4D, D 3:03 |
|  | historique | 4V/0D, V 4:36 | 3V/1D ; sur 8 : 7V/1D, V 4:28 |
|  | défensive | 0V/4D, D 8:38 | 0V/4D, D 8:35 |
| Teutobourg (mission) | percée | 4M sur 4, M 2:29 | 4M/4D sur 8, M 2:27 |
|  | repli3 | 0M/4D | 6M/2D sur 8, M 3:15 |
|  | historique (bonus) | 1V/3D | 2V/6D sur 8, V 6:31 |
|  | naïve, défensive, sortie | 0 réussite | 0 réussite sur 8, D 2:47 au plus tôt |
| Idistaviso | naïve | 0V/4D, D 7:01 | 0V/4D, D 5:08 |
|  | historique | 4V/0D, V 3:52 | 4V/0D ; sur 8 : 8V, V 3:19 à 4:44 |
| Watling Street (romain) | naïve | 4V/0D, V 4:18 | 3V/1D, V 3:59 |
|  | historique | 4V/0D, V 3:12 | 4V/0D ; sur 8 : 8V, V 3:15 |
|  | défensive | 1V/3D | 1V/3D, D 5:39 |
| Mons Graupius (romain) | naïve | 0V/4D, D 4:25 | 0V/4D, D 4:18 |
|  | historique | 4V/0D, V 3:17 | 4V/0D ; sur 8 : 8V, V 3:03 |
| Tapae | naïve | 0V/4D, D 5:03 | 0V/4D, D 3:57 |
|  | historique | 4V/0D, V 3:39 | 4V/0D ; sur 8 : 7V/1D, V 3:48 |
| Pont Milvius | naïve | 0V/4D, D 5:30 | 1V/3D, V 6:45 |
|  | historique | 3V/1D, V 3:44 | 3V/1D ; sur 8 : 6V/2D |
| Strasbourg | naïve | 0V/4D, D 3:12 | inchangé |
|  | historique | 2V/2D, V 4:19 | 2V/2D ; sur 8 : 4V/4D, V 3:54 |
| Andrinople (mission) | repli, repli2, repli3 | 4M, 2M, 3M sur 4 | 6M, 6M, 7M sur 8, M 3:59 au plus tôt |
|  | historique (bonus) | 1V/3D | 2V/6D sur 8, V 4:05 |
|  | naïve (bonus) | 1V/3D, V 7:10 | 1V/7D sur 8 |
|  | défensive, sortie | 0 réussite | 0 réussite sur 8 |
| Champs Catalauniques | naïve | 1V/3D, V 5:41 | 1V/3D, V 6:32, D 4:32 |
|  | historique | 4V/0D, V 3:38 | 2V/2D ; sur 8 : 5V/3D, V 3:36 |

Bilan :
- aucune victoire naïve avant 3:00 (la plus rapide : Watling Street 3:59) ; aucune défaite avant 2:00 (la plus rapide :
  Teutobourg 2:34 en percée, Champs Catalauniques 2:44 en naïve) ;
- la politique historique gagne au moins 4 parties sur 8 partout ; elle gagne encore 8 fois sur 8 à Idistaviso, Watling Street
  et Mons Graupius, trois victoires écrasantes dans les sources (Tacite : 400 morts romains à Watling Street, 360 à Mons Graupius).
  Elle y perd maintenant 20 à 40 % de ses hommes et doit battre la seconde vague ou les réserves ;
- aucune partie ne s'arrête avec une aile ennemie de plus de 2 % jamais engagée, sauf dans des défaites du joueur
  (Idistaviso, lisière 16 % ; Champs Catalauniques, réserve 19 %) ;
- missions : Teutobourg réussie avec une percée immédiate (4 sur 8) ou un repli après les pertes infligées (6 sur 8), jamais
  en ne faisant rien ; avant, la percée réussissait à chaque fois en 2:30 parce que la sortie n'était pas encore fermée.
  Andrinople inchangé. La victoire bonus reste à 2 sur 8 au plus avec la politique historique ;
- tir : sans les tireurs ennemis (essai hors dépôt, munitions à 0), les pertes de la politique historique baissent de 40 à 26 %
  à Pharsale, de 52 à 35 % à Strasbourg, et changent peu à Tapae et aux Champs Catalauniques. Le tir use, la mêlée décide.

### Réglages modifiés

Champ `victory` retiré des dix batailles (seuils communs 0,30 ; dans les deux batailles à missions, `bonusBreak` par défaut 0,15).

| bataille | réglages |
|---|---|
| Pharsale | seuil 0,40 → 0,30 ; centre : une légion recrue → régulier ; une légion de seconde ligne de chaque aile régulier → vétéran |
| Teutobourg | `victory` retiré (sans effet avec la mission) ; bande de l'ouest `arriveAt` 60 → 35, `formAt` 110 → 75 (la sortie se ferme avant la percée) |
| Idistaviso | seuil 0,35 → 0,30 ; deux bandes de la plaine régulier → vétéran, deux bandes recrue → régulier (plaine et lisière), une bande chérusque régulier → vétéran |
| Watling Street (romain) | seuil 0,25 → 0,30 ; deux bandes de la première ligne recrue → régulier ; seconde vague (4 bandes) régulier → vétéran |
| Mons Graupius (romain) | seuil 0,20 → 0,30 ; les cinq bandes de la plaine régulier → vétéran (sauf celle du centre), les deux des gradins régulier → vétéran, cavalerie régulier → vétéran |
| Tapae | seuil 0,20 → 0,30 ; porteurs de falx vétéran → élite ; deux bandes daces, les deux archers du centre et les deux bandes bures régulier → vétéran ; Daces de l'ouest `advanceAt` 200 → 150, Bures 130 → 100 |
| Pont Milvius, Strasbourg | seuil 0,25 → 0,30, rien d'autre |
| Champs Catalauniques | seuils 0,25 → 0,30 des deux côtés ; deux unités de nobles huns régulier → vétéran |
| Andrinople | aucun changement |

Textes mis à jour : encadré « Victoire » des huit batailles sans mission (« moins de 30 % de ses hommes en ordre pendant
15 secondes »). Autoplay sans erreur sur les dix batailles.

Remarques :
- Avancer les réserves (Mons Graupius : sommet 130 → 100, gradins 140 → 110 ; Watling Street : seconde vague 140 → 90) accélère
  la victoire au lieu de la retarder : la seconde vague tombe dans la déroute de la première. Ces essais ont été annulés.
- À Pharsale, l'intel « Beaucoup de recrues » reste juste pour le centre (une recrue, trois régulières, toutes légions de Syrie).


## Troisième passe : République et Grecs

Après les nouvelles règles de fin de partie (rupture après 15 s sous le seuil, 0,30 commun), les missions (`bonusBreak` 0,15
par défaut) et les protections contre le tir. Banc `tests/balance.py` (serveur sur le port 8791), armée historique, graines
1 à 4 dans le tableau ; 6 à 10 graines pour les réglages délicats. « Avant » : fichiers d'origine avec le moteur actuel.
V = victoire, D = défaite, N = temps écoulé, M = mission accomplie.

| bataille | politique | avant | après |
|---|---|---|---|
| zama | naive | V 7:49 D 8:29 D 5:25 V 6:14 | D 8:28 D 8:57 D 8:59 V 7:06 |
|  | historique | D 3:51 V 5:56 D 4:54 D 7:32 | V 4:55 V 3:28 D 4:57 V 4:46 |
|  | defensive | D 6:11 D 6:56 D 5:44 D 6:08 | D 5:52 D 6:21 D 6:30 D 6:06 |
| cynoscephales | naive | D 6:15 D 6:13 D 7:01 D 6:37 | D 6:15 D 6:13 D 7:01 D 6:37 |
|  | historique | V 8:15 V 5:40 V 7:00 D 6:10 | V 8:15 V 5:40 V 7:00 D 6:10 |
|  | defensive | D 6:22 D 5:10 D 6:41 D 6:16 | D 6:22 D 5:10 D 6:41 D 6:16 |
| magnesie | naive | D 5:36 V 2:43 D 4:20 V 4:35 | D 5:15 D 6:34 D 4:15 D 4:40 |
|  | historique | D 4:28 D 4:28 D 4:45 D 4:33 | V 4:37 D 4:27 V 4:33 D 4:18 |
|  | defensive | D 5:03 D 5:16 D 5:03 D 4:56 | D 4:40 D 4:43 D 4:59 D 4:43 |
| pydna | naive | D 8:32 D 6:54 D 6:22 D 5:25 | D 8:32 D 6:54 D 6:22 D 5:25 |
|  | historique | V 3:35 D 5:03 D 5:35 V 6:03 | V 5:33 D 5:03 D 5:35 V 6:03 |
|  | defensive | D 5:41 D 5:37 D 6:00 D 5:27 | D 5:41 D 5:37 D 6:00 D 5:27 |
| aquae_sextiae | naive | D 5:13 D 4:52 D 7:13 D 5:04 | D 5:13 D 4:52 D 7:13 D 5:04 |
|  | historique | V 5:18 V 4:05 V 3:36 V 4:17 | V 4:14 V 3:32 V 3:24 V 3:35 |
|  | defensive | D 4:32 D 4:35 D 5:01 D 5:09 | D 4:32 D 4:35 D 5:01 D 5:09 |
| marathon | naive | V 8:11 V 7:43 V 4:20 D 4:20 | D 4:42 D 4:35 D 4:04 D 4:24 |
|  | historique | V 3:20 V 3:41 V 3:15 V 3:16 | V 2:49 V 3:06 V 2:52 V 2:50 |
|  | defensive | D 6:58 V 6:11 V 5:19 V 4:28 | D 4:38 D 4:09 D 4:17 D 4:10 |
| platees | naive | D 4:43 D 4:15 D 4:53 D 4:31 | D 4:36 D 4:15 D 4:29 D 4:40 |
|  | historique | V 3:41 V 5:21 V 4:29 V 5:13 | V 5:23 V 5:52 V 5:02 V 6:16 |
|  | defensive | D 7:02 D 6:33 D 5:18 D 5:22 | D 7:36 D 6:33 D 5:18 D 5:25 |
| leuctres | naive | D 3:44 D 7:33 D 3:19 D 3:12 | D 4:39 D 7:33 D 3:19 D 3:14 |
|  | historique | V 8:14 D 9:03 D 7:44 D 7:23 | D 9:11 V 7:22 V 8:10 D 7:19 |
|  | defensive | D 6:07 D 6:41 D 8:28 D 6:22 | D 6:09 N 10:03 D 7:49 D 6:43 |
| cheronee | naive | D 4:17 D 4:09 D 6:50 D 3:17 | D 4:36 D 4:11 D 4:20 D 3:17 |
|  | historique | V 6:35 V 6:27 V 3:44 V 5:54 | V 7:29 D 7:33 D 7:04 D 6:52 |
|  | defensive | D 6:50 D 6:45 D 6:52 D 7:43 | D 6:42 D 6:37 D 6:40 D 7:38 |
| gaugameles | naive | D 4:28 D 4:29 D 5:38 D 4:05 | D 3:21 D 3:59 D 7:02 D 4:06 |
|  | historique | V 3:10 V 3:31 V 2:59 V 3:11 | V 5:35 V 3:37 V 4:04 V 4:16 |
|  | defensive | V 4:29 V 10:12 V 7:10 V 5:49 | D 8:56 D 8:40 D 7:20 D 8:40 |
| hydaspe | naive | D 8:07 D 4:23 D 5:20 D 8:27 | D 4:22 D 4:23 D 4:16 D 6:38 |
|  | historique | V 3:53 V 3:10 V 4:23 V 3:27 | V 3:53 V 3:02 V 3:40 V 3:15 |
|  | defensive | D 3:30 D 3:58 D 3:43 D 3:04 | D 3:30 D 3:52 D 3:11 D 3:04 |
| heraclee | naive | D 5:31 D 5:35 D 6:04 D 5:54 | D 5:31 D 5:35 D 6:04 D 5:54 |
|  | historique | M 4:44 M 4:37 M 6:35 M 4:50 | M 4:44 M 4:37 M 6:35 M 4:50 |
|  | defensive | D 6:20 D 5:57 D 5:34 D 5:28 | D 6:20 D 5:57 D 5:34 D 5:28 |
|  | repli | D 4:45 D 4:47 M 4:03 M 4:16 | D 4:45 D 4:47 M 4:03 M 4:16 |
|  | repli3 | M 3:52 M 3:48 M 3:56 M 4:06 | M 3:52 M 3:48 M 3:56 M 4:06 |
| cannes | naive | D 5:27 D 4:17 D 2:45 D 4:49 | D 5:27 D 4:17 D 2:45 D 4:49 |
|  | historique | D 4:48 D 4:34 D 6:41 D 5:04 | D 4:48 D 4:34 D 6:41 D 5:04 |
|  | defensive | D 3:40 D 3:48 D 3:39 D 3:40 | D 3:40 D 3:48 D 3:39 D 3:40 |
|  | repli | M 3:01 M 3:02 M 4:14 M 2:53 | M 3:01 M 3:02 M 4:14 M 2:53 |
|  | repli3 | M 2:45 M 2:52 M 2:32 M 2:53 | M 2:45 M 2:52 M 2:32 M 2:53 |
| thermopyles | naive | D 6:00 D 5:34 D 5:07 D 5:24 | D 5:50 D 5:30 D 5:05 D 5:28 |
|  | historique | V 7:30 V 8:56 V 7:26 V 7:15 | V 9:57 M 10:03 D 5:42 M 10:03 |
|  | defensive | D 7:37 D 6:59 D 7:15 D 8:11 | D 7:22 D 6:59 D 7:36 D 8:21 |
|  | repli | V 7:21 M 9:00 V 7:15 V 7:15 | M 9:00 M 9:00 D 5:42 M 9:00 |
|  | repli3 | D 6:17 D 6:49 D 6:30 D 7:31 | D 6:16 M 9:00 D 6:09 D 6:51 |

Bilan (4 graines, et 6 à 10 graines quand c'est précisé) :
- aucune victoire naïve avant 3:00 (avant : Magnésie 2:43) ; la plus rapide est Zama 7:06 ;
- aucune défaite avant 2:00 ; la plus rapide est Cannes 2:45 (naïve, encerclement) ;
- victoires historiques : la politique historique gagne entre 1 et 4 parties sur 4 : Magnésie 2/4 (3/6 ; avant 0/4), Leuctres
  2/4 (3/10 ; avant 1/4), Chéronée 1/4 (3/8), Pydna 2/4, Cynoscéphales 3/4, Zama 3/4 (5/6), Platées 4/4 (6/8) ; Aquae Sextiae,
  Marathon, Gaugamèles et Hydaspe restent gagnées à chaque fois, comme dans les sources (déroutes rapides) ;
- politique défensive : plus aucune victoire (avant : Marathon 3/4, Gaugamèles 4/4, les Perses venaient s'empaler sur les lances) ;
- missions : Héraclée (historique 4/4) et Cannes (repli 4/4) déjà conformes, victoire bonus jamais obtenue, rien de changé.
  Thermopyles : la victoire bonus tombait 4 fois sur 4 (avant 9:00), elle tombe maintenant 2 fois sur 8, la mission est
  accomplie 4 fois sur 8 (historique) et 5 fois sur 8 (repli) ; la politique défensive échoue toujours ;
- ailes jamais engagées dans une partie finie : chars de Magnésie (mis en fuite par le tir avant le contact, comme dans
  Tite-Live), éléphants de Zama (affolés par les vélites avant le contact), cavalerie de Persée à Pydna et cavalerie perse
  à Marathon (1 unité) ; plus de victoire à Zama avec la réserve d'Hannibal intacte (avant : 2:31 et 2:37).

Protections : aux Thermopyles, les pertes grecques restent entre 19 et 31 % dans les parties tenues jusqu'au bout, et les
défaites viennent de la prise à revers par Hydarnès (déroutes en chaîne), pas du tir. Les sparabara de Marathon et de Platées
ne gênent plus les hoplites à distance : la bataille se joue au choc.

### Réglages modifiés

| bataille | réglages |
|---|---|
| toutes sauf missions | champ `victory` retiré (seuils communs 0,30 / 0,30), sauf Zama ; encadré « Victoire » mis à jour (30 %, 15 secondes) |
| Zama | `victory:{enemyBreak:0.25}` gardé avec commentaire : la réserve d'Hannibal pèse 29 % de l'armée et devait combattre ; réserve `advanceAt` 200 → 150 ; 3 éléphants régulier → recrue (les jeunes éléphants mal dressés de Polybe) |
| Magnésie | phalange : vétéran → régulier, deux blocs régulier → recrue ; peltastes régulier → recrue (l'ancien seuil 0,45 laissait déjà 0 victoire sur 4) |
| Marathon | 6 sparabara des ailes recrue → régulier ; centre `advanceAt` 80 → 50 ; cavalerie `arriveAt` 240 → 100 |
| Platées | une unité de sparabara régulier → vétéran |
| Leuctres | Spartiates : 2e bataillon élite → vétéran, 3e vétéran → régulier (périèques) ; un hoplite allié du centre régulier → recrue |
| Chéronée | un hoplite du centre recrue → régulier, un hoplite athénien régulier → vétéran |
| Gaugamèles | cavalerie de Bessos (3 unités) et de Mazée (1) relevée d'un cran ; Immortels et mercenaires grecs vétéran → élite ; 3 kardakes recrue → régulier ; centre `advanceAt` 120 → 240 |
| Thermopyles | `bonusBreak` 0,04 ; les 4 unités d'Immortels (garde et sentier d'Anopée) vétéran → élite |
| Cynoscéphales, Pydna, Aquae Sextiae, Hydaspe | seuil seul (résultats inchangés ou presque) |
| Héraclée, Cannes | aucun changement |

Remarques :
- Leuctres reste fragile (3 victoires sur 10) : dans le banc, la colonne thébaine poursuit les Spartiates qui reculent en
  ordre jusqu'au bord nord de la carte et ne revient qu'après 4 minutes. Un joueur qui réoriente sa colonne fait mieux.
- Thermopyles : la victoire bonus suppose de mettre hors de combat 96 % de l'armée perse ; avec 0,10 ou 0,08, la politique
  historique la gagnait encore 5 à 6 fois sur 8. Passer la dernière vague (« fouet ») en régulier fait s'effondrer les Grecs
  vers 6:00 avec 20 % de pertes : à ne pas faire.
- Marathon, Gaugamèles, Hydaspe et Aquae Sextiae se gagnent toujours avec la politique historique (Marathon vers 2:50 avec
  10 à 16 % de pertes). Relever l'expérience perse à Marathon n'y change rien : la formation de Miltiade (ailes fortes) décide.

## Troisième passe : Gaulois et Celtes

Après la nouvelle fin de partie (rupture après 15 s sous le seuil, seuil commun 0,30), les missions (`bonusBreak` 0,15 par
défaut) et les protections contre le tir. Banc `tests/balance.py` et `tests/balance_missions.py` (serveur sur le port 8793),
armée historique. Avant : graines 1 à 4 ; après : graines 1 à 6. Politiques en plus de naïve, historique et défensive :
« zone » (ici : formation suggérée puis les ordres de la politique historique, faute d'objectif `hold`), repli, repli3,
sortie, et `holdexitN` / `histexitN` (tenir ou attaquer, puis toute l'armée vers la sortie à N s).

Notation : nombre de victoires (V), missions (M), défaites (D), temps écoulé (N) sur le nombre de parties, puis le plus tôt
de chaque issue.

| bataille | politique | avant | après |
|---|---|---|---|
| L'Allia | naïve | 4V/4 (V 5:53) | 4V 2N/6 (V 7:24) |
|  | historique | 4V/4 (V 2:31) | 6V/6 (V 2:40) |
|  | défensive | 2V 2D/4 | 6D/6 (D 8:10) |
| Aduatuca | naïve | 3D 1N/4 (D 4:22) | 4D 2N/6 (D 3:28) |
|  | historique | 3V 1D/4 (V 4:59) | 4V 2D/6 (V 4:59, D 4:54) |
| Gergovie | naïve | 4D/4 (D 5:21) | 6D/6 (D 5:09) |
|  | historique | 2V 2D/4 (V 6:06) | 3V 3D/6 (V 6:06, D 4:50) |
| Ségéda | naïve | 4D/4 (D 2:34) | 6D/6 (D 2:34) |
|  | historique | 4D/4 (D 3:49) | 3V 3D/6 (V 2:18, D 3:59) |
| Sentinum | naïve | 4M/4 (M 1:41) | 5M 1D/6 (M 2:21) |
|  | historique | 2M 2D/4, 0V | 3M 3D/6, 0V |
|  | défensive | 4D/4 | 6D/6 |
| Télamon | historique | 2V 2D/4 | 6D/6, 0V |
|  | zone | 4V/4 | 2V 4D/6 |
|  | repli3 | 4M/4 | 6M/6 (M 3:39) |
| Le Sabis | historique | 1V 3M/4 | 1V 5M/6 |
|  | repli3 | 4M/4 | 6M/6 (M 5:01) |
|  | défensive | 4D/4 | 6D/6 |
| Alésia | historique | 1V 3D/4 | 1V 5D/6 (8 graines : 1V) |
|  | zone | 3M 1D/4 | 4M 2D/6 (M 7:00) |
| Thermopyles (279) | historique | 1V 3D/4 (8 graines : 2V) | 1V 5D/6 (8 graines : 1V) |
|  | repli3 | 4M/4 | 6M/6 (M 6:00) |
|  | sortie | 4M/4 | 5M 1D/6 |
| Éléphants | historique | 2V 2D/4 (V 3:12) | 6D/6, 0V (8 graines : 0V) |
|  | repli3 | 4M/4 | 6M/6 (M 3:18) |
| La Medway | toutes les politiques du banc | 0M | 0M |
|  | holdexit240 | non mesuré | 6M/6 (M 5:02) |
| Caer Caradoc | historique | 2V 2D/4 | 1V 5D/6 (8 graines : 1V) |
|  | repli | 2V 2M/4 | 2M 4D/6 |
|  | holdexit200 | non mesuré | 6M/6 (M 4:06) |
| Watling Street | naïve | 3M 1D/4 (M 1:53) | 6D/6 (D 5:56) |
|  | historique | 2V 2M/4 | 5M 1D/6, 0V |
|  | repli3 | 4M/4 | 6M/6 (M 3:00) |
| Mons Graupius | historique | 4D/4 | 6D/6 |
|  | zone | 4V/4 | 1V 5D/6 |
|  | repli | 1V 2M 1D/4 | 1V 3M 2D/6 |
|  | histexit200 | non mesuré | 3M 3D/6 |

Bilan après réglage :
- batailles sans mission (Allia, Aduatuca, Gergovie, Ségéda) : aucune victoire naïve, et aucune avant 3:00 ; la politique
  historique gagne de 3 à 6 parties sur 6 ; aucune défaite avant 2:34 (Ségéda, politique naïve qui sort du fourré) ;
- missions : réussies au moins 2 fois sur 6 par une politique adaptée dans chaque bataille ; jamais par la politique
  défensive (ne rien faire) ; la victoire bonus de la politique historique est de 0 à 1 sur 6 partout (au plus 1 sur 8 sur
  8 graines à Alésia, aux Thermopyles et à Caer Caradoc) ; avec la formation suggérée (« zone »), au plus 2 sur 6 (Télamon) ;
- l'Allia reste gagnée à chaque fois par la politique historique (2:40 à 3:02) : la déroute romaine y est historique et la
  bataille ouvre la campagne. Les deux unités d'hoplites du centre passent de recrue à régulier, ce qui ralentit la
  politique naïve (deux parties sans issue) ;
- tir : sur deux parties historiques par bataille, les pertes du joueur subies hors mêlée (tir seul) vont de 0,4 % de
  l'armée (Watling Street) à 2,4 % (Alésia, Thermopyles) ; le tir harcèle mais ne décide plus une bataille. Les chars et la
  cavalerie galates sont mis en fuite par les éléphants vers 1:30, comme chez Lucien.

### Réglages modifiés

| bataille | réglages |
|---|---|
| L'Allia | `victory` retiré (0,33 → 0,30 par défaut) ; 2 unités d'hoplites du centre recrue → régulier |
| Aduatuca | `victory` gardé (0,15) avec un commentaire : la colonne encerclée se bat jusqu'au bout ; à 0,30 la politique historique gagne 4 fois sur 4 |
| Gergovie | `victory` gardé (0,40) avec un commentaire : César sonne la retraite ; à 0,30 la politique historique ne gagne plus |
| Ségéda | `victory` retiré (0,22 → 0,30) ; triarii du centre vétéran → régulier |
| Sentinum | mission `inflict` 40 % → 50 % (la naïve la remplissait dès 1:41) |
| Télamon | légion d'Atilius (2 hastati, principes, socii) régulier → vétéran ; socii de Papus régulier → vétéran ; `bonusBreak` 0,10 |
| Alésia | `victory` retiré (sans effet dans une bataille à missions) ; `bonusBreak` 0,10 |
| Thermopyles (279) | `bonusBreak` 0,10 |
| Éléphants | une des deux phalanges vétéran → élite |
| Caer Caradoc | les 3 légions de la première vague vétéran → élite ; `bonusBreak` 0,10 |
| Watling Street | les 5 unités de légionnaires vétéran → élite (la XIVe et la XXe) |
| Mons Graupius | les 3 légions vétéran → élite ; `bonusBreak` 0,10 |
| Le Sabis, La Medway | aucun changement |

Textes mis à jour : encadré « Victoire » de l'Allia, de Ségéda, d'Aduatuca et de Gergovie (seuil et « pendant 15 secondes ») ;
mission et encadré « Ta mission » de Sentinum (50 %). Validation (`node tests/validate.js`) sans erreur et `tests/autoplay.py`
sans erreur sur les 14 batailles.

Remarques :
- Au Sabis, les deux victoires bonus (graines 3 et 8 sur 8) viennent d'un effondrement complet des Romains (plus de 90 %
  hors de combat) : ni `bonusBreak` 0,10 ni des légions plus aguerries ne les empêchent. 2 sur 8 reste dans la limite d'une
  sur quatre, la bataille n'a donc pas été changée.
- À Sentinum, la mission dépend surtout de la mort de Decius : l'avance générale (naïve) l'obtient plus souvent que la
  politique historique, qui attaque l'ennemi le plus proche et laisse souvent Decius en retrait. C'est conforme au récit
  (l'aile de Decius se brise contre les Gaulois), mais un joueur prudent devra viser le consul.
- La Medway et Caer Caradoc gardent des défaites naïves avant 2:00 ou vers 2:05 (même cause qu'à la deuxième vague :
  l'armée quitte la rivière ou le mur). La bonne politique y est de tenir, puis de se replier : 6 missions sur 6 en
  partant vers 4:00 (Medway) ou 3:20 (Caer Caradoc). Partir trop tôt fait échouer la mission « tenir ».
- Mons Graupius est la mission la plus exigeante : il faut combattre avant de se replier (histexit200 3 sur 6, repli 3 sur 6) ;
  tenir sans combattre puis partir échoue presque toujours (holdexit200 0 sur 6, holdexit240 1 sur 6).
