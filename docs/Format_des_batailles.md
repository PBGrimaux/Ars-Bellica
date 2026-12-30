# Format des données du jeu (contrat commun)

Le jeu est une page HTML unique (`index.html`) qui charge des fichiers de données JavaScript :

```
data/troops_base.js     troupes existantes (Cynoscéphales), extraites du moteur
data/troops_new.js      nouvelles troupes de toutes les civilisations
data/civs.js            civilisations jouables et leurs campagnes
data/geo.js             côtes simplifiées pour les cartes d'introduction
data/battles/<id>.js    une bataille par fichier
```

Chaque fichier enregistre ses données dans un registre global, sans rien d'autre :

```js
(window.GAMEDATA=window.GAMEDATA||{troops:{},civs:[],battles:{},geo:null});
GAMEDATA.troops.hoplites={...};        // troupes
GAMEDATA.battles.marathon={...};       // batailles
```

Règles d'écriture valables pour TOUS les textes (affichés au joueur) :
- français, ton sobre et naturel, tutoiement du joueur ("tu", "tes légions") ;
- jamais de tiret long ni de double tiret ("—", "–" en ponctuation, "--") ; utiliser virgules, deux-points, parenthèses ou phrases courtes ;
- apostrophes droites échappées dans les chaînes JS entre apostrophes (`'l\'armée'`) ou chaînes entre guillemets doubles ;
- exactitude historique : dates, noms, effectifs plausibles et sourcés dans la tradition (Hérodote, Polybe, Tite-Live, Plutarque, Arrien, César, Tacite, Diodore, Pausanias). Quand une donnée est incertaine, le dire ("environ", "selon Polybe").

## Repère de carte

- Carte de 1600 × 1000 unités, 1 unité = 3 m (4,8 km × 3 km). x vers l'est, y vers le sud.
- Le joueur est TOUJOURS au sud et fait face au nord (angle -π/2). L'ennemi est au nord par défaut.
- Angles en radians : nord = -Math.PI/2 (écrire `'N'`), sud = `'S'`, est = `'E'`, ouest = `'W'`, ou un nombre.
- Effectifs : 1 homme simulé = 10 hommes réels (SC=10). Une troupe de `men:200` représente 2 000 hommes.
- Budget : égal au prix de l'armée historique du joueur, arrondi à la centaine supérieure. Il est recalculé par `node tools/calibrate_budget.js <id>` : ne pas le régler à la main. 20 unités maximum.

## Troupe (`GAMEDATA.troops.<clé>`)

Même format que le moteur actuel. Champs :

