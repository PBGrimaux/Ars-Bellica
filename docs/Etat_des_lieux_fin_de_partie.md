# État des lieux : fin de partie, objectifs, tir, effectifs

Mesures tirées d'une partie « naïve » par bataille (armée historique, formation suggérée, signal Avancer au départ), moteur au 30 décembre 2026.

## a. Comment une partie se termine aujourd'hui

Toutes les 0,1 s, `checkEnd()` compare la **force en ordre** de chaque camp à sa force de départ. Seules comptent les unités en mode `ok` ou `withdraw` (retraite en ordre), avec leurs hommes restants :

1. force ennemie < `enemyBreak` (0,33 par défaut, de 0,18 à 0,45 selon les batailles) : **victoire** ;
2. sinon, force du joueur < `playerBreak` (0,30) : **défaite** ;
3. sinon, temps écoulé (`duration`, 600 s par défaut) : résultat `time`, affiché « La nuit tombe » avec un badge d'avantage.

Il n'y a aucune autre condition : un général tué fait perdre 15 points de moral à son camp mais ne termine rien, et il n'existe pas de fin anticipée choisie par le joueur.

**Pourquoi la partie s'arrête « en plein milieu ».** Une unité en déroute sort de la force en ordre à l'instant où elle cède, alors qu'elle peut encore se rallier (après 8 s hors de danger, moral > 38). Un pic de déroutes simultanées suffit donc à franchir le seuil, même si des réserves n'ont pas combattu.

| bataille | fin | force en ordre restante | en déroute (ralliables) | jamais engagés |
|---|---|---|---|---|
| Gaugamèles (défaite) | 2:59 | 6 100 sur 30 600 (20 %) | 12 000 | 2 000 |
| Cynoscéphales (défaite) | 6:19 | 8 100 sur 29 300 (28 %) | 2 300 | 1 700 |
| Thermopyles (défaite) | 5:13 | 6 850 sur 23 100 (30 %) | 9 300 | 1 900 |
| Zama (victoire) | 7:49 | ennemi 6 200 sur 24 600 (25 %) | 0 | 300 |

À Gaugamèles, 40 % de l'armée du joueur est en fuite mais ralliable au moment de la défaite. Aux Thermopyles, l'ennemi garde 8 400 hommes jamais engagés et le joueur a encore 9 300 hommes en déroute ralliables. Autres causes : les seuils ont été abaissés bataille par bataille pour l'équilibrage (0,18 aux Thermopyles), ce qui rend la fin peu lisible ; et l'écran de fin s'ouvre 0,9 s après le seuil, sans phase de poursuite ni message « l'armée ennemie se débande ».

## b. Les objectifs aujourd'hui

Types : `win`, `losses` (pertes < max), `fast` (victoire avant un temps), `breakType` (unités d'un type ou d'un drapeau brisées), `killGeneral`, `general` (garder son chef), `hold` (aucune troupe ennemie en ordre dans une zone). Ils sont évalués en continu pour l'affichage, et définitivement à la fin. Règle commune : un objectif secondaire ne rapporte rien sans victoire. Dans une défaite historique (15 batailles), le joueur ne peut donc qu'échouer, même s'il a tenu aussi longtemps que Léonidas.

Ce qui manque : tenir jusqu'à une heure, se replier ou faire sortir des troupes, infliger un niveau de pertes, objectifs qui comptent sans victoire.

Déjà préparé pour les missions :
- `menus.js` (en place et testé) accepte le résultat `mission` : il débloque la suite comme une victoire, avec l'ordre win > mission > lose, le libellé « Mission accomplie » et la mention « batailles réussies ». La sauvegarde de `menus.js` avant cette modification est dans `tests/backup_menus_avant_missions.js`.
- Le correctif moteur est écrit mais **pas appliqué**, `index.html` est inchangé. Il se trouve dans `/home/claude/work/m1.py`. Il ajoute :
  - les objectifs `survive`, `escape` (zone ou bord, unités sauvées, ordre « Marcher vers la sortie ») et `inflict` ;
  - le drapeau `mission:true` et le résultat `mission` ;
  - le bouton « Terminer la bataille » ;
  - les écrans « Mission accomplie » et « Mission échouée », et l'encadré « Ta mission » au briefing.

  Il reste un point d'ancrage à corriger avant de l'appliquer. SCHEMA.md n'est pas encore modifié.

## c. Le tir à distance

