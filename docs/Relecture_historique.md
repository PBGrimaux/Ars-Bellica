# Relecture historique et éditoriale

Périmètre : les 11 batailles de `data/battles/` (hors Cynoscéphales) et les champs `n` et `desc` de `data/troops_new.js`, `troops_extra_gaulois.js` et `troops_extra_celtes.js`. Seules des chaînes affichées ont été modifiées. `node tests/validate.js` passe sans erreur après chaque fichier.

Constat général : textes solides, dates et chiffres conformes aux sources dans la grande majorité des cas, aucun tiret long, tutoiement respecté. Les corrections portent surtout sur des attributions de sources, des chronologies resserrées à tort, et des descriptions de généraux qui dévoilaient l'issue avant la bataille.

## Zama (1 correction)
- recruitNote : « deux légions formées des rescapés de Cannes » devient « deux légions où servent les rescapés de Cannes » (Scipion y avait ajouté des volontaires levés en 205).

Laissé tel quel :
- Mercenaires « recrutés en Italie du Nord par Magon » : Polybe ne le dit pas. Tite-Live laisse entendre qu'il s'agit des restes de l'armée de Magon. Plausible, donc gardé.
- Effectif de la troisième ligne (« environ 12 000, chiffre discuté ») : les estimations modernes varient. La mention de prudence suffit.
- Les 4 000 Macédoniens de Tite-Live sont omis volontairement : la plupart des historiens les rejettent.
- « Automne 202 » plutôt que le 19 octobre : cette date vient d'une éclipse, et le lien est incertain.

## Pydna (4 corrections)
- Carte de la phalange : la sarisse passe de « 5 à 6 mètres » à « plus de 6 mètres selon Polybe » (14 coudées à son époque).
- `after.ref` : Polybe-Plutarque est remplacé par la bonne attribution. La centaine de morts romains vient de Tite-Live, le chiffre de 80 de Posidonius (cité par Plutarque). Les pertes macédoniennes sont de 20 000 selon Tite-Live et de 25 000 selon Plutarque.
- `ranks.win` : « selon Plutarque » devient « selon Tite-Live ».
- Note finale : « la dernière grande bataille entre la légion et la phalange » devient « souvent présentée comme… » (il y a encore des phalanges en 148 et en 86). La phrase sur Polybe est reformulée : sa comparaison générale ne porte pas sur Pydna seule.

Laissé tel quel :
- Péligniens et Marrucins placés à gauche dans la formation : Plutarque les montre surtout aux prises avec la phalange. Le placement exact est inconnu.
- Nom du Leukos : Plutarque cite deux cours d'eau (Aison et Leukos). Le choix est acceptable.
- Date du 22 juin : elle est donnée dans le calendrier julien rétroactif, comme l'indique le texte (« selon notre calendrier »).

## Marathon (0 correction)
Laissé tel quel :
- Position de la Charadra et du camp perse : la topographie de la plaine antique est débattue.
- Course sur huit stades : Hérodote la fait courir en entier, beaucoup d'historiens pensent à un dernier tronçon de 150 à 200 m. Le conseil « au pas de course sur la fin » reste compatible avec les deux lectures.
- Absence de la cavalerie perse : elle repose sur la Souda (« sans cavaliers »). La carte le présente comme douteux, ce qui est juste.
- Philippidès ou Pheidippidès : les deux leçons existent dans les manuscrits d'Hérodote.

## Leuctres (2 corrections)
- Carte des Spartiates : « les hommes de leurs bataillons » devient « les périèques, habitants libres de Laconie qui servent dans les mêmes bataillons » (plus clair pour un joueur).
- Étiquette d'intro « Centre et droite refusés », terme de tactique obscur, devient « Centre et droite en retrait ».

Laissé tel quel :
- Vote des béotarques « de justesse » : le détail du vote diffère entre Diodore et Pausanias, mais l'idée d'une courte majorité est commune.
- « Ordre oblique » : c'est une notion moderne. Le texte l'emploie comme désignation commode.
- Pertes béotiennes : 47 (Pausanias) ou 300 (Diodore). Les deux sont cités.

