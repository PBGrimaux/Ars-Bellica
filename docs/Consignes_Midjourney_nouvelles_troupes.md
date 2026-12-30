# Consignes Midjourney : nouvelles troupes

Fiches de génération des visuels pour les nouvelles troupes et les nouveaux généraux des quatre campagnes (Rome, Grecs, Gaulois, Celtes). Les treize troupes de Cynoscéphales (vélites, hastati, principes, triarii, alliés italiens, equites, éléphants numides, Flamininus, phalange, peltastes, Thraces, cavalerie thessalienne, Philippe V) ont déjà leur visuel et ne figurent pas ici. Les mêmes consignes sont aussi enregistrées dans le champ `mj` de chaque troupe de `data/troops_new.js`.

## Méthode

1. Ouvre Midjourney, onglet Create, et colle le texte de la fiche tel quel.
2. Remplace `LIEN` par le lien de ton image de hastatus validée : `--sref` garde le même style pour toute la série. Le format `--ar 4:5` est déjà dans le texte.
3. Vérifie la ligne « À vérifier » avant de garder une image : les générateurs glissent souvent de l'équipement d'une autre époque (casques à cornes pour les Gaulois, armure à plaques avant l'Empire, étriers, arcs longs médiévaux, boucliers rectangulaires trop tôt, costumes du film 300 pour les Spartiates).
4. Pour la vidéo, ouvre l'image retenue, clique sur Animate, mode manuel, Low motion, et colle le texte d'animation ci-dessous (ou celui du document de Cynoscéphales).
5. Nomme les fichiers avec le nom donné dans le titre de la fiche : `<clé>.png` pour l'image, `<clé>.mp4` pour la vidéo (lettres minuscules, sans espace). Donne-les à Claude, qui les convertit en `portraits/<clé>.webp` et `portraits/<clé>.mp4` et ajoute `portrait:'<clé>'` à la troupe.

Textes d'animation (Low motion) :

```text
Fantassin : subtle idle loop, the soldier breathes and shifts his weight, grips his weapon, cloak and crest stir in a light breeze, static camera, seamless loop
Cavalier : subtle idle loop, the horse tosses its head and paws the ground, the rider adjusts the reins and his weapon, static camera, seamless loop
Char : subtle idle loop, the horses stamp and toss their heads, the crew sways on the chariot, dust drifts, static camera, seamless loop
Éléphant : subtle idle loop, the elephant sways and lifts its trunk, ears move, the crew holds on, static camera, seamless loop
Général : subtle idle loop, the commander looks across the battlefield, cloak moving in the wind, slight breathing, static camera, seamless loop
```

## Ordre de priorité

1. **Troupes du joueur**, dans l'ordre des campagnes, car elles apparaissent sur les cartes de recrutement :
   - Zama (202 av. J.-C.) : `cav_numide.png`
   - Marathon (490 av. J.-C.) : `hoplites.png`, `psiloi.png`
   - Leuctres (371 av. J.-C.) : `hoplites_thebains.png`, `bataillon_sacre.png`, `cav_thebaine.png`, `cav_grecque.png`
   - Gaugamèles (331 av. J.-C.) : `cav_macedonienne.png`, `hypaspistes.png`, `agrianes.png`, `archers_cretois.png`
   - Allia (vers 390 av. J.-C.) : `guerriers_gaulois.png`, `soldures.png`, `cav_gauloise.png`, `archers_gaulois.png`, `chars_gaulois.png`
   - Télamon (225 av. J.-C.) : `gesates.png`
   - Bataille des éléphants (vers 275 av. J.-C.) : `galates.png`, `cav_galate.png`, `chars_galates.png`
   - Watling Street (60 ou 61 apr. J.-C.) : `guerriers_bretons.png`, `chars_bretons.png`
   - Mons Graupius (83 apr. J.-C.) : `guerriers_caledoniens.png`, `chars_caledoniens.png`
2. **Généraux du joueur** : `gen_scipion.png`, `gen_paullus.png`, `gen_miltiade.png`, `gen_epaminondas.png`, `gen_alexandre.png`, `gen_brennus.png`, `gen_aneroeste.png`, `gen_vercingetorix.png`, `gen_galate.png`, `gen_boudicca.png`, `gen_calgacus.png`.
3. **Généraux ennemis** : `gen_hannibal.png`, `gen_persee.png`, `gen_datis.png`, `gen_cleombrote.png`, `gen_darius.png`, `gen_sulpicius.png`, `gen_papus.png`, `gen_cesar.png`, `gen_antiochos.png`, `gen_suetonius.png`, `gen_agricola.png`.
4. **Troupes ennemies** : `hoplites_romains.png`, `leves_romains.png`, `legionnaires.png`, `auxiliaires.png`, `cav_auxiliaire.png`, `archers_aux.png`, `cav_germanique.png`, `mercenaires.png`, `frondeurs_baleares.png`, `citoyens_carthaginois.png`, `veterans_hannibal.png`, `elephants_puniques.png`, `cav_numide_punique.png`, `cav_carthaginoise.png`, `hoplites_spartiates.png`, `sparabara.png`, `immortels.png`, `saces.png`, `archers_perses.png`, `cav_perse.png`, `cav_bactrienne.png`, `chars_fauchants.png`, `kardakes.png`, `elephants_seleucides.png`, `cav_seleucide.png`.

Tant qu'un visuel manque, la carte de recrutement affiche la figurine indiquée dans le champ `fig`.

## Tableau récapitulatif

| Clé (fichier) | Nom | Civilisation | Batailles où elle apparaît |
|---|---|---|---|
| `hoplites_romains` | Hoplites romains | Rome | Allia |
| `leves_romains` | Légers romains | Rome | Allia |
| `legionnaires` | Légionnaires | Rome | Gergovie, Watling Street, Mons Graupius |
| `auxiliaires` | Auxiliaires | Rome | Watling Street, Mons Graupius |
| `cav_auxiliaire` | Cavalerie auxiliaire | Rome | Watling Street, Mons Graupius |
| `archers_aux` | Archers auxiliaires | Rome | Watling Street, Mons Graupius |
| `cav_germanique` | Cavaliers germains | Rome | Gergovie |
| `cav_numide` | Cavalerie numide | Rome | Zama |
| `mercenaires` | Mercenaires | Carthage | Zama |
| `frondeurs_baleares` | Frondeurs baléares | Carthage | Zama |
| `citoyens_carthaginois` | Citoyens carthaginois | Carthage | Zama |
| `veterans_hannibal` | Vétérans d'Italie | Carthage | Zama |
| `elephants_puniques` | Éléphants de Carthage | Carthage | Zama |
| `cav_numide_punique` | Cavalerie numide de Carthage | Carthage | Zama |
| `cav_carthaginoise` | Cavalerie carthaginoise | Carthage | Zama |
| `cav_macedonienne` | Compagnons | Macédoine | Gaugamèles |
| `hypaspistes` | Hypaspistes | Macédoine | Gaugamèles |
| `agrianes` | Agrianes | Macédoine | Gaugamèles, Pydna |
| `archers_cretois` | Archers crétois | Macédoine | Gaugamèles, Pydna |
| `hoplites` | Hoplites | Grecs | Marathon, Leuctres, Gaugamèles |
| `hoplites_thebains` | Hoplites thébains | Grecs | Leuctres |
| `bataillon_sacre` | Bataillon sacré | Grecs | Leuctres |
| `hoplites_spartiates` | Hoplites spartiates | Sparte | Leuctres |
| `psiloi` | Psiloi | Grecs | Marathon, Leuctres |
| `cav_thebaine` | Cavalerie thébaine | Grecs | Leuctres |
| `cav_grecque` | Cavalerie grecque | Grecs | Leuctres, Gaugamèles |
| `sparabara` | Sparabara | Perses | Marathon |
| `immortels` | Immortels | Perses | Gaugamèles |
| `saces` | Saces | Perses | Marathon |
| `archers_perses` | Archers perses | Perses | Marathon, Gaugamèles |
| `cav_perse` | Cavalerie perse | Perses | Marathon, Gaugamèles |
| `cav_bactrienne` | Cavalerie bactrienne | Perses | Gaugamèles |
| `chars_fauchants` | Chars à faux | Perses | Gaugamèles |
| `kardakes` | Kardakes | Perses | Gaugamèles |
| `guerriers_gaulois` | Guerriers gaulois | Gaulois | Allia, Télamon, Gergovie |
| `soldures` | Soldures | Gaulois | Allia, Gergovie |
| `gesates` | Gésates | Gaulois | Télamon |
| `cav_gauloise` | Cavalerie gauloise | Gaulois | Allia, Télamon, Gergovie |
| `chars_gaulois` | Chars gaulois | Gaulois | Allia, Télamon |
| `archers_gaulois` | Archers gaulois | Gaulois | Allia, Gergovie |
| `galates` | Guerriers galates | Galates | Bataille des éléphants |
| `cav_galate` | Cavalerie galate | Galates | Bataille des éléphants |
| `chars_galates` | Chars galates | Galates | Bataille des éléphants |
| `guerriers_bretons` | Guerriers bretons | Bretons | Watling Street |
| `chars_bretons` | Chars bretons | Bretons | Watling Street |
| `guerriers_caledoniens` | Guerriers calédoniens | Calédoniens | Mons Graupius |
| `chars_caledoniens` | Chars calédoniens | Calédoniens | Mons Graupius |
| `elephants_seleucides` | Éléphants séleucides | Séleucides | Bataille des éléphants |
| `cav_seleucide` | Cavalerie séleucide | Séleucides | Bataille des éléphants |
| `gen_scipion` | Scipion | Rome | Zama |
| `gen_hannibal` | Hannibal | Carthage | Zama |
| `gen_paullus` | Paul Émile | Rome | Pydna |
| `gen_persee` | Persée | Macédoine | Pydna |
| `gen_miltiade` | Miltiade | Grecs | Marathon |
| `gen_datis` | Datis | Perses | Marathon |
| `gen_epaminondas` | Épaminondas | Grecs | Leuctres |
| `gen_cleombrote` | Cléombrote | Sparte | Leuctres |
| `gen_alexandre` | Alexandre | Macédoine | Gaugamèles |
| `gen_darius` | Darius III | Perses | Gaugamèles |
| `gen_brennus` | Brennus | Gaulois | Allia |
| `gen_sulpicius` | Sulpicius | Rome | Allia |
| `gen_aneroeste` | Anéroeste | Gaulois | Télamon |
| `gen_papus` | Papus | Rome | Télamon |
| `gen_vercingetorix` | Vercingétorix | Gaulois | Gergovie |
| `gen_cesar` | César | Rome | Gergovie |
| `gen_galate` | Chef galate | Galates | Bataille des éléphants |
| `gen_antiochos` | Antiochos Ier | Séleucides | Bataille des éléphants |
| `gen_boudicca` | Boudicca | Bretons | Watling Street |
| `gen_suetonius` | Suetonius Paulinus | Rome | Watling Street |
| `gen_calgacus` | Calgacus | Calédoniens | Mons Graupius |
| `gen_agricola` | Agricola | Rome | Mons Graupius |

Total : 49 troupes et 22 généraux. Les batailles indiquées suivent le plan de `SCHEMA.md` et les fichiers de bataille déjà écrits ; elles peuvent évoluer.

## Rome

Les troupes romaines servent au joueur dans la campagne de Rome (Zama, Pydna) et sont l'adversaire des campagnes gauloise et celte. Trois époques très différentes : la Rome archaïque de l'Allia, la légion de César, l'armée impériale de Bretagne.

### Rome archaïque (vers 390 av. J.-C.)

Avant les manipules : l'armée est rangée selon la fortune, les riches en hoplites à la grecque, les pauvres en troupes légères. Équipement d'inspiration étrusque.

#### Hoplites romains : hoplites_romains.png

L'armée de Rome avant les réformes de Camille : les plus riches combattent en hoplites, à la grecque, avec un équipement d'inspiration étrusque. Batailles : Allia.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, braced combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 390 BC. Archaic Roman citizen hoplite of the first property class, bearded man in his thirties, bronze Negau-type Etrusco-Italic helmet with a low crest, bronze muscle cuirass over a short off-white wool tunic, bronze greaves, large round convex bronze-faced shield (clipeus) on the left arm, long thrusting spear held overhand, short straight sword at the hip, leather sandals --ar 4:5 --sref LIEN --no Montefortino helmet, oval shield, rectangular shield, pilum, mail, lorica segmentata, segmented plate armour, rectangular shield, medieval armour, horned helmet, text, watermark, cropped feet, multiple characters
```

À vérifier : casque étrusque de type Negau (pas de Montefortino, arrivé plus tard avec les Gaulois), bouclier rond et non ovale, lance et non pilum.

#### Légers romains : leves_romains.png

Selon Tite-Live, la dernière classe du cens ne combattait qu'avec des frondes et des pierres. Batailles : Allia.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, whirling a sling, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 390 BC. Poor young Roman citizen of the lowest property class in the archaic army, thin beardless man, bare-headed with short dark hair, plain undyed wool tunic belted with a cord, no armour, no shield, leather sling whirling above his head, two light javelins in the left hand, pouch of river stones at the belt, barefoot --ar 4:5 --sref LIEN --no armour, helmet, shield, bow, pilum, lorica segmentata, segmented plate armour, rectangular shield, medieval armour, text, watermark, cropped feet, multiple characters
```

À vérifier : aucune armure, aucun bouclier, fronde et javelots seulement.

### Alliés de Rome à Zama (202 av. J.-C.)

La légion manipulaire de Zama réutilise les troupes de Cynoscéphales ; seule la cavalerie numide de Massinissa est nouvelle.

#### Cavalerie numide : cav_numide.png

Massinissa amène à Scipion quelque 4 000 cavaliers numides, décisifs à Zama. Batailles : Zama.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed skin, leather and horse hair, historically accurate, 202 BC. Numidian light cavalryman of King Masinissa allied to Rome, on a small fast horse, riding bareback with no saddle and no bridle, only a neck rope, short belted tunic, no armour, braided hair, small round leather shield, three javelins, one raised to throw, horse galloping with dust, no stirrups --ar 4:5 --sref LIEN --no stirrups, saddle, bridle, armour, medieval clothing, turban, scimitar, text, watermark, cropped hooves, multiple riders
```

À vérifier : ni selle ni mors, simple corde au cou, javelots.

### Fin de la République (52 av. J.-C.)

La légion de César : cotte de mailles, bouclier ovale, deux pilums et glaive. Pas encore d'armure à plaques.

#### Légionnaires : legionnaires.png

Le légionnaire de César : cotte de mailles, bouclier ovale, deux pilums et glaive. La même troupe sert aussi pour les légions de Bretagne au Ier siècle apr. J.-C. Batailles : Gergovie, Watling Street, Mons Graupius.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, dynamic combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 52 BC. Late Republican Roman legionary of Julius Caesar's army in Gaul, weathered man around thirty, bronze Coolus helmet with neck guard and cheek pieces, iron ring mail shirt with shoulder doublings over a red wool tunic, military belt with a short studded apron, large oval curved shield painted red with a bronze boss and wooden spine, pilum raised overhead ready to throw, gladius on the right hip, hobnailed caligae --ar 4:5 --sref LIEN --no segmented plate armour, lorica segmentata, rectangular shield, Imperial Gallic helmet, three feathers, transverse crest, medieval armour, text, watermark, cropped feet, multiple characters
```

À vérifier : cotte de mailles, bouclier ovale (pas rectangulaire), aucune armure à plaques sur cette version.

##### Variante facultative pour la Bretagne (60 à 83 apr. J.-C.)

La troupe `legionnaires` n'a qu'un visuel. La version ci-dessus (cotte de mailles, bouclier ovale) reste plausible jusqu'en 83 apr. J.-C., car la maille est encore très portée. Si tu préfères une image propre aux batailles de Bretagne, voici une version impériale, à enregistrer sous `legionnaires.png` à la place de la première (une seule des deux). L'armure à plaques n'est attestée qu'à partir du début du Ier siècle apr. J.-C. ; elle est acceptable ici, avec prudence.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, dynamic combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 60 AD. Roman legionary of Legio XIV Gemina in Britain, man around thirty, iron Imperial Gallic helmet with a wide neck guard and cheek pieces, early segmented iron plate armour over a red tunic, military belt with a studded apron, curved rectangular shield painted red with winged thunderbolts, pilum held ready, gladius on the right hip, hobnailed caligae --ar 4:5 --sref LIEN --no oval shield, three feathers, transverse crest, medieval armour, text, watermark, cropped feet, multiple characters
```

À vérifier : bouclier rectangulaire courbé, casque à large protège-nuque, armure à plaques sans fantaisie.

#### Cavaliers germains : cav_germanique.png

César recrute en 52 av. J.-C. quelques centaines de cavaliers germains, qui se battent avec des fantassins légers mêlés aux chevaux. Batailles : Gergovie.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed fur, wool, leather and horse hair, historically accurate, around 52 BC. Germanic cavalryman serving Julius Caesar on a small shaggy horse, hair tied in a Suebian knot on the side of the head, bare-chested under a short fur-lined cloak, wool trousers, no helmet, no body armour, flat oval wooden shield, long spear held overhand, riding bareback on a simple saddle cloth, no stirrups --ar 4:5 --sref LIEN --no stirrups, horned helmet, viking, medieval armour, Roman armour, lorica segmentata, saddle with stirrups, text, watermark, cropped hooves, multiple riders
```

À vérifier : chevaux petits et sans étriers, pas de casque à cornes ni de costume viking.

### Début de l'Empire (60 à 83 apr. J.-C.)

L'armée de Bretagne de Suetonius Paulinus et d'Agricola. Les légionnaires réutilisent la fiche `legionnaires` (voir la variante facultative ci-dessous).

#### Auxiliaires : auxiliaires.png

Les cohortes auxiliaires, ici des Bataves et des Tongres, citées par Tacite à Mons Graupius. Batailles : Watling Street, Mons Graupius.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, dynamic combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, first century AD, between 60 and 85 AD. Roman auxiliary infantryman of a Batavian cohort serving in Britain, tall man in his twenties, plain bronze helmet with cheek pieces and a neck guard, iron ring mail shirt reaching the hips, green-brown wool tunic and short close-fitting breeches, flat oval shield painted blue with a bronze boss, light throwing spear raised overhand, short gladius on the right hip, hobnailed boots --ar 4:5 --sref LIEN --no lorica segmentata, rectangular shield, pilum, transverse crest, medieval armour, text, watermark, cropped feet, multiple characters
```

À vérifier : bouclier ovale plat (pas le bouclier rectangulaire des légionnaires), cotte de mailles, lance et non pilum.

#### Cavalerie auxiliaire : cav_auxiliaire.png

Les ailes de cavalerie auxiliaire, qui à Mons Graupius prennent les Calédoniens à revers. Batailles : Watling Street, Mons Graupius.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed iron, bronze, leather and horse hair, historically accurate, first century AD, between 60 and 85 AD. Roman auxiliary cavalryman of an ala serving in Britain on a bay horse, bronze and iron cavalry helmet with large cheek pieces and embossed hair pattern, iron ring mail shirt, red cloak, flat oval shield painted with a regimental motif, long cavalry sword (spatha) at the right side and a spear held overhand, four-horned Roman saddle, harness decorated with bronze discs, no stirrups --ar 4:5 --sref LIEN --no stirrups, lorica segmentata, medieval armour, plate barding, text, watermark, cropped hooves, multiple riders
```

À vérifier : selle à quatre cornes, pas d'étriers, cotte de mailles.

#### Archers auxiliaires : archers_aux.png

Des cohortes d'archers orientaux servent dans l'Empire ; leur présence en Bretagne dès cette date n'est pas attestée avec certitude. Batailles : Watling Street, Mons Graupius.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, drawing a bow, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, first century AD, around 80 AD. Eastern Roman auxiliary archer from Syria, lean dark-bearded man, tall conical iron helmet, iron scale or ring mail shirt, long flowing tunic reaching the knees, composite recurve bow fully drawn with an arrow, quiver on the right hip, short sword, soft leather boots --ar 4:5 --sref LIEN --no longbow, crossbow, medieval armour, lorica segmentata, rectangular shield, turban, text, watermark, cropped feet, multiple characters
```

À vérifier : arc composite recourbé (pas d'arc long médiéval), casque conique, tunique longue.

### Peuple ennemi : Carthage (Zama, 202 av. J.-C.)

L'armée d'Hannibal en trois lignes, avec ses éléphants et ses deux cavaleries. À Pydna, la Macédoine de Persée réutilise la phalange, les Thraces, les peltastes et la cavalerie thessalienne existants, plus les archers crétois et les Agrianes décrits dans la section Grecs.

#### Mercenaires : mercenaires.png

Polybe décrit une première ligne de 12 000 mercenaires ligures, gaulois, baléares et maures. Batailles : Zama.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, charging stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 202 BC. Ligurian mercenary of Hannibal's first line at Zama, wiry dark-haired mountaineer from north-west Italy, simple bronze helmet, no body armour, short wool tunic with a goatskin cape, flat oval wooden shield, short sword raised to strike, two javelins in the shield hand, leather sandals --ar 4:5 --sref LIEN --no lorica segmentata, horned helmet, medieval armour, Roman armour, text, watermark, cropped feet, multiple characters
```

À vérifier : équipement léger et disparate, pas de casque à cornes.

#### Frondeurs baléares : frondeurs_baleares.png

Les frondeurs des îles Baléares servent Carthage depuis le Ve siècle av. J.-C. Batailles : Zama.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, whirling a sling, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 202 BC. Balearic slinger of Hannibal's army, lean bare-chested islander, simple goatskin tunic, no armour, no helmet, one sling whirling above his head, two more slings worn around his head and waist, leather pouch of lead and stone bullets, barefoot --ar 4:5 --sref LIEN --no bow, crossbow, armour, shield, medieval clothing, text, watermark, cropped feet, multiple characters
```

À vérifier : trois frondes (une en main, deux portées), pas d'arc, pas d'armure.

#### Citoyens carthaginois : citoyens_carthaginois.png

La deuxième ligne de Zama, faite de Libyens et de Carthaginois mobilisés pour défendre l'Afrique. Batailles : Zama.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, braced combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 202 BC. Citizen infantryman of Carthage levied for the defence of Africa, clean-shaven Punic man in his thirties, bronze Montefortino-style helmet, white linen corselet with shoulder flaps, long white tunic, large round bronze-rimmed shield painted with the sign of Tanit, long thrusting spear, short sword at the hip, leather sandals --ar 4:5 --sref LIEN --no lorica segmentata, Roman red tunic, medieval armour, scimitar, turban, text, watermark, cropped feet, multiple characters
```

À vérifier : cuirasse de lin, bouclier rond, signe de Tanit, pas d'armure romaine.

#### Vétérans d'Italie : veterans_hannibal.png

La troisième ligne de Zama, que Polybe dit composée des vétérans revenus d'Italie avec Hannibal. Batailles : Zama.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, braced combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 202 BC. Veteran infantryman of Hannibal back from fifteen years in Italy, grizzled North African man with a short grey beard and scars, bronze Montefortino helmet taken from Romans, iron ring mail shirt captured from Romans over an off-white tunic, large oval convex shield repainted with a Carthaginian crescent and disc symbol, long thrusting spear, short sword at the hip, sandals, calm hard stare --ar 4:5 --sref LIEN --no lorica segmentata, rectangular shield, Roman red tunic, medieval armour, text, watermark, cropped feet, multiple characters
```

À vérifier : équipement romain de récupération mais bouclier repeint, homme âgé et marqué.

#### Éléphants de Carthage : elephants_puniques.png

Polybe compte 80 éléphants à Zama, recrutés récemment ; Scipion leur ménage des couloirs entre ses manipules. Batailles : Zama.

```text
Photorealistic full-body render, cinematic game-trailer quality, single war elephant alone, centered, entire animal visible including feet, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed wrinkled skin and leather, historically accurate, 202 BC. Young North African forest elephant of Carthage, smaller than a savanna elephant, about 2.5 m at the shoulder, rounded ears, short tusks, purple war blanket with a bronze bell on the neck, African mahout on its neck with a goad, trunk raised and trumpeting, charging toward the viewer --ar 4:5 --sref LIEN --no tower, howdah, Asian elephant, savanna elephant, fantasy armour, text, watermark, cropped feet, multiple elephants
```

À vérifier : éléphant de forêt d'Afrique du Nord, petit, sans tour, oreilles arrondies.

#### Cavalerie numide de Carthage : cav_numide_punique.png

Polybe mentionne 2 000 cavaliers numides venus de Tychaios, un parent de Syphax. Batailles : Zama.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed skin, leather and horse hair, historically accurate, 202 BC. Numidian light cavalryman of the Carthaginian side at Zama, on a small fast horse, riding bareback with no saddle and no bridle, only a neck rope, short belted tunic with a leopard skin over the shoulder, no armour, small round hide shield, three javelins, horse turning sharply, no stirrups --ar 4:5 --sref LIEN --no stirrups, saddle, bridle, armour, medieval clothing, turban, scimitar, text, watermark, cropped hooves, multiple riders
```

À vérifier : ni selle ni mors, à distinguer de la fiche cav_numide par la peau de léopard.

#### Cavalerie carthaginoise : cav_carthaginoise.png

La cavalerie de l'aile droite punique, que Laelius met en fuite au début de la bataille. Batailles : Zama.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed bronze, linen, wool and horse hair, historically accurate, 202 BC. Carthaginian citizen cavalryman on a dark horse, bronze Boeotian-style helmet, white linen corselet, purple cloak, round cavalry shield painted with a crescent and disc, long spear held overhand, sword at the hip, simple saddle cloth, no stirrups --ar 4:5 --sref LIEN --no stirrups, mail, lorica segmentata, medieval armour, turban, scimitar, text, watermark, cropped hooves, multiple riders
```

À vérifier : pas d'étriers, cuirasse de lin, manteau pourpre.

## Grecs

Campagne des cités grecques puis d'Alexandre : hoplites à Marathon et Leuctres, armée macédonienne à Gaugamèles.

### Cités grecques (490 à 371 av. J.-C.)

Hoplites et troupes légères des cités, Thébains d'Épaminondas.

#### Hoplites : hoplites.png

L'hoplite générique : Athéniens et Platéens à Marathon, alliés à Leuctres, mercenaires grecs de Darius à Gaugamèles. Batailles : Marathon, Leuctres, Gaugamèles.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, braced combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 490 BC. Athenian citizen hoplite at Marathon, bearded man in his thirties, bronze Corinthian helmet with a black horsehair crest, bronze bell cuirass over a short red chiton, bronze greaves, large round convex bronze-faced shield (aspis) with a painted owl or Gorgon device, long thrusting spear held overhand, short sword at the hip, barefoot --ar 4:5 --sref LIEN --no Roman armour, lorica segmentata, medieval armour, Spartan movie costume, leather briefs, bare chest, sarissa pike, text, watermark, cropped feet, multiple characters
```

À vérifier : torse couvert (cuirasse), bouclier rond, casque corinthien, pas de costume de cinéma.

#### Hoplites thébains : hoplites_thebains.png

Selon Xénophon, les Thébains se rangent à Leuctres sur au moins cinquante rangs de profondeur. Batailles : Leuctres.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, braced combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 371 BC. Theban hoplite at Leuctra, strong bearded man in his thirties, bronze conical pilos helmet, white linen corselet (linothorax) with bronze scales on the belly, short dark red chiton, large round convex shield (aspis) painted with the club of Heracles, long thrusting spear held overhand, short sword at the hip, barefoot --ar 4:5 --sref LIEN --no Corinthian helmet, Roman armour, lorica segmentata, medieval armour, Spartan movie costume, leather briefs, bare chest, sarissa pike, text, watermark, cropped feet, multiple characters
```

À vérifier : casque pilos conique, massue d'Héraclès sur le bouclier, cuirasse de lin.

#### Bataillon sacré : bataillon_sacre.png

Le corps d'élite fondé par Gorgidas vers 378 av. J.-C., 300 hommes menés à Leuctres par Pélopidas. Batailles : Leuctres.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, charging at a run, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 371 BC. Elite hoplite of the Theban Sacred Band, athletic bearded man in his late twenties, polished bronze pilos helmet, bronze muscle cuirass over a short dark red chiton, bronze greaves, large round convex bronze-faced shield (aspis) with the club of Heracles, long thrusting spear lowered forward, determined expression --ar 4:5 --sref LIEN --no Corinthian helmet, Roman armour, lorica segmentata, medieval armour, Spartan movie costume, leather briefs, bare chest, sarissa pike, text, watermark, cropped feet, multiple characters
```

À vérifier : équipement plus riche que l'hoplite thébain ordinaire (cuirasse de bronze), même emblème de massue.

#### Psiloi : psiloi.png

Les psiloi accompagnent les hoplites ; à Marathon, Hérodote ne leur donne aucun rôle, mais des esclaves armés étaient présents. Batailles : Marathon, Leuctres.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, throwing a stone, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 490 BC. Greek light-armed skirmisher (psilos), poor young man or servant, bare-headed, simple undyed wool tunic (exomis) leaving one shoulder bare, no armour, no shield or only an animal skin wrapped on the left arm, throwing a stone, two javelins in the left hand, barefoot --ar 4:5 --sref LIEN --no armour, helmet, large shield, Roman armour, medieval clothing, text, watermark, cropped feet, multiple characters
```

À vérifier : aucune armure, aucun casque, pierres et javelots.

#### Cavalerie thébaine : cav_thebaine.png

Xénophon note que la cavalerie thébaine, aguerrie, l'emportait nettement sur celle de Sparte. Batailles : Leuctres.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed bronze, linen, wool and horse hair, historically accurate, 371 BC. Theban cavalryman at Leuctra on a bay horse, bronze Boeotian helmet, white linen corselet, short chiton, short cloak (chlamys), no shield, two cornel-wood javelins, one held overhand, simple saddle cloth, no stirrups --ar 4:5 --sref LIEN --no stirrups, shield, Roman armour, medieval armour, lance rest, text, watermark, cropped hooves, multiple riders
```

À vérifier : casque béotien, pas de bouclier, pas d'étriers.

#### Cavalerie grecque : cav_grecque.png

La cavalerie spartiate de Leuctres, que Xénophon juge médiocre, et les cavaliers grecs alliés d'Alexandre. Batailles : Leuctres, Gaugamèles.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed bronze, wool and horse hair, historically accurate, 371 BC. Peloponnesian Greek citizen cavalryman on a light grey horse, bronze pilos helmet, padded linen corselet, short chiton and chlamys cloak, no shield, two javelins, sword at the hip, simple saddle cloth, no stirrups --ar 4:5 --sref LIEN --no stirrups, shield, Roman armour, medieval armour, lance rest, text, watermark, cropped hooves, multiple riders
```

À vérifier : pas de bouclier, pas d'étriers, cuirasse légère.

### Macédoine d'Alexandre (331 av. J.-C.)

La phalange et la cavalerie thessalienne existent déjà ; il manque la garde, les Compagnons et les troupes légères d'élite.

#### Compagnons : cav_macedonienne.png

Les Hetairoi, environ 2 000 à Gaugamèles, menés par Alexandre en personne. Batailles : Gaugamèles.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed bronze, linen, leather and horse hair, historically accurate, 331 BC. Macedonian Companion cavalryman of Alexander the Great on a strong dark horse, bronze Boeotian helmet with a white plume, white linen corselet (linothorax) with bronze scales, purple and yellow cloak, no shield, long cornel-wood lance (xyston) couched underarm, curved kopis sword at the hip, leopard skin saddle cloth, no stirrups --ar 4:5 --sref LIEN --no stirrups, shield, lance rest, medieval armour, Roman armour, plate barding, text, watermark, cropped hooves, multiple riders
```

À vérifier : pas de bouclier, lance xyston longue, casque béotien.

#### Hypaspistes : hypaspistes.png

Environ 3 000 hommes de la garde, dont l'agéma royale, placés à droite de la phalange. Batailles : Gaugamèles.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, braced combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 331 BC. Macedonian hypaspist, elite guard infantryman of Alexander the Great, fit man in his late twenties, bronze Phrygian helmet with cheek pieces and a crest, white linen corselet (linothorax), red tunic, large round bronze-faced hoplite shield (aspis) with a Macedonian star, thrusting spear about 2.5 m held overhand, short sword at the hip, bronze greaves --ar 4:5 --sref LIEN --no sarissa pike, Roman armour, lorica segmentata, medieval armour, oval shield, text, watermark, cropped feet, multiple characters
```

À vérifier : lance de longueur normale (pas de sarisse), grand bouclier rond, casque phrygien.

#### Agrianes : agrianes.png

Arrien cite les Agrianes à presque toutes les batailles d'Alexandre ; à Gaugamèles, ils tuent les conducteurs des chars à faux. Batailles : Gaugamèles, Pydna.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, throwing a javelin, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 331 BC. Agrianian light infantryman from the Balkan mountains serving Alexander, lean bearded man, Thracian fox-skin cap, patterned wool cloak (zeira) wrapped around the body, no armour, small crescent-shaped wicker shield (pelte), bundle of javelins in the shield hand, one javelin drawn back to throw, high fawn-skin boots --ar 4:5 --sref LIEN --no Roman armour, lorica segmentata, medieval armour, bow, text, watermark, cropped feet, multiple characters
```

À vérifier : bonnet en peau de renard, bouclier en croissant, javelots, aucune armure.

#### Archers crétois : archers_cretois.png

Les archers crétois servent Alexandre, puis encore Persée à Pydna. Batailles : Gaugamèles, Pydna.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, drawing a bow, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 331 BC. Cretan mercenary archer of the Macedonian army, lean dark-haired man, short sleeveless tunic in undyed wool, no helmet, small bronze buckler slung on the back, composite recurve bow fully drawn with an arrow, quiver on the hip, bare legs, leather sandals --ar 4:5 --sref LIEN --no crossbow, longbow, medieval armour, rectangular shield, Roman armour, text, watermark, cropped feet, multiple characters
```

À vérifier : arc composite recourbé (pas d'arc long), petit bouclier dans le dos.

### Peuple ennemi : Sparte (Leuctres, 371 av. J.-C.)

Les alliés péloponnésiens de Sparte réutilisent `hoplites`, `psiloi` et `cav_grecque`.

#### Hoplites spartiates : hoplites_spartiates.png

Environ 700 Spartiates combattent à Leuctres ; 400 y meurent, avec le roi Cléombrote. Batailles : Leuctres.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, braced combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 371 BC. Spartan citizen hoplite (Spartiate) at Leuctra, bearded man in his thirties with long hair worn in locks, bronze conical pilos helmet, bronze bell cuirass over a crimson chiton, crimson cloak (phoinikis), bronze greaves, large round convex bronze-faced shield (aspis) painted with a red lambda, long thrusting spear held overhand, short curved kopis sword at the hip --ar 4:5 --sref LIEN --no Roman armour, lorica segmentata, medieval armour, Spartan movie costume, leather briefs, bare chest, abs, sarissa pike, text, watermark, cropped feet, multiple characters
```

À vérifier : torse couvert d'une cuirasse (pas le costume du film 300), casque pilos, lambda sur le bouclier.

### Peuple ennemi : Perses (490 et 331 av. J.-C.)

L'armée achéménide de Datis à Marathon, puis celle de Darius III à Gaugamèles. Tenue iranienne : bonnet de feutre, manches, pantalon ; jamais de turban ni de cimeterre.

#### Sparabara : sparabara.png

Le premier rang de l'infanterie perse plante ses grands boucliers d'osier ; les archers tirent par-dessus. Batailles : Marathon.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, braced stance behind a shield, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 490 BC. Persian sparabara front-rank infantryman of the Achaemenid army, bearded Iranian man, soft felt cap with cheek flaps (tiara), sleeved tunic over trousers, light quilted corselet, very large rectangular wicker shield (spara) as tall as his chest planted in front of him, short spear in the right hand, bow case and quiver on the left hip, short dagger (akinakes), soft leather shoes --ar 4:5 --sref LIEN --no turban, scimitar, Arab dress, Ottoman armour, medieval armour, Roman armour, Roman scutum, plate armour, text, watermark, cropped feet, multiple characters
```

À vérifier : bouclier d'osier rectangulaire très grand, pas de turban ni de cimeterre.

#### Immortels : immortels.png

Hérodote appelle Immortels les dix mille de la garde ; les mille meilleurs portent une pomme d'or au talon de la lance. Batailles : Gaugamèles.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, braced combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 331 BC. Achaemenid Persian Immortal of the royal guard, bearded Persian man, soft felt cap (tiara), long sleeved tunic richly embroidered over iron scale armour, trousers, spear held upright with a golden apple-shaped counterweight at its butt, composite bow in a bow case and a quiver on the back, small wicker shield, short dagger (akinakes), soft leather shoes --ar 4:5 --sref LIEN --no turban, scimitar, Arab dress, Ottoman armour, medieval armour, Roman armour, longbow, plate armour, mask, text, watermark, cropped feet, multiple characters
```

À vérifier : contrepoids en forme de pomme au bas de la lance, arc composite, pas de masque ni de costume fantastique.

#### Saces : saces.png

Hérodote rapporte que les Perses et les Saces, au centre, enfoncent la ligne athénienne à Marathon. Batailles : Marathon.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, swinging an axe, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 490 BC. Saka warrior of the steppes serving the Persian king, bearded Central Asian man, tall stiff pointed felt cap, belted leather caftan, trousers tucked into soft boots, sagaris battle axe raised to strike, composite bow in a gorytos case at the left hip, short dagger, no shield --ar 4:5 --sref LIEN --no turban, scimitar, Mongol armour, medieval armour, horned helmet, Roman armour, text, watermark, cropped feet, multiple characters
```

À vérifier : bonnet haut et pointu, hache sagaris, étui d'arc (gorytos).

#### Archers perses : archers_perses.png

L'arc est l'arme principale de l'infanterie perse selon Hérodote. Batailles : Marathon, Gaugamèles.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, drawing a bow, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 490 BC. Persian archer of the Achaemenid army, young bearded Iranian man, soft felt cap (tiara), sleeved tunic and trousers, no armour, large composite recurve bow fully drawn with a cane arrow, quiver on the hip, short dagger (akinakes), soft leather shoes --ar 4:5 --sref LIEN --no longbow, crossbow, turban, scimitar, Arab dress, medieval armour, text, watermark, cropped feet, multiple characters
```

À vérifier : arc composite (pas d'arc long), flèches en roseau, pas de turban.

#### Cavalerie perse : cav_perse.png

La cavalerie est la meilleure arme de Darius III ; à Marathon, sa présence est discutée. Batailles : Marathon, Gaugamèles.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed bronze, scale, wool and horse hair, historically accurate, 331 BC. Persian noble cavalryman of Darius III on a tall Nisaean horse, Phrygian-style bronze helmet, bronze scale corselet over a purple sleeved tunic, trousers, two cornel-wood javelins (palta) held overhand, short curved sword (kopis) at the hip, saddle cloth with fringes, horse with a bronze frontlet, no stirrups --ar 4:5 --sref LIEN --no stirrups, turban, scimitar, Arab dress, Ottoman armour, medieval armour, lance rest, text, watermark, cropped hooves, multiple riders
```

À vérifier : deux javelots, pas d'étriers, pas de turban.

#### Cavalerie bactrienne : cav_bactrienne.png

Arrien place les Bactriens et les Saces de Bessos sur l'aile gauche perse à Gaugamèles. Batailles : Gaugamèles.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed iron scale, leather and horse hair, historically accurate, 331 BC. Bactrian heavy cavalryman of Bessus at Gaugamela on a sturdy steppe horse, iron helmet, long iron scale armour coat, trousers, horse with a scale frontlet and breastplate, heavy spear held overhand, short sword, bow case at the saddle, no stirrups --ar 4:5 --sref LIEN --no stirrups, turban, scimitar, medieval armour, Mongol armour, full plate barding, text, watermark, cropped hooves, multiple riders
```

À vérifier : armure d'écailles, protection partielle du cheval, pas d'étriers.

#### Chars à faux : chars_fauchants.png

Darius aligne environ 200 chars à faux à Gaugamèles ; les Macédoniens ouvrent leurs rangs et les laissent passer. Batailles : Gaugamèles.

```text
Photorealistic full-body render, cinematic game-trailer quality, single scythed war chariot alone, centered, entire chariot, horses and crew visible, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed wood, iron, bronze and horse hair, historically accurate, 331 BC. Achaemenid Persian scythed chariot charging, heavy two-wheeled chariot pulled by four horses in a row protected by bronze scale barding, long curved iron scythe blades projecting from the wheel hubs and under the axle, single armoured Persian driver in a scale coat and helmet standing in a high-sided box, dust flying, no stirrups --ar 4:5 --sref LIEN --no stirrups, Egyptian chariot, Roman chariot, four-wheeled cart, medieval armour, fantasy blades, text, watermark, cropped wheels, more than four horses
```

À vérifier : quatre chevaux de front, lames aux moyeux, un seul conducteur.

#### Kardakes : kardakes.png

Arrien cite les kardakes à Issos en 333 av. J.-C. ; leur nature exacte reste discutée. Batailles : Gaugamèles.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, braced combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 331 BC. Persian kardakes infantryman of Darius III armed in the hoplite manner, young beardless Iranian man, soft felt cap under a simple bronze helmet, padded linen corselet over a sleeved tunic, trousers, large round wooden shield, thrusting spear held overhand, short dagger (akinakes) --ar 4:5 --sref LIEN --no turban, scimitar, Arab dress, Ottoman armour, medieval armour, Roman armour, text, watermark, cropped feet, multiple characters
```

À vérifier : mélange de tenue perse (pantalon, manches) et d'équipement d'hoplite.

## Gaulois

Campagne gauloise, de l'Allia à Gergovie. La même fiche sert pour plusieurs batailles : seule la date change. Aucun casque à cornes ni ailé, aucune armure romaine.

### Gaule (390 à 52 av. J.-C.)

Guerriers, nobles, cavaliers, chars et archers.

#### Guerriers gaulois : guerriers_gaulois.png

Le guerrier gaulois type, qui sert de l'Allia à Gergovie : seule la date change. Batailles : Allia, Télamon, Gergovie.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, charging stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 225 BC. Gallic warrior of the Insubres or Boii, tall man with long moustache and lime-stiffened hair, bare chest with a twisted bronze torc at the neck, checked wool trousers, light cloak pinned at the shoulder, tall flat oval wooden shield painted with a Celtic pattern with a central spine and iron boss, long straight iron slashing sword raised to strike, spear in the shield hand, leather shoes --ar 4:5 --sref LIEN --no horned helmet, winged helmet, viking, medieval armour, lorica segmentata, Roman armour, rectangular shield, tartan kilt, text, watermark, cropped feet, multiple characters
```

À vérifier : pas de casque à cornes, bouclier ovale plat à nervure centrale, torque au cou.

#### Soldures : soldures.png

César décrit les soldurii des chefs aquitains et gaulois, liés à leur chef par un serment de mort. Batailles : Allia, Gergovie.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, commanding combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 52 BC. Gallic noble warrior sworn to his chief (soldurius), man in his thirties with long moustache, iron Celtic helmet with cheek guards and a bronze crest knob, iron ring mail shirt with shoulder capes, gold torc, red and blue checked cloak pinned with a brooch, flat oval shield richly decorated, long sword in a decorated scabbard, spear held ready --ar 4:5 --sref LIEN --no horned helmet, winged helmet, viking, medieval armour, lorica segmentata, Roman armour, tartan kilt, text, watermark, cropped feet, multiple characters
```

À vérifier : cotte de mailles à pèlerine (invention gauloise), torque en or, pas de casque à cornes.

#### Gésates : gesates.png

Polybe raconte que les Gésates jettent leurs vêtements et se placent nus devant l'armée à Télamon. Batailles : Télamon.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, charging stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 225 BC. Gaesatae warrior from beyond the Alps at Telamon, tall muscular man with long lime-stiffened blond hair and moustache, fighting naked as described by Polybius, wearing only a heavy gold torc and gold armlets and a sword belt, body partly hidden behind a narrow flat oval Celtic shield held low, long iron sword raised to strike, tasteful heroic classical statue style --ar 4:5 --sref LIEN --no horned helmet, winged helmet, viking, armour, mail, trousers, Roman armour, tartan kilt, explicit nudity, text, watermark, cropped feet, multiple characters
```

À vérifier : torques et bracelets d'or, aucun vêtement ni armure ; si Midjourney refuse la consigne, ajoute « short loincloth » et retire « explicit nudity » de la liste d'exclusion.

#### Cavalerie gauloise : cav_gauloise.png

La cavalerie gauloise, que Rome recrute ensuite comme auxiliaire. Batailles : Allia, Télamon, Gergovie.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed iron, bronze, wool and horse hair, historically accurate, around 225 BC. Gallic noble cavalryman on a grey horse, iron Celtic helmet with cheek guards, iron ring mail shirt, checked wool trousers and cloak, long straight Celtic sword, flat oval shield, spear held overhand, four-horned Celtic saddle, no stirrups --ar 4:5 --sref LIEN --no stirrups, horned helmet, winged helmet, viking, lorica segmentata, Roman legionary armour, medieval armour, text, watermark, cropped hooves, multiple riders
```

À vérifier : selle à quatre cornes, pas d'étriers, pas de casque à cornes.

#### Chars gaulois : chars_gaulois.png

Polybe place chars et chariots sur les ailes de l'armée gauloise à Télamon. Batailles : Allia, Télamon.

```text
Photorealistic full-body render, cinematic game-trailer quality, single light Celtic war chariot alone, centered, entire chariot, horses and crew visible, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed wood, iron, wicker and horse hair, historically accurate, 225 BC. Light two-wheeled Celtic war chariot with open wicker sides and iron-rimmed spoked wheels, pulled by two small horses at the gallop, driver holding the reins, warrior with a torc and checked trousers standing behind him and throwing a javelin, oval shield at his side, no stirrups --ar 4:5 --sref LIEN --no stirrups, scythed wheels, four-wheeled cart, Roman chariot, Egyptian chariot, horned helmet, text, watermark, cropped wheels, more than two horses
```

À vérifier : deux chevaux, caisse ouverte en osier, aucune faux sur les roues.

#### Archers gaulois : archers_gaulois.png

César écrit que Vercingétorix ordonne de rassembler tous les archers de Gaule. Batailles : Allia, Gergovie.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, drawing a bow, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 52 BC. Gallic archer of Vercingetorix's army, young man with a moustache, bare-headed, belted wool tunic and checked trousers, no armour, simple wooden self bow of moderate length drawn with an arrow, quiver on the back, long knife at the belt, leather shoes --ar 4:5 --sref LIEN --no longbow, crossbow, horned helmet, viking, medieval armour, Roman armour, tartan kilt, text, watermark, cropped feet, multiple characters
```

À vérifier : arc simple en bois de longueur moyenne (pas d'arc long anglais), aucune armure.

### Peuple ennemi : Rome

Les Romains de l'Allia (`hoplites_romains`, `leves_romains`) et de Gergovie (`legionnaires`, `cav_germanique`) sont décrits dans la section Rome. À Télamon, l'armée consulaire réutilise les troupes de Cynoscéphales.

## Celtes

Campagne des autres peuples celtes : Galates d'Asie Mineure, Bretons de Boudicca, Calédoniens de Calgacus. Pas de kilt ni de tartan, pas de claymore : ce sont des anachronismes de plusieurs siècles.

### Galates (vers 275 av. J.-C.)

Les Celtes passés en Asie Mineure.

#### Guerriers galates : galates.png

Les Galates franchissent l'Hellespont vers 278 av. J.-C. et ravagent l'Asie Mineure. Batailles : Bataille des éléphants.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, charging stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 275 BC. Galatian Celtic warrior in Asia Minor, tall man with long reddish hair and moustache, bronze torc, bare chest under a short cloak, checked wool trousers, tall flat oval wooden shield with a spine and an iron boss painted with a Celtic pattern, long iron sword raised to strike, spear in the shield hand --ar 4:5 --sref LIEN --no horned helmet, winged helmet, viking, medieval armour, lorica segmentata, Roman armour, tartan kilt, text, watermark, cropped feet, multiple characters
```

À vérifier : mêmes repères que le guerrier gaulois, pas de casque à cornes.

#### Cavalerie galate : cav_galate.png

Lucien attribue aux Galates une cavalerie très nombreuse face à Antiochos. Batailles : Bataille des éléphants.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed iron, bronze, wool and horse hair, historically accurate, around 275 BC. Galatian Celtic noble cavalryman on a chestnut horse, iron Celtic helmet with cheek guards, iron ring mail shirt, gold torc, checked cloak, long straight sword, flat oval shield, spear held overhand, four-horned Celtic saddle, no stirrups --ar 4:5 --sref LIEN --no stirrups, horned helmet, winged helmet, viking, lorica segmentata, Roman armour, medieval armour, text, watermark, cropped hooves, multiple riders
```

À vérifier : selle à quatre cornes, pas d'étriers.

#### Chars galates : chars_galates.png

Lucien parle de chars à deux chevaux et de chars à faux dans l'armée galate. Batailles : Bataille des éléphants.

```text
Photorealistic full-body render, cinematic game-trailer quality, single light Celtic war chariot alone, centered, entire chariot, horses and crew visible, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed wood, iron, wicker and horse hair, historically accurate, around 275 BC. Light two-wheeled Galatian war chariot with wicker sides and iron-rimmed spoked wheels, pulled by two horses at the gallop, driver leaning forward with the reins, Celtic warrior with a torc standing behind him with a javelin raised and an oval shield, no stirrups --ar 4:5 --sref LIEN --no stirrups, four-wheeled cart, Roman chariot, Egyptian chariot, horned helmet, text, watermark, cropped wheels, more than two horses
```

À vérifier : deux chevaux, caisse en osier.

### Bretons (60 ou 61 apr. J.-C.)

Les Icènes et leurs alliés, peints au pastel.

#### Guerriers bretons : guerriers_bretons.png

César rapporte que les Bretons se teignent au pastel pour paraître plus terribles au combat. Batailles : Watling Street.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, charging stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 60 AD. British Celtic warrior of the Iceni revolt, man with long hair and moustache, body painted with blue woad designs, bronze torc, bare chest, checked wool trousers, short cloak, flat oval wooden shield with bronze fittings, long iron sword raised to strike, spear in the shield hand --ar 4:5 --sref LIEN --no horned helmet, winged helmet, viking, medieval armour, lorica segmentata, Roman armour, tartan kilt, claymore, face paint stripes, text, watermark, cropped feet, multiple characters
```

À vérifier : motifs bleus au pastel sur le corps, pas de kilt ni de tartan, pas de casque à cornes.

#### Chars bretons : chars_bretons.png

César décrit les conducteurs bretons courant sur le timon en pleine vitesse. Batailles : Watling Street.

```text
Photorealistic full-body render, cinematic game-trailer quality, single light British war chariot alone, centered, entire chariot, horses and crew visible, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed wood, iron, wicker and horse hair, historically accurate, 60 AD. Light two-wheeled British war chariot with open wicker sides, bronze-decorated yoke and iron-rimmed spoked wheels, pulled by two small ponies at full gallop, driver holding the reins, woad-painted warrior standing on the pole throwing a javelin, no stirrups --ar 4:5 --sref LIEN --no stirrups, scythed wheels, four-wheeled cart, Roman chariot, Egyptian chariot, horned helmet, tartan kilt, text, watermark, cropped wheels, more than two horses
```

À vérifier : petits chevaux, caisse ouverte, pas de faux.

### Calédoniens (83 apr. J.-C.)

Les tribus du nord de la Bretagne décrites par Tacite.

#### Guerriers calédoniens : guerriers_caledoniens.png

Tacite leur donne d'immenses épées sans pointe et de courts boucliers, peu faits pour la mêlée serrée. Batailles : Mons Graupius.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, charging stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 83 AD. Caledonian warrior of northern Britain at Mons Graupius, rangy man with long red hair and beard, bare chest, wool trousers, heavy wool cloak, small round wooden shield (buckler) with an iron boss, very long iron slashing sword with a blunt rounded tip raised to strike, no helmet, no armour --ar 4:5 --sref LIEN --no horned helmet, winged helmet, viking, medieval armour, lorica segmentata, Roman armour, tartan kilt, claymore, pointed sword, large shield, text, watermark, cropped feet, multiple characters
```

À vérifier : petit bouclier rond, épée longue à bout arrondi, pas de kilt ni de claymore.

#### Chars calédoniens : chars_caledoniens.png

Tacite décrit des chars qui remplissent la plaine puis s'écrasent sur le terrain accidenté. Batailles : Mons Graupius.

```text
Photorealistic full-body render, cinematic game-trailer quality, single light Caledonian war chariot alone, centered, entire chariot, horses and crew visible, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed wood, iron, wicker and horse hair, historically accurate, 83 AD. Light two-wheeled Caledonian war chariot with wicker sides and iron-rimmed spoked wheels, pulled by two shaggy ponies over rough heather ground, driver gripping the reins, red-haired warrior with a small round shield and a javelin raised, no stirrups --ar 4:5 --sref LIEN --no stirrups, scythed wheels, four-wheeled cart, Roman chariot, Egyptian chariot, horned helmet, tartan kilt, text, watermark, cropped wheels, more than two horses
```

À vérifier : poneys hirsutes, caisse en osier, pas de faux.

### Peuple ennemi : Séleucides (vers 275 av. J.-C.)

La phalange et les peltastes d'Antiochos réutilisent les troupes existantes.

#### Éléphants séleucides : elephants_seleucides.png

Selon Lucien, Antiochos Ier n'a que seize éléphants, mais leur charge met la cavalerie galate en déroute. Batailles : Bataille des éléphants.

```text
Photorealistic full-body render, cinematic game-trailer quality, single war elephant alone, centered, entire animal visible including feet, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed wrinkled skin, wood, bronze and leather, historically accurate, around 275 BC. Large Indian war elephant of King Antiochus I, small ears, long tusks fitted with iron tips, red war blanket with bronze bells, small wooden fighting tower strapped on its back with two Macedonian soldiers holding long spears and javelins, Indian mahout on its neck with a goad, trunk raised, charging toward the viewer --ar 4:5 --sref LIEN --no African savanna elephant, large ears, fantasy armour, castle, text, watermark, cropped feet, multiple elephants
```

À vérifier : éléphant d'Asie (petites oreilles), petite tour, pas de château fantastique.

#### Cavalerie séleucide : cav_seleucide.png

La cavalerie royale d'Antiochos, encore armée à la macédonienne (les cataphractes viendront plus tard). Batailles : Bataille des éléphants.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed bronze, linen, leather and horse hair, historically accurate, around 275 BC. Seleucid heavy cavalryman of Antiochus I on a tall horse, bronze Boeotian helmet with a plume, bronze muscle cuirass over a red tunic, purple cloak, no shield, long lance (xyston) held underarm, sword at the hip, saddle cloth with a leopard skin, no stirrups --ar 4:5 --sref LIEN --no stirrups, shield, cataphract, full plate barding, medieval armour, Roman armour, text, watermark, cropped hooves, multiple riders
```

À vérifier : pas de cataphracte ni de caparaçon complet, pas d'étriers.

### Peuple ennemi : Rome

Les légionnaires, auxiliaires, cavaliers et archers de Watling Street et Mons Graupius sont décrits dans la section Rome.

## Généraux

Un général par camp et par bataille. Les portraits sont des reconstitutions : on ne connaît le visage que de quelques-uns (bustes, monnaies, mosaïque d'Alexandre). Quand aucun portrait n'existe, la consigne le précise par « historical reconstruction, no known likeness ». Les généraux romains utilisent la figurine `genR`, les autres `genM`. Boudicca et Darius III sont représentés sur leur char, Miltiade, Épaminondas, Cléombrote et Agricola à pied, comme ils ont combattu.

| Fichier | Général | Camp | Bataille |
|---|---|---|---|
| `gen_scipion.png` | Scipion | joueur | Zama |
| `gen_hannibal.png` | Hannibal | ennemi | Zama |
| `gen_paullus.png` | Paul Émile | joueur | Pydna |
| `gen_persee.png` | Persée | ennemi | Pydna |
| `gen_miltiade.png` | Miltiade | joueur | Marathon |
| `gen_datis.png` | Datis | ennemi | Marathon |
| `gen_epaminondas.png` | Épaminondas | joueur | Leuctres |
| `gen_cleombrote.png` | Cléombrote | ennemi | Leuctres |
| `gen_alexandre.png` | Alexandre | joueur | Gaugamèles |
| `gen_darius.png` | Darius III | ennemi | Gaugamèles |
| `gen_brennus.png` | Brennus | joueur | Allia |
| `gen_sulpicius.png` | Sulpicius | ennemi | Allia |
| `gen_aneroeste.png` | Anéroeste | joueur | Télamon |
| `gen_papus.png` | Papus | ennemi | Télamon |
| `gen_vercingetorix.png` | Vercingétorix | joueur | Gergovie |
| `gen_cesar.png` | César | ennemi | Gergovie |
| `gen_galate.png` | Chef galate | joueur | Bataille des éléphants |
| `gen_antiochos.png` | Antiochos Ier | ennemi | Bataille des éléphants |
| `gen_boudicca.png` | Boudicca | joueur | Watling Street |
| `gen_suetonius.png` | Suetonius Paulinus | ennemi | Watling Street |
| `gen_calgacus.png` | Calgacus | joueur | Mons Graupius |
| `gen_agricola.png` | Agricola | ennemi | Mons Graupius |

#### Scipion : gen_scipion.png

Bustes discutés ; le portrait reste une reconstitution. Batailles : Zama.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 202 BC. Scipio Africanus, Roman general aged thirty-four, clean-shaven, short curly hair, bare-headed holding an Attic helmet with a red crest, ornate bronze muscle cuirass, scarlet general's cloak, mounted on a white horse, pointing forward, no stirrups --ar 4:5 --sref LIEN --no stirrups, lorica segmentata, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : imberbe, cuirasse musclée, cape écarlate.

#### Hannibal : gen_hannibal.png

Aucun portrait sûr ; il a perdu un œil en 217 av. J.-C. Batailles : Zama.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 202 BC. Hannibal Barca, Carthaginian general aged forty-five, dark curly hair and short greying beard, a cloth patch over his right eye, bronze muscle cuirass, deep red Carthaginian cloak, mounted on a dark horse, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, lorica segmentata, turban, scimitar, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : bandeau sur un œil, barbe, pas de turban.

#### Paul Émile : gen_paullus.png

Aucun portrait sûr. Batailles : Pydna.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 168 BC. Lucius Aemilius Paullus, Roman consul in his early sixties, lean clean-shaven face, short grey hair, bronze Attic helmet with a red crest, bronze muscle cuirass, scarlet general's cloak, mounted on a bay horse, arm raised to give the signal, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, lorica segmentata, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : homme âgé, imberbe, équipement de la République.

#### Persée : gen_persee.png

Ses monnaies donnent un portrait idéalisé. Batailles : Pydna.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 168 BC. King Perseus of Macedon, man in his forties with a short curly beard, white royal diadem band in his hair, gilded muscle cuirass, purple cloak, mounted on a grey horse, sword drawn, no stirrups --ar 4:5 --sref LIEN --no stirrups, lorica segmentata, Roman armour, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : diadème en bandeau (pas de couronne), barbe courte.

#### Miltiade : gen_miltiade.png

Un buste romain lui est attribué, sans certitude ; à Marathon, les stratèges combattent à pied. Batailles : Marathon.

```text
Photorealistic full-body render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 490 BC. Miltiades, Athenian general around sixty, grey beard, bronze Corinthian helmet pushed back on his head, bronze bell cuirass over a red chiton, large round aspis shield at his side, spear held upright, standing on foot, historical reconstruction, no known likeness --ar 4:5 --sref LIEN --no Roman armour, medieval armour, crown, plate armour, Spartan movie costume, text, watermark, cropped feet, multiple characters
```

À vérifier : casque corinthien relevé, à pied, cuirasse.

#### Datis : gen_datis.png

Aucun portrait connu. Batailles : Marathon.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 490 BC. Datis the Mede, Persian commander, bearded man in his fifties, Median felt cap with neck flaps, richly embroidered sleeved Median coat over iron scale armour, trousers, akinakes dagger in a decorated scabbard, mounted on a white Nisaean horse, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, turban, scimitar, Arab dress, Ottoman armour, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : tenue mède (bonnet, manches, pantalon), pas de turban.

#### Épaminondas : gen_epaminondas.png

Aucun portrait sûr. Batailles : Leuctres.

```text
Photorealistic full-body render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 371 BC. Epaminondas, Theban general in his late forties, short dark beard, thoughtful face, bronze pilos helmet, white linen corselet, dark red chiton, round shield with the club of Heracles at his side, spear held upright, standing on foot, historical reconstruction, no known likeness --ar 4:5 --sref LIEN --no Corinthian helmet, Roman armour, medieval armour, crown, plate armour, Spartan movie costume, text, watermark, cropped feet, multiple characters
```

À vérifier : casque pilos, massue d'Héraclès, à pied.

#### Cléombrote : gen_cleombrote.png

Aucun portrait connu. Batailles : Leuctres.

```text
Photorealistic full-body render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 371 BC. King Cleombrotus I of Sparta, man in his forties with long hair in locks and a full beard, bronze pilos helmet, bronze bell cuirass, crimson cloak, round shield with a red lambda, spear held upright, standing on foot, historical reconstruction, no known likeness --ar 4:5 --sref LIEN --no Roman armour, medieval armour, crown, plate armour, Spartan movie costume, bare chest, text, watermark, cropped feet, multiple characters
```

À vérifier : torse cuirassé, cheveux longs, lambda.

#### Alexandre : gen_alexandre.png

Portrait connu par les bustes et la mosaïque d'Alexandre ; Plutarque décrit son équipement à Gaugamèles. Batailles : Gaugamèles.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 331 BC. Alexander the Great aged twenty-five, clean-shaven, thick tousled hair, polished iron helmet shining like silver with a white plume, iron gorget, double linen corselet, purple cloak, riding Bucephalus, a black horse with a white star on the forehead, spear raised, no stirrups --ar 4:5 --sref LIEN --no stirrups, Roman armour, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : imberbe, casque de fer brillant, cheval noir à étoile blanche.

#### Darius III : gen_darius.png

Seul un visage sur la mosaïque d'Alexandre ; il combat depuis un char. Batailles : Gaugamèles.

```text
Photorealistic full-body render, cinematic game-trailer quality, single chariot with its driver and one standing figure alone, centered, entire chariot, horses and figure visible, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 331 BC. Darius III, Achaemenid Great King in his forties, long curled black beard, tall cylindrical royal tiara, long purple and white royal robe over armour, bow in hand, standing in a richly decorated two-wheeled royal war chariot pulled by two horses with a charioteer, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, turban, scimitar, Arab dress, Ottoman armour, medieval armour, plate armour, text, watermark, cropped wheels, multiple characters
```

À vérifier : char royal, tiare haute, barbe bouclée.

#### Brennus : gen_brennus.png

Aucun portrait connu ; personnage en partie légendaire. Batailles : Allia.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 390 BC. Brennus, chief of the Senones Gauls, powerful man in his forties with long moustache and lime-stiffened hair, conical bronze Celtic helmet, heavy gold torc, bare chest under a checked wool cloak, checked trousers, long iron sword, flat oval shield, mounted on a grey horse, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, horned helmet, winged helmet, viking, lorica segmentata, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : pas de casque à cornes ni ailé, torque en or.

#### Sulpicius : gen_sulpicius.png

Aucun portrait connu. Batailles : Allia.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 390 BC. Quintus Sulpicius Longus, archaic Roman military tribune in his forties, short beard, bronze Negau-type Etrusco-Italic helmet with a crest, bronze muscle cuirass, purple-bordered cloak, round shield, mounted on a dark horse, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, lorica segmentata, Montefortino helmet, oval shield, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : équipement étrusque archaïque, pas de bouclier ovale.

#### Anéroeste : gen_aneroeste.png

Aucun portrait connu. Batailles : Télamon.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 225 BC. Aneroestes, king of the Gaesatae, tall man in his forties with long lime-stiffened blond hair and moustache, iron Celtic helmet with bronze fittings, heavy gold torc and gold armlets, iron ring mail shirt, checked cloak, long sword, mounted on a white horse, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, horned helmet, winged helmet, viking, lorica segmentata, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : or abondant (torque, bracelets), pas de casque à cornes.

#### Papus : gen_papus.png

Aucun portrait connu. Batailles : Télamon.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 225 BC. Lucius Aemilius Papus, Roman consul in his forties, clean-shaven, bronze Montefortino helmet with a tall red crest, bronze muscle cuirass, scarlet general's cloak, mounted on a bay horse, sword raised, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, lorica segmentata, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : équipement de la République, cape écarlate.

#### Vercingétorix : gen_vercingetorix.png

Ses monnaies montrent un visage idéalisé ; le portrait reste une reconstitution. Batailles : Gergovie.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 52 BC. Vercingetorix, Arvernian Gallic leader around thirty, long hair and moustache, iron Celtic helmet with cheek guards and a bronze crest knob, iron ring mail shirt with shoulder capes, gold torc, red and blue checked cloak, long sword, mounted on a black horse, historical reconstruction, no stirrups --ar 4:5 --sref LIEN --no stirrups, horned helmet, winged helmet, viking, lorica segmentata, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : pas de casque ailé (cliché du XIXe siècle), cotte de mailles.

#### César : gen_cesar.png

Portrait connu par les bustes et les monnaies. Batailles : Gergovie.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 52 BC. Julius Caesar, Roman general aged forty-eight, lean face, high forehead, receding hair, clean-shaven, bronze muscle cuirass, bright red general's cloak, mounted on a bay horse, arm raised, no stirrups --ar 4:5 --sref LIEN --no stirrups, lorica segmentata, laurel wreath, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : visage maigre, front dégarni, pas de couronne de laurier au combat.

#### Chef galate : gen_galate.png

Nom et visage inconnus. Batailles : Bataille des éléphants.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 275 BC. Galatian Celtic war chief in Asia Minor, man in his forties with long reddish hair and moustache, iron Celtic helmet with bronze fittings, gold torc, iron ring mail shirt, checked cloak, long sword, mounted on a chestnut horse, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, horned helmet, winged helmet, viking, lorica segmentata, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : pas de casque à cornes.

#### Antiochos Ier : gen_antiochos.png

Ses monnaies donnent un portrait réaliste, au visage marqué. Batailles : Bataille des éléphants.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 275 BC. King Antiochus I Soter of the Seleucid Empire, man around fifty with a heavy aged face, clean-shaven, white royal diadem band, gilded muscle cuirass, purple cloak, mounted on a grey horse, spear held upright, no stirrups --ar 4:5 --sref LIEN --no stirrups, Roman armour, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : diadème en bandeau, visage âgé, imberbe.

#### Boudicca : gen_boudicca.png

Cassius Dion la décrit grande, aux cheveux fauves jusqu'aux hanches, avec un grand torque d'or. Batailles : Watling Street.

```text
Photorealistic full-body render, cinematic game-trailer quality, single chariot with its driver and one standing figure alone, centered, entire chariot, horses and figure visible, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 60 AD. Boudicca, queen of the Iceni, very tall woman in her thirties with a mass of long tawny red hair down to her hips, piercing gaze, great twisted gold torc, multicoloured wool tunic, thick cloak fastened with a brooch, holding a spear, standing in a light two-wheeled British war chariot pulled by two ponies with a driver, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, horned helmet, winged helmet, viking, tartan kilt, metal bikini, fantasy armour, medieval armour, crown, plate armour, text, watermark, cropped wheels, multiple characters
```

À vérifier : femme, char léger, cheveux longs fauves, pas d'armure fantaisiste.

#### Suetonius Paulinus : gen_suetonius.png

Aucun portrait connu. Batailles : Watling Street.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 60 AD. Gaius Suetonius Paulinus, Roman governor and general in his fifties, stern clean-shaven face, short grey hair, bronze muscle cuirass with pteruges, red general's cloak (paludamentum), mounted on a bay horse with a four-horned saddle, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, laurel wreath, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : cuirasse musclée, selle à quatre cornes, pas de couronne.

#### Calgacus : gen_calgacus.png

Connu seulement par Tacite ; son existence même est discutée. Batailles : Mons Graupius.

```text
Photorealistic full-body render, cinematic game-trailer quality, single horse and rider alone, centered, entire horse and rider visible including hooves, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 83 AD. Calgacus, Caledonian war leader, tall man in his forties with long red hair and beard, bare chest under a heavy wool cloak fastened with a bronze brooch, gold torc, small round shield, very long sword with a blunt tip, mounted on a sturdy pony, historical reconstruction, no known likeness, no stirrups --ar 4:5 --sref LIEN --no stirrups, horned helmet, winged helmet, viking, tartan kilt, claymore, medieval armour, crown, plate armour, text, watermark, cropped hooves, multiple characters
```

À vérifier : pas de kilt ni de claymore, petit bouclier rond.

#### Agricola : gen_agricola.png

Aucun portrait sûr ; Tacite dit qu'il combat à pied ce jour-là. Batailles : Mons Graupius.

```text
Photorealistic full-body render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, commanding pose, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 83 AD. Gnaeus Julius Agricola, Roman governor and general aged forty-three, clean-shaven, short dark hair, bronze muscle cuirass with pteruges, red general's cloak (paludamentum), standing on foot in front of the legionary standards, sword at his side, historical reconstruction, no known likeness --ar 4:5 --sref LIEN --no laurel wreath, medieval armour, crown, plate armour, text, watermark, cropped feet, multiple characters
```

À vérifier : à pied, cuirasse musclée, cape rouge.



## Compléments (troupes ajoutées pendant la conception des batailles)

#### Guerriers éduens : gaulois_eduens.png

Les Éduens, alliés de César, apparaissent sur le flanc à Gergovie ; César dit qu'ils avaient l'épaule droite découverte. Batailles : Gergovie.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, advancing stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, 52 BC. Aeduan Gallic warrior allied to Caesar, man in his twenties with a long moustache, simple iron Celtic helmet with cheek guards, belted wool tunic and checked trousers, right shoulder left bare as a recognition sign, tall flat oval wooden shield with a central spine and iron boss, spear held overhand, long iron sword in a scabbard at the right hip --ar 4:5 --sref LIEN --no horned helmet, winged helmet, viking, medieval armour, lorica segmentata, Roman armour, rectangular shield, tartan kilt, text, watermark, cropped feet, multiple characters
```

À vérifier : épaule droite nue, pas de casque à cornes, bouclier ovale plat.

#### Frondeurs bretons : celtes_frondeurs.png

Frondeurs des peuples de Bretagne, attestés par les dépôts de balles de fronde des forts de colline. Batailles : Watling Street, Mons Graupius.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, dynamic combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 60 AD. Young British Celtic slinger of the Iron Age, about 18 years old, bare-headed with long hair tied back, blue woad patterns on arms and face, checked wool tunic and woollen trousers, leather belt with a pouch of rounded pebble sling stones, no armour, small round wooden shield on his back, whirling a leather sling above his head, barefoot or in simple leather shoes --ar 4:5 --sref LIEN --no horned helmet, metal armour, plate armour, bow, crossbow, medieval clothing, text, watermark, cropped feet, multiple characters
```

À vérifier : fronde en cuir (pas d'arc), pas d'armure, motifs bleus discrets.

#### Cavaliers bretons : celtes_cav_bretonne.png

Cavaliers nobles bretons sur de petits chevaux indigènes. Batailles : Watling Street, Mons Graupius.

```text
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure and entire horse visible, three-quarter front view, dynamic combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around 60 AD. British Celtic noble horseman of the late Iron Age riding a small sturdy native pony, long moustache, bronze torc around the neck, checked wool cloak pinned with a brooch, woollen trousers, no helmet or a simple bronze cap, oval wooden shield with a bronze boss, two light javelins and a spear, soft leather saddle cloth, no stirrups --ar 4:5 --sref LIEN --no stirrups, horned helmet, plate armour, medieval saddle, lance couched like a knight, text, watermark, cropped feet, multiple characters
```

À vérifier : pas d'étriers, cheval petit et trapu, torque au cou.
