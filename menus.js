// Menus du jeu : écran titre, choix de la civilisation, campagne, bataille libre, options.
// Contrat : lit GAME.data (ou window.GAMEDATA) à chaque affichage, appelle GAME.launch(id),
// gère la progression dans localStorage['rome-jeu-progress'] et les réglages dans localStorage['rome-jeu-settings'].
(function(){
'use strict';

var GAME_TITLE='Ars Bellica';
var GAME_SUBTITLE='Batailles de l\'Antiquité';
var KEY_PROGRESS='rome-jeu-progress';
var KEY_SETTINGS='rome-jeu-settings';
var DEFAULT_SETTINGS={view3d:false,intro:true,speed:1};
var SPEEDS=[0.5,1,2];

// == accès aux données ==
function G(){return window.GAME||null;}
function D(){var g=G();return (g&&g.data)||window.GAMEDATA||null;}
function civs(){var d=D();return (d&&Array.isArray(d.civs))?d.civs:[];}
function civById(id){return civs().filter(function(c){return c.id===id;})[0]||null;}
function battle(id){var d=D();return (id&&d&&d.battles&&d.battles[id])||null;}
function troop(k){var d=D();return (k&&d&&d.troops&&d.troops[k])||null;}
// liste complète d'une campagne (civ.campaign, sinon la concaténation des phases)
function campaignOf(c){
  if(!c)return [];
  if(Array.isArray(c.campaign)&&c.campaign.length)return c.campaign;
  var out=[];(c.phases||[]).forEach(function(ph){(ph.campaign||[]).forEach(function(id){if(out.indexOf(id)<0)out.push(id);});});
  return out;
}
// phases d'une campagne ; sans `phases`, une seule phase anonyme qui couvre toute la campagne
function phasesOf(c){
  if(!c)return [];
  var ph=(Array.isArray(c.phases)?c.phases:[]).filter(function(p){return p&&Array.isArray(p.campaign)&&p.campaign.length;});
  if(ph.length)return ph;
  return [{id:'',n:'',period:'',desc:'',campaign:campaignOf(c),solo:true}];
}
function hasPhases(c){return phasesOf(c).length>1||!phasesOf(c)[0].solo;}
function phaseById(c,pid){return phasesOf(c).filter(function(p){return p.id===pid;})[0]||null;}
function phaseOfId(c,id){return phasesOf(c).filter(function(p){return p.campaign.indexOf(id)>=0;})[0]||null;}
function phaseList(c,id){var ph=phaseOfId(c,id);return ph?ph.campaign:campaignOf(c);}
function civOf(id){return civs().filter(function(c){return campaignOf(c).indexOf(id)>=0;})[0]||null;}
function allBattleIds(){
  var seen={},out=[];
  civs().forEach(function(c){campaignOf(c).forEach(function(id){if(!seen[id]){seen[id]=1;out.push(id);}});});
  var d=D();
  if(d&&d.battles)Object.keys(d.battles).forEach(function(id){if(!seen[id]){seen[id]=1;out.push(id);}});
  return out;
}
// noms de secours pour les batailles pas encore écrites
var FALLBACK={
  heraclee:['Héraclée','280 av. J.-C.'],cannes:['Cannes','216 av. J.-C.'],magnesie:['Magnésie','190 av. J.-C.'],
  aquae_sextiae:['Aquae Sextiae','102 av. J.-C.'],pharsale:['Pharsale','48 av. J.-C.'],teutobourg:['Teutobourg','9 apr. J.-C.'],
  idistaviso:['Idistaviso','16 apr. J.-C.'],watling_rome:['Watling Street','61 apr. J.-C.'],mons_graupius_rome:['Mons Graupius','83 apr. J.-C.'],
  tapae:['Tapae','101 apr. J.-C.'],pont_milvius:['Pont Milvius','312 apr. J.-C.'],strasbourg:['Strasbourg','357 apr. J.-C.'],
  andrinople:['Andrinople','378 apr. J.-C.'],champs_catalauniques:['Champs Catalauniques','451 apr. J.-C.'],
  thermopyles:['Thermopyles','480 av. J.-C.'],platees:['Platées','479 av. J.-C.'],cheronee:['Chéronée','338 av. J.-C.'],
  hydaspe:['Hydaspe','326 av. J.-C.'],sentinum:['Sentinum','295 av. J.-C.'],sabis:['Le Sabis','57 av. J.-C.'],
  aduatuca:['Aduatuca','54 av. J.-C.'],alesia:['Alésia','52 av. J.-C.'],thermopyles_279:['Thermopyles','279 av. J.-C.'],
  segeda:['Ségéda','153 av. J.-C.'],medway:['La Medway','43 apr. J.-C.'],caer_caradoc:['Caer Caradoc','50 apr. J.-C.']
};
function bName(id){var b=battle(id);return (b&&b.name)||(FALLBACK[id]&&FALLBACK[id][0])||prettyId(id);}
function bDate(id){var b=battle(id);return (b&&b.date)||(FALLBACK[id]&&FALLBACK[id][1])||'';}

// == progression ==
// v2 : campagnes de 7 batailles et phases. Les anciennes campagnes (3 batailles) servent à garder ce qui était débloqué.
var PROG_VERSION=2;
var LEGACY={rome:['zama','cynoscephales','pydna'],grecs:['marathon','leuctres','gaugameles'],gaulois:['allia','telamon','gergovie'],celtes:['elephants','watling','mons_graupius']};
function blank(){return {v:PROG_VERSION,civ:null,unlocked:{},best:{},last:null};}
function migrate(p){
  if(+p.v>=PROG_VERSION)return false;
  var w=function(id){return !!(p.best[id]&&p.best[id].result==='win');};
  Object.keys(LEGACY).forEach(function(k){
    var L=LEGACY[k];
    L.forEach(function(id,i){if(i===0||p.unlocked[id]||w(L[i-1]))p.unlocked[id]=true;});
  });
  p.v=PROG_VERSION;
  return true;
}
function loadProg(){
  try{
    var p=JSON.parse(localStorage.getItem(KEY_PROGRESS)||'null');
    if(p&&typeof p==='object'){
      if(!p.unlocked||typeof p.unlocked!=='object')p.unlocked={};
      if(!p.best||typeof p.best!=='object')p.best={};
      if(p.civ===undefined)p.civ=null;
      if(p.last===undefined)p.last=null;
      if(migrate(p)){try{localStorage.setItem(KEY_PROGRESS,JSON.stringify(p));}catch(e){}}
      return p;
    }
  }catch(e){}
  return blank();
}
var P=loadProg();
function saveProg(){try{localStorage.setItem(KEY_PROGRESS,JSON.stringify(P));}catch(e){}}
function hasProgress(){
  return !!(P.last||P.civ||Object.keys(P.best).length||Object.keys(P.unlocked).length);
}
// réussite : victoire, ou mission accomplie dans une bataille perdue dans l'histoire
function okRes(r){return r==='win'||r==='mission';}
function won(id){return !!(P.best[id]&&okRes(P.best[id].result));}
// bataille précédente dans la phase, en sautant celles qui ne sont pas encore écrites
function prevInPhase(c,id){
  var L=phaseList(c,id),i=L.indexOf(id);
  for(var j=i-1;j>=0;j--){if(battle(L[j]))return L[j];}
  return null;
}
function isUnlocked(id){
  var c=civOf(id);
  if(!c)return true;
  if(P.unlocked[id]||won(id))return true;
  var prev=prevInPhase(c,id);
  return prev?won(prev):true; // première bataille (disponible) de sa phase : débloquée d'office
}
var RANK={win:4,mission:3,time:2,draw:2,lose:1};
function better(a,b){
  var ra=RANK[a.result]||0,rb=RANK[b.result]||0;
  if(ra!==rb)return ra>rb;
  return (a.score||0)>(b.score||0);
}
function recordEnd(r){
  if(!r||!r.battle)return;
  P=loadProg();
  var id=r.battle;
  var c=civOf(id);
  var wasUnl=c?isUnlocked(id):false;
  var rec={score:Math.round(+r.score||0),tier:r.tier||'',result:r.result||'lose'};
  if(r.maxScore!=null)rec.maxScore=+r.maxScore;
  var old=P.best[id];
  if(!old||better(rec,old))P.best[id]=rec;
  P.last=id;
  if(c){
    if(!P.civ)P.civ=c.id;
    if(wasUnl)P.unlocked[id]=true;
    if(okRes(r.result)){
      var L=phaseList(c,id),i=L.indexOf(id);
      if(i>=0&&i+1<L.length)P.unlocked[L[i+1]]=true;
      var A=campaignOf(c),k=A.indexOf(id);
      if(k>=0&&k+1<A.length)P.unlocked[A[k+1]]=true; // fin de phase : la première de la phase suivante
    }
  }
  saveProg();
}
// bataille suivante dans la campagne complète (la première qui existe), si elle est débloquée
function nextBattle(id){
  var c=civOf(id);if(!c)return null;
  var A=campaignOf(c),i=A.indexOf(id);
  for(var j=i+1;j<A.length;j++){if(battle(A[j]))return isUnlocked(A[j])?A[j]:null;}
  return null;
}
function firstOpen(list){
  for(var i=0;i<list.length;i++){var id=list[i];if(battle(id)&&isUnlocked(id)&&!won(id))return id;}
  return null;
}
function continueTarget(){
  if(!hasProgress())return null;
  if(P.last&&battle(P.last)&&!won(P.last))return P.last;
  var c=civById(P.civ)||civOf(P.last);
  if(c){
    var t=null;
    if(P.last&&civOf(P.last)===c)t=firstOpen(phaseList(c,P.last));
    t=t||firstOpen(campaignOf(c));
    if(t)return t;
  }
  if(P.last&&battle(P.last))return P.last;
  return null;
}

// == réglages ==
function loadSettings(){
  var s={};
  try{s=JSON.parse(localStorage.getItem(KEY_SETTINGS)||'{}')||{};}catch(e){s={};}
  var g=G(),base=(g&&g.settings)||{};
  var out={};
  Object.keys(DEFAULT_SETTINGS).forEach(function(k){
    out[k]=(s[k]!==undefined)?s[k]:(base[k]!==undefined?base[k]:DEFAULT_SETTINGS[k]);
  });
  out.view3d=!!out.view3d;out.intro=!!out.intro;
  out.speed=SPEEDS.indexOf(+out.speed)>=0?+out.speed:1;
  return out;
}
var S=loadSettings();
function applySettings(){
  var g=G();
  if(g){
    if(!g.settings||typeof g.settings!=='object')g.settings={};
    g.settings.view3d=S.view3d;g.settings.intro=S.intro;g.settings.speed=S.speed;
  }
}
function saveSettings(){
  try{localStorage.setItem(KEY_SETTINGS,JSON.stringify(S));}catch(e){}
  applySettings();
}

// == utilitaires ==
function esc(s){
  return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c];});
}
function prettyId(id){
  return String(id||'').split('_').map(function(w){return w.charAt(0).toUpperCase()+w.slice(1);}).join(' ');
}
function fmtInt(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u202f');}
function fmtDuration(sec){
  sec=+sec||0;if(!sec)return '';
  var m=Math.floor(sec/60),s=Math.round(sec%60);
  return s?m+' min '+s+' s':m+' min';
}
function fmtSpeed(v){return '×'+String(v).replace('.',',');}
function hexToRgb(h){
  h=String(h||'').replace('#','');
  if(h.length===3)h=h.split('').map(function(c){return c+c;}).join('');
  var n=parseInt(h,16);
  if(isNaN(n)||h.length!==6)return [217,171,50];
  return [(n>>16)&255,(n>>8)&255,n&255];
}
function lighten(h,t){
  var c=hexToRgb(h);
  return 'rgb('+c.map(function(v){return Math.round(v+(255-v)*t);}).join(',')+')';
}
function civStyle(c){
  var col=(c&&c.col)||'#d9ab32';
  var rgb=hexToRgb(col).join(',');
  return '--c:'+col+';--c-rgb:'+rgb+';--c-hi:'+lighten(col,.45);
}
function resultLabel(r){return {win:'Victoire',mission:'Mission accomplie',lose:'Défaite',time:'Temps écoulé',draw:'Indécise'}[r]||'';}
function histLabel(b){
  var pn=(b.sides&&b.sides.player&&b.sides.player.n)||'ton camp';
  if(b.histOutcome==='win')return 'Dans l\'histoire : victoire de '+pn;
  if(b.histOutcome==='lose')return 'Dans l\'histoire : défaite de '+pn;
  if(b.histOutcome==='draw')return 'Dans l\'histoire : issue indécise';
  return '';
}
function bestLine(id){
  var r=P.best[id];
  if(!r)return '<span class="mn-best mn-best-none">Pas encore jouée</span>';
  var t=r.tier||resultLabel(r.result);
  var sc=fmtInt(r.score)+(r.maxScore?' / '+fmtInt(r.maxScore):'')+' pts';
  return '<span class="mn-best mn-best-'+esc(r.result)+'">Meilleur : '+esc(t)+', '+sc+'</span>';
}
function generalName(k){var t=troop(k);return t?(t.n||t.s||''):'';}

// == dessins (originaux, géométriques) ==
var LOCK='<svg class="mn-lock" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><rect x="4.5" y="10" width="15" height="11" rx="2" fill="currentColor"/><circle cx="12" cy="15" r="1.7" fill="#0c0a07"/></svg>';
var EMBLEMS={
  rome:'<g fill="currentColor">'+
    '<polygon points="45,42 33,22 33,31 23,17 23,28 12,16 13,33 24,46 35,53 45,56"/>'+
    '<polygon points="55,42 67,22 67,31 77,17 77,28 88,16 87,33 76,46 65,53 55,56"/>'+
    '<polygon points="44,38 56,38 58,62 50,72 42,62"/>'+
    '<circle cx="50" cy="31" r="7.5"/><polygon points="55,28 64,32 55,35"/>'+
    '<polygon points="44,68 56,68 61,81 50,76 39,81"/>'+
    '<rect x="30" y="84" width="40" height="5" rx="1.5"/></g>'+
    '<circle cx="51.5" cy="29.5" r="1.6" fill="var(--mn-emb-bg,#0c0a07)"/>',
  grecs:'<g fill="currentColor">'+
    '<path d="M19,27 Q50,-4 81,27 Q50,9 19,27 Z"/><rect x="47" y="11" width="6" height="9"/>'+
    '<path fill-rule="evenodd" d="M26,44 Q26,19 50,19 Q74,19 74,44 L74,72 Q74,84 60,88 L40,88 Q26,84 26,72 Z M33,38 L67,38 L67,45 L56,48 L56,89 L44,89 L44,48 L33,45 Z"/>'+
    '<rect x="47.5" y="36" width="5" height="22" rx="1"/></g>',
  gaulois:'<g fill="currentColor">'+
    '<path d="M10,58 L14,51 L22,44 L30,40 L33,31 L38,37 L42,27 L46,35 L50,25 L54,33 L58,25 L62,33 L66,27 L68,35 L76,37 L84,43 L88,51 L86,60 L80,64 L80,77 L73,77 L71,66 L60,68 L58,78 L51,78 L49,68 L37,68 L35,78 L28,78 L28,66 L22,63 L15,63 Z"/></g>'+
    '<path d="M19,61 Q14,66 20,69" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'+
    '<path d="M87,48 Q95,43 93,53" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>'+
    '<circle cx="25" cy="50" r="2.2" fill="var(--mn-emb-bg,#0c0a07)"/>',
  celtes:'<g fill="none" stroke="currentColor" stroke-width="5.5" stroke-linecap="round">'+
    '<path d="M50,50 C42,38 44,18 62,15 C78,13 86,30 77,38 C69,45 58,40 61,32 C63,27 70,27 70,32"/>'+
    '<path d="M50,50 C42,38 44,18 62,15 C78,13 86,30 77,38 C69,45 58,40 61,32 C63,27 70,27 70,32" transform="rotate(120 50 50)"/>'+
    '<path d="M50,50 C42,38 44,18 62,15 C78,13 86,30 77,38 C69,45 58,40 61,32 C63,27 70,27 70,32" transform="rotate(240 50 50)"/></g>'+
    '<circle cx="50" cy="50" r="4" fill="currentColor"/>'
};
function emblem(civId,label){
  var body=EMBLEMS[civId];
  if(!body){
    var c=civById(civId);
    var letter=esc(((c&&c.n)||civId||'?').charAt(0));
    body='<text x="50" y="64" text-anchor="middle" font-size="46" font-family="Cinzel,Georgia,serif" fill="currentColor">'+letter+'</text>';
  }
  return '<svg class="mn-emb-svg" viewBox="0 0 100 100" role="img" aria-label="'+esc(label||'Emblème')+'" focusable="false">'+
    '<circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/>'+body+'</svg>';
}

// == état et calque ==
var root=null,toastEl=null,toastTimer=0;
var st={screen:'title',civ:null,phase:null,sel:null,onlyUnlocked:false,confirmReset:false,modal:null,history:[]};

function ensureRoot(){
  if(root&&document.body.contains(root))return root;
  root=document.getElementById('menu');
  if(!root){
    root=document.createElement('div');
    root.id='menu';
    document.body.appendChild(root);
  }
  root.setAttribute('role','region');
  root.setAttribute('aria-label','Menu du jeu');
  root.tabIndex=-1;
  root.addEventListener('click',onClick);
  root.addEventListener('change',onChange);
  // les touches tapées dans le menu ne doivent pas piloter la bataille en dessous
  ['keydown','keyup','keypress'].forEach(function(t){
    root.addEventListener(t,function(e){
      if(t==='keydown'&&e.key==='Escape'){e.preventDefault();onEscape();}
      else if(t==='keydown'&&e.key==='Tab'&&st.modal)trapTab(e);
      else if(t==='keydown')tabKeys(e);
      e.stopPropagation();
    });
  });
  root.addEventListener('wheel',function(e){e.stopPropagation();},{passive:true});
  return root;
}
function isShown(){return !!(root&&!root.hidden&&document.body.contains(root));}

function show(screen,arg){
  ensureRoot();
  P=loadProg();
  hook();
  root.hidden=false;
  document.documentElement.classList.add('mn-open');
  st.modal=null;st.confirmReset=false;
  go(screen||'title',arg,true);
}
function hide(){
  if(!root)return;
  root.hidden=true;
  root.innerHTML='';
  st.modal=null;
  document.documentElement.classList.remove('mn-open');
}

function go(screen,arg,reset){
  if(reset)st.history=[];
  else if(st.screen&&st.screen!==screen)st.history.push({screen:st.screen,civ:st.civ,phase:st.phase});
  st.screen=screen;st.modal=null;st.confirmReset=false;
  if(screen==='campaign'){
    st.civ=arg||st.civ||P.civ||(civs()[0]&&civs()[0].id);
    st.phase=defaultPhase(st.civ);
    st.sel=defaultSelection(st.civ,st.phase);
  }
  render(true);
}
function back(){
  var h=st.history.pop();
  if(!h){go('title',null,true);return;}
  st.screen=h.screen;st.civ=h.civ;st.modal=null;st.confirmReset=false;
  if(h.screen==='campaign'){st.phase=h.phase!=null?h.phase:defaultPhase(h.civ);st.sel=defaultSelection(h.civ,st.phase);}
  render(true);
}
function onEscape(){
  if(st.modal){closeModal();return;}
  if(st.confirmReset){st.confirmReset=false;render(false);return;}
  if(st.screen!=='title')back();
}

function render(focusTop){
  if(!root)return;
  var html='';
  try{
    html={title:screenTitle,civs:screenCivs,campaign:screenCampaign,free:screenFree,options:screenOptions}[st.screen]();
  }catch(e){
    console.error('[menus]',e);
    html='<section class="mn-screen"><div class="mn-wrap"><p class="mn-warn">Le menu n\'a pas pu s\'afficher. Recharge la page.</p></div></section>';
  }
  var keep=null;
  if(focusTop===false){
    var oldTl=root.querySelector('.mn-tl-scroll');
    keep={top:root.scrollTop,tl:oldTl?oldTl.scrollLeft:0,tlKey:oldTl?oldTl.getAttribute('data-key'):null};
  }
  root.innerHTML='<div class="mn-bg" aria-hidden="true"></div>'+html+(st.modal?modalHtml():'')+
    '<div class="mn-toast" role="status" aria-live="polite"></div>';
  toastEl=root.querySelector('.mn-toast');
  setupTimeline(keep);
  if(keep)root.scrollTop=keep.top;
  if(focusTop!==false){
    var f=root.querySelector(st.modal?'.mn-modal [data-autofocus]':'[data-autofocus]')||root.querySelector('h1,h2');
    if(f){if(!f.hasAttribute('tabindex')&&!/^(BUTTON|A|INPUT|SELECT)$/.test(f.tagName))f.setAttribute('tabindex','-1');try{f.focus({preventScroll:true});}catch(e){f.focus();}}
    var scr=root.querySelector('.mn-screen');if(scr)scr.scrollTop=0;
    root.scrollTop=0;
  }
}
function toast(msg){
  if(!toastEl)return;
  toastEl.textContent=msg;toastEl.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){if(toastEl)toastEl.classList.remove('on');},3200);
}