Formule (`shoot`) : une volée toutes les `cd` secondes (±15 %), sur l'ennemi visible le plus proche à portée `r` (en unités de 3 m : 140 à 150 pour les arcs, soit 420 à 450 m), tant qu'il reste des munitions (`ammo`, 8 à 12 volées). Dégâts en hommes simulés :

dégâts = dmg × (0,4 + 0,6 × effectif relatif) × facteur d'expérience × (1,15 contre cavalerie) × (0,7 contre une phalange de face) / (1 + 0,04 × def)

Chaque volée retire aussi 1,2 point de moral, en plus du moral perdu avec les hommes (150 × part de l'effectif tuée).

Le tir ignore le relief, la formation (l'orbe ne protège pas), les obstacles, la distance et la fatigue. Il n'existe aucune notion d'armure ou de bouclier : seule la défense générale `def` compte, et faiblement (def 10 divise les dégâts par 1,4 seulement).

**Thermopyles.** L'ennemi aligne 27 unités de tir (15 sparabara, 7 Immortels, 5 archers), soit environ 260 volées. Les hoplites n'ont pas le drapeau `phalanx`, donc pas la réduction de face. Résultat mesuré : environ 35 % des pertes grecques viennent du tir, avant et pendant la mêlée, sans compter le moral grignoté volée après volée. Dans l'histoire, le grand bouclier rond, le casque et la cuirasse rendaient les flèches peu efficaces contre une phalange serrée dans un défilé.

Ce qui manque pour que les troupes soient plus ou moins efficaces selon l'adversaire :
- une protection contre les traits par troupe (bouclier, armure) ;
- un bonus de formation serrée ou de tortue contre le tir ;
- un tir réduit contre une cible au contact de ses propres troupes, et au-delà de la mi-portée ;
- une charge de cavalerie brisée par les lances de face (aujourd'hui seulement +30 % d'attaque et +60 % de défense pour `antiCav`) ;
- des éléphants que les tirailleurs peuvent affoler ;
- des tirailleurs plus efficaces contre l'infanterie lourde lente.

## d. Effectifs visibles pendant la bataille

Barre du haut :
- côté joueur : effectif en ordre / départ, pertes, en fuite, moral moyen, unités en mêlée, unités en déroute ;
- côté ennemi : seulement des qualificatifs (unités repérées, pertes infligées « faibles » à « très lourdes », moral des unités vues, unités brisées).

Le panneau Infos montre deux barres de force (la force ennemie y est exacte, ce qui contredit le principe de l'estimation). Rien ne montre l'**évolution** dans le temps, et rien n'indique la distance au seuil de rupture.

## e. Propositions, par priorité

| # | proposition | effort |
|---|---|---|
| 1 | Fin de partie lisible : défaite quand l'armée est en déroute générale (force en ordre sous le seuil **pendant 15 s** sans ralliement), ou quand elle a quitté le champ ; seuils ramenés à des valeurs communes et expliqués au briefing ; message de déroute générale puis 3 s de poursuite avant le bilan | 0,5 jour |
| 2 | Missions pour les 15 défaites historiques : appliquer le correctif prêt (survive, escape, inflict, mission), documenter le format dans SCHEMA.md, faire écrire les missions par l'agent des données | 0,5 jour |
| 3 | Protection contre les traits : champ `shield` (0 à 1) et `armor` (0 à 1) par troupe, dégâts du tir × (1 − 0,6 × shield de face) × (1 − 0,4 × armor) ; formation serrée ou tortue × 0,5 ; tir divisé par deux au-delà de la mi-portée ; renseigner hoplites, légionnaires, sparabara | 1 jour, plus passe sur les données |
| 4 | Indicateur d'effectifs : dans la barre du haut, deux barres (joueur exact, ennemi estimé) avec un trait au seuil de rupture, et une petite courbe des deux armées échantillonnée toutes les 5 s, reprise dans le bilan | 0,5 jour |
| 5 | Efficacité selon l'adversaire : table de bonus (lances contre charge de face, tirailleurs contre éléphants, cavalerie contre tireurs isolés) | 1 jour |
| 6 | Durée : à la fin du temps, bilan propre « La nuit tombe » avec missions évaluées, plutôt qu'un match nul sec | inclus en 2 |

État des tests : autoplay sans erreur sur Cynoscéphales, Thermopyles, Teutobourg et Gaugamèles ; `test_menus_real.py` sans échec.
