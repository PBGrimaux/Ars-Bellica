// Aduatuca, fin 54 av. J.-C. Campagne des Gaulois, bataille 5. Issue réelle : victoire gauloise.
// Embuscade : la colonne romaine de Sabinus et Cotta défile d'est en ouest au fond d'une vallée encaissée (y 450 à 520).
// Le joueur est caché sur le versant sud, boisé (deploy y 630 à 980) ; il peut contourner par les deux bouts pour fermer la vallée,
// comme les Éburons, qui « pressaient la queue de la colonne et empêchaient la tête de remonter » (BG V, 32).
// Le moteur n'a qu'une zone de déploiement : les Éburons du versant nord ne sont pas représentés.
// Les cohortes sont en `colonne` (front étroit, flancs longs) et en `defend` sans advanceAt : elles chargent ce qui s'approche
// à moins de 150, puis reprennent leur place, comme chez César (V, 34-35). L'aile 'arriere' (bagages et dernière cohorte) entre par l'est.
// Les bagages : troupe gaulois_bagages (data/troops_extra_gaulois.js).
(window.GAMEDATA=window.GAMEDATA||{troops:{},civs:[],battles:{},geo:null});
GAMEDATA.battles.aduatuca={
 id:'aduatuca', civ:'gaulois', order:5,
 name:'Aduatuca', subtitle:'Guerre des Gaules', date:'54 av. J.-C.', year:-54,
 place:'Pays éburon, à deux milles du camp d\'Aduatuca', histOutcome:'win',
 sides:{player:{n:'Éburons',adj:'éburon',pl:'Éburons',adjfp:'éburonnes',col:'#3f8a4a'},
        enemy:{n:'Rome',adj:'romain',pl:'Romains',adjfp:'romaines',col:'#b8302a'}},
 currency:'statères', budget:6600, maxUnits:20, duration:600,
 general:'gaulois_gen_ambiorix', enemyGeneral:'gaulois_gen_sabinus',
 recruit:['guerriers_gaulois','gaulois_tirailleurs','archers_gaulois','cav_gauloise','soldures'],
 hist:[['guerriers_gaulois','regulier',7],['gaulois_tirailleurs','regulier',3],['archers_gaulois','regulier',2],['cav_gauloise','regulier',2]],
 recruitNote:'Les Éburons d\'Ambiorix et de Catuvolcus : des guerriers à pied, beaucoup de jeunes armés de javelots légers, des archers et quelques cavaliers. Leur nombre n\'est pas connu.',
 recruitCaps:'Plafonds par type : au plus 10 unités de guerriers, 4 de lanceurs de javelots, 3 d\'archers, 4 de cavalerie et 2 de nobles.',
 deploy:{x0:60,y0:640,x1:1540,y1:980},
 sectors:['À l\'ouest, au-dessus de la sortie de la vallée, vers laquelle marche la tête de la colonne.','Au centre, au-dessus de Sabinus et de Cotta.','À l\'est, au-dessus de la queue de la colonne et des bagages.'],
 suggest:'historique',
 formations:{historique:{n:'L\'embuscade d\'Ambiorix',
  d:'Les lanceurs de javelots et les archers en lisière, juste au-dessus de la route. Les guerriers dans les bois derrière eux, prêts à descendre. Un groupe de cavaliers à chaque bout, pour fermer la sortie de la vallée et couper la retraite vers le camp.',
  s:{gaulois_tirailleurs:[[480,660],[820,660],[1160,660]],
   archers_gaulois:[[650,680],[990,680]],
   guerriers_gaulois:[[260,730],[430,760],[600,760],[770,760],[940,760],[1110,760],[1290,740]],
   cav_gauloise:[[110,680],[1490,680]],
   gaulois_gen_ambiorix:[[800,900]]}}},
 weather:{fog:null},
 map:{
  palette:'nord',
  hills:[[800,140,950,170,55],[800,880,950,200,55],[60,450,120,140,26]],
  rough:[[110,360,40],[110,530,40],[1530,640,35]],
  forest:[[200,780,95],[420,830,100],[640,800,100],[860,840,100],[1080,800,100],[1300,830,100],[1480,780,80],
   [250,230,100],[500,190,100],[760,240,100],[1020,190,100],[1280,230,100],[1500,200,80]],
  marsh:[[1200,560,40]]
 },
 enemy:[
  // Tête de la colonne : la cavalerie, puis la première cohorte
  {type:'cav_auxiliaire',exp:'regulier',x:260,y:445,a:'W',wing:'tete',form:'colonne'},
  {type:'legionnaires',exp:'regulier',x:420,y:450,a:'W',wing:'tete',form:'colonne'},
  // Centre : Cotta et ses cohortes, Sabinus
  {type:'legionnaires',exp:'veteran',x:600,y:450,a:'W',wing:'centre',form:'colonne'},
  {type:'gaulois_gen_sabinus',exp:'regulier',x:720,y:415,a:'W',wing:'centre'},
  {type:'legionnaires',exp:'regulier',x:830,y:450,a:'W',wing:'centre',form:'colonne'},
  // Milieu de la colonne
  {type:'legionnaires',exp:'regulier',x:1010,y:450,a:'W',wing:'queue',form:'colonne'},
  // Arrière : les bagages et la dernière cohorte, qui entrent encore dans la vallée
  {type:'gaulois_bagages',exp:'recrue',x:1190,y:455,a:'W',wing:'arriere',form:'colonne'},
  {type:'legionnaires',exp:'regulier',x:1360,y:450,a:'W',wing:'arriere',form:'colonne'}],
 wings:{
  tete:{visible:true,behavior:'defend',n:'la tête de la colonne',
   intel:{t:'Tête de la colonne, à l\'ouest.',d:'Des cavaliers espagnols et une cohorte. Elle cherche à remonter hors de la vallée.'}},
  centre:{visible:true,behavior:'defend',n:'le centre de la colonne',
   intel:{t:'Sabinus et Cotta, au centre.',d:'Cotta s\'active, encourage ses hommes et combat lui-même. Sabinus court d\'une cohorte à l\'autre sans savoir que décider.'}},
  queue:{visible:true,behavior:'defend',n:'le milieu de la colonne',
   intel:{t:'Milieu de la colonne.',d:'Des recrues levées récemment au-delà du Pô.'}},
  arriere:{visible:true,arriveAt:10,formAt:130,from:[1690,452],behavior:'defend',n:'la queue de la colonne',
   arriveMsg:'À l\'est, la queue de la colonne entre dans la vallée : les bagages, puis la dernière cohorte.',
   formMsg:'La queue de la colonne s\'est arrêtée. Les soldats abandonnent les bagages et se serrent autour des enseignes.',
   intel:{t:'Queue de la colonne, à l\'est.',seen:'Les chariots et les mulets de bagages, puis une cohorte qui ferme la marche.',arr:'Les bagages entrent dans la vallée, par l\'est.',wait:'La queue de la colonne, chargée de bagages, n\'est pas encore entrée dans la vallée.'}}},
 generalWing:'centre',
 victory:{enemyBreak:0.15,playerBreak:0.30},   // gardé : la colonne encerclée n'a aucune retraite et se bat jusqu'au bout (César, BG V, 37) ; à 0,30 la politique historique gagne 4 fois sur 4
 objectives:[
  {k:'win',p:500,n:'Détruire la colonne romaine avant 10:00'},
  {k:'losses',max:0.15,p:200,n:'Moins de 15 % de pertes, comme le voulait Ambiorix'},
  {k:'hold',x:220,y:445,r:120,p:150,n:'Fermer la sortie ouest de la vallée'},
  {k:'killGeneral',p:150,n:'Mettre en fuite le légat Sabinus'},
  {k:'general',p:100,n:'Garder Ambiorix en vie'}],
 brief:{
  kicker:'Guerre des Gaules', title:'Deux milles après le camp',
  lead:['Pays des Éburons, fin de l\'année 54 av. J.-C. À l\'aube, les légats Sabinus et Cotta ont quitté leur camp d\'hiver. Ils t\'ont cru : tu leur as dit que toute la Gaule se soulevait, que les Germains passaient le Rhin, et tu leur as promis le libre passage vers un autre camp romain.',
   'À deux milles du camp, la route descend dans une grande vallée boisée. Tes guerriers sont cachés sous les arbres. La tête de la colonne approche de l\'autre bout de la vallée ; la queue, chargée de bagages, y entre à peine.'],
  before:[
   ['55 et 54 av. J.-C.','César franchit le Rhin, puis passe deux fois en Bretagne. La Gaule semble soumise.'],
   ['Automne 54','La sécheresse a gâché la récolte. Pour nourrir ses troupes, César disperse ses légions dans des camps d\'hiver éloignés les uns des autres.'],
   ['54','Une légion levée au-delà du Pô et cinq cohortes, sous les légats Sabinus et Cotta, hivernent chez les Éburons, dans un camp nommé Aduatuca.'],
   ['54','Quinze jours plus tard, Ambiorix et Catuvolcus attaquent le camp et sont repoussés. Ambiorix demande alors à parlementer.'],
   ['La nuit d\'avant','Au conseil, Cotta veut rester dans le camp. Sabinus finit par l\'emporter au milieu de la nuit : la colonne partira à l\'aube.']],
  stake:'Si tu détruis la colonne, César subit son premier grand désastre en Gaule et les Belges se soulèvent. Si elle passe, ta révolte est finie avant d\'avoir commencé.',
  facts:[
   {t:'Victoire',d:'Les Romains se battent jusqu\'au bout : la colonne n\'est détruite que lorsqu\'il lui reste moins de 15 % de ses hommes en état de combattre pendant 15 secondes. Tu as 10 minutes. Si le temps s\'écoule, les survivants regagnent le camp.'},
   {t:'La consigne d\'Ambiorix',d:'Lancer de loin, ne pas s\'approcher. Quand une cohorte charge, reculer ; quand elle regagne son rang, la prendre de flanc et de dos.'},
   {t:'La colonne',d:'En marche, les cohortes ont un front étroit et de longs flancs. Elles chargent ce qui s\'approche, puis reviennent à leur place.'}],
  enemyTitle:'En face : la colonne de Sabinus et Cotta',
  enemyCards:[
   {k:'legionnaires',c:'5 unités, quinze cohortes',d:'La dernière légion levée par César au-delà du Pô et cinq cohortes, sans doute 6 000 à 8 000 hommes. Ils marchent en longue file, chargés de leurs bagages.',s:'Quand une cohorte charge, rien ne lui résiste.',w:'Des recrues, surprises en marche. Celles qui sortent du rang s\'exposent de flanc et de dos.'},
   {k:'cav_auxiliaire',c:'1 unité',d:'Des cavaliers espagnols, en tête de la colonne. Ils ont déjà repoussé ta première attaque contre le camp.',s:'Rapides, ils chargent tes tirailleurs.',w:'Peu nombreux.'},
   {k:'gaulois_bagages',c:'Le convoi',d:'Chariots et mulets, chargés de tout ce que la garnison emporte du camp.',s:'Aucune.',w:'Ils ralentissent la queue de la colonne. Les soldats les abandonneront.'},
   {k:'gaulois_gen_sabinus',n:'Sabinus et Cotta',c:'Les deux légats',d:'Quintus Titurius Sabinus a voulu partir ; Lucius Aurunculeius Cotta voulait rester. Cotta se bat au milieu de ses hommes.',s:'Cotta garde son sang-froid.',w:'Sabinus perd la tête et ne sait plus quels ordres donner.'}],
  intel:['La colonne avance dans la vallée, d\'est en ouest, sur une longue file.',
   'La tête, avec des cavaliers, approche de la sortie ouest. Si tu la fermes, la colonne est prise au piège.',
   'La queue, avec les bagages, entre à peine dans la vallée par l\'est.',
   [0,'Ton nombre n\'est pas connu. César dit seulement que les Éburons étaient bien plus nombreux.']]
 },
 intro:{
  map:{
   from:{c:[4.6,50.0],span:7}, to:{c:[5.4,50.7],span:1.8},
   labels:[
    {t:'GERMANIE',lon:7.6,lat:51.2,k:'region',z:'far'},{t:'PAYS ÉBURON',lon:5.75,lat:50.95,k:'region'},
    {t:'NERVIENS',lon:3.9,lat:50.45,k:'region',z:'far'},{t:'RÈMES',lon:4.3,lat:49.4,k:'region',z:'far'},
    {t:'Durocortorum',lon:4.03,lat:49.26,k:'city',side:'enemy',z:'far'},
    {t:'Aduatuca',lon:5.46,lat:50.78,k:'target'}],
   routes:[{side:'enemy',pts:[[5.46,50.78],[5.0,50.64],[4.4,50.5]],dash:true},
    {side:'player',pts:[[5.95,50.55],[5.7,50.68],[5.5,50.75]],phase:1}],
   txt:['Fin de l\'année 54 av. J.-C. César a dispersé ses légions dans des camps d\'hiver. L\'un d\'eux, Aduatuca, est chez les Éburons, entre Meuse et Rhin.',
    'Le lieu exact du camp est inconnu. La colonne romaine en sort pour rejoindre un autre camp, à une cinquantaine de milles.']
  },
  scenes:[
   {d:7,txt:'À deux milles du camp, la route descend dans une grande vallée. Ses deux versants sont couverts de bois.',
    cam:{tx:800,tz:520,yaw:0.2,pitch:1.15,dist:1500},
    labels:[{t:'La vallée',x:800,y:480,s:22,lift:10,at:0.3},{t:'Vers l\'autre camp',x:180,y:420,s:18,lift:20,at:0.5},{t:'Vers Aduatuca',x:1430,y:420,s:18,lift:20,at:0.6}]},
   {d:7,txt:'La colonne romaine s\'y engage : quinze cohortes, sur une longue file, avec tous leurs bagages.',
    cam:{tx:850,tz:470,yaw:-0.45,pitch:0.6,dist:900},
    units:[
     {type:'cav_auxiliaire',side:'enemy',x:260,y:445,a:'W',form:'colonne',from:[900,450],dur:5},
     {type:'legionnaires',side:'enemy',x:420,y:450,a:'W',form:'colonne',from:[1100,450],dur:5.5},
     {type:'legionnaires',side:'enemy',x:600,y:450,a:'W',form:'colonne',from:[1300,450],dur:5.5},
     {type:'gaulois_gen_sabinus',side:'enemy',x:720,y:415,a:'W',from:[1450,420],dur:5.5},
     {type:'legionnaires',side:'enemy',x:830,y:450,a:'W',form:'colonne',from:[1550,450],dur:5.5},
     {type:'legionnaires',side:'enemy',x:1010,y:450,a:'W',form:'colonne',from:[1660,450],dur:5.5},
     {type:'gaulois_bagages',side:'enemy',x:1190,y:455,a:'W',form:'colonne',from:[1700,455],dur:6},
     {type:'legionnaires',side:'enemy',x:1360,y:450,a:'W',form:'colonne',from:[1720,450],dur:6}]},
   {d:7,txt:'Tes guerriers attendent sous les arbres. La consigne d\'Ambiorix : lancer de loin, reculer devant les cohortes qui chargent, fermer les deux bouts de la vallée.',
    cam:{tx:800,tz:640,yaw:0.3,pitch:0.55,dist:750},
    arrows:[{side:'player',pts:[[110,680],[130,580],[200,460]],at:0.5},{side:'player',pts:[[820,660],[810,560],[800,480]],at:0.55},{side:'player',pts:[[1490,680],[1480,580],[1440,470]],at:0.6}],
    labels:[{t:'Sortie de la vallée',x:200,y:380,s:18,lift:20,at:0.4}]},
   {d:8,txt:'Javelots et archers en lisière, guerriers derrière eux, cavaliers aux deux bouts. À toi de commander.',
    cam:{tx:800,tz:620,yaw:0.04,pitch:0.6,dist:820},
    labels:[{t:'Les Éburons d\'Ambiorix',x:800,y:940,s:22,lift:10,at:0.4}],
    units:[
     {type:'gaulois_tirailleurs',side:'player',x:480,y:660,a:'N',at:0.6},{type:'gaulois_tirailleurs',side:'player',x:820,y:660,a:'N',at:0.9},
     {type:'gaulois_tirailleurs',side:'player',x:1160,y:660,a:'N',at:1.2},{type:'archers_gaulois',side:'player',x:650,y:680,a:'N',at:1.5},
     {type:'archers_gaulois',side:'player',x:990,y:680,a:'N',at:1.8},{type:'guerriers_gaulois',side:'player',x:260,y:730,a:'N',at:2.1},
     {type:'guerriers_gaulois',side:'player',x:430,y:760,a:'N',at:2.4},{type:'guerriers_gaulois',side:'player',x:600,y:760,a:'N',at:2.7},
     {type:'guerriers_gaulois',side:'player',x:770,y:760,a:'N',at:3.0},{type:'guerriers_gaulois',side:'player',x:940,y:760,a:'N',at:3.3},
     {type:'guerriers_gaulois',side:'player',x:1110,y:760,a:'N',at:3.6},{type:'guerriers_gaulois',side:'player',x:1290,y:740,a:'N',at:3.9},
     {type:'cav_gauloise',side:'player',x:110,y:680,a:'N',at:4.2},{type:'cav_gauloise',side:'player',x:1490,y:680,a:'N',at:4.5},
     {type:'gaulois_gen_ambiorix',side:'player',x:800,y:900,a:'N',at:4.8}]}
  ]
 },
 after:{
  ref:'Les pertes des Éburons ne sont pas connues. Côté romain, une légion et cinq cohortes furent détruites ; quelques hommes seulement rejoignirent le camp de Labiénus.',
  ranks:{
   decisive:'La colonne est détruite et tes guerriers sont presque intacts. Tu as fait aussi bien qu\'Ambiorix, qui a infligé à César sa plus lourde perte de la guerre des Gaules.',
   win:'La colonne est détruite. Tes pertes sont plus lourdes que celles d\'Ambiorix, mais aucune cohorte n\'est sortie de la vallée.',
   pyrrhic:'Tu as vaincu, mais tes guerriers ont payé cher chaque charge des cohortes. La révolte gagne quand même les Nerviens.',
   lose:'Les cohortes ont percé et regagnent le camp ou la route. Pour la prochaine fois : harcèle de loin, recule devant les charges et ferme les deux bouts de la vallée.',
   draw:'La colonne n\'a pas été brisée. Dans l\'histoire, les Romains ont tenu jusqu\'au début de l\'après-midi avant que Sabinus ne demande à parlementer.'},
  win:{hist:true,t:'La suite, dans l\'histoire',i:'Ta victoire rejoint celle d\'Ambiorix. Voici ce qui s\'est passé ensuite.',
   tl:[['54 av. J.-C.','Sabinus demande à parlementer. Désarmé, il est encerclé et tué. Cotta meurt en combattant. Les survivants regagnent le camp et se donnent la mort pendant la nuit.'],
    ['54','Ambiorix soulève les Atuatuques et les Nerviens. Ensemble, ils assiègent le camp de Quintus Cicéron, le frère de l\'orateur.'],
    ['54','Prévenu par une lettre cachée dans un javelot, César accourt avec environ 7 000 hommes et disperse les assiégeants. Selon Suétone, il jure de ne plus se couper la barbe ni les cheveux avant d\'avoir vengé ses soldats.'],
    ['53','César ravage le pays éburon et invite les peuples voisins à le piller. Le vieux roi Catuvolcus s\'empoisonne avec de l\'if.'],
    ['Après 53','Ambiorix échappe à toutes les recherches. On ne sait pas ce qu\'il est devenu.']],
   n:'César raconte l\'embuscade au livre V de la Guerre des Gaules et en rejette la faute sur Sabinus. Ambiorix est devenu un héros national en Belgique : sa statue se dresse à Tongres.'},
  lose:{hist:false,t:'Et si la colonne était passée ?',i:'Une histoire possible, imaginée à partir de la situation de 54 av. J.-C.',
   tl:[['54 av. J.-C.','Les cohortes forcent la sortie de la vallée et gagnent le camp le plus proche. Sabinus a eu raison de partir, et Ambiorix a perdu la face.'],
    ['L\'hiver suivant','Les Nerviens et les Atuatuques hésitent à se soulever. Les légions, regroupées, passent l\'hiver sans être inquiétées.'],
    ['53','César mène quand même une expédition de représailles chez les Éburons. Ambiorix doit sans doute fuir au-delà du Rhin.'],
    ['La suite','Sans le désastre d\'Aduatuca, la révolte générale de 52 aurait peut-être éclaté plus tard, ou plus faiblement.']],
   n:'Ce scénario est une hypothèse, pas un fait historique.'},
  draw:{hist:false,t:'Et si la colonne avait regagné son camp ?',i:'Une histoire possible, imaginée à partir de la situation de 54 av. J.-C.',
   tl:[['54 av. J.-C.','Les cohortes, très diminuées, se replient dans le camp d\'Aduatuca, qu\'elles avaient quitté le matin même.'],
    ['Les semaines suivantes','Ambiorix les y assiège, comme il assiégera le camp de Cicéron. Tout dépend de la vitesse de César à venir les secourir.'],
    ['La suite','Le soulèvement des Belges gagne du terrain, mais la garnison survit peut-être.']],
   n:'Ce scénario est une hypothèse, pas un fait historique.'}
 },
 tips:['Ne charge pas une cohorte de face : harcèle-la avec tes javelots et tes archers, et recule quand elle charge.',
  'Ferme d\'abord la sortie ouest avec ta cavalerie et quelques guerriers : la tête de la colonne ne doit pas remonter.',
  'Frappe les cohortes de flanc : en colonne, elles ont un front étroit et des flancs très longs.']
};