// == écrans ==
function backBtn(label){
  return '<button class="mn-back" data-act="back"><span aria-hidden="true">←</span> '+esc(label||'Retour')+'</button>';
}
function engineNote(){
  if(!civs().length)return '<p class="mn-warn">Les données du jeu ne sont pas chargées : aucune civilisation ni bataille à afficher.</p>';
  var g=G();
  if(!g||typeof g.launch!=='function')return '<p class="mn-warn">Le moteur du jeu n\'est pas chargé : tu peux parcourir les menus, mais pas lancer de bataille.</p>';
  return '';
}

function screenTitle(){
  var cs=civs();
  var target=continueTarget();
  var cont='';
  if(target){
    var b=battle(target),c=civOf(target);
    cont='<button class="mn-btn mn-btn-main" data-act="continue" data-id="'+esc(target)+'" data-autofocus>'+
      '<span class="mn-btn-t">Continuer</span><span class="mn-btn-s">'+esc(bName(target))+(c?', '+esc(c.n)+(hasPhases(c)&&phaseOfId(c,target)?', '+esc(phaseOfId(c,target).n):''):'')+'</span></button>';
  }
  var total=allBattleIds().filter(function(id){return civOf(id);}).length;
  var wins=allBattleIds().filter(function(id){return civOf(id)&&won(id);}).length;
  var dis=cs.length?'':' disabled';
  return '<section class="mn-screen mn-title" aria-labelledby="mn-h-title">'+
    '<div class="mn-title-inner">'+
      '<div class="mn-orn" aria-hidden="true"><span></span><i></i><span></span></div>'+
      '<h1 id="mn-h-title" class="mn-logo">'+esc(GAME_TITLE)+'</h1>'+
      '<p class="mn-tagline">'+esc(GAME_SUBTITLE)+'</p>'+
      '<nav class="mn-mainnav" aria-label="Menu principal">'+cont+
        '<button class="mn-btn'+(target?'':' mn-btn-main')+'" data-act="new"'+(target?'':' data-autofocus')+dis+'><span class="mn-btn-t">Nouvelle partie</span></button>'+
        '<button class="mn-btn" data-act="free"'+dis+'><span class="mn-btn-t">Bataille libre</span></button>'+
        '<button class="mn-btn" data-act="options"><span class="mn-btn-t">Options</span></button>'+
      '</nav>'+
      engineNote()+
      (cs.length?'<ul class="mn-emblems" aria-label="Civilisations jouables">'+cs.map(function(c){
        return '<li style="'+civStyle(c)+'">'+emblem(c.id,c.n)+'<span>'+esc(c.n)+'</span></li>';}).join('')+'</ul>':'')+
      (total?'<p class="mn-foot">'+wins+' bataille'+(wins>1?'s':'')+' réussie'+(wins>1?'s':'')+' sur '+total+' en campagne</p>':'')+
    '</div></section>';
}

