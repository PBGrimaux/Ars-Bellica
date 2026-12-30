// Civilisations jouables et leurs campagnes, dans l'ordre chronologique.
// `phases` (facultatif) découpe une campagne en périodes ; `campaign` reste la liste complète, dans l'ordre.
(window.GAMEDATA=window.GAMEDATA||{troops:{},civs:[],battles:{},geo:null});
GAMEDATA.civs=[
 {id:'rome',n:'Rome',adj:'romain',period:'De Pyrrhus à Attila, 280 av. J.-C. à 451 apr. J.-C.',col:'#b8302a',
  desc:'De la République qui conquiert la Méditerranée à l\'Empire qui défend ses frontières. Manipules, puis cohortes, puis armées de l\'Antiquité tardive.',
  phases:[
   {id:'republique',n:'La République',period:'280 à 102 av. J.-C.',desc:'Pyrrhus, Hannibal, puis les royaumes hellénistiques : les légions en manipules s\'imposent en Méditerranée, avant les réformes de Marius.',
    campaign:['heraclee','cannes','zama','cynoscephales','magnesie','pydna','aquae_sextiae']},
   {id:'empire',n:'L\'Empire',period:'48 av. J.-C. à 451 apr. J.-C.',desc:'Des guerres civiles qui portent César au pouvoir aux dernières grandes batailles de l\'Occident romain.',
    campaign:['pharsale','teutobourg','idistaviso','watling_rome','mons_graupius_rome','tapae','pont_milvius','strasbourg','andrinople','champs_catalauniques']}],
  campaign:['heraclee','cannes','zama','cynoscephales','magnesie','pydna','aquae_sextiae','pharsale','teutobourg','idistaviso','watling_rome','mons_graupius_rome','tapae','pont_milvius','strasbourg','andrinople','champs_catalauniques']},
 {id:'grecs',n:'Grecs',adj:'grec',period:'De Marathon à l\'Hydaspe, 490 à 326 av. J.-C.',col:'#3f6fb0',
  desc:'Des cités grecques qui repoussent l\'Empire perse à la Macédoine de Philippe et d\'Alexandre, qui le conquiert jusqu\'à l\'Indus.',
  campaign:['marathon','thermopyles','platees','leuctres','cheronee','gaugameles','hydaspe']},
 {id:'gaulois',n:'Gaulois',adj:'gaulois',period:'De l\'Allia à Alésia, 390 à 52 av. J.-C.',col:'#3f8a4a',
  desc:'Les peuples de la Gaule, du sac de Rome jusqu\'à la guerre des Gaules et la révolte de Vercingétorix.',
  campaign:['allia','sentinum','telamon','sabis','aduatuca','gergovie','alesia']},
 {id:'celtes',n:'Celtes',adj:'celte',period:'Des Galates aux Calédoniens, 279 av. J.-C. à 83 apr. J.-C.',col:'#8a6a2e',
  desc:'Les autres peuples celtes : Galates de Grèce et d\'Asie Mineure, Celtibères d\'Hispanie, tribus de Bretagne et de Calédonie. Souvent vaincus par l\'histoire : à toi de la réécrire.',
  campaign:['thermopyles_279','elephants','segeda','medway','caer_caradoc','watling','mons_graupius']}];
