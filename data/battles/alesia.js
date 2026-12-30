// Alésia, 52 av. J.-C. Campagne des Gaulois, bataille 7. Issue réelle : défaite gauloise.
// Le joueur, au sud, commande l'armée de secours qui attaque la ligne extérieure romaine (circonvallation, face au sud).
// Cette ligne est une bande de `rough` (fossés, pieux et pièges) vers y 560 à 620 ; elle s'amincit à l'est, devant le camp
// du mont Réa, bâti en contrebas d'une colline trop vaste pour être enfermée dans les lignes (BG VII, 83).
// Carte orientée pour le jeu : dans la réalité, l'armée de secours campait au sud-ouest et le mont Réa est au nord-ouest d'Alésia.
// Ici, le mont Réa est sur la droite du joueur et l'oppidum au nord de la carte.
// Vercingétorix ne peut pas être une aile du joueur : son attaque est racontée par `events`, et deux légions (aile 'interieur')
// restent face à l'oppidum sans jamais venir au sud. D'où enemyBreak à 0,45, conservé malgré le seuil commun de 0,30 : sans lui, briser la seule armée du sud suffirait.
// Ailes : 'lignes' et 'rea' tiennent derrière les défenses ; 'labienus' (six cohortes) part vers 2:00 ;
// 'cesar' (César et des cohortes) arrive par l'intérieur des lignes vers 3:20 ; 'cavalerie' (Germains) sort des lignes et arrive dans le dos du joueur vers 3:35.
(window.GAMEDATA=window.GAMEDATA||{troops:{},civs:[],battles:{},geo:null});
GAMEDATA.battles.alesia={
 id:'alesia', civ:'gaulois', order:7,
 name:'Alésia', subtitle:'Guerre des Gaules', date:'52 av. J.-C.', year:-52,
 place:'Pays des Mandubiens, devant Alésia', histOutcome:'lose',
 sides:{player:{n:'Armée de secours',adj:'gaulois',pl:'Gaulois',adjfp:'gauloises',col:'#3f8a4a'},
        enemy:{n:'Rome',adj:'romain',pl:'Romains',adjfp:'romaines',col:'#b8302a'}},
 currency:'statères', budget:10300, maxUnits:20, duration:720,
 general:'gaulois_gen_vercassivellaunos', enemyGeneral:'gen_cesar',
 recruit:['guerriers_gaulois','soldures','cav_gauloise','archers_gaulois'],
 hist:[['guerriers_gaulois','regulier',10],['soldures','veteran',2],['cav_gauloise','regulier',3],['archers_gaulois','regulier',3]],
 recruitNote:'L\'armée de secours réunit des contingents de presque toute la Gaule. César lui prête 8 000 cavaliers et environ 250 000 fantassins, un chiffre sans doute très exagéré. Vercassivellaunos mène les meilleurs d\'entre eux contre le mont Réa.',
 recruitCaps:'Plafonds par type : au plus 10 unités de guerriers, 2 de nobles, 4 de cavalerie et 3 d\'archers.',
 deploy:{x0:80,y0:660,x1:1520,y1:980},
 sectors:['Face aux lignes de la plaine, à l\'ouest.','Face au centre des lignes romaines.','Face au camp du mont Réa, en contrebas de ta colline.'],
 suggest:'historique',
 formations:{historique:{n:'Midi, au mont Réa',
  d:'Vercassivellaunos et la plus grande partie des guerriers sur la colline de droite, au-dessus du camp romain. Le reste de l\'armée, la cavalerie et les archers devant les lignes de la plaine, pour retenir les légions.',
  s:{guerriers_gaulois:[[1130,720],[1260,700],[1390,700],[1500,740],[1200,800],[1340,800],[260,720],[480,720],[700,720],[920,730]],
   soldures:[[1270,880],[1420,880]],
   cav_gauloise:[[160,830],[380,840],[600,840]],
   archers_gaulois:[[370,690],[590,690],[810,690]],
   gaulois_gen_vercassivellaunos:[[1350,940]]}}},
 weather:{fog:null},
 events:[
  {t:5,m:'Au nord, dans l\'oppidum, Vercingétorix a vu tes guerriers depuis la citadelle. Ses hommes sortent avec des claies, des perches et des faux.'},
  {t:90,m:'Vercingétorix attaque la ligne intérieure. Deux légions doivent lui faire face et ne pourront pas venir au sud.'},
  {t:200,m:'Vercingétorix renonce à la plaine et attaque les pentes raides, où les défenses sont plus faibles. César y envoie des renforts.'}],
 map:{
  palette:'nord',
  hills:[[800,10,460,110,55],[1400,830,210,170,60],[200,300,200,160,10]],
  rough:[[100,580,42],[180,610,42],[260,580,42],[340,610,42],[420,580,42],[500,610,42],[580,580,42],[660,610,42],[740,580,42],[820,610,42],[900,580,42],[980,610,42],[1060,580,42],[1130,605,38],
   [1210,590,28],[1320,600,28],[1440,590,28],[1530,600,28],
   [200,250,32],[420,240,32],[640,250,32],[960,250,32],[1180,240,32],[1400,250,32]],
  forest:[[60,900,80],[1560,500,70],[60,330,70]],
  marsh:[]
 },
 enemy:[
  // Ligne extérieure, dans la plaine et au centre
  {type:'legionnaires',exp:'veteran',x:220,y:480,a:'S',wing:'lignes',form:'ligne'},
  {type:'legionnaires',exp:'veteran',x:450,y:480,a:'S',wing:'lignes',form:'ligne'},
  {type:'legionnaires',exp:'regulier',x:680,y:480,a:'S',wing:'lignes',form:'ligne'},
  {type:'legionnaires',exp:'veteran',x:910,y:480,a:'S',wing:'lignes',form:'ligne'},
  {type:'archers_aux',exp:'regulier',x:330,y:535,a:'S',wing:'lignes',form:'ligne'},
  {type:'archers_aux',exp:'regulier',x:800,y:535,a:'S',wing:'lignes',form:'ligne'},
  // Camp du mont Réa : les deux légions de Reginus et de Rebilus
  {type:'legionnaires',exp:'veteran',x:1240,y:480,a:'S',wing:'rea',form:'ligne'},
  {type:'legionnaires',exp:'veteran',x:1430,y:490,a:'S',wing:'rea',form:'ligne'},
  // Labiénus et six cohortes, en réserve derrière les lignes
  {type:'legionnaires',exp:'veteran',x:1050,y:330,a:'S',wing:'labienus',form:'ligne'},
  // Ligne intérieure, face à l'oppidum et à Vercingétorix
  {type:'legionnaires',exp:'regulier',x:480,y:175,a:'N',wing:'interieur',form:'ligne'},
  {type:'legionnaires',exp:'regulier',x:1120,y:175,a:'N',wing:'interieur',form:'ligne'},
  // César et des cohortes, qui arrivent par l'intérieur des lignes
  {type:'legionnaires',exp:'veteran',x:1180,y:370,a:'S',wing:'cesar',form:'ligne'},
  {type:'gen_cesar',exp:'elite',x:1290,y:300,a:'S',wing:'cesar'},
  // La cavalerie germaine, sortie des lignes, qui prend les assaillants à revers
  {type:'cav_germanique',exp:'veteran',x:1470,y:930,a:'N',wing:'cavalerie',form:'ligne'},
  {type:'cav_germanique',exp:'veteran',x:1320,y:960,a:'N',wing:'cavalerie',form:'ligne'}],
 wings:{
  lignes:{visible:true,behavior:'hold',n:'la ligne extérieure',
   intel:{t:'Ligne extérieure, dans la plaine.',d:'Des légions derrière les fossés, les pieux et les pièges, avec des archers et des frondeurs. Elles ne sortiront pas.'}},
  rea:{visible:true,behavior:'defend',n:'le camp du mont Réa',
   intel:{t:'Camp du mont Réa, sur ta droite.',d:'Deux légions, sous les légats Reginus et Rebilus. Le camp est bâti en contrebas de la colline : tu l\'attaques de haut.'}},
  labienus:{visible:true,advanceAt:120,behavior:'attack',n:'la réserve de Labiénus',
   advanceMsg:'César envoie Labiénus et six cohortes au secours du camp du mont Réa.',
   intel:{t:'Labiénus, en réserve.',d:'Six cohortes derrière les lignes, prêtes à courir là où le danger est le plus grand.'}},
  interieur:{visible:true,behavior:'hold',n:'la ligne intérieure',
   intel:{t:'Ligne intérieure, face à l\'oppidum.',d:'Deux légions tournées vers Alésia, d\'où Vercingétorix fait sortir ses hommes. Elles ne peuvent pas venir au sud.'}},
  cesar:{visible:false,arriveAt:200,formAt:240,from:[800,-70],behavior:'attack',n:'César',
   arriveMsg:'César lui-même arrive avec des cohortes. On le reconnaît de loin à la couleur de son manteau.',
   formMsg:'César et ses cohortes se jettent dans la mêlée du mont Réa.',
   intel:{t:'César, en route.',seen:'César et ses cohortes descendent vers le mont Réa.',arr:'Des cohortes courent derrière les lignes romaines.',wait:'César suit la bataille depuis une hauteur. Il viendra où la ligne menace de céder.'}},
  cavalerie:{visible:false,arriveAt:215,formAt:240,from:[1760,1120],behavior:'attack',n:'la cavalerie germaine',
   arriveMsg:'Dans ton dos, sur la droite, des cavaliers germains surgissent : César les a fait sortir des lignes pour te prendre à revers.',
   formMsg:'Les cavaliers germains chargent.',
   intel:{t:'Cavalerie germaine, hors des lignes.',seen:'Des cavaliers germains chargent dans ton dos.',arr:'Des cavaliers contournent ta colline par l\'arrière.',wait:'César a gardé ses cavaliers germains à l\'intérieur des lignes. Ils ont déjà battu ta cavalerie dans la plaine.'}}},
 generalWing:'cesar',
 bonusBreak:0.10,
 objectives:[
  {k:'hold',x:1330,y:480,r:120,p:300,n:'Prendre le camp du mont Réa : aucune troupe romaine en ordre dans le camp à la fin',mission:true},
  {k:'survive',time:420,p:250,n:'Tenir jusqu\'à 7:00 sans que ton armée soit brisée',mission:true},
  {k:'general',p:150,n:'Garder Vercassivellaunos en vie',mission:true},
  {k:'win',p:400,n:'Percer les lignes de César avant 12:00'},
  {k:'breakType',type:'cav_germanique',count:2,p:100,n:'Mettre en fuite les 2 unités de cavaliers germains'},
  {k:'killGeneral',p:100,n:'Mettre César en fuite'}],
 brief:{
  kicker:'Guerre des Gaules', title:'Midi, au mont Réa',
  lead:['Alésia, fin de l\'été 52 av. J.-C. Vercingétorix est enfermé dans l\'oppidum des Mandubiens depuis plus d\'un mois. César l\'a entouré de deux lignes de fortifications : l\'une tournée vers la ville, l\'autre vers l\'extérieur, contre toi. Tu commandes l\'armée de secours levée dans toute la Gaule.',
   'Deux attaques ont déjà échoué. Cette nuit, Vercassivellaunos est parti avec, selon César, 60 000 hommes choisis, et s\'est caché derrière la colline de droite. À midi, il attaque le camp romain bâti sur sa pente, en contrebas. Le reste de l\'armée s\'approche des lignes de la plaine.'],
  before:[
   ['Juin 52 av. J.-C.','Vercingétorix repousse César devant Gergovie. Les Éduens rejoignent la révolte.'],
   ['Été 52','La cavalerie gauloise attaque l\'armée de César en marche. Elle est battue par les cavaliers germains de César. Vercingétorix se replie sur Alésia.'],
   ['Été 52','César encercle l\'oppidum : une ligne de onze milles, environ 16 km, face à la ville, puis une seconde de quatorze milles face à l\'extérieur, avec fossés, pieux et pièges.'],
   ['Été 52','Vercingétorix renvoie ses cavaliers appeler toute la Gaule. Une assemblée des chefs lève une armée de secours, confiée à Commios, Viridomaros, Eporédorix et Vercassivellaunos.'],
   ['Fin de l\'été','L\'armée de secours arrive. Une bataille de cavalerie dans la plaine, puis une attaque de nuit contre les lignes, échouent.']],
  stake:'Si tu perces les lignes, Vercingétorix est délivré et César, pris entre deux armées, peut tout perdre. Si tu échoues, la révolte gauloise est finie. Au mont Réa, le jour du dernier assaut, tout s\'est joué à peu de chose.',
  facts:[
   {t:'Ta mission',d:'Prends le camp du mont Réa, tiens jusqu\'à 7:00 sans que ton armée soit brisée, et garde Vercassivellaunos en vie. Dans l\'histoire, il a failli percer à cet endroit avant d\'être pris vivant. Percer toutes les lignes reste possible, en bonus : deux légions font face à Vercingétorix et ne viendront pas, mais il faut briser plus de la moitié des autres.'},
   {t:'Les lignes',d:'Fossés, pieux et pièges ralentissent et désorganisent tes guerriers. Les archers romains tirent pendant que tu les franchis.'},
   {t:'Le mont Réa',d:'Sur ta droite, le camp romain est en contrebas de la colline et ses défenses sont plus minces. Tu l\'attaques de haut.'}],
  enemyTitle:'En face : les lignes de César',
  enemyCards:[
   {k:'legionnaires',c:'10 unités, dont 2 face à l\'oppidum',d:'Les légions de César, vétérans de sept ans de guerre en Gaule. Elles tiennent les deux lignes de fortifications, et des cohortes courent d\'un point menacé à l\'autre.',s:'Derrière leurs défenses, elles sont presque imprenables.',w:'Elles ne peuvent pas être partout : plus tu attaques de points à la fois, plus elles s\'étirent.'},
   {k:'archers_aux',c:'2 unités',d:'Des archers et des frondeurs, postés derrière les fossés.',s:'Ils tirent pendant que tu franchis les pièges.',w:'Fragiles au corps à corps.'},
   {k:'cav_germanique',c:'2 unités',d:'Les cavaliers germains que César a fait venir d\'outre-Rhin. Ils ont déjà battu ta cavalerie dans la plaine.',s:'Les meilleurs cavaliers de César.',w:'Peu nombreux.'},
   {k:'gen_cesar',c:'Le proconsul',d:'Caius Julius Caesar suit la bataille depuis une hauteur, puis vient lui-même là où la ligne menace de céder.',s:'Son arrivée ranime ses légions.',w:'S\'il tombe, tout son dispositif s\'effondre.'}],
  intel:['Devant toi, les légions attendent derrière les fossés et les pièges de la ligne extérieure.',
   'Sur ta droite, le camp du mont Réa est en contrebas de la colline où attend Vercassivellaunos.',
   'Au nord, deux légions font face à l\'oppidum. Vercingétorix se prépare à sortir.',
   'Les cavaliers germains de César sont à l\'intérieur des lignes. On ne les voit pas.']
 },
 intro:{
  map:{
   from:{c:[3.6,46.9],span:8}, to:{c:[4.5,47.54],span:1.5},
   labels:[
    {t:'OCÉAN',lon:-1.9,lat:46.2,k:'sea',z:'far'},{t:'MÉDITERRANÉE',lon:4.6,lat:43.0,k:'sea',z:'far'},
    {t:'MANDUBIENS',lon:4.35,lat:47.35,k:'region'},{t:'ÉDUENS',lon:3.95,lat:46.75,k:'region',z:'far'},
    {t:'Bibracte',lon:4.04,lat:46.92,k:'city',side:'player'},{t:'Gergovie',lon:3.12,lat:45.71,k:'city',z:'far'},
    {t:'Agedincum',lon:3.28,lat:48.2,k:'city',side:'enemy',z:'far'},
    {t:'Alésia',lon:4.5,lat:47.54,k:'target'}],
   routes:[{side:'enemy',pts:[[3.28,48.2],[3.9,47.95],[4.55,47.75],[4.52,47.58]]},
    {side:'player',pts:[[4.04,46.92],[4.2,47.15],[4.35,47.38],[4.47,47.52]],dash:true,phase:1}],
   txt:['Fin de l\'été 52 av. J.-C. Vercingétorix s\'est enfermé dans Alésia, l\'oppidum des Mandubiens. César l\'a entouré de deux lignes de fortifications.',
    'Une armée de secours levée dans toute la Gaule arrive pour le délivrer. Le site est celui d\'Alise-Sainte-Reine, en Côte-d\'Or.']
  },
  scenes:[
   {d:7,txt:'Alésia. Au nord, l\'oppidum où Vercingétorix est enfermé. Entre lui et toi, les deux lignes de César.',
    cam:{tx:800,tz:450,yaw:0.2,pitch:1.15,dist:1550},
    labels:[{t:'Alésia',x:800,y:70,s:22,lift:40,at:0.2},{t:'Ligne intérieure',x:800,y:250,s:18,lift:20,at:0.35},
     {t:'Ligne extérieure',x:600,y:600,s:20,lift:20,at:0.5},{t:'Camp du mont Réa',x:1340,y:430,s:18,lift:30,at:0.65}]},
   {d:7,txt:'Les légions tiennent les lignes, dos à dos : les unes face à la ville, les autres face à toi. Labiénus attend en réserve.',
    cam:{tx:800,tz:400,yaw:-0.2,pitch:0.65,dist:1000},
    units:[
     {type:'legionnaires',side:'enemy',x:220,y:480,a:'S',from:[220,330],dur:4},{type:'legionnaires',side:'enemy',x:450,y:480,a:'S',from:[450,330],dur:4},
     {type:'legionnaires',side:'enemy',x:680,y:480,a:'S',from:[680,330],dur:4},{type:'legionnaires',side:'enemy',x:910,y:480,a:'S',from:[910,330],dur:4},
     {type:'archers_aux',side:'enemy',x:330,y:535,a:'S',from:[330,400],dur:4},{type:'archers_aux',side:'enemy',x:800,y:535,a:'S',from:[800,400],dur:4},
     {type:'legionnaires',side:'enemy',x:1240,y:480,a:'S',from:[1240,350],dur:4},{type:'legionnaires',side:'enemy',x:1430,y:490,a:'S',from:[1430,350],dur:4},
     {type:'legionnaires',side:'enemy',x:1050,y:330,a:'S',from:[1050,250],dur:3},
     {type:'legionnaires',side:'enemy',x:480,y:175,a:'N',from:[480,300],dur:4},{type:'legionnaires',side:'enemy',x:1120,y:175,a:'N',from:[1120,300],dur:4}]},
   {d:7,txt:'À midi, Vercassivellaunos sort de derrière la colline et descend sur le camp du mont Réa, bâti en contrebas.',
    cam:{tx:1330,tz:640,yaw:0.5,pitch:0.55,dist:760},
    arrows:[{side:'player',pts:[[1380,880],[1360,720],[1330,560]],at:0.5},{side:'player',pts:[[1200,820],[1220,700],[1240,560]],at:0.6}],
    labels:[{t:'Vercassivellaunos',x:1350,y:960,s:20,lift:10,at:0.4}],
    units:[
     {type:'guerriers_gaulois',side:'player',x:1130,y:720,a:'N',from:[1300,1060],dur:5},{type:'guerriers_gaulois',side:'player',x:1260,y:700,a:'N',from:[1400,1060],dur:5},
     {type:'guerriers_gaulois',side:'player',x:1390,y:700,a:'N',from:[1500,1060],dur:5},{type:'guerriers_gaulois',side:'player',x:1500,y:740,a:'N',from:[1580,1060],dur:5},
     {type:'guerriers_gaulois',side:'player',x:1200,y:800,a:'N',from:[1350,1060],dur:5},{type:'guerriers_gaulois',side:'player',x:1340,y:800,a:'N',from:[1450,1060],dur:5},
     {type:'soldures',side:'player',x:1270,y:880,a:'N',from:[1400,1060],dur:4},{type:'soldures',side:'player',x:1420,y:880,a:'N',from:[1520,1060],dur:4},
     {type:'gaulois_gen_vercassivellaunos',side:'player',x:1350,y:940,a:'N',from:[1450,1060],dur:4}]},
   {d:8,txt:'Dans la plaine, le reste de l\'armée de secours s\'approche des lignes pour retenir les légions. À toi de commander.',
    cam:{tx:800,tz:620,yaw:0.04,pitch:0.6,dist:850},
    labels:[{t:'L\'armée de secours',x:600,y:940,s:22,lift:10,at:0.4}],
    units:[
     {type:'guerriers_gaulois',side:'player',x:260,y:720,a:'N',from:[260,960],dur:3},{type:'guerriers_gaulois',side:'player',x:480,y:720,a:'N',from:[480,960],dur:3},
     {type:'guerriers_gaulois',side:'player',x:700,y:720,a:'N',from:[700,960],dur:3},{type:'guerriers_gaulois',side:'player',x:920,y:730,a:'N',from:[920,960],dur:3},
     {type:'archers_gaulois',side:'player',x:370,y:690,a:'N',at:3.2},{type:'archers_gaulois',side:'player',x:590,y:690,a:'N',at:3.5},
     {type:'archers_gaulois',side:'player',x:810,y:690,a:'N',at:3.8},{type:'cav_gauloise',side:'player',x:160,y:830,a:'N',at:4.1},
     {type:'cav_gauloise',side:'player',x:380,y:840,a:'N',at:4.4},{type:'cav_gauloise',side:'player',x:600,y:840,a:'N',at:4.7}]}
  ]
 },
 after:{
  ref:'César ne chiffre pas les pertes gauloises de ce jour. Il écrit que 74 enseignes lui furent rapportées, et que peu d\'hommes de cette immense armée regagnèrent leur camp sains et saufs.',
  ranks:{
   decisive:'Les lignes de César sont percées et ton armée est presque intacte. Tu as réussi ce que l\'armée de secours a manqué : délivrer Vercingétorix.',
   win:'Les légions refluent et Vercingétorix sort de l\'oppidum. Tes pertes sont lourdes, mais César est pris entre deux armées.',
   pyrrhic:'Les lignes sont percées, mais l\'armée de secours sort saignée de la bataille. César peut encore se dégager.',
   lose:'Les lignes ont tenu, comme dans l\'histoire. Pour la prochaine fois : attaque le mont Réa de haut avec le gros de tes forces, retiens les légions de la plaine, et garde une réserve pour les cavaliers germains.',
   draw:'Les lignes ont tenu jusqu\'au soir. Dans l\'histoire, l\'armée de secours, découragée, s\'est dispersée la nuit même.'},
  win:{hist:false,t:'Et si l\'armée de secours avait percé ?',i:'Une histoire possible, imaginée à partir de la situation de 52 av. J.-C.',
   tl:[['52 av. J.-C.','Les lignes percées au mont Réa, Vercingétorix sort de l\'oppidum. César, pris entre deux armées, doit abandonner ses fortifications et se replier vers la Province avec ce qui lui reste.'],
    ['51','La Gaule chevelue est libre. Mais la coalition reste fragile : Éduens et Arvernes se disputent depuis longtemps la première place.'],
    ['49','À Rome, César affaibli ne peut sans doute pas tenir tête au Sénat et à Pompée. Sa carrière politique est menacée.'],
    ['La suite','Rome aurait peut-être repris la conquête plus tard, avec un autre général. Ou la Gaule serait restée, comme la Germanie, hors de l\'Empire.']],
   n:'Ce scénario est une hypothèse, pas un fait historique.'},
  mission:{hist:true,t:'La suite, dans l\'histoire',txt:'Tu as pris le camp du mont Réa et tenu tes positions. Dans l\'histoire, Vercassivellaunos y a mis les légions en grand danger, jusqu\'à ce que César vienne en personne et que ses cavaliers germains prennent les Gaulois à revers.',i:'Tu as fait mieux que l\'histoire, mais à lui seul le camp du mont Réa ne délivre pas Alésia. Voici ce qui s\'est passé ensuite.',
   tl:[['52 av. J.-C.','Les cavaliers de César surgissent dans le dos des assaillants. Sedullus, chef des Lémovices, est tué ; Vercassivellaunos est pris vivant. L\'armée de secours se disperse.'],
    ['Le lendemain','Vercingétorix réunit le conseil et se livre pour sauver les siens. César distribue les prisonniers à ses soldats, un par homme, sauf les Éduens et les Arvernes, qu\'il garde pour regagner ces deux peuples.'],
    ['51','Les derniers révoltés tiennent Uxellodunum. Après sa prise, César fait couper les mains de tous ceux qui ont porté les armes.'],
    ['46','Vercingétorix, prisonnier depuis six ans, figure au triomphe de César à Rome, puis il est exécuté.'],
    ['Sous Auguste','La Gaule conquise est organisée en trois provinces : l\'Aquitaine, la Lyonnaise et la Belgique.']],
   n:'Le site d\'Alise-Sainte-Reine a été confirmé par les fouilles franco-allemandes de 1991 à 1997. On y a retrouvé les fossés et les pièges décrits par César.'},
  lose:{hist:true,t:'La suite, dans l\'histoire',i:'Tu as perdu, comme l\'armée de secours en 52 av. J.-C. Voici ce qui s\'est passé ensuite.',
   tl:[['52 av. J.-C.','Les cavaliers de César surgissent dans le dos des assaillants. Sedullus, chef des Lémovices, est tué ; Vercassivellaunos est pris vivant. L\'armée de secours se disperse.'],
    ['Le lendemain','Vercingétorix réunit le conseil et se livre pour sauver les siens. César distribue les prisonniers à ses soldats, un par homme, sauf les Éduens et les Arvernes, qu\'il garde pour regagner ces deux peuples.'],
    ['51','Les derniers révoltés tiennent Uxellodunum. Après sa prise, César fait couper les mains de tous ceux qui ont porté les armes.'],
    ['46','Vercingétorix, prisonnier depuis six ans, figure au triomphe de César à Rome, puis il est exécuté.'],
    ['Sous Auguste','La Gaule conquise est organisée en trois provinces : l\'Aquitaine, la Lyonnaise et la Belgique.']],
   n:'Le site d\'Alise-Sainte-Reine a été confirmé par les fouilles franco-allemandes de 1991 à 1997. On y a retrouvé les fossés et les pièges décrits par César.'},
  draw:{hist:false,t:'Et si les lignes avaient seulement tenu ?',i:'Une histoire possible, imaginée à partir de la situation de 52 av. J.-C.',
   tl:[['52 av. J.-C.','L\'armée de secours, repoussée sans être détruite, reste quelques jours devant les lignes, puis se retire faute de vivres.'],
    ['Les semaines suivantes','Dans l\'oppidum, la famine gagne. Vercingétorix finit sans doute par se rendre, comme dans l\'histoire.'],
    ['La suite','Une armée de secours intacte aurait pu prolonger la guerre une année de plus dans le reste de la Gaule.']],
   n:'Ce scénario est une hypothèse, pas un fait historique.'}
 },
 tips:['Une fois le camp du mont Réa pris, ne le laisse pas vide : garde-y des guerriers en ordre, Vercassivellaunos à l\'abri derrière eux, jusqu\'à 7:00. Ensuite, tu peux terminer la bataille.',
  'Mets le gros de tes forces contre le camp du mont Réa, à droite : tu l\'attaques de haut, et ses défenses sont les plus minces.',
  'Attaque aussi les lignes de la plaine pour retenir les légions : César ne peut pas être partout à la fois.',
  'Vers 3:40, des cavaliers germains arrivent dans ton dos, à droite : garde tes nobles et une partie de ta cavalerie pour les recevoir.']
};