function pipsHtml(list){
  return '<span class="mn-pips">'+list.map(function(id){return '<i class="'+(won(id)?'on':'')+'" aria-hidden="true"></i>';}).join('')+'</span>';
}
function screenCivs(){
  var cs=civs();
  return '<section class="mn-screen" aria-labelledby="mn-h-civs"><div class="mn-wrap">'+
    '<header class="mn-head">'+backBtn('Menu principal')+
      '<div><h2 id="mn-h-civs" class="mn-h2">Choisis ta civilisation</h2>'+
      '<p class="mn-lead">Chaque civilisation suit sa propre campagne, dans l\'ordre chronologique. Gagne une bataille, ou accomplis sa mission quand l\'histoire l\'a perdue, pour débloquer la suivante.</p></div></header>'+
    engineNote()+
    '<div class="mn-civgrid">'+cs.map(function(c,i){
      var camp=campaignOf(c);
      var w=camp.filter(won).length;
      var cur=(P.civ===c.id)?'<span class="mn-chip">En cours</span>':'';
      var foot,lab=c.n+', '+(c.period||'')+', '+w+' bataille'+(w>1?'s':'')+' réussie'+(w>1?'s':'')+' sur '+camp.length;
      if(hasPhases(c)){
        var phs=phasesOf(c);
        foot='<span class="mn-civ-phs">'+phs.map(function(ph){
          var pw=ph.campaign.filter(won).length;
          return '<span class="mn-civ-ph"><span class="mn-civ-ph-n">'+esc(ph.n)+'</span>'+pipsHtml(ph.campaign)+
            '<span class="mn-civ-ph-c">'+pw+' / '+ph.campaign.length+'</span></span>';
        }).join('')+'</span><span class="mn-civ-tot">'+w+' / '+camp.length+' batailles réussies</span>';
        lab+=', en '+phs.length+' phases : '+phs.map(function(ph){return ph.n;}).join(', ');
      }else{
        foot=pipsHtml(camp)+'<span class="mn-civ-tot">'+w+' / '+camp.length+' batailles réussies</span>';
      }
      return '<button class="mn-civ" style="'+civStyle(c)+'" data-act="civ" data-id="'+esc(c.id)+'"'+(i===0?' data-autofocus':'')+
        ' aria-label="'+esc(lab)+'">'+
        '<span class="mn-civ-emb">'+emblem(c.id,'')+'</span>'+cur+
        '<span class="mn-civ-n">'+esc(c.n)+'</span>'+
        '<span class="mn-civ-p">'+esc(c.period||'')+'</span>'+
        '<span class="mn-civ-d">'+esc(c.desc||'')+'</span>'+
        '<span class="mn-civ-f'+(hasPhases(c)?' mn-civ-f-ph':'')+'">'+foot+'</span>'+
      '</button>';
    }).join('')+'</div></div></section>';
}