## Gaugamèles (2 corrections)
- Briefing : « l'ordre de bataille perse, saisi après la bataille » dévoilait l'issue. Le texte devient « que rapporte Arrien ».
- recruitNote : ajout de courtes explications pour les hypaspistes (infanterie d'élite du roi), les Compagnons (cavalerie noble) et la phalange (longues piques).

Laissé tel quel :
- Les « kardakes » : Arrien les nomme à Issos, pas à Gaugamèles. Le nom sert ici de clé générique pour l'infanterie levée, et la carte le décrit comme tel.
- L'offre de Darius (les terres jusqu'à l'Euphrate) : Arrien la place pendant le siège de Tyr, Quinte-Curce avant Gaugamèles. La frise ne tranche pas.

## L'Allia (2 corrections)
- Note finale sur Polybe : il ne dit pas « seulement » que les Gaulois repartirent. Ils tinrent Rome sept mois, sauf le Capitole, puis traitèrent avec les Romains avant de rentrer à cause d'une invasion des Vénètes.
- Formation : ajout d'une glose pour « soldures » (compagnons jurés des nobles).

Laissé tel quel :
- Date : la tradition donne 390, les historiens penchent pour 387 ou 386. C'est déjà expliqué dans le texte.
- Étiquette « Sena Gallica » sur la carte : la colonie romaine date de 284, le nom est donc anachronique. Il est gardé comme repère du territoire sénon. À remplacer par « Pays sénon » si l'on veut être strict.
- Le mot « soldures » vient de César (chez les Aquitains). L'appliquer aux Sénons de 390 est une convention du jeu.
- Le commandant romain : les sources ne disent pas qui commandait. Le texte le précise.

## Télamon (2 corrections)
- Briefing : Anéroeste et Concolitanos sont précisés comme rois des gésates, ce qui est exact chez Polybe.
- Frise 232 : « Le tribun » devient « Le tribun de la plèbe » Caius Flaminius, pour éviter la confusion avec les tribuns militaires.

Laissé tel quel :
- « Vélites » en 225 : chez Tite-Live, le terme n'apparaît qu'en 211, et Polybe parle de lanceurs de javelots. La clé de troupe commune est conservée par cohérence du jeu.
- « Ce matin, tu as fait face pour la combattre » : chez Polybe, les Gaulois marchaient vers le nord quand leur avant-garde tomba sur Atilius. Papus les suivait. Le texte simplifie pour suivre la carte (Papus devant, Atilius dans le dos). La disposition sur deux fronts reste exacte.

## Gergovie (2 corrections)
- Carte « cavaliers germains » : César (BG VII, 45) décrit la fausse attaque avec quelques cavaliers, des muletiers casqués déguisés en cavaliers et une légion. Il ne mentionne pas de Germains à cet endroit. La description est corrigée, tout en rappelant que César a des cavaliers germains.
- Message de l'aile `diversion` : « cavaliers germains » devient « des cavaliers ».

Laissé tel quel :
- « Seul échec de César face à Vercingétorix » : la formule est défendable (Atuatuca, en 54, fut perdue par ses légats et non par lui).
- La carte est retournée par rapport au terrain réel (choix de conception documenté en tête de fichier).

## La bataille des éléphants (1 correction)
- Frise 280 à 279 : « Delphes est attaqué puis défendu » devient « attaqué, mais les assaillants sont repoussés ».

Laissé tel quel :
- Source unique (Lucien, Zeuxis), avec une date et un lieu inconnus : c'est dit dans le texte.
- Léonnorios et Loutarios sont présentés comme conduits ensemble par Nicomède. Selon Tite-Live, Loutarios passa de son côté, sur des navires macédoniens. Le résumé est acceptable.

## Watling Street (5 corrections)
- Frise 60 ou 61 : Prasutagus ne laisse pas « la moitié de son royaume » à Néron. Il fait de l'empereur le cohéritier de ses deux filles (Tacite).
- Frise 43 : ajout de « l'actuelle Grande-Bretagne », pour éviter qu'un joueur pense à la Bretagne française.
- Message de l'aile centre : « forment le coin » devient « se forment en coin ».
- Suite historique : « le commandant de la IIe légion » est nommé, Poenius Postumus (préfet du camp, qui commandait alors la légion).
- Note finale : « deux auteurs romains » devient « deux historiens de l'époque romaine » (Cassius Dion écrit en grec).

Laissé tel quel :
- Le lieu (Mancetter et d'autres hypothèses) et l'effectif breton (230 000 selon Dion) : le texte reste prudent (« des dizaines de milliers »).

## Mons Graupius (7 corrections)
- Chronologie de la frise : l'attaque contre la IXe légion (6e campagne d'Agricola) et la bataille (7e campagne) étaient placées le même été. Les dates deviennent « 81 ou 82 » et « 82 ou 83 », avec l'ajout d'« Après un hiver de préparatifs » avant l'union des peuples sous Calgacus.
- Enjeu : la phrase ambiguë « Une défaite ouvrirait la Calédonie… » devient « Si tu perds, la Calédonie s'ouvre aux légions ».
- Uchronie : « Rome a déjà besoin de ses légions sur le Danube » en 84 devient « aura bientôt besoin » (l'invasion dace date de 85 ou 86).
- Fin indécise : la date « 84 » est remplacée par « Automne 83 » (c'est l'hiver qui suit la bataille).
- Carte des cohortes : « ~8 000 h. » devient « ~8 000 auxiliaires en tout » (les Bataves et les Tongres n'en sont qu'une partie).

Laissé tel quel :
- Date de la bataille (83 ou 84) : c'est signalé dans le texte.
- Étiquette « Inchtuthil » sur la carte d'introduction : la forteresse est construite vers 82 à 86, l'étiquette est peut-être légèrement anticipée.
- Nombre de cohortes bataves (trois ou quatre selon les manuscrits de Tacite) : le texte ne donne pas de chiffre.

## Troupes (21 corrections dans troops_new.js, aucune dans les fichiers extra)
- `leves_romains` : le nom « Légers romains » (tournure maladroite) devient « Infanterie légère romaine » (le nom court « Légers » est gardé).
- `frondeurs_baleares` : « balles de plomb » devient « pierres et balles » (les Baléares tiraient surtout des pierres, selon Diodore).
- `elephants_puniques` : « Quatre-vingts » devient « Plus de quatre-vingts », comme dans Zama et chez Polybe.
- `cav_numide_punique` : « Tychaios » devient « Tychée », comme dans Zama.
- `cav_macedonienne` : « la xyston » devient « le xyston, une longue lance de cavalerie », et « Chargée en coin » devient « Lancée en coin ».
- `saces` : la description ne dit plus d'avance qu'ils enfoncent le centre athénien.
- `soldures` : « en cotte de mailles » est retiré, car anachronique en 390 (la maille apparaît au IIIe s.). La phrase de César est reformulée au plus près (BG III, 22).
- `archers_gaulois` : la description était propre à 52 av. J.-C., alors que l'unité est recrutable à l'Allia et à Télamon. Elle est rendue générale, avec la mention de Vercingétorix datée.
- `gen_hannibal` : « privé à Zama de sa cavalerie » devient « il n'a plus à Zama la cavalerie numide de ses victoires ».
- `gen_epaminondas` : il n'« invente » pas l'ordre oblique. Le texte décrit ce qu'il fait, puis le terme moderne.
- `gen_papus` : erreur de sens. Ce n'est pas Papus qui est « pris à revers », ce sont les Gaulois. La description est réécrite.
- Les descriptions qui dévoilaient l'issue avant la bataille (affichées en infobulle au recrutement, ou en secours sur les cartes ennemies) sont neutralisées : `gen_brennus`, `gen_aneroeste` (précisé aussi comme l'un des deux rois des gésates), `gen_vercingetorix`, `gen_persee`, `gen_darius`, `gen_cleombrote`, `gen_cesar`, `gen_antiochos`, `gen_sulpicius`.

Laissé tel quel :
- `kardakes` (« armés à la manière des hoplites ») : la nature exacte de cette troupe est débattue.
- `elephants_seleucides` (tour de combattants vers 275) : c'est plausible, des tours sont attestées dès Pyrrhus (280).
- « Le plus grand tacticien de son temps » (Hannibal) : c'est un jugement courant, gardé.
- L'âge d'Épaminondas (« environ 47 ans ») : sa date de naissance est incertaine, entre 420 et 410 environ.

## Deuxième vague

Périmètre : Thermopyles (480), Platées, Chéronée, Hydaspe, Sentinum, Sabis, Aduatuca, Alésia, Thermopyles (279), embuscade de Carus (Ségéda), Medway, Caer Caradoc, et les champs `n` et `desc` de `troops_extra_grecs.js`, `troops_extra_gaulois.js` et `troops_extra_celtes.js`. Seules des chaînes affichées ont été modifiées. `node tests/validate.js <id>` passe sans erreur pour les douze batailles.

Constat général : textes sobres et bien sourcés, aucun tiret long, tutoiement respecté, budget jamais cité. Les erreurs les plus nettes sont des incohérences entre le texte et les données du jeu (seuil de victoire, nombre d'unités ennemies), et des descriptions qui dévoilaient l'issue avant la bataille.

### Les Thermopyles, 480 (4 corrections)
- recruitNote : Hérodote ne donne pas de total. « Environ 7 000 hommes selon Hérodote » devient « Environ 7 000 hommes. Hérodote énumère… », avec les Locriens « venus en masse, sans en donner le nombre ».
- Encadré Victoire : « moins de 20 % » devient « moins de 15 % » (seuil réel du jeu, enemyBreak 0,15).
- Carte des Mèdes et levées : « 7 unités, dont 2 de levées » devient « 8 unités, dont 3 de levées » (compte réel de la carte).
- Conseil : « vers 5:00 » devient « vers 4:00 » (les Immortels d'Hydarnès arrivent à 4:00).

Laissé tel quel :
- L'épitaphe « attribuée à Simonide » : Hérodote ne cite pas d'auteur pour celle des Spartiates. La formule « attribuée » est prudente.
- La scène d'intro montre 2 unités de levées au lieu de 3 : c'est de l'animation, pas du texte.
- Lieu « Locride » : la passe est à la limite de la Malide et de la Locride. Acceptable.

### Platées (5 corrections)
- recruitNote : « surtout des hilotes » devient « dont 35 000 hilotes » (Hérodote, IX, 29 : 35 000 hilotes sur environ 69 500 hommes légers).
- Carte des mille de Mardonios : la phrase sur les lances saisies à mains nues porte sur les Perses en général, pas sur ce seul corps.
- Carte des Thébains : « 300 de leurs meilleurs hommes tombent face aux Athéniens » dévoilait l'issue. Remplacé par « ce sont les Grecs du camp perse qui se battent avec le plus d'acharnement » (IX, 67).
- Objectif : « comme les Athéniens » retiré (même raison).
- `after.ref` : « Les pertes perses ne sont pas connues » est inexact. Hérodote prétend que moins de 3 000 Perses survécurent, hors des 40 000 d'Artabaze ; le texte le dit et le juge invraisemblable.

Laissé tel quel :
- « Depuis près de deux semaines » : Hérodote parle de onze jours face à face sur l'Asopos, plus les jours d'approche. Acceptable.
- Mort de Pausanias « vers 470 » : la date oscille entre 470 et 466.

### Chéronée (1 correction)
- Carte du Bataillon sacré : « invaincus depuis Leuctres » était imprécis. Devient « Selon Plutarque, ils n'ont jamais été vaincus depuis leur création, vers 378 ».

Laissé tel quel :
- Alexandre « commande la cavalerie » : Diodore dit seulement qu'il tenait une aile. La note finale l'explique ; le jeu a besoin d'un choix.
- Le lion de Chéronée et les 254 squelettes : l'attribution au Bataillon sacré est la lecture la plus courante, discutée par certains.
- « Selon Polyen » pour le recul de Philippe : la ruse vient bien de Polyen (IV, 2, 2), source tardive mais seule à la décrire.

### L'Hydaspe (1 correction)
- Note finale : « Les sources se contredisent sur la saison » devient « La saison est discutée : Arrien place la bataille au mois attique de Mounychion (avril à mai), mais décrit les pluies de l'été ». C'est Arrien qui se contredit, pas plusieurs sources.

Laissé tel quel :
- Roxane « fille d'un noble de Bactriane » : Oxyartès est dit bactrien ou sogdien selon les auteurs.
- « Le roi de Taxila se rallie à lui » au printemps 326 : Taxile avait déjà fait sa soumission en 327, mais la frise reste juste dans l'ordre des faits.
- Les deux « unités » de Coenos : ce sont deux hipparchies chez Arrien (V, 16). Le mot « unités » suit le vocabulaire du jeu.

### Sentinum (1 correction)
- Carte de la cavalerie : « 3 unités, dont 500 cavaliers campaniens » devient « dont une de 500 cavaliers campaniens » (phrase ambiguë).

Laissé tel quel :
- Les Ombriens partis avec les Étrusques : Tite-Live ne parle que des Étrusques au moment du départ. La tradition moderne y joint souvent les Ombriens.
- Réserve de Fabius en « alliés » : Tite-Live parle de réserves envoyées par Fabius (Scipion et Marcius) sans préciser leur nature. Choix de jeu plausible.
- La phrase de Decius « Le fils connaît le rituel » annonce la dévotion sans dévoiler l'issue.

### Le Sabis (2 corrections)
- Encadré Victoire : « moins d'un tiers » devient « moins de 28 % » (seuil réel, enemyBreak 0,28).
- Carte des cavaliers auxiliaires : « Les Trévires, voyant le camp envahi, s'enfuiront chez eux » annonçait un fait de la bataille. Devient « des alliés peu sûrs : si le camp est envahi, ils peuvent s'enfuir ».

Laissé tel quel :
- Numéros XIIIe et XIVe pour les deux légions levées en 57 : César dit seulement « deux nouvelles légions ». La numérotation est la reconstitution habituelle.
- Labiénus à la tête de l'aile gauche : César le montre prenant le camp ennemi avec la IXe et la Xe, sans dire qu'il commandait l'aile. Lecture courante.
- Carte de César « il prend un bouclier et va au premier rang » : c'est un trait du personnage, pas l'issue.

### Aduatuca (1 correction)
- Carte de Sabinus et Cotta : « Il finira par te demander de parlementer » dévoilait la fin de la bataille. Devient « Sabinus perd la tête et ne sait plus quels ordres donner » (BG V, 33).

Laissé tel quel :
- Effectif romain « 6 000 à 8 000 hommes » : quinze cohortes de recrues, peut-être incomplètes. Fourchette prudente.
- Le nom Aduatuca (ou Atuatuca selon les manuscrits) : les deux graphies existent.

### Alésia (2 corrections)
- Encadré Victoire : « moins de 40 % » devient « moins de 45 % » (seuil réel, enemyBreak 0,45 ; le commentaire en tête de fichier parle encore de 0,40).
- Carte des légionnaires : « 11 unités » devient « 10 unités » (compte réel).

Laissé tel quel :
- Les « cavaliers germains » de la manœuvre finale : César (VII, 87-88) dit seulement qu'il fit sortir une partie de sa cavalerie. Ses Germains avaient battu la cavalerie gauloise quelques jours plus tôt, l'hypothèse est plausible et sert le jeu.
- Durée du siège « plus d'un mois » : Vercingétorix avait trente jours de blé, l'armée de secours arrive après ce délai. Cohérent.

### Les Thermopyles, 279 (3 corrections)
- Brief et frise : Brennos n'a pas pris Héraclée. Selon Pausanias (X, 20), il en pilla les environs sans prendre la ville. « Ton armée campe à Héraclée » devient « près d'Héraclée, dont elle a pillé les environs », et « Tu entres dans Héraclée » devient « Tu pilles les environs d'Héraclée, sans prendre la ville ».
- Carte des Étoliens : Pausanias parle de plus de 7 000 hoplites étoliens, avec des troupes légères. Le texte le précise.

Laissé tel quel :
- Cavalerie grecque « ~500 cavaliers » : Pausanias en donne davantage (Béotiens, Phocéens, Athéniens), mais le chiffre décrit l'unité du jeu.
- Le nom Brennos « peut-être un titre » : hypothèse moderne, présentée comme telle.
- Les chars galates recrutables : Pausanias n'en parle pas ici. Ils ne font pas partie de l'armée historique du jeu.

### L'embuscade de Carus, Ségéda (2 corrections)
- Encadré « La poursuite » : « Dans l'histoire, ils ont tué Carus pendant la poursuite » dévoilait à la fois la victoire et la mort du chef. Devient « Ils peuvent surprendre tes hommes s'ils poursuivent en désordre ».
- Note finale : Appien écrit vers 160 apr. J.-C., donc « plus de trois siècles » après, et non « près de trois siècles ».

Laissé tel quel :
- Monnaie « deniers ibériques » : les deniers celtibères d'argent sont surtout frappés après 150 av. J.-C. Léger anachronisme possible, gardé comme nom de monnaie du jeu.
- « Sans éclaireurs sur les flancs » (scène d'intro) : Appien ne le dit pas, mais l'embuscade le suppose.
- Gracchus « préteur » en 179 : il était propréteur cette année-là. Simplification acceptable.

### La Medway (0 correction)
Laissé tel quel :
- Passage de Vespasien « en amont » : Cassius Dion ne précise pas où. Choix de jeu, présenté sans certitude.
- « Archers orientaux » : leur présence en 43 n'est pas attestée par Dion, mais des archers syriens servent en Bretagne peu après.
- Arc de Claude et ses « onze rois » : l'inscription date de 51-52, la soumission de 43. Le texte attribue bien l'information à l'inscription.

### Caer Caradoc (1 correction)
- Rang « indécis » : « Tes guerriers se dispersent dans l'obscurité » contredisait l'uchronie (« son armée encore entière »). Devient « se retirent en ordre ».

Laissé tel quel :
- « Il y a huit ans » : vrai pour 51, sept ans pour 50. Tacite parle de la neuvième année de guerre au moment de la capture.
- La chronologie 47 à 49 de la frise : Tacite raconte ces campagnes en un seul bloc ; les dates sont la reconstitution habituelle.

### Troupes (7 corrections)
- `grecs_gen_theagenes` : « Plutarque dit qu'il tomba dans la bataille » dévoilait l'issue. Devient « On ne le connaît guère que par Plutarque ».
- `grecs_gen_poros` : « ne quitte le champ de bataille que blessé » dévoilait l'issue. Devient « au centre de son armée ».
- `gaulois_eduens` : la mention de la confusion à Gergovie racontait un fait décisif de la bataille. Devient « faciles à confondre avec l'ennemi dans la mêlée ».
- `gaulois_nerviens` : « au Sabis, beaucoup se sont battus jusqu'au dernier » dévoilait l'issue. Devient « ont la réputation de ne jamais reculer ».
- `celtes_etoliens` : « Ce sont eux qui massacrent les Galates en Étolie » racontait la suite de la bataille. Devient « Dans leurs propres montagnes, ils sont redoutables ».
- `celtes_gen_carus` : Carus n'était pas « chef de Ségéda » ni élu « par les Celtibères » en général. Appien : un homme de Ségéda élu par les Arévaques.
- `celtes_gen_caratacos` : « Il résiste à Rome pendant près de neuf ans » dévoilait, dès la Medway, la défaite et la capture finale. Devient « Il mène la résistance des Bretons à l'invasion romaine ».

Laissé tel quel :
- `grecs_cav_indienne` (« ils ne tiennent pas le choc des Compagnons ») et `grecs_archers_dahes` (ils harcèlent l'aile gauche indienne) : jugements sur le rôle de la troupe, sans dire qui gagne.
- `celtes_gen_ostorius` (« gouverneur de 47 à 52 ») : la date de fin de mandat ne dit rien de l'issue de la bataille.
- `celtes_gen_brennos` : « un siècle plus tôt » pour la prise de Rome (390 ou 387) est arrondi.

## Batailles romaines, République et Empire

Périmètre : Héraclée, Cannes, Magnésie, Aquae Sextiae (République), Pharsale, Teutobourg, Idistaviso, Watling Street et Mons Graupius côté romain, Tapae, le pont Milvius, Strasbourg, Andrinople, les Champs Catalauniques (Empire), et les champs `n` et `desc` de `troops_extra_rome.js`, `troops_extra_empire_a.js` et `troops_extra_empire_b.js`. Seules des chaînes affichées ont été modifiées. `node tests/validate.js <id>` passe sans erreur pour les quatorze batailles (la seule erreur restante du jeu complet est le budget de Pydna, hors périmètre).

Constat général : textes sobres, bien sourcés, sans tiret long ni mention du budget. Les seuils de victoire cités et les nombres d'unités des cartes ennemies correspondent partout aux données. Les erreurs relevées sont surtout des attributions de sources, des dates resserrées à tort, et des encadrés ou descriptions de troupes qui racontaient un épisode de la bataille avant qu'elle ne soit jouée.

### Héraclée (3 corrections)
- Carte des archers et frondeurs : les « frondeurs rhodiens » ne sont pas chez Plutarque, qui donne 2 000 archers et 500 frondeurs sans origine. Le texte reprend ces chiffres.
- Uchronie 279 : « Le Sénat exige qu'il quitte l'Italie, comme il le fera dans l'histoire » était ambigu (ce n'est pas Pyrrhus qui « le fera »). Devient « Le Sénat répond, comme dans l'histoire, qu'il doit d'abord quitter l'Italie ».
- Frise 281 : « le meilleur général grec de son temps » devient « réputé le meilleur… » (jugement, pas un fait).

Laissé tel quel :
- Ambassade de Cinéas placée à l'hiver 280 : Plutarque la met juste après Héraclée, d'autres auteurs après la marche sur Rome. L'ordre est discuté, le texte reste plausible.
- Éléphants « d'Inde portant une tour » : les tours sont attestées par Denys et Zonaras, l'origine indienne est la plus probable.

### Cannes (1 correction)
- Suite historique : « le Sénat va remercier Varron » (tournure ambiguë) devient « À son retour, il remercie Varron de n'avoir pas désespéré de la République » (Tite-Live XXII, 61).

Laissé tel quel :
- Fabius « surnommé le Temporisateur » dès 217 : le surnom, d'abord moqueur, est surtout attesté plus tard. Simplification acceptable.
- Commandant des Numides : Hannon selon Polybe, Maharbal selon Tite-Live. Le texte ne le nomme pas.
- « Un des consuls de l'année précédente » (Servilius Geminus) : exact ; Minucius, tué aussi, était maître de cavalerie en 217.

### Magnésie (2 corrections)
- Suite 187 à 183 : la mort de l'Africain « la même année qu'Hannibal selon Tite-Live » devient « selon Polybe, cité par Tite-Live » (XXXIX, 52 : Tite-Live rapporte la date de Polybe et de Rutilius et la discute).
- Rang « à la Pyrrhus » : « au cœur de l'Asie » devient « au cœur de l'Asie Mineure » (la Lydie).

Laissé tel quel :
- Date : décembre 190 ou janvier 189. Le texte dit « hiver 190 à 189 » ; Lucius Scipion est encore consul jusqu'en mars.
- Triomphe de Lucius Scipion placé en 189 : il a lieu à la fin de l'année consulaire 189 (février 188 dans notre calendrier). Écart mineur.

### Aquae Sextiae (1 correction)
- Renseignement sur les effectifs : « Plutarque parle de plus de 100 000 Teutons et Ambrons » confondait l'effectif et le bilan (plus de 100 000 tués ou pris, Marius 21). Le texte cite désormais les plus de 30 000 Ambrons de Marius 19, sans dévoiler le bilan.

Laissé tel quel :
- Cohortes dès 102 : la réforme de la cohorte est attribuée à Marius par la tradition, sans date sûre. Plausible.
- « Peuple en migration depuis douze ans » (troupes) : le départ des Cimbres date d'environ 120 ou 113 selon les lectures.

### Pharsale (3 corrections)
- Aile droite pompéienne : « sous Afranius » est inexact. César dit seulement que les cohortes d'Espagne ont été amenées par Afranius (III, 88). Devient « les cohortes qu'Afranius a ramenées d'Espagne ».
- Carte des légionnaires : la Ire et la IIIe n'ont pas été « rendues » à Pompée. La Ire lui avait été prêtée, l'autre était à César ; « cédées » est juste pour les deux.
- Carte de Pompée : « il rentre dans son camp dès que sa cavalerie est en fuite » dévoilait l'issue. Devient « Il a tout misé sur la charge de sa cavalerie. Si elle échoue, il n'a pas d'autre plan ».

Laissé tel quel :
- « Vainqueur de Sertorius » : Sertorius fut assassiné par Perperna, que Pompée battit ensuite. Formule courante.
- Effectifs de César (22 000 contre 45 000) : chiffres de César, signalés comme tels.

### Teutobourg (0 correction)
Laissé tel quel :
- Kalkriese comme lieu : la majorité des historiens l'admet, la note finale signale les doutes.
- « Ces légions n'ont pas livré de vraie bataille depuis longtemps » : jugement prudent, compatible avec les sources.
- Âge d'Arminius (« environ 25 ans ») : sa naissance vers 18 ou 17 av. J.-C. donne 25 à 26 ans.

### Idistaviso (1 correction)
- Suite : le rappel de Germanicus était daté de 17. Tibère le rappelle à la fin de 16 (Annales II, 26) ; le triomphe a lieu en 17. L'entrée devient « Fin 16 et 17 », en accord avec Teutobourg.

Laissé tel quel :
- La cavalerie de Stertinius n'est pas nommée : le texte parle de « ta cavalerie », c'est suffisant pour le joueur.

### Watling Street, côté romain (2 corrections)
- Frise 43 : ajout de « l'actuelle Grande-Bretagne », comme dans la bataille bretonne.
- Frise 60 ou 61 : ajout du testament de Prasutagus (Néron cohéritier de ses deux filles), aligné sur watling.js.

Laissé tel quel :
- « Néron te nomme gouverneur » en 58 : 58 ou 59 selon la date de la mort de Veranius.
- Les faits (10 000 hommes, IIe légion absente, 400 contre 80 000, Poenius Postumus, renforts de Germanie) sont identiques à watling.js.

### Mons Graupius, côté romain (2 corrections)
- Uchronie : « Rome a bientôt besoin de ses légions sur le Danube » en 84 devient « aura bientôt besoin » (invasion dace en 85 ou 86), comme dans mons_graupius.js.
- Frise : ajout d'« Après un hiver de préparatifs » avant l'union sous Calgacus, comme dans mons_graupius.js (l'attaque contre la IXe et la bataille ne sont pas du même été).

Laissé tel quel :
- Date 83 ou 84 et étiquette « Inchtuthil » : mêmes réserves que pour la bataille calédonienne.
- Conseil « à Mons Graupius, elle s'y est empêtrée » : Tacite (36) décrit bien la cavalerie gênée par la mêlée et la pente.

### Tapae (2 corrections)
- Frise 88 : la paix de Domitien avec Décébale date de 89, l'année suivant la victoire de Tettius Julianus. L'entrée devient « 88 et 89 ».
- Renseignement : « aussi nombreux que nous » devient « que ton armée » (tutoiement du jeu).

Laissé tel quel :
- Les Bures sur le champ de bataille : Cassius Dion ne les cite que pour le message du champignon. Leur présence est une hypothèse de jeu plausible.
- « Irréguliers (numeri) » : le terme se répand sous Trajan et Hadrien. Acceptable.
- « Portes de fer de Transylvanie » pour Tapae : localisation traditionnelle.

### Le pont Milvius (0 correction)
Laissé tel quel :
- « Légions comitatenses » : le terme n'est attesté qu'à partir de 325. La clé de troupe sert pour toute l'armée tardive, comme « vélites » pour les batailles républicaines.
- Effectifs de Zosime cités et jugés impossibles : juste.

### Strasbourg (2 corrections)
- Encadré « Ta cavalerie » : « dans l'histoire, ils ont reculé et semé le désordre avant que Julien ne les rallie » racontait un épisode de la bataille. Devient « s'ils reculent, ils peuvent semer le désordre dans tes propres rangs ».
- Encadré « La seconde ligne » : « c'est elle, avec les Primani, qui a tenu » annonçait l'issue. Devient « une seconde ligne solide, avec les Primani, ta meilleure légion ».

Laissé tel quel :
- Ammien « presque notre seule source » : Libanius et Zosime en parlent aussi, mais brièvement.
- Les 35 000 Alamans : chiffre d'Ammien, signalé comme sans doute gonflé.

### Andrinople (1 correction)
- Carte de Fritigern : « Chef des Tervinges depuis le passage du Danube » est inexact, il menait déjà une partie des Tervinges contre Athanaric avant 376. Devient « Chef des Tervinges réfugiés en territoire romain en 376, et ancien rival d'Athanaric ».

Laissé tel quel :
- « Deux de ses généraux » tués (Trajanus et Sebastianus) : Ammien cite aussi d'autres hauts officiers. Formule prudente.
- Effectifs (15 000 à 30 000) : fourchette moderne, présentée comme telle.

### Les Champs Catalauniques (0 correction)
Laissé tel quel :
- Date « juin 451 (environ) » : le 20 juin est la date traditionnelle, certains proposent septembre.
- Place des Gépides sur l'aile droite d'Attila : Jordanes est peu clair sur l'aile qu'ils tenaient. Choix de jeu.
- Aetius « laisse Attila se retirer, peut-être pour que les Wisigoths ne deviennent pas trop puissants » : interprétation de Jordanes, présentée avec « peut-être ».

### Troupes (4 corrections)
- `rome_cav_pergame` : « À Magnésie, ils chassent les chars à faux puis prennent l'aile gauche séleucide de flanc » dévoilait l'issue. Devient « Le roi les mène lui-même, avec des archers et des frondeurs pour les appuyer ».
- `empire_b_cataphractaires` : « comme à Strasbourg » retiré (l'unité est recrutable à Strasbourg, et la mention annonçait leur fuite).
- `empire_b_nobles_germains` : « ce sont eux qui percent jusqu'à la ligne des Primani » racontait la bataille. Devient « ils mettent pied à terre pour combattre au premier rang » (Ammien XVI, 12, 34).
- `empire_b_cav_gothique` : « Leur charge décide d'Andrinople ; en 451, celle des Wisigoths repousse les Huns » dévoilait l'issue de deux batailles. Devient « Leur charge en masse est redoutée des Romains comme des Huns ».

Laissé tel quel :
- `rome_elephants_pyrrhus` (« venus d'Égypte ou de Macédoine ») : l'origine est incertaine, le texte le dit.
- `empire_b_pretoriens` (« elles tiennent ») et `empire_b_gen_fritigern` (« gagne du temps pour faire revenir sa cavalerie ») : traits de caractère et intentions, sans l'issue.
- `empire_b_cav_germanique` (« comme chez les Alamans à Strasbourg ») : décrit une tactique, pas un résultat.
- Âges (Marius 55 ans, César 52, Varus 55, Germanicus 30, Trajan 47, Valens 50, Aetius 60) : vérifiés, cohérents avec les dates de naissance connues ou probables.