| champ | sens |
|---|---|
| `n` | nom affiché ("Hoplites athéniens") ; `s` nom court optionnel |
| `l` | 1 à 2 lettres (étiquette) |
| `civ` | `rome`, `grecs`, `gaulois`, `celtes`, `macedoine`, `perses`, `carthage`, `sparte`, `seleucides`, `bretons`... (peuple d'origine) |
| `men` | hommes simulés (×10 en réel) : infanterie 120 à 400, cavalerie 40 à 90, éléphants 10 à 25, chars 15 à 40 |
| `w`,`d` | largeur et profondeur du bloc en unités de carte (avant ×1,25 appliqué par le moteur) : infanterie 44 à 74 × 12 à 28 |
| `sp` | vitesse (infanterie lourde 5 à 6,5, légère 9 à 10, cavalerie 17 à 20, chars 16 à 19) |
| `atk`,`def`,`mor` | attaque 3 à 12 (éléphants jusqu'à 28), défense 2 à 15, moral 45 à 95 |
| `cost` | coût (300 à 1 100) ; `max` nombre maximum recrutable |
| drapeaux | `skirm` tirailleur, `rng:{r,dmg,cd,ammo}` tir (javelots r≈95, arcs r≈140 à 160, frondes r≈130), `cav` cavalerie, `charge` bonus de charge (1,5 à 2,4), `fear` éléphants/chars qui effraient, `antiCav` lances contre cavalerie, `phalanx` phalange (fort de face, faible de flanc), `turn` vitesse de pivot (0,2 phalange, 0,7 éléphant), `general` général, `chariot` char de guerre (rendu cheval + caisse) |
| `fixed`,`fixedLab`,`noElite` | expérience imposée (ex. jeunes soldats) |
| `col` | couleur du bloc sur la carte (hex) |
| `desc` | description pour le joueur (1 à 2 phrases) |
| `fig` | figurine 3D existante réutilisée pour la carte de recrutement tant qu'il n'y a pas de visuel : `velites`, `hastati`, `principes`, `triarii`, `socii`, `equites`, `elephants`, `phalanx`, `peltasts`, `thraces`, `thessal`, `genR`, `genM` |
| `portrait` | nom du fichier visuel dans `portraits/` sans extension, seulement s'il existe déjà |
| `mj` | consigne Midjourney (anglais) pour générer le visuel réaliste plus tard (voir pipeline/visuels.md) |

Les généraux ont `general:1, cav:1, men:30, w:30, d:16, sp:15, mor:95` et un `n` au nom du personnage.

## Civilisation (`data/civs.js`)

```js
GAMEDATA.civs=[{id:'rome',n:'Rome',adj:'romain',period:'IIIe au Ier s. av. J.-C.',col:'#b8302a',
  desc:'...2 phrases...',campaign:['zama','cynoscephales','pydna']}, ...]
```
Ordre des campagnes : chronologique. Civilisations : `rome`, `grecs`, `gaulois`, `celtes`.

## Bataille (`data/battles/<id>.js`)

```js
GAMEDATA.battles.marathon={
 id:'marathon', civ:'grecs', order:1,                 // civilisation jouée, rang dans sa campagne
 name:'Marathon', subtitle:'Première guerre médique', date:'490 av. J.-C.', year:-490,
 place:'Attique', histOutcome:'win',                   // issue réelle pour le camp joué : win | lose | draw
 sides:{player:{n:'Athènes',adj:'athénien',col:'#c9564a'}, enemy:{n:'Perses',adj:'perse',col:'#5b8fd0'}},
 currency:'drachmes', budget:13000, maxUnits:20, duration:600,   // secondes de jeu, 600 = 10:00
 general:'gen_miltiade', enemyGeneral:'gen_datis',
 recruit:['hoplites','psiloi', ...],                   // troupes recrutables par le joueur
 hist:[['hoplites','veteran',6],['psiloi','regulier',2]],   // armée historique (type, expérience, nombre)
 recruitNote:'1 phrase sur l\'armée du joueur',
 deploy:{x0:60,y0:640,x1:1540,y1:980},                // zone de déploiement du joueur (rectangle)
 formations:{historique:{n:'Formation de Miltiade',d:'...',s:{hoplites:[[x,y],[x,y,angle]],...}}},  // optionnel
 weather:{fog:null},                                  // ou {fog:{start:0.45,clearFrom:150,clearTo:210}} (0 = brouillard épais, 1 = clair)
 map:{
  palette:'thessalie',   // thessalie | plaine | aride | nord | cote
  hills:[[x,y,sx,sy,hauteur],...],   // gaussiennes ; hauteur 10 à 80 (1 = ~1,5 m)
  rough:[[x,y,r],...],               // rochers, éboulis : ralentit, désorganise la phalange
  forest:[[x,y,r],...],              // bois : ralentit, cache les troupes, désorganise
  marsh:[[x,y,r],...],               // marais : ralentit fortement
  river:{pts:[[x,y],...],w:24},      // rivière guéable partout mais lente (optionnel)
  sea:{edge:'E',from:1450}           // mer infranchissable sur un bord (optionnel) : edge N|S|E|W, coordonnée de la côte
 },
 enemy:[ // troupes ennemies
  {type:'sparabara',exp:'regulier',x:800,y:300,a:'S',wing:'centre',form:'ligne'}, ...],
 wings:{ // comportement de l'IA par aile
  centre:{visible:true, advanceAt:40, behavior:'attack'},       // attack | hold | defend
  droite:{visible:false, arriveAt:120, from:[1500,-40], behavior:'attack'}   // arrive en marche depuis "from"
 },
 generalWing:'centre',          // aile que le général ennemi suit (il reste derrière)
 victory:{enemyBreak:0.33, playerBreak:0.30},
 objectives:[ // types disponibles : win, losses, fast, breakType, killGeneral, general, hold
  {k:'win',p:500,n:'Briser l\'armée perse avant 10:00'},
  {k:'losses',max:0.15,p:250,n:'Moins de 15 % de pertes'},
  {k:'fast',time:420,p:150,n:'Victoire avant 7:00'},
  {k:'breakType',flag:'cav',count:3,p:150,n:'Mettre en fuite 3 unités de cavalerie'},   // flag (drapeau de troupe) ou type (clé)
  {k:'killGeneral',p:150,n:'Mettre en fuite le général ennemi'},
  {k:'general',p:100,n:'Garder Miltiade en vie'},
  {k:'hold',x:800,y:850,r:120,p:150,n:'Tenir le camp'}],    // à la fin, aucune troupe ennemie en ordre dans la zone
 brief:{
  kicker:'Première guerre médique', title:'Titre court évocateur',
  lead:['paragraphe 1 (situation du jour)','paragraphe 2 (ce que disent les éclaireurs)'],
  before:[['499 av. J.-C.','...'],['490','...']],   // frise du contexte, 4 à 6 entrées
  stake:'1 à 2 phrases sur l\'enjeu',
  facts:[{t:'Victoire',d:'...'},{t:'L\'ennemi',d:'...'},{t:'Commandement',d:'...'}],   // 3 encadrés
  enemyCards:[{k:'sparabara',c:'4 unités, ~16 000 h.',d:'...',s:'Forces',w:'Faiblesses'}],
  intel:['ce que voient les éclaireurs, 2 à 4 phrases courtes']
 },
 intro:{
  map:{ // carte géographique d'ouverture (lon/lat en degrés)
   from:{c:[22,38.5],span:16}, to:{c:[23.9,38.15],span:3},
   labels:[{t:'Athènes',lon:23.73,lat:37.98,k:'city',side:'player'},{t:'MER ÉGÉE',lon:25,lat:38.9,k:'sea'},{t:'Marathon',lon:23.97,lat:38.15,k:'target'}],
   routes:[{side:'enemy',pts:[[26.5,38.2],[25.3,38.3],[24.1,38.2]],dash:true}],
   txt:['légende 1 (date et guerre)','légende 2 (où et pourquoi ici)']
  },
  scenes:[ // 3 à 5 scènes sur le champ de bataille, 6 à 8 s chacune
   {d:7,txt:'...',cam:{tx:800,tz:600,yaw:0.3,pitch:1.15,dist:1500},fog:0,
    arrows:[{side:'enemy',pts:[[x,y],...],dash:false}], labels:[{t:'Les Perses',x:800,y:200}],
    units:[{type:'sparabara',side:'enemy',x:800,y:300,a:'S',form:'ligne',from:[800,-60],dur:6}]}  // les unités restent dans les scènes suivantes
  ]
 },
 after:{ // affiché en fin de bataille ; 'hist' = ce qui s'est vraiment passé, sinon uchronie
  ref:'Miltiade n\'aurait perdu que 192 Athéniens.',
  win:{hist:true,t:'La suite, dans l\'histoire',i:'...',tl:[['490 av. J.-C.','...'],...],n:'note'},
  lose:{hist:false,t:'Et si les Perses avaient gagné ?',i:'Une histoire possible, imaginée à partir de la situation de 490 av. J.-C.',tl:[...],n:'Ce scénario est une hypothèse, pas un fait historique.'},
  draw:{hist:false,t:'...',i:'...',tl:[...],n:'...'}
 },
 tips:['conseil tactique 1','conseil 2']   // montrés en cas de défaite
};
```

Contraintes de conception d'une bataille :
- 8 à 16 unités ennemies, armée historique du joueur 12 à 20 unités, qui tient dans le budget (somme des `cost` × facteur d'expérience : recrue 0,8, régulier 1, vétéran 1,4, élite 1,9).
- Placer l'ennemi entre y=80 et y=560, hors de la zone de déploiement, à des positions cohérentes avec le relief.
- Une bataille doit raconter quelque chose de jouable : un relief qui compte, une aile qui arrive en retard, une force et une faiblesse claires.
- Les coordonnées des unités d'intro et des flèches suivent le même repère que la carte.

## Clés de troupes communes

Réutiliser ces clés. Les troupes existantes (déjà dans le moteur) : `velites`, `hastati`, `principes`, `triarii`, `socii`, `equites`, `elephants` (éléphants numides alliés de Rome), `genR` (Flamininus), `phalanx`, `peltasts`, `thraces`, `thessal` (cavalerie thessalienne), `genM` (Philippe V).

Nouvelles troupes (à définir dans `data/troops_new.js`) :

- Rome : `hoplites_romains` (infanterie lourde de la Rome archaïque, 390), `leves_romains` (troupes légères archaïques), `legionnaires` (cohortes de la fin de la République et de l'Empire), `auxiliaires` (infanterie auxiliaire impériale), `cav_auxiliaire` (aile de cavalerie impériale), `archers_aux` (archers auxiliaires), `cav_germanique` (cavaliers germains de César), `cav_numide` (cavalerie de Massinissa, alliée de Rome).
- Carthage : `mercenaires` (Ligures et Gaulois de la première ligne de Zama), `frondeurs_baleares`, `citoyens_carthaginois`, `veterans_hannibal`, `elephants_puniques`, `cav_numide_punique`, `cav_carthaginoise`.
- Macédoine : `cav_macedonienne` (Compagnons), `hypaspistes`, `agrianes`, `archers_cretois`.
- Grecs : `hoplites` (hoplites grecs génériques : Athéniens, Platéens, alliés, mercenaires), `hoplites_thebains`, `bataillon_sacre`, `hoplites_spartiates`, `psiloi` (troupes légères), `cav_thebaine`, `cav_grecque`.
- Perses : `sparabara` (fantassins à grand bouclier d'osier et arc), `immortels`, `saces` (infanterie saka), `archers_perses`, `cav_perse`, `cav_bactrienne`, `chars_fauchants`, `kardakes` (infanterie levée).
- Gaulois : `guerriers_gaulois`, `soldures` (nobles et fidèles), `gesates` (guerriers transalpins combattant nus), `cav_gauloise`, `chars_gaulois`, `archers_gaulois`.
- Celtes : `galates`, `cav_galate`, `chars_galates`, `guerriers_bretons`, `chars_bretons`, `guerriers_caledoniens`, `chars_caledoniens`.
- Séleucides : `elephants_seleucides`, `cav_seleucide`.
- Généraux : `gen_scipion`, `gen_hannibal`, `gen_paullus`, `gen_persee`, `gen_miltiade`, `gen_datis`, `gen_epaminondas`, `gen_cleombrote`, `gen_alexandre`, `gen_darius`, `gen_brennus`, `gen_sulpicius`, `gen_aneroeste`, `gen_papus`, `gen_vercingetorix`, `gen_cesar`, `gen_galate` (chef galate, nom incertain), `gen_antiochos`, `gen_boudicca`, `gen_suetonius`, `gen_calgacus`, `gen_agricola`.

La phalange macédonienne d'Alexandre ou de Persée réutilise `phalanx` ; la cavalerie thessalienne réutilise `thessal`.

## Liste des batailles

| civ | ordre | id | bataille | camp joué | issue réelle |
|---|---|---|---|---|---|
| rome | 1 | `zama` | Zama, 202 av. J.-C. | Scipion | win |
| rome | 2 | `cynoscephales` | Cynoscéphales, 197 av. J.-C. (existe) | Flamininus | win |
| rome | 3 | `pydna` | Pydna, 168 av. J.-C. | Paul Émile | win |
| grecs | 1 | `marathon` | Marathon, 490 av. J.-C. | Miltiade | win |
| grecs | 2 | `leuctres` | Leuctres, 371 av. J.-C. | Épaminondas | win |
| grecs | 3 | `gaugameles` | Gaugamèles, 331 av. J.-C. | Alexandre | win |
| gaulois | 1 | `allia` | L'Allia, 390 av. J.-C. (date traditionnelle) | Brennus | win |
| gaulois | 2 | `telamon` | Télamon, 225 av. J.-C. | Anéroeste | lose |
| gaulois | 3 | `gergovie` | Gergovie, 52 av. J.-C. | Vercingétorix | win |
| celtes | 1 | `elephants` | Bataille des éléphants, vers 275 av. J.-C. | Galates | lose |
| celtes | 2 | `watling` | Watling Street, 60 ou 61 apr. J.-C. | Boudicca | lose |
| celtes | 3 | `mons_graupius` | Mons Graupius, 83 apr. J.-C. | Calgacus | lose |

## Contrat entre le moteur et les menus

Le moteur expose :
```js
window.GAME={
  data: GAMEDATA,
  launch(battleId),          // charge la bataille et lance son introduction
  menu(),                    // retour au menu principal (cache tous les écrans du jeu)
  settings:{view3d:false, intro:true, speed:1},   // lus par le moteur
  onEnd:null                 // le menu y branche function(r){...} ; r={battle,result:'win'|'lose'|'time',tier,score,maxScore,losses}
};
```
Les menus (`menus.js`, `menus.css`) :
- créent leur propre calque plein écran `#menu` au-dessus du jeu ;
- gèrent la progression dans `localStorage['rome-jeu-progress']` : `{civ, unlocked:{id:true}, best:{id:{score,tier,result}}, last:id}` ;
- appellent `GAME.launch(id)` et ne touchent à rien d'autre dans le moteur.
L'écran de fin du moteur propose : Rejouer, Changer l'armée, Bataille suivante (si débloquée), Menu principal.

## Champs optionnels lus par le moteur

Repris de Cynoscéphales et utilisés par plusieurs batailles. Tous facultatifs.

| champ | rôle |
|---|---|
| `recruitIntro`, `recruitCaps`, `recruitExp` | textes de la page de recrutement (intro, plafonds, expérience) ; `recruitNote` s'ajoute à l'intro |
| `suggest` | formation proposée par « Placement suggéré » |
| `sectors` | noms des secteurs de la carte utilisés dans les messages |
| `events` | messages datés du journal pendant la bataille |
| `wings.<aile>.formAt`, `.msg`, `.intel` | moment où l'aile se forme, messages quand elle apparaît, renseignement associé |
| `weather.fog.txt`, `weather.fog.txtClear` | messages du brouillard qui tombe et qui se lève |
| `brief.intel` | liste de phrases, ou de paires `[confiance, texte]` |
| `brief.enemyTitle`, `brief.enemyCards[].n` | titre de la section ennemie, nom affiché d'une carte |
| `after.ranks` | textes de fin selon le rang (décisive, victoire, à la Pyrrhus, défaite, nuit) |
| `sides.<camp>.pl`, `.adjfp` | pluriel et adjectif féminin pluriel du camp |
| scènes d'intro : `keys`, `clash`, `until`, `at`, `out`, `lift` | apparition différée des unités, étincelles de mêlée, disparition, hauteur des étiquettes |
| troupe `oneCharge` | char qui se retire après sa première charge |
| troupe `chariot` | rendu de char (cheval et caisse) |

## Fin de partie

- Une armée est **brisée** quand sa force en ordre (hommes des unités en ordre ou en retraite ordonnée) reste sous son seuil pendant **15 s** d'affilée, ou quand elle a quitté le champ (plus aucune unité en ordre, en retraite ou en déroute). Un ralliement qui la fait repasser au-dessus du seuil remet le compteur à zéro.
- Seuils : `victory:{enemyBreak, playerBreak}` facultatif, **0,30 / 0,30 par défaut** pour toutes les batailles. Ne le changer que si l'histoire l'exige. Le briefing et la barre d'effectifs (repère jaune, « rupture dans N s ») affichent les seuils.
- Le moteur annonce la déroute générale (ou « Le soir tombe ») puis laisse 3 s de poursuite avant le bilan. À la fin du temps (`duration`), le résultat est `time` (« La nuit tombe »), ou l'évaluation des missions si la bataille en a.

## Missions (batailles perdues dans l'histoire)

Un objectif peut porter `mission:true`. Si une bataille a au moins une mission :
- **réussite** = toutes les missions atteintes à la fin, résultat `mission` (« Mission accomplie », badge « Mieux que l'histoire » si la moitié des points est gagnée). Elle débloque la suite comme une victoire ;
- battre l'armée ennemie reste possible : résultat `win`, avec `after.win` (uchronie) ; dans le panneau, l'objectif `win` porte la pastille « Bonus » ;
- la bataille se termine quand l'armée du joueur est brisée, quand toutes ses unités en ordre sont sorties ou brisées, quand le temps est écoulé, ou quand le joueur clique « Terminer la bataille » (le bouton apparaît dès que toutes les missions sont acquises). Si les missions ne sont pas remplies : `lose`, affiché « Mission échouée » ;
- le briefing remplace le premier encadré par « Ta mission » (liste des missions).

Nouveaux types d'objectifs (utilisables avec ou sans `mission`) :
```js
{k:'survive',time:420,p:200,n:'Tenir jusqu\'à 7:00',mission:true}      // acquis dès que le temps est atteint sans que l'armée soit brisée
{k:'escape',x:120,y:900,r:110,frac:0.3,p:300,n:'Sauver 30 % de l\'armée',mission:true}   // zone de sortie circulaire
{k:'escape',edge:'S',frac:0.3,p:300,n:'...',mission:true}               // ou un bord de la carte : N, S, E, W
{k:'inflict',frac:0.4,p:150,n:'Mettre hors de combat 40 % de l\'ennemi'}  // tués, blessés et fuyards ennemis
```
`escape` : une unité en ordre qui entre dans la zone (ou touche le bord) quitte la carte, ses hommes sont comptés comme sauvés et non comme pertes. La zone est dessinée en 2D et en 3D (« Sortie ») et l'ordre « Marcher vers la sortie » apparaît dans le panneau d'ordres. Les objectifs `losses`, `general`, `hold`, `breakType`, `killGeneral` peuvent aussi être des missions : ils comptent alors si la mission est accomplie, sans exiger de victoire.

Facultatif : `after.mission:{t,i,tl,n,txt}` (sinon le moteur reprend `after.lose`, la suite historique, précédée d'une phrase générique) et `after.ranks.mission` (texte d'en-tête).

## Tir et protections

Dégâts d'une volée = dmg × (0,4 + 0,6 × effectif relatif) × expérience × (1,15 contre cavalerie) × protection × distance × mêlée / (1 + 0,04 × def), avec :
- **protection** = (1 − 0,6 × `shield` × face) × (1 − 0,4 × `armor`) × formation ; face = 1 de face, 0,5 de flanc, 0 de dos ;
- **distance** : 1 jusqu'à la mi-portée, puis jusqu'à 0,5 à portée maximale ;
- **mêlée** : 0,5 si la cible est déjà au contact (les tireurs ménagent leurs propres troupes) ;
- formation : `tortue` ×0,3 (lente, attaque ×0,5), `orbe` ×0,8, `colonne` ×1,15.

Champs de troupe (0 à 1), facultatifs : `shield` (bouclier) et `armor` (armure). Valeurs par défaut si absents : `shield` 0,6 pour une phalange, 0,55 si def ≥ 9, 0,4 si def ≥ 6, 0,25 sinon, 0,2 pour les tirailleurs et éléphants, 0,15 pour la cavalerie et les chars ; `armor` = 0,7 × (def − 3) / 14, borné entre 0 et 1. Repères : grand bouclier hoplite ou scutum 0,7 à 0,8, sparabara 0,5 ; cuirasse de bronze ou cotte de mailles 0,5 à 0,6, lin ou cuir 0,3, pas d'armure 0.

## Bonus selon l'adversaire

- Une cavalerie ou un char qui charge **de face** une troupe à lances (drapeau `spear`, `antiCav` ou `phalanx`) voit sa charge brisée : pas de bonus de charge, −10 de moral, 5 % de pertes immédiates. `spear:1` marque une infanterie à lances sans en faire une phalange (hoplites, par exemple).
- Les volées des tirailleurs (`skirm`, ou drapeau `antiEleph`) retirent 4 points de moral de plus aux éléphants (`fear` sans `chariot`).
- La cavalerie frappe ×1,5 les tirailleurs et les tireurs à pied isolés (au plus un adversaire au contact).

Dans une bataille à missions, la victoire totale (bonus) doit rester très difficile : le seuil de rupture ennemi y vaut **0,15 par défaut** (toujours avec les 15 s de déroute générale), quel que soit `victory.enemyBreak`. Champ facultatif `bonusBreak:0.2` pour le régler bataille par bataille. `inflict` est acquis dès que le niveau de pertes est atteint, même si des fuyards se rallient ensuite.