function defaultPhase(civId){
  var c=civById(civId);if(!c)return null;
  var phs=phasesOf(c);
  if(P.last&&civOf(P.last)===c){var lp=phaseOfId(c,P.last);if(lp)return lp.id;}
  for(var i=0;i<phs.length;i++){if(firstOpen(phs[i].campaign))return phs[i].id;}
  return phs[0]?phs[0].id:null;
}
function defaultSelection(civId,phaseId){
  var c=civById(civId);if(!c)return null;
  var ph=phaseById(c,phaseId)||phasesOf(c)[0];
  var camp=ph?ph.campaign:campaignOf(c);
  if(P.last&&camp.indexOf(P.last)>=0&&battle(P.last)&&!won(P.last))return P.last;
  var f=firstOpen(camp);if(f)return f;
  for(var j=camp.length-1;j>=0;j--){if(battle(camp[j])&&isUnlocked(camp[j]))return camp[j];}
  return null;
}
function shortHist(b){
  if(b.histOutcome==='win')return 'Victoire historique';
  if(b.histOutcome==='lose')return 'Défaite historique';
  if(b.histOutcome==='draw')return 'Issue historique indécise';
  return '';
}
function nodeHtml(c,id,i){
  var b=battle(id),unl=isUnlocked(id),sel=(st.sel===id),w=won(id);
  var cls='mn-node'+(b?'':' mn-prep')+(unl?'':' mn-locked')+(sel?' mn-sel':'')+(w?' mn-won':'');
  var name=bName(id),date=bDate(id);
  var inner,attrs;
  if(!b){
    inner='<span class="mn-node-name">'+esc(name)+'</span><span class="mn-node-sub">Bataille en préparation</span>'+
      '<span class="mn-best mn-best-none">Bientôt disponible</span>';
    attrs=' disabled aria-label="'+esc(name+', '+date+', bataille en préparation')+'"';
  }else if(!unl){
    var prev=prevInPhase(c,id);
    inner='<span class="mn-node-name">'+LOCK+'<span>'+esc(name)+'</span></span>'+
      '<span class="mn-node-place">'+esc(b.place||'')+'</span>'+
      '<span class="mn-node-sub">'+esc(b.subtitle||'')+'</span>'+
      '<span class="mn-best mn-best-none">'+(prev?'Réussis '+esc(bName(prev))+' pour la débloquer':'Réussis la bataille précédente pour la débloquer')+'</span>';
    attrs=' disabled aria-label="'+esc(name+', '+date+', verrouillée')+'"';
  }else{
    inner='<span class="mn-node-name">'+esc(name)+'</span>'+
      '<span class="mn-node-place">'+esc(b.place||'')+'</span>'+
      '<span class="mn-node-sub">'+esc(b.subtitle||'')+'</span>'+
      (b.histOutcome?'<span class="mn-node-hist mn-h-'+esc(b.histOutcome)+'">'+esc(shortHist(b))+'</span>':'')+bestLine(id);
    attrs=' data-act="select" data-id="'+esc(id)+'" aria-pressed="'+(sel?'true':'false')+'"'+(sel?' data-autofocus':'');
  }
  return '<li class="'+cls+'" data-id="'+esc(id)+'"><span class="mn-node-date">'+(date?esc(date):'&nbsp;')+'</span>'+
    '<span class="mn-node-dot" aria-hidden="true">'+(w?'✓':(i+1))+'</span>'+
    '<button class="mn-node-card"'+attrs+'>'+inner+'</button></li>';
}
function timelineHtml(c,ph){
  var camp=ph.campaign;
  var key=c.id+':'+(ph.id||'');
  return '<div class="mn-tl-box">'+
    '<button class="mn-tl-arrow mn-tl-prev" data-act="tlprev" aria-label="Batailles précédentes" tabindex="-1" hidden><span aria-hidden="true">‹</span></button>'+
    '<div class="mn-tl-scroll" data-key="'+esc(key)+'">'+
      '<ol class="mn-tl" aria-label="'+esc('Frise des batailles'+(ph.n?', '+ph.n:''))+'">'+camp.map(function(id,i){return nodeHtml(c,id,i);}).join('')+'</ol>'+
    '</div>'+
    '<button class="mn-tl-arrow mn-tl-next" data-act="tlnext" aria-label="Batailles suivantes" tabindex="-1" hidden><span aria-hidden="true">›</span></button>'+
  '</div>';
}
function phaseTabsHtml(c,cur){
  var phs=phasesOf(c);
  return '<div class="mn-phtabs" role="tablist" aria-label="Phases de la campagne">'+phs.map(function(ph,i){
    var on=(ph.id===cur.id),pw=ph.campaign.filter(won).length;
    return '<button class="mn-phtab'+(on?' on':'')+'" role="tab" id="mn-tab-'+esc(ph.id||i)+'" aria-selected="'+on+'" aria-controls="mn-phpanel" tabindex="'+(on?'0':'-1')+'" data-act="phase" data-id="'+esc(ph.id)+'">'+
      '<span class="mn-phtab-i" aria-hidden="true">'+(i+1)+'</span>'+
      '<span class="mn-phtab-t"><span class="mn-phtab-n">'+esc(ph.n||('Phase '+(i+1)))+'</span>'+
      '<span class="mn-phtab-p">'+esc(ph.period||'')+'</span></span>'+
      '<span class="mn-phtab-c'+(pw===ph.campaign.length?' full':'')+'">'+pw+' / '+ph.campaign.length+'<small>'+(pw>1?'victoires':'victoire')+'</small></span>'+
    '</button>';
  }).join('')+'</div>';
}

