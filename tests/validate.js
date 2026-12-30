// Vérifie les fichiers de données. Usage : node tests/validate.js [id_bataille ...]
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..');const ctx=vm.createContext({console});vm.runInContext('var window=this;',ctx);
const load=f=>{if(fs.existsSync(f))vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});};
for(const f of['troops_base.js','troops_new.js','civs.js','geo.js'])load(path.join(root,'data',f));
const bdir=path.join(root,'data','battles');for(const f of fs.readdirSync(bdir).filter(f=>f.endsWith('.js')).sort())load(path.join(bdir,f));
for(const f of fs.readdirSync(path.join(root,'data')).filter(f=>/^troops_extra_.*\.js$/.test(f)))load(path.join(root,'data',f));
const G=vm.runInContext('window.GAMEDATA',ctx);let err=[],warn=[];
if(!G){console.log('GAMEDATA absent');process.exit(1);}
const T=G.troops||{},B=G.battles||{},FIG=['velites','hastati','principes','triarii','socii','equites','elephants','phalanx','peltasts','thraces','thessal','genR','genM'];
const E=(w,m)=>err.push(w+' : '+m),Wn=(w,m)=>warn.push(w+' : '+m);
const badDash=s=>/[\u2014\u2013]|--/.test(s);
function texts(o,where){if(typeof o==='string'){if(badDash(o))E(where,'tiret interdit dans « '+o.slice(0,60)+' »');return;}if(Array.isArray(o))o.forEach((x,i)=>texts(x,where));else if(o&&typeof o==='object')for(const k in o)if(k!=='mj')texts(o[k],where);}
for(const[k,t]of Object.entries(T)){const w='troupe '+k;for(const f of['n','l','men','w','d','sp','atk','def','mor','col'])if(t[f]===undefined)E(w,'champ '+f+' manquant');
 if(!t.general&&t.cost===undefined&&!['genR','genM'].includes(k))Wn(w,'pas de coût');if(t.fig&&!FIG.includes(t.fig))E(w,'fig inconnue '+t.fig);
 if(!t.general&&!t.portrait&&!t.fig&&!FIG.includes(k))Wn(w,'ni fig ni portrait');if(!t.desc&&!t.general)Wn(w,'pas de desc');texts({n:t.n,desc:t.desc},w);}
