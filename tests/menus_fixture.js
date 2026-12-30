// Données factices pour le banc d'essai des menus : ne remplit que les batailles absentes.
(window.GAMEDATA=window.GAMEDATA||{troops:{},civs:[],battles:{},geo:null});
(function(){
 var T=GAMEDATA.troops,B=GAMEDATA.battles;
 function gen(k,n){if(!T[k])T[k]={n:n,l:'G',general:1,cav:1,men:30};}
 gen('gen_scipion','Scipion');gen('gen_hannibal','Hannibal');gen('genR','Flamininus');gen('genM','Philippe V');
 gen('gen_miltiade','Miltiade');gen('gen_datis','Datis');gen('gen_brennus','Brennus');gen('gen_sulpicius','Quintus Sulpicius');
 function mk(id,civ,order,name,sub,date,place,ho,pl,en,g,eg,title,lead){
  if(B[id])return;
  B[id]={_fixture:true,id:id,civ:civ,order:order,name:name,subtitle:sub,date:date,place:place,histOutcome:ho,
   sides:{player:{n:pl[0],col:pl[1]},enemy:{n:en[0],col:en[1]}},currency:'deniers',budget:13000,maxUnits:20,duration:600,
   general:g,enemyGeneral:eg,
   objectives:[{k:'win',p:500,n:'Briser l\'armée ennemie avant 10:00'},{k:'losses',max:0.15,p:250,n:'Moins de 15 % de pertes'},
    {k:'fast',time:420,p:150,n:'Victoire avant 7:00'},{k:'killGeneral',p:150,n:'Mettre en fuite le général ennemi'},{k:'general',p:100,n:'Garder ton général en vie'}],
   brief:{title:title,lead:[lead,'Second paragraphe.']}};
 }
 mk('zama','rome',1,'Zama','Deuxième guerre punique','202 av. J.-C.','Afrique du Nord','win',['Rome','#b8302a'],['Carthage','#7a4fa0'],'gen_scipion','gen_hannibal',
  'Le dernier duel d\'Hannibal','Au matin, les deux armées se font face dans la plaine. Hannibal aligne quatre-vingts éléphants devant son infanterie, Scipion a laissé des couloirs entre ses manipules.');
 mk('cynoscephales','rome',2,'Cynoscéphales','Deuxième guerre de Macédoine','197 av. J.-C.','Thessalie','win',['Rome','#b8302a'],['Macédoine','#5b8fd0'],'genR','genM',
  'Les têtes de chien','Le brouillard couvre les collines. Les avant-gardes se heurtent sur la crête sans le vouloir, et la phalange de Philippe descend en ordre dispersé.');
 mk('marathon','grecs',1,'Marathon','Première guerre médique','490 av. J.-C.','Attique','win',['Athènes','#c9564a'],['Perses','#5b8fd0'],'gen_miltiade','gen_datis',
  'Au pas de course','La flotte perse a débarqué dans la baie. Les hoplites athéniens et platéens attendent sur les hauteurs depuis plusieurs jours.');
 mk('allia','gaulois',1,'L\'Allia','Invasion gauloise de l\'Italie','390 av. J.-C.','Latium','win',['Sénons','#3f8a4a'],['Rome','#b8302a'],'gen_brennus','gen_sulpicius',
  'Le jour noir de Rome','Les Sénons de Brennus marchent sur Rome. L\'armée romaine s\'est rangée à la hâte entre le Tibre et les collines.');
 mk('elephants','celtes',1,'Bataille des éléphants','Les Galates en Asie','vers 275 av. J.-C.','Asie Mineure','lose',['Galates','#8a6a2e'],['Séleucides','#5b8fd0'],null,null,
  'Face aux éléphants','Les Galates ont rassemblé une armée nombreuse, des chars et une cavalerie solide. Antiochos n\'a que seize éléphants.');
 mk('heraclee','rome',1,'Héraclée','Guerre de Pyrrhus','280 av. J.-C.','Lucanie','lose',['Rome','#b8302a'],['Épire','#5b8fd0'],null,null,
  'Les éléphants de Pyrrhus','Le roi d\'Épire a franchi l\'Adriatique avec sa phalange et vingt éléphants. Les légions n\'ont jamais vu ces bêtes.');
 mk('pharsale','rome',8,'Pharsale','Guerre civile','48 av. J.-C.','Thessalie','win',['César','#b8302a'],['Pompée','#7a4fa0'],null,null,
  'César contre Pompée','Deux armées romaines face à face. Pompée compte sur sa cavalerie, César a placé une quatrième ligne en réserve.');
 mk('teutobourg','rome',9,'Teutobourg','Guerres germaniques','9 apr. J.-C.','Germanie','lose',['Rome','#b8302a'],['Chérusques','#3f8a4a'],null,null,
  'La forêt de Varus','Trois légions marchent en colonne sous la pluie. Arminius attend dans les bois.');
 mk('thermopyles','grecs',2,'Thermopyles','Deuxième guerre médique','480 av. J.-C.','Grèce centrale','lose',['Sparte','#c9564a'],['Perses','#5b8fd0'],null,null,
  'Le défilé','Léonidas tient le passage entre la montagne et la mer avec quelques milliers d\'hoplites.');
 mk('strasbourg','rome',15,'Strasbourg','Guerres de Julien','357 apr. J.-C.','Rhin','win',['Rome','#b8302a'],['Alamans','#3f8a4a'],null,null,
  'Julien sur le Rhin','Le césar Julien n\'a que treize mille hommes. Les rois alamans ont franchi le fleuve avec une armée bien plus nombreuse.');
})();