function screenCampaign(){
  var c=civById(st.civ);
  if(!c)return '<section class="mn-screen"><div class="mn-wrap"><header class="mn-head">'+backBtn()+'<h2 class="mn-h2">Campagne introuvable</h2></header></div></section>';
  var camp=campaignOf(c);
  var w=camp.filter(won).length;
  var multi=hasPhases(c);
  var ph=phaseById(c,st.phase)||phasesOf(c)[0];
  var sb=battle(st.sel);
  var detail=sb?'<div class="mn-detail-wrap" id="mn-detail">'+detailHtml(st.sel,'campaign')+'</div>':
    '<p class="mn-empty">Les batailles de '+(multi?'cette phase':'cette campagne')+' sont en préparation.</p>';
  var body=timelineHtml(c,ph)+detail;
  return '<section class="mn-screen mn-screen-camp" style="'+civStyle(c)+'" aria-labelledby="mn-h-camp"><div class="mn-wrap mn-wrap-wide">'+
    '<header class="mn-head mn-head-camp">'+backBtn('Civilisations')+
      '<span class="mn-camp-emb">'+emblem(c.id,'Emblème : '+c.n)+'</span>'+
      '<div class="mn-camp-t"><p class="mn-kicker">Campagne, '+w+' / '+camp.length+' victoires</p>'+
      '<h2 id="mn-h-camp" class="mn-h2">'+esc(c.n)+'</h2>'+
      '<p class="mn-lead">'+esc(c.period||'')+'</p></div>'+
      '<button class="mn-btn mn-btn-sm" data-act="home">Menu principal</button>'+
    '</header>'+
    engineNote()+
    (multi?phaseTabsHtml(c,ph)+
      '<div id="mn-phpanel" role="tabpanel" aria-labelledby="mn-tab-'+esc(ph.id)+'">'+
        (ph.desc?'<p class="mn-phdesc">'+esc(ph.desc)+'</p>':'')+body+'</div>':body)+
  '</div></section>';
}