const ang=a=>a===undefined||typeof a==='number'||['N','S','E','W'].includes(a);
const inMap=(x,y,w,m)=>{if(!(x>=-200&&x<=1800&&y>=-200&&y<=1200))E(w,m+' hors carte ('+x+','+y+')');};
const only=process.argv.slice(2);
for(const[id,b]of Object.entries(B)){if(only.length&&!only.includes(id))continue;const w='bataille '+id;
 for(const f of['id','civ','name','date','sides','general','enemyGeneral','recruit','hist','map','enemy','wings','objectives','brief','intro','after','histOutcome'])if(b[f]===undefined)E(w,'champ '+f+' manquant');
 if(b.id!==id)E(w,'id différent de la clé');const has=k=>T[k]?true:(E(w,'troupe inconnue '+k),false);
 has(b.general);has(b.enemyGeneral);(b.recruit||[]).forEach(has);(b.hist||[]).forEach(h=>{has(h[0]);if(!['recrue','regulier','veteran','elite'].includes(h[1]))E(w,'expérience '+h[1]);});
 const EXPC={recrue:0.8,regulier:1,veteran:1.4,elite:1.9};let cost=0,nu=0;for(const[k,e,n]of b.hist||[]){if(!T[k])continue;const t=T[k];const ex=typeof t.fixed==='string'&&EXPC[t.fixed]?t.fixed:e;cost+=Math.round((t.cost||0)*(EXPC[ex]||1)/10)*10*n;nu+=n;if(!(b.recruit||[]).includes(k))E(w,'armée historique : '+k+' pas dans recruit');if(t.max&&n>t.max)Wn(w,k+' : '+n+' > max '+t.max);}
 if(cost>(b.budget||13000)*1.001)E(w,'armée historique trop chère : '+Math.round(cost)+' > '+(b.budget||13000));if(nu>(b.maxUnits||20))E(w,'trop d\'unités historiques '+nu);
 const wings=Object.keys(b.wings||{});(b.enemy||[]).forEach((u,i)=>{has(u.type);inMap(u.x,u.y,w,'ennemi '+i);if(!wings.includes(u.wing))E(w,'aile inconnue '+u.wing);if(!ang(u.a))E(w,'angle '+u.a);});
 if(!(b.enemy||[]).some(u=>u.type===b.enemyGeneral))E(w,'le général ennemi n\'est pas dans enemy');
 const ne=(b.enemy||[]).length;if(ne<6||ne>20)Wn(w,ne+' unités ennemies');
 for(const[wn,wd]of Object.entries(b.wings||{})){if(wd.from)inMap(wd.from[0],wd.from[1],w,'aile '+wn);if(wd.behavior&&!['attack','hold','defend'].includes(wd.behavior))E(w,'behavior '+wd.behavior);}
 if(b.generalWing&&!wings.includes(b.generalWing))E(w,'generalWing inconnue');
 const OK=['win','losses','fast','breakType','killGeneral','general','hold','survive','escape','inflict'];(b.objectives||[]).forEach(o=>{if(!OK.includes(o.k))E(w,'objectif '+o.k);if(!o.n||!o.p)E(w,'objectif sans n ou p');if(o.k==='breakType'&&!o.flag&&!o.type)E(w,'breakType sans flag/type');if(o.type)has(o.type);if(o.k==='escape'&&!o.edge&&!(o.x!=null&&o.y!=null))E(w,'escape sans edge ni x,y');if(o.k==='survive'&&!(o.time>0))E(w,'survive sans time');});
 const m=b.map||{};for(const f of['hills','rough','forest','marsh'])(m[f]||[]).forEach(q=>inMap(q[0],q[1],w,f));if(m.palette&&!['thessalie','plaine','aride','nord','cote'].includes(m.palette))E(w,'palette '+m.palette);
 const d=b.deploy||{x0:60,y0:640,x1:1540,y1:980};(b.enemy||[]).forEach((u,i)=>{if(u.x>=d.x0&&u.x<=d.x1&&u.y>=d.y0&&u.y<=d.y1&&!(b.wings[u.wing]||{}).arriveAt)Wn(w,'ennemi '+i+' dans la zone de déploiement');});
 for(const[fk,f]of Object.entries(b.formations||{}))for(const k in f.s||{}){has(k);(f.s[k]||[]).forEach(p=>inMap(p[0],p[1],w,'formation '+fk));}
 const br=b.brief||{};for(const f of['title','lead','before','enemyCards','intel'])if(!br[f])E(w,'brief.'+f+' manquant');(br.enemyCards||[]).forEach(c=>has(c.k));
 const it=b.intro||{};if(!it.map||!it.map.from||!it.map.to)E(w,'intro.map incomplète');if(!it.scenes||it.scenes.length<3)E(w,'intro : 3 scènes minimum');
 (it.scenes||[]).forEach((s,i)=>{if(!s.d||!s.txt||!s.cam)E(w,'scène '+i+' incomplète');(s.units||[]).forEach(u=>{has(u.type);inMap(u.x,u.y,w,'intro scène '+i);});(s.arrows||[]).forEach(a=>a.pts.forEach(p=>inMap(p[0],p[1],w,'flèche scène '+i)));});
 const af=b.after||{};for(const r of['win','lose','draw']){if(!af[r]||!af[r].tl||!af[r].t)E(w,'after.'+r+' manquant');}
 if(af.win&&b.histOutcome==='win'&&!af.win.hist)Wn(w,'issue réelle win mais after.win.hist faux');if(af.lose&&b.histOutcome==='lose'&&!af.lose.hist)Wn(w,'issue réelle lose mais after.lose.hist faux');
 texts({b:b.brief,i:b.intro&&b.intro.scenes&&b.intro.scenes.map(s=>s.txt),m:b.intro&&b.intro.map&&b.intro.map.txt,a:b.after,o:b.objectives,t:b.tips,n:b.name,s:b.subtitle,r:b.recruitNote,f:b.formations},w);}
for(const c of G.civs||[])for(const id of c.campaign||[])if(!B[id])Wn('civ '+c.id,'bataille absente '+id);
console.log('Troupes : '+Object.keys(T).length+', batailles : '+Object.keys(B).length+', civilisations : '+(G.civs||[]).length);
warn.forEach(x=>console.log('ATTENTION '+x));err.forEach(x=>console.log('ERREUR '+x));console.log(err.length?err.length+' erreur(s)':'OK, aucune erreur');process.exit(err.length?1:0);
