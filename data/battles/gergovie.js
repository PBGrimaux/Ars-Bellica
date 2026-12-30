// Gergovie, 52 av. J.-C. Campagne des Gaulois, bataille 3. Issue réelle : victoire gauloise.
// Le joueur est toujours au sud : la carte est donc retournée par rapport au terrain réel.
// Le plateau et l'oppidum occupent le sud de la carte (zone de déploiement, y 600 à 980) ;
// les légions montent depuis le nord, comme elles montaient en réalité la pente sud du plateau.
// Le mur de pierres sèches à mi-pente est une ligne de `rough` à y≈575, juste devant la zone de déploiement.
// Conséquence du retournement : la fausse attaque de César, réellement à l'ouest du plateau, est ici à l'est (aile 'diversion'),
// et les Éduens (troupe gaulois_eduens, data/troops_extra_gaulois.js), qui apparurent sur le flanc droit romain (côté est en réalité), arrivent ici par l'ouest, sur la gauche du joueur.
(window.GAMEDATA=window.GAMEDATA||{troops:{},civs:[],battles:{},geo:null});
GAMEDATA.battles.gergovie={
 id:'gergovie', civ:'gaulois', order:6,
 name:'Gergovie', subtitle:'Guerre des Gaules', date:'52 av. J.-C.', year:-52,
 place:'Pays arverne, plateau de Gergovie', histOutcome:'win',
 sides:{player:{n:'Arvernes et alliés',adj:'gaulois',pl:'Gaulois',adjfp:'gauloises',col:'#3f8a4a'},
        enemy:{n:'Rome',adj:'romain',pl:'Romains',adjfp:'romaines',col:'#b8302a'}},
 currency:'statères', budget:8700, maxUnits:20, duration:600,
 general:'gen_vercingetorix', enemyGeneral:'gen_cesar',
 recruit:['guerriers_gaulois','soldures','cav_gauloise','archers_gaulois'],
 hist:[['guerriers_gaulois','regulier',9],['soldures','veteran',2],['archers_gaulois','regulier',2],['cav_gauloise','regulier',2]],
 recruitNote:'Les guerriers arvernes et alliés de Vercingétorix, ses nobles fidèles, les archers qu\'il a fait lever dans toute la Gaule et une cavalerie qui est le point fort de la coalition. Les chars ne sont plus en usage en Gaule à cette époque.',
 deploy:{x0:150,y0:600,x1:1450,y1:980},
 formations:{historique:{n:'Derrière le mur',
  d:'La ligne de guerriers juste derrière le mur de pierres sèches, les archers entre eux, une réserve devant les camps et l\'oppidum. La cavalerie attend sur le plateau, prête à couvrir les flancs.',
  s:{guerriers_gaulois:[[300,630],[440,630],[580,630],[720,630],[860,630],[1000,630],[1140,630],[560,760],[1040,760]],
   soldures:[[720,740],[880,740]],
   archers_gaulois:[[510,680],[1070,680]],
   cav_gauloise:[[280,850],[1320,850]],
   gen_vercingetorix:[[800,860]]}}},
 weather:{fog:null},
 map:{
  palette:'nord',
  hills:[[800,960,900,300,75],[800,930,380,110,25],[480,140,150,100,35],[1480,620,150,220,40]],
  rough:[[250,580,45],[350,575,45],[450,572,45],[550,570,45],[650,572,45],[750,575,45],[850,575,45],[950,572,45],[1050,570,45],[1150,572,45],[1250,575,45],[1350,580,45],
   [180,760,50],[1420,820,45]],
  forest:[[150,340,80],[1250,180,70],[1000,140,55]],
  marsh:[]
 },
 enemy:[
  // L'assaut : les légions qui montent vers le mur
  {type:'legionnaires',exp:'regulier',x:450,y:440,a:'S',wing:'assaut',form:'ligne'},
  {type:'legionnaires',exp:'regulier',x:610,y:330,a:'S',wing:'assaut',form:'ligne'},
  {type:'legionnaires',exp:'regulier',x:990,y:330,a:'S',wing:'assaut',form:'ligne'},
  {type:'legionnaires',exp:'regulier',x:1150,y:440,a:'S',wing:'assaut',form:'ligne'},
  // César avec la Xe légion, en bas de la pente
  {type:'legionnaires',exp:'elite',x:680,y:250,a:'S',wing:'cesar',form:'ligne'},
  {type:'legionnaires',exp:'elite',x:920,y:250,a:'S',wing:'cesar',form:'ligne'},
  {type:'gen_cesar',exp:'elite',x:800,y:170,a:'S',wing:'cesar'},
  // La fausse attaque, vers l'autre hauteur
  {type:'cav_germanique',exp:'veteran',x:1350,y:330,a:'S',wing:'diversion',form:'ligne'},
  {type:'cav_germanique',exp:'regulier',x:1460,y:390,a:'S',wing:'diversion',form:'ligne'},
  {type:'legionnaires',exp:'recrue',x:1280,y:430,a:'S',wing:'diversion',form:'ligne'},
  // Les Éduens, alliés de César, sur le flanc
  {type:'gaulois_eduens',exp:'regulier',x:260,y:500,a:'E',wing:'eduens',form:'ligne'},
  {type:'gaulois_eduens',exp:'regulier',x:380,y:470,a:'E',wing:'eduens',form:'ligne'},
  {type:'gaulois_eduens',exp:'regulier',x:200,y:560,a:'E',wing:'eduens',form:'ligne'}],
 wings:{
  assaut:{visible:true,advanceAt:40,behavior:'attack',advanceMsg:'Les légions s\'élancent vers le mur de pierres sèches.',
   intel:{t:'L\'assaut, face au mur.',d:'Plusieurs légions, arrivées par petits groupes au pied de la pente. Des vétérans de six ans de guerre en Gaule.'}},
  cesar:{visible:true,behavior:'hold',advanceAt:240,advanceMsg:'César descend avec la Xe légion pour couvrir ses hommes.',
   intel:{t:'César, en bas de la pente.',d:'Le proconsul et la Xe légion, sa préférée, restent en réserve. Ils couvrent la retraite si l\'assaut échoue.'}},
  diversion:{visible:true,advanceAt:80,behavior:'attack',advanceMsg:'Sur ta droite, des cavaliers et des légionnaires montent vers l\'autre hauteur.',
   intel:{t:'Fausse attaque, sur ta droite.',d:'Des cavaliers et une légion font grand bruit, comme pour prendre la hauteur voisine. Une partie de tes hommes est partie la fortifier.'}},
  eduens:{visible:false,arriveAt:170,from:[-60,430],behavior:'attack',arriveMsg:'Sur ta gauche, des guerriers armés à la gauloise débouchent sur le flanc : ce sont les Éduens, alliés de César.',
   intel:{t:'Éduens, alliés de César.',seen:'Des guerriers éduens montent par ta gauche, armés comme les tiens.',arr:'Une colonne contourne le plateau par ta gauche.',wait:'César a envoyé des Éduens contourner le plateau. On ignore quand et où ils apparaîtront.'}}},
 generalWing:'cesar',
 victory:{enemyBreak:0.40,playerBreak:0.30},   // gardé : César sonne la retraite bien avant la déroute (BG VII, 47) ; à 0,30 la politique historique ne gagne plus
 objectives:[
  {k:'win',p:500,n:'Repousser l\'assaut de César avant 10:00'},
  {k:'hold',x:800,y:580,r:180,p:200,n:'Tenir le centre du mur de pierres'},
  {k:'breakType',type:'gaulois_eduens',count:2,p:150,n:'Mettre en fuite 2 unités éduennes'},
  {k:'losses',max:0.15,p:150,n:'Moins de 15 % de pertes'},
  {k:'general',p:100,n:'Garder Vercingétorix en vie'}],
 brief:{
  kicker:'Guerre des Gaules', title:'Le mur à mi-pente',
  lead:['Pays arverne, début de l\'été 52 av. J.-C. Depuis plusieurs semaines, César assiège Gergovie, l\'oppidum des Arvernes, perché sur un plateau. Tes troupes campent sur les pentes, derrière un mur de grosses pierres haut de six pieds, environ 1,80 m, construit à mi-hauteur.',
   'Ce matin, une grande partie de tes hommes est partie fortifier une autre hauteur, que César semble menacer. Tes éclaireurs voient des légionnaires se glisser au pied de la pente, par petits groupes, insignes cachés.'],
  before:[
   ['58 av. J.-C.','Le proconsul Jules César intervient en Gaule contre les Helvètes. En six ans, ses légions soumettent la plupart des peuples gaulois.'],
   ['Hiver 53 à 52','La Gaule centrale se soulève. Les Carnutes massacrent les marchands romains à Cenabum, l\'actuelle Orléans. L\'Arverne Vercingétorix est proclamé chef de la révolte.'],
   ['Printemps 52','Vercingétorix pratique la terre brûlée. Avaricum, l\'actuelle Bourges, est épargnée à la demande des Bituriges ; César la prend après un long siège et massacre ses habitants.'],
   ['Mai ou juin 52','César remonte l\'Allier jusqu\'au pays arverne et assiège Gergovie. Il établit un grand camp au pied du plateau, puis prend une colline plus proche, où il bâtit un petit camp.'],
   ['Juin 52','Les Éduens, alliés de Rome, hésitent : César a déjà dû arrêter un de leurs contingents qui allait rejoindre la révolte. Il cherche un coup d\'éclat avant de lever le siège.']],
  stake:'Si tu repousses l\'assaut, César perd son air d\'invincible et la révolte gagne toute la Gaule, Éduens compris. S\'il prend l\'oppidum, la révolte perd son cœur.',
  facts:[
   {t:'Victoire',d:'César sonne la retraite quand il lui reste moins de 40 % de ses hommes en état de combattre pendant 15 secondes. Tu as 10 minutes. Si le temps s\'écoule, l\'assaut reste indécis.'},
   {t:'La pente et le mur',d:'Les légionnaires montent lentement et se désorganisent dans les pierres du mur. Tes guerriers frappent avec l\'avantage de la hauteur.'},
   {t:'Les Éduens',d:'Alliés de César, ils sont équipés comme des Gaulois. S\'ils apparaissent sur ton flanc, ce sont des ennemis.'}],
  enemyTitle:'En face : les légions de César',
  enemyCards:[
   {k:'legionnaires',c:'7 unités',d:'Les légionnaires de César, vétérans de six années de campagne. Ils combattent en cohortes, lancent le pilum et frappent au glaive.',s:'Disciplinés et endurants, les meilleurs fantassins de leur temps.',w:'En montée, ils s\'essoufflent. Emportés par l\'élan, certains n\'entendent pas le signal de la retraite et s\'isolent.'},
   {k:'gaulois_eduens',c:'3 unités',d:'Les Éduens, peuple allié de Rome, ont fourni à César des fantassins. Il les envoie contourner le plateau. Pour se faire reconnaître, ils ont l\'épaule droite découverte, mais dans la mêlée personne ne le voit.',s:'Ils prennent ta ligne de flanc.',w:'Ils n\'ont pas le cœur à combattre d\'autres Gaulois : leur moral cède vite.'},
   {k:'cav_germanique',c:'2 unités, quelques centaines de cavaliers',d:'Des cavaliers de César, dont ses cavaliers germains, et des muletiers casqués qui se font passer pour des cavaliers, selon César lui-même. Ils mènent la fausse attaque.',s:'Rapides et redoutés.',w:'Sur les pentes et dans les pierres, ils perdent leur élan.'},
   {k:'gen_cesar',c:'Le proconsul, avec la Xe légion',d:'Caius Julius Caesar, proconsul des Gaules depuis 58 av. J.-C. Il suit l\'assaut depuis le bas de la pente.',s:'Sa présence galvanise ses légions.',w:'Il veut éviter un désastre : il rappelle ses troupes dès que l\'attaque tourne mal.'}],
  intel:['Des légionnaires approchent du pied de la pente par petits groupes. Ils sont nombreux, sans doute plusieurs légions.',
   'Sur ta droite, des cavaliers et une légion font grand bruit, comme pour menacer l\'autre hauteur.',
   'Des Éduens, alliés de César, ont été vus qui contournent le plateau par ta gauche.',
   'Le mur de pierres sèches couvre tout le front, à mi-pente. Derrière lui, la montée vers l\'oppidum est raide.']
 },
 intro:{
  map:{
   from:{c:[2.8,46.6],span:10}, to:{c:[3.15,45.75],span:1.6},
   labels:[
    {t:'OCÉAN',lon:-1.9,lat:45.6,k:'sea',z:'far'},{t:'MÉDITERRANÉE',lon:4.6,lat:43.0,k:'sea',z:'far'},
    {t:'PAYS ARVERNE',lon:2.7,lat:45.4,k:'region',z:'near'},
    {t:'Avaricum',lon:2.4,lat:47.08,k:'city'},{t:'Cenabum',lon:1.9,lat:47.9,k:'city',z:'far'},
    {t:'Bibracte',lon:4.04,lat:46.92,k:'city',z:'far'},{t:'Alésia',lon:4.5,lat:47.54,k:'city',z:'far'},
    {t:'Gergovie',lon:3.12,lat:45.71,k:'target'}],
   routes:[{side:'enemy',pts:[[2.4,47.08],[3.15,46.85],[3.38,46.3],[3.32,45.95],[3.17,45.76]]},
    {side:'player',pts:[[2.75,46.95],[3.25,46.6],[3.45,46.1],[3.13,45.72]],dash:true,phase:1}],
   txt:['Printemps 52 av. J.-C. La Gaule est soulevée contre César. Après la prise d\'Avaricum, il remonte la vallée de l\'Allier vers le pays arverne.',
    'Vercingétorix l\'a devancé à Gergovie, un oppidum perché sur un plateau à plus de 700 m d\'altitude.']
  },
  scenes:[
   {d:7,txt:'Le plateau de Gergovie. Les camps gaulois couvrent les pentes, derrière un mur de pierres sèches à mi-hauteur.',
    cam:{tx:800,tz:560,yaw:0.2,pitch:1.15,dist:1500},
    labels:[{t:'Le mur',x:800,y:540,s:22,lift:20,at:0.3},{t:'Petit camp romain',x:480,y:110,s:18,lift:30,at:0.5},{t:'Vers l\'oppidum',x:800,y:820,s:18,at:0.6}]},
   {d:7,txt:'Sur un autre côté du plateau, César fait grand bruit : cavaliers et légion semblent menacer une hauteur voisine. Beaucoup de Gaulois courent la fortifier.',
    cam:{tx:1250,tz:480,yaw:-0.5,pitch:0.6,dist:850},
    arrows:[{side:'player',pts:[[1000,820],[1250,740],[1450,640]],dash:true}],
    units:[
     {type:'cav_germanique',side:'enemy',x:1350,y:330,a:'S',from:[1500,-60],dur:4},{type:'cav_germanique',side:'enemy',x:1460,y:390,a:'S',from:[1560,-60],dur:4},
     {type:'legionnaires',side:'enemy',x:1280,y:430,a:'S',from:[1400,-60],dur:6}]},
   {d:7,txt:'Pendant ce temps, des légionnaires se glissent par petits groupes au pied de la pente. Au signal, ils s\'élancent vers le mur.',
    cam:{tx:800,tz:420,yaw:0.1,pitch:0.45,dist:650},
    arrows:[{side:'enemy',pts:[[800,440],[800,560]],at:0.6}],
    units:[
     {type:'legionnaires',side:'enemy',x:450,y:440,a:'S',from:[480,-60],dur:5.5},{type:'legionnaires',side:'enemy',x:610,y:330,a:'S',from:[620,-60],dur:5.5},
     {type:'legionnaires',side:'enemy',x:990,y:330,a:'S',from:[980,-60],dur:5.5},
     {type:'legionnaires',side:'enemy',x:1150,y:440,a:'S',from:[1120,-60],dur:5.5},
     {type:'legionnaires',side:'enemy',x:680,y:250,a:'S',from:[680,-60],dur:4},{type:'legionnaires',side:'enemy',x:920,y:250,a:'S',from:[920,-60],dur:4},
     {type:'gen_cesar',side:'enemy',x:800,y:170,a:'S',from:[800,-60],dur:3.5}]},
   {d:8,txt:'Vercingétorix rappelle en hâte ses guerriers derrière le mur. À toi de commander.',
    cam:{tx:800,tz:620,yaw:0.04,pitch:0.6,dist:820},
    labels:[{t:'Les guerriers de Vercingétorix',x:800,y:930,s:22,lift:10,at:0.4}],
    units:[
     {type:'guerriers_gaulois',side:'player',x:300,y:630,a:'N',from:[300,900],dur:3},{type:'guerriers_gaulois',side:'player',x:440,y:630,a:'N',from:[440,900],dur:3},
     {type:'guerriers_gaulois',side:'player',x:580,y:630,a:'N',from:[580,900],dur:3},{type:'guerriers_gaulois',side:'player',x:720,y:630,a:'N',from:[720,900],dur:3},
     {type:'guerriers_gaulois',side:'player',x:860,y:630,a:'N',from:[860,900],dur:3},{type:'guerriers_gaulois',side:'player',x:1000,y:630,a:'N',from:[1000,900],dur:3},
     {type:'guerriers_gaulois',side:'player',x:1140,y:630,a:'N',from:[1140,900],dur:3},{type:'guerriers_gaulois',side:'player',x:560,y:760,a:'N',at:3},
     {type:'guerriers_gaulois',side:'player',x:1040,y:760,a:'N',at:3.3},{type:'soldures',side:'player',x:720,y:740,a:'N',at:3.6},
     {type:'soldures',side:'player',x:880,y:740,a:'N',at:3.9},{type:'archers_gaulois',side:'player',x:510,y:680,a:'N',at:4.2},
     {type:'archers_gaulois',side:'player',x:1070,y:680,a:'N',at:4.5},{type:'cav_gauloise',side:'player',x:280,y:850,a:'N',at:4.8},
     {type:'cav_gauloise',side:'player',x:1320,y:850,a:'N',at:5.1},{type:'gen_vercingetorix',side:'player',x:800,y:860,a:'N',at:5.4}]}
  ]
 },
 after:{
  ref:'Les pertes gauloises ne sont pas connues. César avoue, lui, près de 700 soldats et 46 centurions tués.',
  ranks:{
   decisive:'Les légions refluent au bas de la pente et tes guerriers sont presque intacts. Tu as fait aussi bien que Vercingétorix, qui infligea à César son seul échec face à lui.',
   win:'César sonne la retraite et ses légions redescendent. Tes pertes sont plus lourdes que dans l\'histoire, mais Gergovie tient.',
   pyrrhic:'L\'assaut est repoussé, mais tes guerriers sortent saignés de la bataille. César lèvera le siège, mais ton armée aura du mal à le poursuivre.',
   lose:'Le mur est tombé et les légions montent vers l\'oppidum. Pour la prochaine fois : laisse-les monter et s\'user dans les pierres, et garde une réserve pour les Éduens.',
   draw:'L\'assaut n\'a été ni brisé ni victorieux. Dans l\'histoire, il a suffi que les Éduens sèment la confusion et que les Gaulois contre-attaquent pour que César rappelle ses légions.'},
  win:{hist:true,t:'La suite, dans l\'histoire',i:'Ta victoire rejoint celle de Vercingétorix. Voici ce qui s\'est passé ensuite.',
   tl:[['52 av. J.-C.','César avoue près de 700 soldats et 46 centurions tués. Il reproche à ses hommes d\'être allés plus loin que l\'ordre donné, puis lève le siège quelques jours plus tard.'],
    ['Juin','Les Éduens rejoignent la révolte. À Bibracte, une assemblée de toute la Gaule confirme Vercingétorix comme chef suprême.'],
    ['Été','César rejoint son lieutenant Labiénus et fait venir de nouveaux cavaliers germains. La cavalerie gauloise attaque son armée en marche, et échoue.'],
    ['Fin de l\'été','Vercingétorix s\'enferme dans Alésia. César l\'encercle de deux lignes de fortifications et repousse l\'armée de secours venue de toute la Gaule.'],
    ['Après Alésia','Vercingétorix se rend. Il est emmené à Rome, montré au triomphe de César en 46 av. J.-C., puis exécuté.']],
   n:'Gergovie reste le seul échec de César face à Vercingétorix. Les fouilles ont retrouvé au pied du plateau les traces des camps romains.'},
  lose:{hist:false,t:'Et si César avait pris Gergovie ?',i:'Une histoire possible, imaginée à partir de la situation de 52 av. J.-C.',
   tl:[['52 av. J.-C.','L\'oppidum arverne tombe. Vercingétorix, qui a perdu sa principale place forte, se replie avec sa cavalerie.'],
    ['Été','Les Éduens, qui hésitaient, restent fidèles à Rome. La révolte se resserre autour des Arvernes et de leurs voisins.'],
    ['Les mois suivants','César poursuit les dernières armées gauloises avant l\'hiver. Sans la grande coalition, il n\'y a peut-être jamais de siège d\'Alésia.'],
    ['La suite','La conquête aurait sans doute été achevée plus tôt, et Vercingétorix ne serait pas devenu le héros que la France du XIXe siècle a célébré.']],
   n:'Ce scénario est une hypothèse, pas un fait historique.'},
  draw:{hist:false,t:'Et si l\'assaut était resté indécis ?',i:'Une histoire possible, imaginée à partir de la situation de 52 av. J.-C.',
   tl:[['52 av. J.-C.','Les légions restent accrochées au mur jusqu\'au soir, puis redescendent. César ne peut ni prendre l\'oppidum ni prétendre l\'avoir emporté.'],
    ['Les jours suivants','Comme dans l\'histoire, il lève sans doute le siège : la menace éduenne sur ses arrières est trop grande.'],
    ['La suite','La révolte s\'étend quand même, mais un échec moins net de César aurait sans doute moins pesé sur le choix des Éduens.']],
   n:'Ce scénario est une hypothèse, pas un fait historique.'}
 },
 tips:['Ne descends pas à leur rencontre : laisse les légionnaires monter et se désorganiser dans le mur, puis charge de haut en bas.',
  'Garde une réserve sur le plateau : des Éduens alliés de César arrivent sur ta gauche vers 3:00.',
  'Quand des légionnaires s\'avancent trop loin, ils s\'isolent : prends-les de flanc avec tes soldures ou ta cavalerie.']
};