function detailHtml(id,from,inModal){
  var b=battle(id);if(!b)return '';
  var br=b.brief||{};
  var sides=b.sides||{};
  var pl=sides.player||{},en=sides.enemy||{};
  var gp=generalName(b.general),ge=generalName(b.enemyGeneral);
  var objs=Array.isArray(b.objectives)?b.objectives:[];
  var tot=objs.reduce(function(a,o){return a+(+o.p||0);},0);
  var meta=[];
  if(b.duration)meta.push(['Durée',fmtDuration(b.duration)]);
  if(b.budget)meta.push(['Budget',fmtInt(b.budget)+' '+(b.currency||'')]);
  if(b.maxUnits)meta.push(['Unités',b.maxUnits+' au plus']);
  var unl=isUnlocked(id);
  var c=civOf(id);
  var ph=(c&&hasPhases(c))?phaseOfId(c,id):null;
  var hl=histLabel(b);
  var hid=inModal?'mn-modal-h':'mn-detail-h';
  return '<article class="mn-detail" aria-labelledby="'+hid+'">'+
    '<div class="mn-detail-main">'+
      '<p class="mn-kicker">'+esc([b.subtitle,b.date,b.place].filter(Boolean).join(', '))+'</p>'+
      '<h3 id="'+hid+'" class="mn-h3">'+esc(br.title||b.name||id)+'</h3>'+
      (br.title&&b.name&&br.title!==b.name?'<p class="mn-detail-name">Bataille de '+esc(b.name)+'</p>':'')+
      ((from==='free'&&c)||hl?'<p class="mn-detail-tags">'+
        (from==='free'&&c?'<span class="mn-tag" style="'+civStyle(c)+'">'+esc(c.n+(ph?', '+ph.n:''))+'</span>':'')+
        (hl?'<span class="mn-tag mn-tag-h mn-h-'+esc(b.histOutcome||'')+'">'+esc(hl)+'</span>':'')+'</p>':'')+
      (br.lead&&br.lead[0]?'<p class="mn-detail-lead">'+esc(br.lead[0])+'</p>':'')+
      '<div class="mn-sides">'+
        '<div class="mn-side" style="--s:'+esc(pl.col||'#d9ab32')+'"><span class="mn-side-k">Ton camp</span><span class="mn-side-n">'+esc(pl.n||'')+'</span>'+(gp?'<span class="mn-side-g">'+esc(gp)+'</span>':'')+'</div>'+
        '<span class="mn-vs" aria-hidden="true">contre</span>'+
        '<div class="mn-side" style="--s:'+esc(en.col||'#5b8fd0')+'"><span class="mn-side-k">L\'ennemi</span><span class="mn-side-n">'+esc(en.n||'')+'</span>'+(ge?'<span class="mn-side-g">'+esc(ge)+'</span>':'')+'</div>'+
      '</div>'+
      (meta.length?'<dl class="mn-meta">'+meta.map(function(m){return '<div><dt>'+esc(m[0])+'</dt><dd>'+esc(m[1])+'</dd></div>';}).join('')+'</dl>':'')+
    '</div>'+
    '<div class="mn-detail-side">'+
      '<h4 class="mn-h4">Objectifs</h4>'+
      (objs.length?'<ul class="mn-objs">'+objs.map(function(o){return '<li><span>'+esc(o.n||'')+'</span><b>'+fmtInt(+o.p||0)+' pts</b></li>';}).join('')+
        '</ul><p class="mn-objs-tot">Total possible : <b>'+fmtInt(tot)+' pts</b></p>':'<p class="mn-muted">Objectifs précisés au briefing.</p>')+
      '<p class="mn-detail-best">'+bestLine(id)+'</p>'+
      (from==='free'&&!unl&&c?'<p class="mn-note">'+LOCK+'Pas encore débloquée dans la campagne '+esc(c.n+(ph?', '+ph.n:''))+'. Tu peux la jouer ici librement.</p>':'')+
      '<button class="mn-btn mn-btn-main mn-launch" data-act="launch" data-id="'+esc(id)+'" data-from="'+esc(from)+'"'+(inModal?' data-autofocus':'')+'>Lancer la bataille</button>'+
    '</div>'+
  '</article>';
}

function freeCards(ids){
  return ids.map(function(id){
    var b=battle(id),unl=isUnlocked(id);
    if(!b)return '<li><button class="mn-fb mn-prep" disabled aria-label="'+esc(bName(id)+', '+bDate(id)+', bataille en préparation')+'">'+
      '<span class="mn-fb-date">'+(bDate(id)?esc(bDate(id)):'&nbsp;')+'</span><span class="mn-fb-n">'+esc(bName(id))+'</span><span class="mn-fb-s">Bataille en préparation</span></button></li>';
    return '<li><button class="mn-fb'+(unl?'':' mn-fb-nl')+'" data-act="freesel" data-id="'+esc(id)+'">'+
      '<span class="mn-fb-date">'+esc(b.date||'')+'</span>'+
      '<span class="mn-fb-n">'+esc(bName(id))+'</span>'+
      '<span class="mn-fb-s">'+esc([b.subtitle,b.place].filter(Boolean).join(', '))+'</span>'+
      (unl?bestLine(id):'<span class="mn-fb-lock">'+LOCK+'Pas encore débloquée en campagne</span>')+
    '</button></li>';
  }).join('');
}
function screenFree(){
  var cs=civs();
  var keepId=function(id){return !st.onlyUnlocked||(isUnlocked(id)&&battle(id));};
  var groups=cs.map(function(c){
    var inner;
    if(hasPhases(c)){
      inner=phasesOf(c).map(function(ph,i){
        var cards=freeCards(ph.campaign.filter(keepId));
        var hid='mn-g-'+esc(c.id)+'-'+esc(ph.id||i);
        return '<div class="mn-subgroup" role="group" aria-labelledby="'+hid+'"><h4 class="mn-subgroup-h" id="'+hid+'">'+esc(ph.n||('Phase '+(i+1)))+
          '<small>'+esc(ph.period||'')+'</small></h4>'+
          (cards?'<ul class="mn-fbgrid">'+cards+'</ul>':'<p class="mn-empty">Aucune bataille débloquée dans cette phase pour l\'instant.</p>')+'</div>';
      }).join('');
    }else{
      var cards=freeCards(campaignOf(c).filter(keepId));
      inner=cards?'<ul class="mn-fbgrid">'+cards+'</ul>':'<p class="mn-empty">Aucune bataille débloquée pour l\'instant.</p>';
    }
    return '<section class="mn-group" style="'+civStyle(c)+'" aria-labelledby="mn-g-'+esc(c.id)+'">'+
      '<h3 class="mn-group-h" id="mn-g-'+esc(c.id)+'"><span class="mn-group-emb">'+emblem(c.id,'')+'</span>'+esc(c.n)+
      '<small>'+esc(c.period||'')+'</small></h3>'+inner+
    '</section>';
  }).join('');
  // batailles présentes dans les données mais rattachées à aucune campagne
  var d=D(),extra=[];
  if(d&&d.battles)Object.keys(d.battles).forEach(function(id){if(!civOf(id))extra.push(id);});
  if(extra.length){
    groups+='<section class="mn-group" aria-labelledby="mn-g-extra"><h3 class="mn-group-h" id="mn-g-extra">Autres batailles</h3><ul class="mn-fbgrid">'+
      extra.map(function(id){var b=battle(id);return '<li><button class="mn-fb" data-act="freesel" data-id="'+esc(id)+'"><span class="mn-fb-date">'+esc(b.date||'')+'</span><span class="mn-fb-n">'+esc(bName(id))+'</span><span class="mn-fb-s">'+esc(b.subtitle||'')+'</span>'+bestLine(id)+'</button></li>';}).join('')+
      '</ul></section>';
  }
  return '<section class="mn-screen" aria-labelledby="mn-h-free"><div class="mn-wrap mn-wrap-wide">'+
    '<header class="mn-head">'+backBtn('Menu principal')+
      '<div><h2 id="mn-h-free" class="mn-h2" data-autofocus>Bataille libre</h2>'+
      '<p class="mn-lead">Joue n\'importe quelle bataille, sans suivre l\'ordre des campagnes. Une victoire ici compte aussi pour la campagne.</p></div>'+
      '<label class="mn-check"><input type="checkbox" data-act="filter"'+(st.onlyUnlocked?' checked':'')+'> Seulement les débloquées</label>'+
    '</header>'+engineNote()+groups+
  '</div></section>';
}

