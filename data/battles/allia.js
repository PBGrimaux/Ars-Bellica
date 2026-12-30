// L'Allia, 390 av. J.-C. (date traditionnelle, sans doute 387 ou 386). Campagne des Gaulois, bataille 1.
// Carte : joueur (Sénons) au sud, Romains au nord derrière l'Allia, qui coule d'ouest en est.
// Le Tibre ferme le bord est. Le schéma n'admet qu'une rivière : l'Allia prend le champ `river`
// (guéable mais lente), le Tibre est rendu par `sea` (infranchissable). C'est fidèle au récit :
// le Tibre, large et profond, ne se passait qu'à la nage, et beaucoup de fuyards s'y noyèrent.
// Les Romains font face au sud : leur droite est donc à l'ouest (colline de la réserve), leur gauche à l'est (le Tibre).
(window.GAMEDATA=window.GAMEDATA||{troops:{},civs:[],battles:{},geo:null});
GAMEDATA.battles.allia={
 id:'allia', civ:'gaulois', order:1,
 name:'L\'Allia', subtitle:'Les Gaulois marchent sur Rome', date:'390 av. J.-C.', year:-390,
 place:'Latium, au confluent de l\'Allia et du Tibre', histOutcome:'win',
 sides:{player:{n:'Sénons',adj:'gaulois',pl:'Gaulois',adjfp:'gauloises',col:'#3f8a4a'},
        enemy:{n:'Rome',adj:'romain',pl:'Romains',adjfp:'romaines',col:'#b8302a'}},
 currency:'statères', budget:9500, maxUnits:20, duration:600,
 general:'gen_brennus', enemyGeneral:'gen_sulpicius',
 recruit:['guerriers_gaulois','soldures','cav_gauloise','archers_gaulois','chars_gaulois'],
 hist:[['guerriers_gaulois','regulier',10],['soldures','veteran',2],['cav_gauloise','regulier',3],['archers_gaulois','regulier',1]],
 recruitNote:'Une armée de guerriers sénons, avec les nobles et leurs fidèles autour de Brennus et une cavalerie nombreuse. Peu d\'archers : on se bat surtout à l\'épée et à la lance.',
 deploy:{x0:60,y0:640,x1:1400,y1:980},
 formations:{historique:{n:'Formation de Brennus',
  d:'La masse des guerriers face à l\'Allia, sur toute la largeur. À gauche, les soldures (les compagnons jurés des nobles) et une partie de la cavalerie, prêts à monter contre la réserve romaine sur la colline. C\'est par là que Brennus a commencé.',
  s:{soldures:[[300,700],[420,700]],
   guerriers_gaulois:[[540,700],[660,705],[780,710],[900,710],[1020,705],[1140,700],[1260,700],[600,790],[840,795],[1080,790]],
   cav_gauloise:[[170,720],[220,800],[1300,800]],
   archers_gaulois:[[380,780]],
   gen_brennus:[[480,860]]}}},
 weather:{fog:null},
 map:{
  palette:'plaine',
  hills:[[330,290,190,140,60],[160,130,150,120,35],[820,130,520,90,18],[700,860,420,140,12],[200,860,140,130,24]],
  rough:[[250,360,40],[430,230,35],[120,560,40]],
  forest:[[140,420,55],[1260,130,60]],
  marsh:[[1370,560,70],[1360,660,55]],
  river:{pts:[[-20,575],[240,600],[520,585],[800,612],[1080,592],[1300,606],[1450,598]],w:22},
  sea:{edge:'E',from:1440}
 },
 enemy:[
  // Réserve sur la colline, à la droite romaine (ouest)
  {type:'hoplites_romains',exp:'regulier',x:320,y:285,a:'S',wing:'reserve',form:'ligne'},
  {type:'hoplites_romains',exp:'regulier',x:430,y:300,a:'S',wing:'reserve',form:'ligne'},
  {type:'leves_romains',exp:'regulier',x:260,y:360,a:'S',wing:'reserve',form:'ligne'},
  {type:'equites',exp:'regulier',x:180,y:250,a:'S',wing:'reserve',form:'ligne'},
  // Centre étiré et mince
  {type:'hoplites_romains',exp:'regulier',x:580,y:350,a:'S',wing:'centre',form:'ligne'},
  {type:'leves_romains',exp:'recrue',x:710,y:355,a:'S',wing:'centre',form:'ligne'},
  {type:'leves_romains',exp:'recrue',x:840,y:358,a:'S',wing:'centre',form:'ligne'},
  {type:'hoplites_romains',exp:'regulier',x:970,y:352,a:'S',wing:'centre',form:'ligne'},
  {type:'gen_sulpicius',exp:'regulier',x:780,y:250,a:'S',wing:'centre'},
  // Gauche, appuyée au Tibre (est)
  {type:'hoplites_romains',exp:'regulier',x:1110,y:345,a:'S',wing:'gauche',form:'ligne'},
  {type:'hoplites_romains',exp:'regulier',x:1240,y:340,a:'S',wing:'gauche',form:'ligne'},
  {type:'leves_romains',exp:'regulier',x:1175,y:420,a:'S',wing:'gauche',form:'ligne'},
  {type:'equites',exp:'regulier',x:1360,y:280,a:'S',wing:'gauche',form:'ligne'}],
 wings:{
  reserve:{visible:true,behavior:'defend',advanceAt:300,
   intel:{t:'Réserve, sur la colline à ta gauche.',d:'Des hoplites et des troupes légères, avec quelques cavaliers. Ils dominent le gué ouest et menacent le flanc de toute attaque contre le centre.'}},
  centre:{visible:true,advanceAt:180,behavior:'attack',advanceMsg:'Le centre romain s\'ébranle et descend vers l\'Allia.',
   intel:{t:'Centre, face à toi.',d:'Une ligne longue et mince, faite surtout de citoyens peu entraînés. Les rangs se touchent à peine.'}},
  gauche:{visible:true,behavior:'defend',advanceAt:240,
   intel:{t:'Gauche, contre le Tibre.',d:'Les meilleures troupes après la réserve, appuyées au fleuve. Elles ne peuvent pas être tournées par l\'est.'}}},
 generalWing:'centre',
 objectives:[
  {k:'win',p:500,n:'Briser l\'armée romaine avant 10:00'},
  {k:'hold',x:330,y:290,r:150,p:200,n:'Chasser la réserve romaine de sa colline'},
  {k:'losses',max:0.12,p:200,n:'Moins de 12 % de pertes'},
  {k:'fast',time:420,p:150,n:'Victoire avant 7:00'},
  {k:'general',p:100,n:'Garder Brennus en vie'}],
 brief:{
  kicker:'Les Gaulois et Rome', title:'À onze milles de Rome',
  lead:['Latium, en été. La tradition romaine date la bataille de 390 av. J.-C. ; elle eut plus probablement lieu en 387 ou 386. Tes Sénons ont quitté Clusium et descendent la vallée du Tibre vers Rome. À environ 16 km de la ville, une armée romaine t\'attend derrière l\'Allia, un ruisseau qui se jette dans le Tibre.',
   'Les Romains n\'ont pas fortifié de camp. Pour ne pas être débordés, ils ont étiré leur ligne entre le fleuve et les collines, au point que leur centre paraît mince. Une réserve tient une hauteur sur leur droite, en face de ta gauche.'],
  before:[
   ['Vers 400 av. J.-C.','Des peuples gaulois ont franchi les Alpes et occupent la plaine du Pô. Les Sénons, arrivés les derniers selon Tite-Live, s\'installent sur la côte de l\'Adriatique.'],
   ['391','Les Sénons assiègent Clusium, en Étrurie. La ville demande l\'aide de Rome, qui envoie trois ambassadeurs, fils de Marcus Fabius Ambustus.'],
   ['391 ou 390','Au mépris du droit des ambassadeurs, les Fabius combattent aux côtés de Clusium et l\'un d\'eux tue un chef gaulois. Les Sénons exigent qu\'on les leur livre. Rome refuse et les élit même tribuns militaires pour l\'année suivante.'],
   ['390','Brennus lève le siège et marche droit sur Rome. Les tribuns militaires rassemblent à la hâte une armée et sortent à sa rencontre.'],
   ['18 juillet','Les deux armées se font face au confluent de l\'Allia et du Tibre. D\'après Tite-Live, les Romains n\'ont ni pris les auspices ni offert de sacrifice.']],
  stake:'Si l\'armée romaine cède, plus rien ne protège Rome : la ville n\'a pas encore de grand rempart continu.',
  facts:[
   {t:'Victoire',d:'L\'armée romaine, une levée inquiète, cède vite : elle est brisée quand il lui reste moins de 30 % de ses hommes en état de combattre pendant 15 secondes. Tu as 10 minutes.'},
   {t:'La réserve',d:'Sur sa colline, elle domine ta gauche. Tant qu\'elle tient, elle peut tomber sur le flanc de toute attaque contre le centre.'},
   {t:'Le terrain',d:'L\'Allia se passe partout à gué, mais lentement. Le Tibre ferme le côté droit du champ de bataille : personne ne le franchit.'}],
  enemyTitle:'En face : l\'armée de Rome',
  enemyCards:[
   {k:'hoplites_romains',c:'6 unités',d:'Les citoyens les plus aisés, équipés comme des hoplites grecs : casque, cuirasse, grand bouclier rond et lance. Ils combattent en ligne serrée.',s:'Solides de face, ils encaissent bien un premier choc.',w:'Ils n\'ont jamais affronté de Gaulois. Une ligne étirée se rompt vite, et un flanc découvert les fait paniquer.'},
   {k:'leves_romains',c:'4 unités',d:'Les citoyens plus pauvres, avec des javelots, des épées ou des frondes, peu ou pas protégés. Une bonne part du centre romain.',s:'Mobiles, ils harcèlent à distance.',w:'Ils ne tiennent pas une charge de front.'},
   {k:'equites',c:'2 unités, quelques centaines de cavaliers',d:'Les cavaliers romains, fils des familles les plus riches, sur les deux ailes.',s:'Rapides, ils peuvent menacer tes flancs.',w:'Trop peu nombreux pour arrêter une masse de guerriers.'},
   {k:'gen_sulpicius',c:'Un des tribuns militaires',d:'Quintus Sulpicius Longus, tribun militaire à pouvoir consulaire cette année-là. Rome n\'a pas de consul : plusieurs tribuns se partagent le commandement, et les sources ne disent pas clairement qui commandait à l\'Allia.',s:'Sa présence retient les hommes autour de lui.',w:'Un commandement partagé réagit mal à l\'imprévu. S\'il fuit, le centre suit.'}],
  intel:['Les sources antiques donnent des chiffres très élevés : Diodore parle de 24 000 Romains, Plutarque de 40 000. Les historiens modernes pensent à des armées bien plus petites. Tu es sans doute plus nombreux.',
   'La réserve romaine est sur la colline à ta gauche, au-dessus du gué ouest.',
   'Le centre est si étiré que les rangs se touchent à peine.',
   'Les Romains n\'ont pas de camp pour se replier : derrière eux, il n\'y a que le Tibre et la route de Rome.']
 },
 intro:{
  map:{
   from:{c:[11.8,43.0],span:8}, to:{c:[12.5,42.0],span:1.3},
   labels:[
    {t:'MER TYRRHÉNIENNE',lon:10.9,lat:41.6,k:'sea',z:'far'},{t:'MER ADRIATIQUE',lon:14.3,lat:43.2,k:'sea',z:'far'},
    {t:'ÉTRURIE',lon:11.6,lat:42.8,k:'region',z:'far'},{t:'LATIUM',lon:12.85,lat:41.75,k:'region',z:'near'},
    {t:'Rome',lon:12.48,lat:41.89,k:'city',side:'enemy'},{t:'Véies',lon:12.4,lat:42.02,k:'city',z:'near'},
    {t:'Clusium',lon:11.95,lat:43.02,k:'city',side:'player'},{t:'Sena Gallica',lon:13.22,lat:43.71,k:'city',side:'player',z:'far'},
    {t:'L\'Allia',lon:12.54,lat:42.04,k:'target'}],
   routes:[{side:'player',pts:[[11.95,43.02],[12.15,42.7],[12.4,42.35],[12.53,42.08]],dash:true},
    {side:'enemy',pts:[[12.48,41.9],[12.52,42.01]],phase:1}],
   txt:['Été 390 av. J.-C., selon la tradition romaine. Les Gaulois Sénons de Brennus quittent Clusium, qu\'ils assiégeaient, et marchent sur Rome.',
    'À environ 16 km de la ville, l\'armée romaine leur barre la route, au confluent du Tibre et d\'un petit affluent : l\'Allia.']
  },
  scenes:[
   {d:7,txt:'Le confluent de l\'Allia et du Tibre. Les Romains se rangent sur l\'autre rive, sans prendre le temps de bâtir un camp.',
    cam:{tx:800,tz:520,yaw:0.25,pitch:1.15,dist:1500},
    labels:[{t:'Le Tibre',x:1500,y:380,s:24},{t:'L\'Allia',x:640,y:560,s:22,at:0.3}]},
   {d:7,txt:'Pour ne pas être débordés par une armée plus nombreuse, ils étirent leur ligne du fleuve jusqu\'aux collines. Le centre s\'amincit.',
    cam:{tx:860,tz:340,yaw:-0.1,pitch:0.7,dist:950},
    arrows:[{side:'enemy',pts:[[800,300],[520,300]]},{side:'enemy',pts:[[860,300],[1200,300]]}],
    units:[
     {type:'hoplites_romains',side:'enemy',x:1110,y:345,a:'S',from:[1050,-60],dur:5},{type:'hoplites_romains',side:'enemy',x:1240,y:340,a:'S',from:[1150,-60],dur:5},
     {type:'leves_romains',side:'enemy',x:1175,y:420,a:'S',from:[1100,-60],dur:5.5},{type:'equites',side:'enemy',x:1360,y:280,a:'S',from:[1250,-60],dur:4},
     {type:'hoplites_romains',side:'enemy',x:580,y:350,a:'S',from:[700,-60],dur:5.5},{type:'leves_romains',side:'enemy',x:710,y:355,a:'S',from:[760,-60],dur:5.5},
     {type:'leves_romains',side:'enemy',x:840,y:358,a:'S',from:[820,-60],dur:5.5},{type:'hoplites_romains',side:'enemy',x:970,y:352,a:'S',from:[900,-60],dur:5.5},
     {type:'gen_sulpicius',side:'enemy',x:780,y:250,a:'S',from:[780,-60],dur:4}]},
   {d:7,txt:'Sur leur droite, une réserve monte sur une hauteur. De là, elle domine le flanc de toute attaque contre la ligne.',
    cam:{tx:360,tz:330,yaw:-0.45,pitch:0.45,dist:560},
    labels:[{t:'La réserve',x:330,y:200,s:22,lift:30,at:0.35}],
    units:[
     {type:'hoplites_romains',side:'enemy',x:320,y:285,a:'S',from:[420,-60],dur:5},{type:'hoplites_romains',side:'enemy',x:430,y:300,a:'S',from:[500,-60],dur:5},
     {type:'leves_romains',side:'enemy',x:260,y:360,a:'S',from:[360,-60],dur:5.5},{type:'equites',side:'enemy',x:180,y:250,a:'S',from:[260,-60],dur:4}]},
   {d:8,txt:'Brennus range tes guerriers face au ruisseau. Les Romains sont plus ordonnés, toi plus nombreux. À toi de commander.',
    cam:{tx:780,tz:560,yaw:0.05,pitch:0.6,dist:820},
    labels:[{t:'Les Sénons de Brennus',x:780,y:930,s:22,lift:10,at:0.4}],
    units:[
     {type:'soldures',side:'player',x:300,y:700,a:'N',at:1},{type:'soldures',side:'player',x:420,y:700,a:'N',at:1.3},
     {type:'guerriers_gaulois',side:'player',x:540,y:700,a:'N',at:1.6},{type:'guerriers_gaulois',side:'player',x:660,y:705,a:'N',at:1.9},
     {type:'guerriers_gaulois',side:'player',x:780,y:710,a:'N',at:2.2},{type:'guerriers_gaulois',side:'player',x:900,y:710,a:'N',at:2.5},
     {type:'guerriers_gaulois',side:'player',x:1020,y:705,a:'N',at:2.8},{type:'guerriers_gaulois',side:'player',x:1140,y:700,a:'N',at:3.1},
     {type:'guerriers_gaulois',side:'player',x:1260,y:700,a:'N',at:3.4},{type:'guerriers_gaulois',side:'player',x:600,y:790,a:'N',at:3.7},
     {type:'guerriers_gaulois',side:'player',x:840,y:795,a:'N',at:4},{type:'guerriers_gaulois',side:'player',x:1080,y:790,a:'N',at:4.3},
     {type:'cav_gauloise',side:'player',x:170,y:720,a:'N',at:4.6},{type:'cav_gauloise',side:'player',x:220,y:800,a:'N',at:4.9},
     {type:'cav_gauloise',side:'player',x:1300,y:800,a:'N',at:5.2},{type:'archers_gaulois',side:'player',x:380,y:780,a:'N',at:5.5},
     {type:'gen_brennus',side:'player',x:480,y:860,a:'N',at:5.8}]}
  ]
 },
 after:{
  ref:'Les sources ne donnent pas les pertes gauloises. Elles furent sans doute faibles : selon Tite-Live, la plupart des Romains s\'enfuirent presque sans combattre.',
  ranks:{
   decisive:'L\'armée romaine s\'est débandée et tes guerriers sont presque intacts. C\'est la journée de l\'Allia telle que Rome l\'a racontée : une déroute presque sans combat.',
   win:'L\'armée romaine est en fuite et la route de Rome est ouverte. Tes pertes sont toutefois plus lourdes que celles de Brennus, qui l\'emporta presque sans combat.',
   pyrrhic:'Rome est battue, mais tes bandes sortent saignées de la bataille. Avec une armée aussi éprouvée, marcher sur la ville et assiéger le Capitole deviendrait une gageure.',
   lose:'Tes guerriers ont reflué de l\'autre côté de l\'Allia. Le centre romain, pourtant mince, a tenu. Pour la prochaine fois : commence par la colline, comme Brennus.',
   draw:'Aucune des deux armées n\'a cédé avant la fin du jour. Dans l\'histoire, il a suffi que la réserve de la colline soit chassée pour que toute la ligne romaine panique.'},
  win:{hist:true,t:'La suite, dans l\'histoire',i:'Ta victoire rejoint celle de Brennus. Voici ce qui s\'est passé ensuite, d\'après une tradition romaine en partie légendaire.',
   tl:[['390 av. J.-C. (date traditionnelle)','Une grande partie de l\'armée romaine fuit vers Véies, ville étrusque prise par Rome six ans plus tôt. Beaucoup se noient en traversant le Tibre. Les autres regagnent Rome.'],
    ['Les jours suivants','Les Gaulois entrent dans Rome, presque sans défense. Ceux qui peuvent combattre se retranchent sur le Capitole. Le reste de la ville est pillé et en partie incendié.'],
    ['Pendant le siège','Le Capitole résiste. Selon la légende, les oies sacrées de Junon donnent l\'alerte lors d\'une attaque de nuit, repoussée par Marcus Manlius.'],
    ['Fin du siège','Les Gaulois acceptent de partir contre mille livres d\'or. Tite-Live prête à Brennus le mot « Vae victis », malheur aux vaincus, et fait arriver Camille à temps pour reprendre l\'or : cet épisode est sans doute inventé.'],
    ['Après 390','Le 18 juillet devient un jour néfaste du calendrier romain, le « jour de l\'Allia ». Rome se relève vite et bâtit au IVe siècle un grand rempart de pierre, dit mur servien.']],
   n:'Polybe, plus sobre que Tite-Live, dit seulement que les Gaulois tinrent Rome, sauf le Capitole, pendant sept mois, puis traitèrent avec les Romains et rentrèrent chez eux, car les Vénètes envahissaient leurs terres.'},
  lose:{hist:false,t:'Et si Rome avait tenu à l\'Allia ?',i:'Une histoire possible, imaginée à partir de la situation de 390 av. J.-C.',
   tl:[['390 av. J.-C.','Brennus se replie vers le nord avec le butin pris en Étrurie. Rome n\'est pas prise et les Sénons rentrent sur leurs terres de l\'Adriatique.'],
    ['Les années suivantes','Des bandes gauloises continuent de piller l\'Italie centrale, comme dans l\'histoire réelle. Mais Rome garde intact son prestige auprès de ses voisins latins et étrusques.'],
    ['Vers 380','Sans le choc du sac, Rome tarde peut-être à bâtir son grand rempart et à réorganiser son armée.'],
    ['La suite','La peur des Gaulois aurait pesé moins lourd dans la mémoire romaine. Mais la croissance de Rome reposait sur ses alliances et le nombre de ses citoyens : une victoire à l\'Allia aurait changé le récit plus que le destin.']],
   n:'Ce scénario est une hypothèse, pas un fait historique.'},
  draw:{hist:false,t:'Et si la bataille était restée indécise ?',i:'Une histoire possible, imaginée à partir de la situation de 390 av. J.-C.',
   tl:[['390 av. J.-C.','Les deux armées restent face à face sur l\'Allia. Les Romains se retranchent ; les Gaulois, loin de chez eux, doivent nourrir leurs hommes.'],
    ['Les semaines suivantes','Brennus négocie peut-être une rançon pour se retirer, sans avoir vu Rome.'],
    ['La suite','Rome aurait gardé le souvenir d\'une alerte, pas d\'un désastre. Les Gaulois seraient revenus, comme ils l\'ont fait tout au long du IVe siècle.']],
   n:'Ce scénario est une hypothèse, pas un fait historique.'}
 },
 tips:['Comme Brennus, frappe d\'abord la réserve sur la colline : tant qu\'elle tient, elle menace ton flanc.',
  'Le centre romain est mince : une fois la colline prise, une charge en masse peut le rompre.',
  'Ne gaspille pas ta cavalerie contre les hoplites de face. Garde-la pour leurs flancs et pour la poursuite.']
};
