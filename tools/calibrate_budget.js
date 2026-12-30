// Fixe le budget de chaque bataille au prix exact de l'armée historique du joueur,
// arrondi à la centaine supérieure, avec la formule du moteur :
// coût = arrondi(coût de la troupe × multiplicateur d'expérience / 10) × 10.
// Usage : node tools/calibrate_budget.js [id ...]   (sans argument : toutes les batailles)
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=path.join(__dirname,'..'),ctx=vm.createContext({console});vm.runInContext('var window=this;',ctx);
const run=f=>vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});
for(const f of fs.readdirSync(path.join(root,'data')).filter(f=>/^troops_.*\.js$/.test(f)).sort((a,b)=>a.includes('base')?-1:b.includes('base')?1:a.localeCompare(b)))run(path.join(root,'data',f));
const EXP={recrue:0.8,regulier:1,veteran:1.4,elite:1.9};
const T=vm.runInContext('window.GAMEDATA.troops',ctx),dir=path.join(root,'data','battles'),only=process.argv.slice(2);
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort()){
 const id=f.slice(0,-3);if(only.length&&!only.includes(id))continue;
 const src=fs.readFileSync(path.join(dir,f),'utf8');run(path.join(dir,f));
 const b=vm.runInContext('window.GAMEDATA.battles['+JSON.stringify(id)+']',ctx);if(!b){console.log(id,': introuvable');continue;}
 let c=0;for(const[k,e,n]of b.hist||[]){const t=T[k];if(!t){console.log(id,': troupe inconnue',k);continue;}const ex=typeof t.fixed==='string'&&EXP[t.fixed]?t.fixed:e;c+=Math.round((t.cost||0)*(EXP[ex]||1)/10)*10*n;}
 const nb=Math.ceil(c/100)*100,old=b.budget;
 let out;if(/\bbudget\s*:\s*\d+/.test(src))out=src.replace(/\bbudget\s*:\s*\d+/,'budget:'+nb);
 else out=src.replace(/(\bcurrency\s*:\s*'[^']*'\s*,)/,'$1 budget:'+nb+',');
 if(out===src&&old!==nb){console.log(id,': champ budget introuvable');continue;}
 fs.writeFileSync(path.join(dir,f),out);console.log(id.padEnd(22),'armée historique',String(c).padStart(6),' budget',String(old).padStart(6),'→',nb);}