function sw(key,label,desc){
  var on=!!S[key];
  return '<div class="mn-opt"><div class="mn-opt-t"><span class="mn-opt-n" id="mn-o-'+key+'">'+esc(label)+'</span><span class="mn-opt-d">'+esc(desc)+'</span></div>'+
    '<button class="mn-switch" role="switch" aria-checked="'+on+'" aria-labelledby="mn-o-'+key+'" data-act="toggle" data-key="'+key+'"><span class="mn-switch-k" aria-hidden="true"></span><span class="mn-switch-l">'+(on?'Oui':'Non')+'</span></button></div>';
}
function screenOptions(){
  var sp=SPEEDS.map(function(v){
    var on=(S.speed===v);
    return '<button role="radio" aria-checked="'+on+'" class="mn-seg'+(on?' on':'')+'" data-act="speed" data-v="'+v+'">'+fmtSpeed(v)+'</button>';
  }).join('');
  var reset=st.confirmReset?
    '<div class="mn-confirm" role="alertdialog" aria-labelledby="mn-cf-t" aria-describedby="mn-cf-d">'+
      '<p id="mn-cf-t" class="mn-confirm-t">Effacer toute la progression ?</p>'+
      '<p id="mn-cf-d" class="mn-opt-d">Les batailles débloquées, les meilleurs scores et la civilisation en cours seront perdus. Tes options sont conservées.</p>'+
      '<div class="mn-row"><button class="mn-btn mn-btn-sm" data-act="resetno" data-autofocus>Annuler</button><button class="mn-btn mn-btn-sm mn-btn-danger" data-act="resetyes">Effacer la progression</button></div></div>':
    '<button class="mn-btn mn-btn-sm mn-btn-danger" data-act="reset"'+(hasProgress()?'':' disabled')+'>Réinitialiser</button>';
  return '<section class="mn-screen" aria-labelledby="mn-h-opt"><div class="mn-wrap mn-wrap-narrow">'+
    '<header class="mn-head">'+backBtn('Menu principal')+'<div><h2 id="mn-h-opt" class="mn-h2" data-autofocus>Options</h2>'+
    '<p class="mn-lead">Ces réglages s\'appliquent à la prochaine bataille lancée.</p></div></header>'+
    '<div class="mn-opts">'+
      sw('view3d','Vue 3D par défaut','La bataille s\'ouvre en vue 3D. Tu peux toujours changer de vue en jeu.')+
      sw('intro','Montrer l\'introduction','La carte et les scènes d\'ouverture avant le briefing.')+
      '<div class="mn-opt"><div class="mn-opt-t"><span class="mn-opt-n" id="mn-o-speed">Vitesse de départ</span><span class="mn-opt-d">Vitesse du temps au début de la bataille.</span></div>'+
        '<div class="mn-segs" role="radiogroup" aria-labelledby="mn-o-speed">'+sp+'</div></div>'+
      '<div class="mn-opt mn-opt-reset"><div class="mn-opt-t"><span class="mn-opt-n">Progression</span><span class="mn-opt-d">'+
        (hasProgress()?esc(progressSummary()):'Aucune progression enregistrée.')+'</span></div>'+reset+'</div>'+
    '</div></div></section>';
}
function progressSummary(){
  var n=Object.keys(P.best).filter(function(id){return okRes(P.best[id].result);}).length;
  var c=civById(P.civ);
  return (c?'Campagne en cours : '+c.n+'. ':'')+n+' bataille'+(n>1?'s':'')+' réussie'+(n>1?'s':'')+' (victoire ou mission accomplie).';
}

// == fenêtre modale (bataille libre) ==
function modalHtml(){
  var id=st.modal;
  return '<div class="mn-modal-back" data-act="closemodal"><div class="mn-modal" role="dialog" aria-modal="true" aria-labelledby="mn-modal-h">'+
    '<button class="mn-close" data-act="closemodal" aria-label="Fermer">×</button>'+detailHtml(id,'free',true)+'</div></div>';
}
var lastFocus=null;
function openModal(id){lastFocus=document.activeElement&&document.activeElement.getAttribute('data-id');st.modal=id;render(true);}
function closeModal(){
  st.modal=null;render(false);
  if(lastFocus){var b=root.querySelector('[data-act="freesel"][data-id="'+lastFocus+'"]');if(b)b.focus();}
}
function trapTab(e){
  var m=root.querySelector('.mn-modal');if(!m)return;
  var f=[].slice.call(m.querySelectorAll('button:not([disabled]),[href],input,select,[tabindex]:not([tabindex="-1"])'));
  if(!f.length)return;
  var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus();}
  else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus();}
  else if(!m.contains(document.activeElement)){e.preventDefault();a.focus();}
}

