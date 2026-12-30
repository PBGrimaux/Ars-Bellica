// Le Sabis (sans doute la Sambre), 57 av. J.-C. Campagne des Gaulois, bataille 4. Issue réelle : défaite gauloise de justesse.
// Le joueur (Nerviens, Atrébates, Viromanduens) attaque depuis le sud : bois sur le haut de sa colline, terrain découvert en bas, rivière au milieu.
// Les Romains, au nord, tracent leur camp sur la colline d'en face. La carte est orientée pour le jeu : dans la réalité, César arrivait
// par l'autre rive. Les Romains faisant face au sud, leur aile gauche (IXe et Xe légions, Labiénus) est à l'est, face aux Atrébates ;
// leur aile droite (XIIe et VIIe, César) est à l'ouest, face aux Nerviens de Boduognat, comme chez César (BG II, 23).
// Ailes : 'avant' (cavalerie, archers et frondeurs passés sur ta rive) attaque tout de suite ; 'gauche', 'centre', 'droite' : légions
// en `hold` qui se rangent l'une après l'autre (advanceAt 30, 45, 70) ; 'renforts' : XIIIe et XIVe légions et bagages, qui arrivent par le nord vers 3:20.
// Le convoi de bagages est la troupe gaulois_bagages (data/troops_extra_gaulois.js).
(window.GAMEDATA=window.GAMEDATA||{troops:{},civs:[],battles:{},geo:null});
GAMEDATA.battles.sabis={
 id:'sabis', civ:'gaulois', order:4,
 name:'Le Sabis', subtitle:'Guerre des Gaules', date:'57 av. J.-C.', year:-57,
 place:'Pays nervien, bords du Sabis', histOutcome:'lose',
 sides:{player:{n:'Nerviens et alliés',adj:'belge',pl:'Belges',adjfp:'belges',col:'#3f8a4a'},
        enemy:{n:'Rome',adj:'romain',pl:'Romains',adjfp:'romaines',col:'#b8302a'}},
 currency:'statères', budget:7100, maxUnits:20, duration:600,
 general:'gaulois_gen_boduognat', enemyGeneral:'gen_cesar',
 recruit:['gaulois_nerviens','guerriers_gaulois','soldures','cav_gauloise','archers_gaulois'],
 hist:[['gaulois_nerviens','regulier',7],['guerriers_gaulois','regulier',5],['cav_gauloise','regulier',1]],
 recruitNote:'Les Nerviens combattent à pied, presque sans cavalerie. Les Atrébates et les Viromanduens, leurs voisins, sont armés comme les autres Gaulois. Selon César, les Nerviens à eux seuls avaient promis 50 000 hommes.',
 recruitCaps:'Plafonds par type : au plus 10 unités de Nerviens et 10 de guerriers alliés, 2 de nobles, 2 de cavalerie et 3 d\'archers.',
 deploy:{x0:80,y0:690,x1:1520,y1:980},
 sectors:['Face à la XIIe et à la VIIe légion, et à César.','Face à la VIIIe et à la XIe légion.','Face à la IXe et à la Xe légion, sous Labiénus.'],
 suggest:'historique',
 formations:{historique:{n:'Hors des bois',
  d:'Les Nerviens de Boduognat en masse serrée à gauche, face aux légions de César. Les Viromanduens au centre, les Atrébates à droite. Tous sortent ensemble du bois au signal.',
  s:{gaulois_nerviens:[[180,730],[310,730],[440,730],[570,730],[245,820],[375,820],[505,820]],
   guerriers_gaulois:[[760,730],[900,730],[1120,730],[1260,730],[1190,830]],
   cav_gauloise:[[1420,760]],
   gaulois_gen_boduognat:[[420,940]]}}},
 weather:{fog:null},
 map:{
  palette:'nord',
  hills:[[800,140,800,220,52],[800,960,820,200,40],[420,250,180,110,12]],
  river:{pts:[[-30,548],[220,566],[480,552],[760,572],[1040,556],[1320,570],[1630,556]],w:30},
  forest:[[170,860,95],[360,900,95],[560,870,95],[760,910,95],[960,880,95],[1160,905,95],[1360,880,95],[1500,940,70],[260,960,70],[1060,970,70]],
  rough:[[110,700,38],[1490,700,38],[420,250,42],[560,240,38]],
  marsh:[]
 },
 enemy:[
  // Cavalerie, archers et frondeurs : passés sur ta rive, ils escarmouchent à la lisière du bois
  {type:'cav_auxiliaire',exp:'regulier',x:560,y:625,a:'S',wing:'avant',form:'ligne'},
  {type:'archers_aux',exp:'regulier',x:820,y:612,a:'S',wing:'avant',form:'ligne'},
  {type:'cav_auxiliaire',exp:'regulier',x:1080,y:625,a:'S',wing:'avant',form:'ligne'},
  // Aile droite romaine (ouest) : XIIe et VIIe légions, César
  {type:'legionnaires',exp:'veteran',x:280,y:430,a:'S',wing:'droite',form:'ligne'},
  {type:'legionnaires',exp:'veteran',x:470,y:445,a:'S',wing:'droite',form:'ligne'},
  {type:'gen_cesar',exp:'elite',x:380,y:320,a:'S',wing:'droite'},
  // Centre : VIIIe et XIe légions
  {type:'legionnaires',exp:'veteran',x:720,y:430,a:'S',wing:'centre',form:'ligne'},
  {type:'legionnaires',exp:'veteran',x:900,y:440,a:'S',wing:'centre',form:'ligne'},
  // Aile gauche romaine (est) : IXe et Xe légions, Labiénus
  {type:'legionnaires',exp:'veteran',x:1150,y:430,a:'S',wing:'gauche',form:'ligne'},
  {type:'legionnaires',exp:'elite',x:1330,y:440,a:'S',wing:'gauche',form:'ligne'},
  // Arrière-garde : XIIIe et XIVe légions, recrues, et le convoi de bagages
  {type:'legionnaires',exp:'recrue',x:600,y:230,a:'S',wing:'renforts',form:'ligne'},
  {type:'legionnaires',exp:'recrue',x:960,y:230,a:'S',wing:'renforts',form:'ligne'},
  {type:'gaulois_bagages',exp:'recrue',x:780,y:130,a:'S',wing:'renforts',form:'ligne'}],
 wings:{
  avant:{visible:true,behavior:'attack',n:'l\'avant-garde',
   intel:{t:'Cavalerie et troupes légères, à la lisière.',d:'Les cavaliers gaulois alliés de César, avec ses archers crétois et ses frondeurs baléares. Ils ont passé la rivière et viennent fouiller les bois.'}},
  droite:{visible:true,advanceAt:70,behavior:'hold',n:'l\'aile droite',
   advanceMsg:'Sur ta gauche, la XIIe et la VIIe légion se sont rangées. César est avec elles.',
   intel:{t:'XIIe et VIIe légions, face aux Nerviens.',d:'Elles travaillent au camp, loin de leurs armes. La XIIe a été levée l\'année précédente.'}},
  centre:{visible:true,advanceAt:45,behavior:'hold',n:'le centre',
   advanceMsg:'Au centre, la VIIIe et la XIe légion sont en ligne.',
   intel:{t:'VIIIe et XIe légions, au centre.',d:'Deux légions qui se rangent là où elles se trouvent, autour des enseignes les plus proches.'}},
  gauche:{visible:true,advanceAt:30,behavior:'hold',n:'l\'aile gauche',
   advanceMsg:'Sur ta droite, la IXe et la Xe légion se sont rangées les premières et descendent vers la rivière.',
   intel:{t:'IXe et Xe légions, face aux Atrébates.',d:'Les meilleures légions de César, sous son légat Labiénus. La Xe est sa légion préférée.'}},
  renforts:{visible:false,arriveAt:170,formAt:215,from:[780,-70],behavior:'attack',n:'l\'arrière-garde',
   arriveMsg:'Au sommet de la colline d\'en face apparaissent les bagages, puis deux légions de recrues : la XIIIe et la XIVe.',
   formMsg:'Les légions de l\'arrière-garde se rangent et descendent vers la mêlée.',
   intel:{t:'XIIIe et XIVe légions, en route.',seen:'Deux légions de recrues descendent vers le camp, derrière les bagages.',arr:'Des colonnes romaines approchent par la route du camp.',wait:'César a placé tous ses bagages derrière ses six légions de vétérans, et deux légions de recrues derrière les bagages.'}}},
 generalWing:'droite',
 objectives:[
  {k:'survive',time:300,p:250,n:'Tenir le champ de bataille jusqu\'à 5:00',mission:true},
  {k:'inflict',frac:0.35,p:250,n:'Mettre hors de combat 35 % de l\'armée romaine',mission:true},
  {k:'win',p:400,n:'Briser l\'armée de César avant 10:00'},
  {k:'hold',x:500,y:240,r:120,p:150,n:'Prendre le camp romain en construction'},
  {k:'killGeneral',p:100,n:'Mettre César en fuite'},
  {k:'general',p:100,n:'Garder Boduognat en vie'}],
 brief:{
  kicker:'Guerre des Gaules', title:'Sortir des bois',
  lead:['Pays nervien, été 57 av. J.-C. Depuis plusieurs jours, tes guerriers attendent cachés dans les bois qui couvrent le haut d\'une colline, au bord du Sabis. En face, sur l\'autre rive, les légions de César arrivent et commencent à tracer leur camp. Tes quelques cavaliers sortent du bois pour les harceler, puis s\'y replient : les leurs n\'osent pas les suivre.',
   'Tes éclaireurs ont compté six légions sur place. Les légionnaires ont posé leurs armes pour creuser le fossé et couper du bois. Les bagages apparaissent maintenant au sommet de la colline d\'en face : c\'est le signal convenu.'],
  before:[
   ['58 av. J.-C.','Le proconsul Jules César bat les Helvètes, puis le roi germain Arioviste. Ses légions hivernent en Gaule.'],
   ['Hiver 58 à 57','Inquiets de voir les légions si près, les peuples belges se liguent contre Rome. Seuls les Rèmes se rangent du côté de César.'],
   ['Printemps 57','César lève deux nouvelles légions, la XIIIe et la XIVe, et marche vers la Belgique avec huit légions.'],
   ['57','Sur l\'Aisne, l\'armée belge ne parvient pas à forcer le passage. Elle se disperse. Suessions, Bellovaques et Ambiens se soumettent l\'un après l\'autre.'],
   ['57','Les Nerviens refusent de se soumettre. Avec les Atrébates et les Viromanduens, ils attendent César derrière le Sabis. Des Gaulois qui suivaient l\'armée romaine leur ont décrit son ordre de marche.']],
  stake:'Dans l\'histoire, les Nerviens ont perdu, mais ils ont mis César au bord du désastre. Ta mission est de faire au moins aussi bien : saigner les légions avant qu\'elles soient rangées et tenir jusqu\'à l\'arrivée de leurs renforts. Briser l\'armée de César, en plus, changerait le cours de la guerre.',
  facts:[
   {t:'Ta mission',d:'Tenir jusqu\'à 5:00 et mettre hors de combat 35 % des Romains, comme les Nerviens qui ont failli détruire l\'armée de César. Une armée cède quand il lui reste moins de 30 % de ses hommes en ordre pendant 15 s. Tu as 10 minutes.'},
   {t:'La surprise',d:'Les légions se rangent l\'une après l\'autre : la IXe et la Xe d\'abord, la XIIe et la VIIe en dernier. Vers 3:20, deux légions de recrues arrivent derrière la colline.'},
   {t:'Le terrain',d:'Le Sabis n\'a qu\'un mètre de profondeur environ, mais il ralentit tes guerriers. Ensuite il faut monter vers le camp : frappe vite, avant de t\'essouffler.'}],
  enemyTitle:'En face : les huit légions de César',
  enemyCards:[
   {k:'legionnaires',c:'6 unités sur place, 2 de recrues en route',d:'Les vétérans de César, des VIIe, VIIIe, IXe et Xe légions, et les XIe et XIIe, levées l\'année précédente. Surpris, ils combattent sans casque, autour des premières enseignes venues.',s:'Disciplinés : chaque légion se range seule, sans attendre d\'ordre.',w:'Tant qu\'elles ne sont pas rangées, elles ne bougent pas. Les ailes ne peuvent pas s\'entraider.'},
   {k:'cav_auxiliaire',c:'2 unités',d:'Des cavaliers fournis par les peuples gaulois alliés de César, dont des Trévires.',s:'Rapides, ils fouillent les bois.',w:'Tes cavaliers les ont déjà repoussés à la lisière. Les Trévires sont des alliés peu sûrs : si le camp est envahi, ils peuvent s\'enfuir.'},
   {k:'archers_aux',c:'1 unité',d:'Les archers crétois et les frondeurs baléares de César.',s:'Ils tirent de loin pendant que tu sors du bois.',w:'Ils fuient devant une charge.'},
   {k:'gaulois_bagages',c:'Le convoi',d:'Tous les bagages de l\'armée, avec les valets. Leur arrivée est le signal de ton attaque.',s:'Aucune.',w:'Ils fuient au premier contact.'},
   {k:'gen_cesar',c:'Le proconsul, à l\'aile droite',d:'Caius Julius Caesar, proconsul des Gaules depuis 58 av. J.-C. Il court d\'une légion à l\'autre pour donner les ordres.',s:'Quand l\'aile droite plie, il prend un bouclier et va au premier rang.',w:'S\'il tombe, toute l\'armée vacille.'}],
  intel:['Six légions tracent le camp sur la colline d\'en face. Leurs armes sont posées en tas.',
   'Les cavaliers de César et ses troupes légères ont passé la rivière. Ils sont à la lisière de ton bois.',
   'Sur ta droite, la IXe et la Xe sont les légions les plus aguerries de César.',
   'Deux légions de recrues suivent les bagages, encore derrière la colline.']
 },
 intro:{
  map:{
   from:{c:[3.4,49.5],span:7}, to:{c:[3.95,50.25],span:1.6},
   labels:[
    {t:'OCÉAN',lon:1.2,lat:50.6,k:'sea',z:'far'},
    {t:'PAYS NERVIEN',lon:3.9,lat:50.55,k:'region'},{t:'RÈMES',lon:4.1,lat:49.4,k:'region',z:'far'},
    {t:'Durocortorum',lon:4.03,lat:49.26,k:'city',side:'enemy',z:'far'},{t:'Noviodunum',lon:3.32,lat:49.38,k:'city',z:'far'},
    {t:'Samarobriva',lon:2.3,lat:49.89,k:'city',z:'far'},
    {t:'Le Sabis',lon:3.95,lat:50.27,k:'target'}],
   routes:[{side:'enemy',pts:[[3.9,49.45],[3.32,49.4],[2.6,49.55],[2.35,49.9],[3.1,50.15],[3.88,50.25]]},
    {side:'player',pts:[[4.0,50.6],[4.05,50.4],[3.98,50.29]],dash:true,phase:1}],
   txt:['57 av. J.-C. César a dispersé l\'armée des peuples belges sur l\'Aisne. Il marche maintenant vers le pays des Nerviens, les seuls qui refusent de se soumettre.',
    'Ils l\'attendent derrière le Sabis, sans doute la Sambre. Le lieu exact de la bataille est discuté.']
  },
  scenes:[
   {d:7,txt:'Le Sabis. Au nord, une colline découverte où les Romains tracent leur camp. Au sud, une colline boisée où tes guerriers sont cachés.',
    cam:{tx:800,tz:540,yaw:0.2,pitch:1.15,dist:1500},
    labels:[{t:'Le Sabis',x:800,y:575,s:22,lift:10,at:0.3},{t:'Camp romain',x:500,y:220,s:18,lift:30,at:0.5},{t:'Les bois',x:800,y:880,s:18,lift:20,at:0.6}]},
   {d:7,txt:'Six légions arrivent et posent leurs armes pour creuser le fossé. Leurs cavaliers passent la rivière et viennent fouiller la lisière.',
    cam:{tx:800,tz:450,yaw:-0.2,pitch:0.62,dist:950},
    units:[
     {type:'legionnaires',side:'enemy',x:280,y:430,a:'S',from:[260,-60],dur:5.5},{type:'legionnaires',side:'enemy',x:470,y:445,a:'S',from:[460,-60],dur:5.5},
     {type:'legionnaires',side:'enemy',x:720,y:430,a:'S',from:[700,-60],dur:5.5},{type:'legionnaires',side:'enemy',x:900,y:440,a:'S',from:[900,-60],dur:5.5},
     {type:'legionnaires',side:'enemy',x:1150,y:430,a:'S',from:[1140,-60],dur:5.5},{type:'legionnaires',side:'enemy',x:1330,y:440,a:'S',from:[1330,-60],dur:5.5},
     {type:'gen_cesar',side:'enemy',x:380,y:320,a:'S',from:[380,-60],dur:4},
     {type:'cav_auxiliaire',side:'enemy',x:560,y:625,a:'S',from:[560,300],dur:5},{type:'archers_aux',side:'enemy',x:820,y:612,a:'S',from:[820,300],dur:5},
     {type:'cav_auxiliaire',side:'enemy',x:1080,y:625,a:'S',from:[1080,300],dur:5}]},
   {d:7,txt:'Au sommet de la colline apparaissent les bagages, suivis de deux légions de recrues. C\'est le signal : toute l\'armée sort des bois en courant.',
    cam:{tx:780,tz:300,yaw:0.1,pitch:0.5,dist:800},
    arrows:[{side:'player',pts:[[380,800],[400,620],[420,470]],at:0.5},{side:'player',pts:[[830,800],[820,620],[810,470]],at:0.55},{side:'player',pts:[[1190,800],[1210,620],[1240,470]],at:0.6}],
    units:[{type:'gaulois_bagages',side:'enemy',x:780,y:130,a:'S',from:[780,-60],dur:4}]},
   {d:8,txt:'Les Nerviens de Boduognat à gauche, face à César. Les Viromanduens au centre, les Atrébates à droite. À toi de commander.',
    cam:{tx:800,tz:620,yaw:0.04,pitch:0.6,dist:820},
    labels:[{t:'Nerviens',x:380,y:950,s:20,lift:10,at:0.4},{t:'Viromanduens',x:830,y:950,s:18,lift:10,at:0.5},{t:'Atrébates',x:1190,y:950,s:18,lift:10,at:0.6}],
    units:[
     {type:'gaulois_nerviens',side:'player',x:180,y:730,a:'N',from:[180,960],dur:3},{type:'gaulois_nerviens',side:'player',x:310,y:730,a:'N',from:[310,960],dur:3},
     {type:'gaulois_nerviens',side:'player',x:440,y:730,a:'N',from:[440,960],dur:3},{type:'gaulois_nerviens',side:'player',x:570,y:730,a:'N',from:[570,960],dur:3},
     {type:'gaulois_nerviens',side:'player',x:245,y:820,a:'N',at:1.0},{type:'gaulois_nerviens',side:'player',x:375,y:820,a:'N',at:1.3},
     {type:'gaulois_nerviens',side:'player',x:505,y:820,a:'N',at:1.6},
     {type:'guerriers_gaulois',side:'player',x:760,y:730,a:'N',from:[760,960],dur:3},{type:'guerriers_gaulois',side:'player',x:900,y:730,a:'N',from:[900,960],dur:3},
     {type:'guerriers_gaulois',side:'player',x:1120,y:730,a:'N',from:[1120,960],dur:3},
     {type:'guerriers_gaulois',side:'player',x:1260,y:730,a:'N',from:[1260,960],dur:3},{type:'guerriers_gaulois',side:'player',x:1190,y:830,a:'N',at:2.7},
     {type:'cav_gauloise',side:'player',x:1420,y:760,a:'N',at:3.1},{type:'gaulois_gen_boduognat',side:'player',x:420,y:940,a:'N',at:3.5}]}
  ]
 },
 after:{
  ref:'Selon les anciens des Nerviens, cités par César, de 60 000 combattants il en restait à peine 500, et de 600 sénateurs, trois. César ne donne pas ses propres pertes.',
  ranks:{
   decisive:'Les légions de César sont en fuite et ton armée est presque intacte. Tu as réussi ce que Boduognat a manqué de peu : écraser les légions avant qu\'elles soient rangées.',
   win:'L\'armée de César reflue en désordre. Tes pertes sont lourdes, mais le camp romain est à toi.',
   pyrrhic:'César est battu, mais les Nerviens sortent saignés de la bataille. Le proconsul se repliera sur les Rèmes pour lever de nouvelles troupes.',
   lose:'Ta mission n\'est pas remplie : ton armée a cédé trop tôt, ou les légions ont trop peu souffert. Pour la prochaine fois : frappe la XIIe et la VIIe avant qu\'elles soient rangées, et garde une réserve pour les recrues qui arrivent vers 3:20.',
   draw:'Aucune armée n\'a été brisée avant le soir. Dans l\'histoire, c\'est le retour de la Xe légion, renvoyée par Labiénus depuis le camp gaulois, qui a décidé la bataille.'},
  win:{hist:false,t:'Et si les Nerviens avaient gagné au Sabis ?',i:'Une histoire possible, imaginée à partir de la situation de 57 av. J.-C.',
   tl:[['57 av. J.-C.','Une partie de l\'armée romaine est détruite au bord du Sabis. César se replie vers le pays des Rèmes, ses seuls alliés belges, avec ce qui lui reste de légions.'],
    ['L\'hiver suivant','Les peuples belges qui s\'étaient soumis reprennent les armes. Les Atuatuques, qui marchaient au secours des Nerviens, rejoignent la ligue.'],
    ['56','À Rome, les adversaires de César demandent son rappel. Il lui faut au moins un an pour reconstituer son armée avant de revenir en Belgique.'],
    ['La suite','Rome dispose de bien plus d\'hommes que les Belges. La conquête aurait sans doute été retardée, et la carrière de César peut-être brisée.']],
   n:'Ce scénario est une hypothèse, pas un fait historique.'},
  mission:{hist:true,t:'La suite, dans l\'histoire',txt:'Tes guerriers ont fait ce qu\'ont fait les Nerviens : ils ont saigné les légions et tenu jusqu\'à l\'arrivée des renforts romains. La bataille reste perdue, comme dans l\'histoire.',i:'Comme les Nerviens en 57 av. J.-C., tu as mis l\'armée de César en grand danger sans la briser. Voici ce qui s\'est passé ensuite.',
   tl:[['57 av. J.-C.','La Xe légion, renvoyée par Labiénus depuis le camp gaulois, et les deux légions de recrues prennent les Nerviens à revers. Ils combattent jusqu\'au bout, debout sur les corps de leurs morts.'],
    ['57','Les anciens des Nerviens se rendent. César leur laisse leurs terres et leurs villes, et interdit à leurs voisins de les attaquer.'],
    ['57','Les Atuatuques, qui venaient au secours des Nerviens, s\'enferment dans leur oppidum. César le prend et vend 53 000 habitants comme esclaves, selon ses propres chiffres.'],
    ['57','À Rome, le Sénat décrète quinze jours d\'actions de grâce pour les victoires de César, plus qu\'il n\'en avait jamais été accordé.'],
    ['54','Les Nerviens se soulèvent pourtant à nouveau, avec les Éburons d\'Ambiorix.']],
   n:'César raconte la bataille dans le livre II de la Guerre des Gaules. Il reconnaît que la journée a été près de tourner au désastre, et rend hommage au courage des Nerviens.'},
  lose:{hist:true,t:'La suite, dans l\'histoire',i:'Tu as perdu, comme les Nerviens en 57 av. J.-C. Voici ce qui s\'est passé ensuite.',
   tl:[['57 av. J.-C.','La Xe légion, renvoyée par Labiénus depuis le camp gaulois, et les deux légions de recrues prennent les Nerviens à revers. Ils combattent jusqu\'au bout, debout sur les corps de leurs morts.'],
    ['57','Les anciens des Nerviens se rendent. César leur laisse leurs terres et leurs villes, et interdit à leurs voisins de les attaquer.'],
    ['57','Les Atuatuques, qui venaient au secours des Nerviens, s\'enferment dans leur oppidum. César le prend et vend 53 000 habitants comme esclaves, selon ses propres chiffres.'],
    ['57','À Rome, le Sénat décrète quinze jours d\'actions de grâce pour les victoires de César, plus qu\'il n\'en avait jamais été accordé.'],
    ['54','Les Nerviens se soulèvent pourtant à nouveau, avec les Éburons d\'Ambiorix.']],
   n:'César raconte la bataille dans le livre II de la Guerre des Gaules. Il reconnaît que la journée a été près de tourner au désastre, et rend hommage au courage des Nerviens.'},
  draw:{hist:false,t:'Et si la bataille était restée indécise ?',i:'Une histoire possible, imaginée à partir de la situation de 57 av. J.-C.',
   tl:[['57 av. J.-C.','Les deux armées se séparent à la nuit, les Romains enfermés dans leur camp inachevé.'],
    ['Les jours suivants','Les Atuatuques rejoignent les Nerviens. César, loin de ses bases, doit choisir entre une nouvelle bataille et la retraite chez les Rèmes.'],
    ['La suite','La soumission de la Belgique aurait sans doute pris une année de plus.']],
   n:'Ce scénario est une hypothèse, pas un fait historique.'}
 },
 tips:['Ta mission passe avant la victoire : chaque minute tenue et chaque légionnaire mis hors de combat comptent. Ne gaspille pas tes guerriers avant 5:00.',
  'Sors du bois et franchis la rivière tout de suite : chaque légion qui se range avant ton arrivée devient très difficile à briser.',
  'Concentre tes Nerviens sur la XIIe et la VIIe légion, à ta gauche : ce sont les dernières à se ranger, et César est avec elles.',
  'Garde quelques unités en réserve près de la rivière : vers 3:20, deux légions de recrues descendent de la colline.']
};
