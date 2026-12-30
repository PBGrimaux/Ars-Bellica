# Protections des troupes

Valeurs de 0 à 1 renseignées dans les fichiers data/troops_*.js. Le bouclier réduit les dégâts des tirs reçus de face (jusqu'à 60 %, moitié moins de flanc, rien de dos), l'armure les réduit de face comme de dos (jusqu'à 40 %). Repères : grand bouclier hoplite ou scutum 0,75 à 0,85, pavois d'osier 0,5 ; cotte de mailles ou cuirasse de bronze 0,5 à 0,6, lin ou cuir 0,3, rien 0. Seules ces valeurs et le drapeau spear ont été ajoutés, aucune autre statistique n'a changé.

Drapeau spear (charge de cavalerie brisée de face) ajouté à : empire_b_comitatenses, hoplites_romains, citoyens_carthaginois, hypaspistes, hoplites, hoplites_thebains, bataillon_sacre, hoplites_spartiates, sparabara, immortels, kardakes. Aucun antiEleph ajouté : les troupes qui ont historiquement harcelé les éléphants (vélites, Agrianes, archers crétois, tirailleurs) ont déjà skirm, qui produit le même effet.

## Rome

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| velites | Vélites | 0,45 | 0,1 | Parma ronde d'environ 90 cm, casque simple, pas d'armure |
| hastati | Hastati | 0,8 | 0,35 | Scutum, petite plaque de poitrine (pectorale) |
| principes | Principes | 0,8 | 0,45 | Scutum, plaque de poitrine ou cotte de mailles pour les plus aisés |
| triarii | Triarii | 0,8 | 0,55 | Scutum, cotte de mailles fréquente chez ces citoyens aisés |
| socii | Alliés italiens | 0,75 | 0,35 | Bouclier de type scutum, armure plus légère que les Romains |
| equites | Equites | 0,3 | 0,35 | Bouclier rond de cavalier, cuirasse pour les plus riches |
| elephants | Éléphants | 0,1 | 0,4 | Peau épaisse, équipage peu protégé |
| genR | Flamininus | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| celtes_gen_nobilior | Fulvius Nobilior | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| celtes_bataves | Auxiliaires bataves | 0,6 | 0,5 | Bouclier ovale plat, cotte de mailles d'auxiliaire |
| celtes_gen_plautius | Aulus Plautius | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| celtes_gen_ostorius | Ostorius Scapula | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| empire_a_gen_cesar | César | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| empire_a_gen_pompee | Pompée | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| empire_a_pompeiens | Légionnaires pompéiens | 0,85 | 0,5 | Scutum, cotte de mailles |
| empire_a_cav_pompeienne | Cavalerie pompéienne | 0,3 | 0,35 | Bouclier de cavalier, armure inégale |
| empire_a_tireurs_pompeiens | Archers et frondeurs pompéiens | 0,1 | 0,05 | Archers et frondeurs légers |
| empire_a_gen_varus | Varus | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| empire_a_gen_germanicus | Germanicus | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| empire_a_pretoriens | Cohortes prétoriennes | 0,85 | 0,6 | Scutum et armure de la garde, la mieux équipée |
| empire_b_comitatenses | Légions comitatenses | 0,7 | 0,45 | Grand bouclier ovale, mailles ; lance d'estoc au IVe siècle (spear) |
| empire_b_auxilia_palatina | Auxilia palatina | 0,7 | 0,35 | Bouclier ovale, armure plus légère que les légions |
| empire_b_sagittarii | Archers romains tardifs | 0,1 | 0,1 | Archers légers |
| empire_b_equites | Cavalerie romaine tardive | 0,35 | 0,4 | Bouclier ovale, mailles ou écailles |
| empire_b_cataphractaires | Cataphractaires | 0 | 0,9 | Cavaliers et chevaux couverts de fer, sans bouclier |
| empire_b_archers_montes | Archers montés | 0 | 0,15 | Archers à cheval, protection légère |
| empire_b_numeri | Irréguliers (numeri) | 0,3 | 0 | Torse nu, massue, petit bouclier |
| empire_b_cav_maure | Cavaliers maures | 0,25 | 0 | Petit bouclier rond, pas d'armure |
| empire_b_pretoriens | Garde prétorienne | 0,85 | 0,6 | Scutum et armure de la garde |
| empire_b_inf_maxence | Légions de Maxence | 0,75 | 0,45 | Bouclier ovale, mailles |
| empire_b_cav_maxence | Cavalerie de Maxence | 0,3 | 0,45 | Bouclier de cavalier, mailles ou écailles |
| empire_b_gen_trajan | Trajan | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| empire_b_gen_constantin | Constantin | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| empire_b_gen_maxence | Maxence | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| empire_b_gen_julien | Julien | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| empire_b_gen_valens | Valens | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| empire_b_gen_aetius | Aetius | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| gaulois_gen_fabius | Fabius Rullianus | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| gaulois_decius | Decius Mus et sa garde | 0,3 | 0,4 | Consul et cavaliers de sa garde |
| gaulois_gen_sabinus | Titurius Sabinus | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| gaulois_bagages | Convoi de bagages | 0 | 0 | Valets et chariots, aucune protection |
| rome_gen_laevinus | Laevinus | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| rome_gen_varron | Varron | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| rome_gen_lscipion | Lucius Scipion | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| rome_gen_marius | Marius | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| rome_ligures | Auxiliaires ligures | 0,45 | 0,05 | Bouclier ovale, pas d'armure |
| hoplites_romains | Hoplites romains | 0,75 | 0,55 | Clipeus rond, cuirasse et cnémides de la première classe (spear) |
| leves_romains | Infanterie légère romaine | 0 | 0 | Citoyens pauvres, ni bouclier ni armure |
| legionnaires | Légionnaires | 0,85 | 0,5 | Scutum, cotte de mailles |
| auxiliaires | Auxiliaires | 0,6 | 0,45 | Bouclier ovale plat, cotte de mailles |
| cav_auxiliaire | Cavalerie auxiliaire | 0,35 | 0,5 | Bouclier ovale, mailles |
| archers_aux | Archers auxiliaires | 0,05 | 0,3 | Pas de bouclier, mailles ou écailles |
| cav_germanique | Cavaliers germains | 0,3 | 0 | Bouclier plat, ni casque ni armure |
| cav_numide | Cavalerie numide | 0,2 | 0 | Petit bouclier de cuir, pas d'armure |
| gen_scipion | Scipion | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| gen_paullus | Paul Émile | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| gen_sulpicius | Sulpicius | 0,3 | 0,5 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| gen_papus | Papus | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| gen_cesar | César | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| gen_suetonius | Suetonius Paulinus | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |
| gen_agricola | Agricola | 0,3 | 0,55 | Général romain à cheval : cuirasse, petit bouclier de cavalier |

## Carthage

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| rome_iberes | Fantassins ibères | 0,65 | 0,1 | Grand bouclier ovale, tunique de lin, pas de mailles |
| rome_libyens | Infanterie libyenne | 0,75 | 0,55 | Armes, boucliers et mailles pris aux Romains |
| mercenaires | Mercenaires | 0,5 | 0,05 | Bouclier ovale, casque, pas d'armure |
| frondeurs_baleares | Frondeurs baléares | 0 | 0 | Frondeurs sans bouclier ni armure |
| citoyens_carthaginois | Citoyens carthaginois | 0,7 | 0,3 | Grand bouclier rond, corselet de lin, longue lance (spear) |
| veterans_hannibal | Vétérans d'Italie | 0,75 | 0,5 | Boucliers et mailles pris aux Romains |
| elephants_puniques | Éléphants de Carthage | 0,05 | 0,35 | Petits éléphants de forêt sans tour ni caparaçon |
| cav_numide_punique | Cavalerie numide de Carthage | 0,2 | 0 | Petit bouclier de cuir, pas d'armure |
| cav_carthaginoise | Cavalerie carthaginoise | 0,3 | 0,3 | Bouclier rond, corselet de lin |
| gen_hannibal | Hannibal | 0,3 | 0,5 | Général à cheval : cuirasse, petit bouclier |

## Epire

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| rome_gen_pyrrhus | Pyrrhus | 0,3 | 0,6 | Roi à cheval : cuirasse et casque d'apparat |
| rome_elephants_pyrrhus | Éléphants de Pyrrhus | 0,15 | 0,4 | Peau épaisse, tour avec équipage |

## Pergame

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| rome_cav_pergame | Cavalerie de Pergame | 0,3 | 0,4 | Cavalerie hellénistique, cuirasse et bouclier |

## Macedoine

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| phalanx | Phalange | 0,5 | 0,35 | Petit bouclier pendu au cou, mais la forêt de sarisses dévie les traits ; lin ou bronze aux premiers rangs |
| peltasts | Peltastes | 0,35 | 0,05 | Pelte en osier, pas d'armure |
| thraces | Thraces | 0,15 | 0,1 | Rhomphaia à deux mains, presque pas de bouclier, casque seul |
| thessal | Cavalerie thessalienne | 0,1 | 0,4 | Pas de bouclier, cuirasse et casque béotien |
| genM | Philippe V | 0,2 | 0,55 | Roi à cheval : cuirasse, pas de grand bouclier |
| grecs_gen_philippe2 | Philippe II | 0,2 | 0,55 | Roi à cheval : cuirasse, pas de grand bouclier |
| grecs_archers_dahes | Archers à cheval dahes | 0,05 | 0,05 | Archers à cheval des steppes, très légers |
| cav_macedonienne | Compagnons | 0 | 0,45 | Pas de bouclier, linothorax et casque béotien |
| hypaspistes | Hypaspistes | 0,75 | 0,35 | Aspis, linothorax, lance d'hoplite (spear) |
| agrianes | Agrianes | 0,3 | 0 | Pelte, pas d'armure |
| archers_cretois | Archers crétois | 0,15 | 0,05 | Petit bouclier de bronze dans le dos, pas d'armure |
| gen_persee | Persée | 0,2 | 0,55 | Roi à cheval : cuirasse, pas de grand bouclier |
| gen_alexandre | Alexandre | 0,15 | 0,6 | Roi à cheval : cuirasse de fer, casque, pas de grand bouclier |

## Seleucides

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| rome_gen_antiochos3 | Antiochos III | 0,1 | 0,75 | Roi parmi ses cataphractes, très cuirassé |
| rome_cataphractes | Cataphractes | 0 | 0,85 | Cavaliers et chevaux couverts d'écailles, sans bouclier |
| elephants_seleucides | Éléphants séleucides | 0,15 | 0,5 | Caparaçon, frontal de bronze et tour |
| cav_seleucide | Cavalerie séleucide | 0,15 | 0,6 | Cavalerie lourde à la lance, cuirassée |
| gen_antiochos | Antiochos Ier | 0,15 | 0,6 | Roi à cheval, cuirassé |

## Grecs

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| celtes_gen_callippos | Callippos | 0,3 | 0,55 | Stratège athénien à cheval : cuirasse, petit bouclier |
| celtes_etoliens | Peltastes étoliens | 0,35 | 0,05 | Pelte, pas d'armure |
| celtes_marins_atheniens | Archers de la flotte athénienne | 0,2 | 0,15 | Archers et lanceurs embarqués, très légers ; le bastingage les couvre un peu |
| grecs_gen_theagenes | Théagénès | 0,75 | 0,55 | Stratège grec, combat dans la phalange : bouclier rond, cuirasse |
| hoplites | Hoplites | 0,75 | 0,5 | Aspis, casque corinthien, cuirasse de bronze ou de lin (spear) |
| hoplites_thebains | Hoplites thébains | 0,75 | 0,5 | Aspis, casque, cuirasse (spear) |
| bataillon_sacre | Bataillon sacré | 0,8 | 0,6 | Élite thébaine, aspis et panoplie complète (spear) |
| psiloi | Psiloi | 0,05 | 0 | Lanceurs de pierres et de javelots, rien pour se protéger |
| cav_thebaine | Cavalerie thébaine | 0,1 | 0,35 | Pas de bouclier, cuirasse |
| cav_grecque | Cavalerie grecque | 0,1 | 0,25 | Pas de bouclier, cuirasse légère |
| gen_miltiade | Miltiade | 0,75 | 0,55 | Stratège grec, combat dans la phalange : bouclier rond, cuirasse |
| gen_epaminondas | Épaminondas | 0,75 | 0,55 | Stratège grec, combat dans la phalange : bouclier rond, cuirasse |

## Sparte

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| grecs_gen_leonidas | Léonidas | 0,85 | 0,6 | Roi spartiate à pied au premier rang : aspis, cuirasse de bronze |
| grecs_gen_pausanias | Pausanias | 0,85 | 0,6 | Roi spartiate dans la phalange : aspis, cuirasse |
| hoplites_spartiates | Hoplites spartiates | 0,85 | 0,6 | Aspis, cuirasse de bronze, panoplie complète et entraînement (spear) |
| gen_cleombrote | Cléombrote | 0,85 | 0,6 | Roi spartiate dans la phalange : aspis, cuirasse |

## Perses

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| grecs_gen_xerxes | Xerxès | 0,1 | 0,3 | Roi sur son char, entouré de sa garde |
| grecs_gen_mardonios | Mardonios | 0,2 | 0,55 | Général perse à cheval, cuirassé |
| sparabara | Sparabara | 0,5 | 0,1 | Grand pavois d'osier au premier rang, presque pas d'armure, lance courte (spear) |
| immortels | Immortels | 0,4 | 0,25 | Bouclier d'osier, écailles légères sous la robe, lance (spear) |
| saces | Saces | 0,15 | 0,1 | Hache et arc, protection légère |
| archers_perses | Archers perses | 0,1 | 0 | Archers sans armure |
| cav_perse | Cavalerie perse | 0,1 | 0,35 | Petit bouclier ou aucun, cuirasse d'écailles pour certains |
| cav_bactrienne | Cavalerie bactrienne | 0,15 | 0,6 | Cavalerie lourde cuirassée |
| chars_fauchants | Chars à faux | 0,05 | 0,3 | Cocher et chevaux en partie cuirassés |
| kardakes | Kardakes | 0,6 | 0,2 | Armés à la manière des hoplites, armure légère (spear) |
| gen_datis | Datis | 0,15 | 0,35 | Général perse à cheval, écailles légères |
| gen_darius | Darius III | 0,05 | 0,4 | Roi sur son char, sa garde l'entoure |

## Indiens

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| grecs_gen_poros | Poros | 0,1 | 0,5 | Roi sur son éléphant, cuirassé |
| grecs_elephants_indiens | Éléphants de Poros | 0,1 | 0,45 | Peau épaisse et caparaçons, équipage peu protégé |
| grecs_inf_indienne | Archers indiens | 0,2 | 0 | Grand arc de bambou, étroit bouclier de cuir, pas d'armure |
| grecs_chars_indiens | Chars indiens | 0,1 | 0,1 | Chars lourds peu protégés, enlisés dans la boue |
| grecs_cav_indienne | Cavalerie indienne | 0,2 | 0,05 | Cavalerie légère, peu protégée |

## Gaulois

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| gaulois_eduens | Guerriers éduens | 0,6 | 0,1 | Grand bouclier plat, mailles rares |
| gaulois_nerviens | Guerriers nerviens | 0,6 | 0,05 | Grand bouclier, presque pas d'armure |
| gaulois_gen_boduognat | Boduognat | 0,4 | 0,4 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |
| gaulois_tirailleurs | Lanceurs de javelots | 0,3 | 0 | Javeliniers, petit bouclier |
| gaulois_gen_ambiorix | Ambiorix | 0,4 | 0,4 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |
| gaulois_gen_vercassivellaunos | Vercassivellaunos | 0,4 | 0,45 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |
| guerriers_gaulois | Guerriers gaulois | 0,6 | 0,1 | Grand bouclier plat, mailles rares |
| soldures | Soldures | 0,65 | 0,5 | Bouclier, casque et cotte de mailles des nobles |
| gesates | Gésates | 0,3 | 0 | Combattent nus ; selon Polybe, leurs boucliers ne les couvraient pas |
| cav_gauloise | Cavalerie gauloise | 0,35 | 0,3 | Bouclier, mailles chez les nobles |
| chars_gaulois | Chars gaulois | 0,15 | 0,05 | Char léger en osier, guerrier peu protégé |
| archers_gaulois | Archers gaulois | 0,05 | 0 | Archers sans armure |
| gen_brennus | Brennus | 0,4 | 0,45 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |
| gen_aneroeste | Anéroeste | 0,4 | 0,4 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |
| gen_vercingetorix | Vercingétorix | 0,4 | 0,5 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |

## Samnites

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| gaulois_samnites | Infanterie samnite | 0,7 | 0,3 | Grand bouclier, cuirasse de bronze à trois disques pour certains |
| gaulois_cav_samnite | Cavalerie samnite | 0,3 | 0,3 | Bouclier rond, cuirasse légère |
| gaulois_gen_egnatius | Gellius Egnatius | 0,3 | 0,45 | Chef samnite à cheval : cuirasse, petit bouclier |

## Celtes

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| celtes_gen_brennos | Brennos | 0,4 | 0,45 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |
| celtes_celtiberes | Guerriers celtibères | 0,65 | 0,15 | Grand bouclier ovale, armure rare |
| celtes_caetrati | Caetrati | 0,35 | 0,05 | Caetra, petit bouclier rond, pas d'armure |
| celtes_cav_celtibere | Cavalerie celtibère | 0,35 | 0,15 | Bouclier rond, peu d'armure |
| celtes_gen_carus | Carus de Ségéda | 0,4 | 0,4 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |
| galates | Guerriers galates | 0,6 | 0,05 | Grand bouclier, très peu d'armure |
| cav_galate | Cavalerie galate | 0,35 | 0,25 | Bouclier, mailles chez les nobles |
| chars_galates | Chars galates | 0,15 | 0,05 | Char léger, guerrier peu protégé |
| gen_galate | Chef galate | 0,4 | 0,4 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |

## Bretons

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| celtes_frondeurs | Frondeurs bretons | 0 | 0 | Frondeurs sans bouclier ni armure |
| celtes_cav_bretonne | Cavaliers bretons | 0,3 | 0,1 | Bouclier rond léger, presque pas d'armure |
| celtes_gen_caratacos | Caratacos | 0,35 | 0,35 | Chef breton : casque, peu de mailles |
| guerriers_bretons | Guerriers bretons | 0,5 | 0 | Bouclier, sans armure |
| chars_bretons | Chars bretons | 0,15 | 0 | Char léger, guerrier sans armure |
| gen_boudicca | Boudicca | 0,15 | 0,15 | Reine sur son char, peu protégée |

## Caledoniens

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| guerriers_caledoniens | Guerriers calédoniens | 0,35 | 0 | Petit bouclier rond et grande épée, sans armure |
| chars_caledoniens | Chars calédoniens | 0,1 | 0 | Char léger, guerrier sans armure |
| gen_calgacus | Calgacus | 0,3 | 0,15 | Chef calédonien : bouclier, peu d'armure |

## Germains

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| empire_a_gen_arminius | Arminius | 0,4 | 0,4 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |
| empire_a_germains | Guerriers germains | 0,55 | 0,05 | Grand bouclier de bois, presque aucune cuirasse selon Tacite |
| empire_a_tirailleurs_germains | Jeunes guerriers germains | 0,35 | 0 | Jeunes guerriers à javelots, petit bouclier |
| empire_b_guerriers_germains | Guerriers germains | 0,55 | 0,05 | Grand bouclier de bois, pas d'armure |
| empire_b_nobles_germains | Nobles germains et leur suite | 0,6 | 0,45 | Bouclier, casque et cotte de mailles des nobles |
| empire_b_cav_germanique | Cavalerie germanique | 0,4 | 0,15 | Bouclier rond, armure rare |
| empire_b_archers_germains | Archers germains | 0,1 | 0 | Archers sans armure |
| empire_b_gen_chnodomar | Chnodomar | 0,4 | 0,5 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |
| rome_gen_teutobod | Teutobod | 0,4 | 0,4 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |
| rome_teutons | Guerriers teutons | 0,55 | 0,1 | Grand bouclier, armure rare |
| rome_ambrons | Ambrons | 0,55 | 0,05 | Grand bouclier, pas d'armure |
| rome_cav_teutonne | Cavaliers teutons | 0,35 | 0,15 | Bouclier, quelques cuirasses |

## Daces

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| empire_b_falxmen | Guerriers à la falx | 0 | 0,1 | Falx à deux mains, pas de bouclier, casque parfois |
| empire_b_daces | Guerriers daces | 0,6 | 0,15 | Grand bouclier ovale, armure rare |
| empire_b_archers_daces | Archers daces | 0,1 | 0 | Archers sans armure |
| empire_b_gen_decebale | Décébale | 0,4 | 0,45 | Roi dace : casque et mailles, bouclier ovale |

## Goths

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| empire_b_guerriers_goths | Guerriers goths | 0,6 | 0,2 | Grand bouclier rond, quelques mailles prises aux Romains |
| empire_b_cav_gothique | Cavalerie gothique | 0,35 | 0,35 | Bouclier, mailles chez les mieux équipés |
| empire_b_gen_fritigern | Fritigern | 0,4 | 0,45 | Chef barbare à cheval : cotte de mailles et casque de noble, bouclier plat |

## Alains

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| empire_b_cav_alaine | Cavalerie alaine | 0,1 | 0,5 | Écailles ou lamelles des steppes, peu de bouclier |

## Huns

| Clé | Nom | Bouclier | Armure | Justification |
|---|---|---|---|---|
| empire_b_archers_huns | Archers à cheval huns | 0,05 | 0,1 | Archers à cheval très légers |
| empire_b_nobles_huns | Cavaliers nobles huns | 0,1 | 0,5 | Casque et cotte de mailles, peu de bouclier |
| empire_b_gen_attila | Attila | 0,1 | 0,45 | Roi hun à cheval : mailles, peu de bouclier |