// == actions ==
function launch(id,from){
  var g=G();
  if(!battle(id)){toast('Cette bataille n\'est pas encore disponible.');return;}
  if(!g||typeof g.launch!=='function'){toast('Le moteur du jeu n\'est pas chargé : impossible de lancer la bataille.');return;}
  P=loadProg();
  P.last=id;
  var c=civOf(id);
  if(c&&from!=='free')P.civ=c.id;
  if(c&&isUnlocked(id))P.unlocked[id]=true;
  saveProg();
  applySettings();
  var ok;
  try{ok=g.launch(id);}
  catch(e){console.error('[menus] GAME.launch',e);ok=false;}
  if(ok===false){
    if(!isShown())show(st.screen||'title',st.civ);
    toast('La bataille n\'a pas pu être chargée. Elle est peut-être encore en préparation.');
    return;
  }
  hide();
}
function onClick(e){
  var t=e.target.closest('[data-act]');
  if(!t||!root.contains(t)||t.disabled)return;
  var a=t.getAttribute('data-act'),id=t.getAttribute('data-id');
  if(a==='closemodal'&&t.classList.contains('mn-modal-back')&&e.target!==t)return; // clic dans la fenêtre
  switch(a){
    case 'continue':
      if(battle(id))launch(id,civOf(id)&&P.civ===civOf(id).id?'campaign':'continue');
      else go('civs');
      break;
    case 'new':go('civs');break;
    case 'free':go('free');break;
    case 'options':go('options');break;
    case 'home':go('title',null,true);break;
    case 'back':back();break;
    case 'civ':P.civ=id;saveProg();go('campaign',id);break;
    case 'select':
      st.sel=id;render(false);
      var d=root.querySelector('#mn-detail');
      var btn=root.querySelector('[data-act="select"][data-id="'+id+'"]');if(btn)btn.focus({preventScroll:true});
      if(d&&d.scrollIntoView){var r=d.getBoundingClientRect();if(r.bottom>window.innerHeight)d.scrollIntoView({behavior:'smooth',block:'nearest'});}
      break;
    case 'freesel':openModal(id);break;
    case 'phase':selectPhase(id);break;
    case 'tlprev':case 'tlnext':
      var sc=root.querySelector('.mn-tl-scroll');
      if(sc)sc.scrollBy({left:(a==='tlprev'?-1:1)*Math.max(200,sc.clientWidth*.8),behavior:'smooth'});
      break;
    case 'closemodal':closeModal();break;
    case 'launch':launch(id,t.getAttribute('data-from'));break;
    case 'toggle':
      var k=t.getAttribute('data-key');S[k]=!S[k];saveSettings();render(false);
      var nb=root.querySelector('[data-act="toggle"][data-key="'+k+'"]');if(nb)nb.focus();
      break;
    case 'speed':
      S.speed=+t.getAttribute('data-v');saveSettings();render(false);
      var sb=root.querySelector('[data-act="speed"][data-v="'+S.speed+'"]');if(sb)sb.focus();
      break;
    case 'reset':st.confirmReset=true;render(false);var nf=root.querySelector('[data-act="resetno"]');if(nf)nf.focus();break;
    case 'resetno':st.confirmReset=false;render(false);var rb=root.querySelector('[data-act="reset"]');if(rb)rb.focus();break;
    case 'resetyes':
      P=blank();saveProg();try{localStorage.removeItem(KEY_PROGRESS);}catch(err){}
      st.confirmReset=false;render(false);toast('Progression réinitialisée.');
      var h=root.querySelector('#mn-h-opt');if(h)h.focus();
      break;
  }
}
function selectPhase(pid,focusTab){
  var c=civById(st.civ);if(!c||!phaseById(c,pid))return;
  if(st.phase!==pid){st.phase=pid;st.sel=defaultSelection(st.civ,pid);}
  render(false);
  var t=root.querySelector('[data-act="phase"][data-id="'+pid+'"]');if(t)t.focus({preventScroll:true});
}
function tabKeys(e){
  var t=e.target;
  if(!t||t.getAttribute('role')!=='tab')return false;
  var tabs=[].slice.call(root.querySelectorAll('[role="tab"]')),i=tabs.indexOf(t),j=-1;
  if(e.key==='ArrowRight')j=(i+1)%tabs.length;
  else if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;
  else if(e.key==='Home')j=0;
  else if(e.key==='End')j=tabs.length-1;
  if(j<0)return false;
  e.preventDefault();selectPhase(tabs[j].getAttribute('data-id'));
  return true;
}
// frise : défilement horizontal, flèches, bataille en cours visible à l'ouverture
function setupTimeline(keep){
  var sc=root&&root.querySelector('.mn-tl-scroll');if(!sc)return;
  var box=sc.parentNode,prev=box.querySelector('.mn-tl-prev'),next=box.querySelector('.mn-tl-next');
  var upd=function(){
    var max=sc.scrollWidth-sc.clientWidth;
    var l=sc.scrollLeft>4,r=sc.scrollLeft<max-4;
    prev.hidden=!l;next.hidden=!r;
    box.classList.toggle('mn-can-l',l);box.classList.toggle('mn-can-r',r);
  };
  if(keep&&keep.tlKey===sc.getAttribute('data-key'))sc.scrollLeft=keep.tl;
  else{
    var n=sc.querySelector('.mn-node.mn-sel')||sc.querySelector('.mn-node:not(.mn-locked):not(.mn-prep):not(.mn-won)');
    if(n){
      var x=n.offsetLeft-(sc.clientWidth-n.offsetWidth)/2;
      try{sc.scrollTo({left:Math.max(0,x),behavior:'instant'});}catch(e){sc.scrollLeft=Math.max(0,x);}
    }
  }
  upd();
  sc.addEventListener('scroll',upd,{passive:true});
  if(!setupTimeline.rs){setupTimeline.rs=1;window.addEventListener('resize',function(){var s2=root&&root.querySelector('.mn-tl-scroll');if(s2)s2.dispatchEvent(new Event('scroll'));});}
}
function onChange(e){
  var t=e.target;
  if(t&&t.getAttribute('data-act')==='filter'){st.onlyUnlocked=!!t.checked;render(false);var cb=root.querySelector('[data-act="filter"]');if(cb)cb.focus();}
}

// == branchement au moteur ==
function hook(){
  var g=G();
  if(!g)return false;
  applySettings();
  if(!g.onEnd||!g.onEnd.__menus){
    var prev=g.onEnd;
    var fn=function(r){
      try{recordEnd(r);}catch(e){console.error('[menus] onEnd',e);}
      if(typeof prev==='function')return prev.apply(this,arguments);
    };
    fn.__menus=true;
    g.onEnd=fn;
  }
  if(typeof g.menu==='function'&&!g.menu.__menus){
    var om=g.menu;
    var wm=function(){
      var res=om.apply(this,arguments);
      if(!isShown())show('title');
      return res;
    };
    wm.__menus=true;
    g.menu=wm;
  }
  return true;
}

window.MENUS={
  title:GAME_TITLE,
  show:show,
  hide:hide,
  isShown:isShown,
  isUnlocked:isUnlocked,
  progress:function(){P=loadProg();return JSON.parse(JSON.stringify(P));},
  next:nextBattle,
  settings:function(){return JSON.parse(JSON.stringify(S));},
  record:recordEnd
};

function boot(){
  hook();
  var q=String(location.search||'');
  // ?battle=<id> : le moteur lance directement une bataille, le menu reste caché
  if(window.MENUS_AUTOSHOW===false||/[?&](nomenu|battle=)/.test(q))return;
  show('title');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
else boot();
// si GAME arrive après coup (chargement asynchrone du moteur), on se branche dès qu'il existe
if(!G()){
  var tries=0,iv=setInterval(function(){if(hook()||++tries>100)clearInterval(iv);},100);
}
})();
