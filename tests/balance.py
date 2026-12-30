#!/usr/bin/env python3
"""Banc d'équilibrage : joue chaque bataille avec plusieurs politiques simples et plusieurs graines.

Usage : python3 tests/balance.py [id ...] [--pol naive,historique,defensive] [--seeds 1,2,3] [--json fichier] [--trace]
(--trace : chronologie des déroutes et retraites de chaque partie)
Prérequis : le dossier du jeu servi sur http://localhost:8772 (python3 -m http.server 8772).

Politiques du joueur (toujours l'armée historique de la bataille) :
  naive      formation suggérée, signal « Avancer » dès le début (comme tests/autoplay.py) ;
  historique formations.historique si elle existe (sinon suggérée), on attend 60 s, signal « Avancer »,
             puis l'infanterie de front marche sur l'ennemi le plus proche et la cavalerie est lancée
             sur l'aile ennemie la plus proche de son côté ;
  defensive  formation suggérée, aucun ordre : les unités tiennent et ne ripostent qu'au contact.
  repli, repli2, repli3, percee, cible, zone : politiques pour les missions (sortie après pertes, percée vers la sortie,
             frappe d'un type ennemi visé, défense d'une zone) ; les missions acquises terminent la partie (sauf historique et defensive).
  sortie     (batailles avec un objectif escape) formation suggérée, après 30 s toutes les unités marchent vers la sortie la plus proche.
Résultats possibles : win, mission (missions accomplies), lose, time.
Math.random est remplacé par un générateur à graine (mulberry32) réinitialisé avant chaque partie.
Graine 1 : placement exact et attente de 60 s ; graines suivantes : chaque unité décalée de 15 au plus
et attente tirée entre 45 et 75 s, pour varier les parties.
Aucune capture : toute la partie tourne dans un seul appel synchrone (pas de rendu entre les pas).
Mesures : issue, durée, pertes (morts) des deux camps, force restante, unités ennemies brisées,
ailes ennemies qui ont combattu (premier contact) et ailes jamais engagées.
"""
import asyncio, json, os, sys, time
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
BASE = os.environ.get('GAME_URL', 'http://localhost:8772/index.html')

SEED_JS = """(()=>{let s=1;const r=()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
Math.random=r;window.__seed=v=>{s=(v*2654435761)|0;};})();"""

RUN_JS = r"""async ([bid,pol,seed])=>{
const C=window.__cyno,$=id=>document.getElementById(id);
window.__seed(seed);
if(C.battle!==bid||C.S.phase==='menu'||C.S.phase==='intro'||C.S.phase==='brief'){
  GAME.settings.intro=false;GAME.settings.view3d=false;if(!GAME.launch(bid))return{err:'launch'};
  $('goRecruit').click();$('hist').click();}
window.__seed(seed);
C.toDeploy();if(C.S.phase!=='deploy')return{err:'deploy: '+$('rmsg').textContent};
const BT=C.BT,S=C.S;let fk=C.suggestKey();
if(pol==='historique'&&BT.formations&&BT.formations.historique)fk='historique';
C.applyFormation(fk);for(const u of S.units)if(u.side==='R'){u.stance=u.t.general?'tenir':'engager';
 if(seed>1){u.x+=(Math.random()-0.5)*30;u.y=Math.max(C.BT.deploy?C.BT.deploy.y0+10:650,u.y+(Math.random()-0.5)*30);}}
const WAIT=seed>1?45+Math.random()*30:60;
$('goBattle').click();if(S.phase!=='battle')return{err:'battle'};
S.speed=0;
const LEN=BT.duration||600;const W=1600,alive=u=>u.mode!=='dead'&&u.mode!=='fled'&&!u.hidden;
const isBack=u=>!!(u.corps&&u.corps.leg&&!u.detached&&u.line!==u.corps.front);
const sig=k=>{const b=document.querySelector('#sigs [data-g='+k+']');if(b)b.click();};
const M=()=>S.units.filter(u=>u.side==='M');
const wingFirst={},wingMen={};for(const u of M()){wingMen[u.wing]=(wingMen[u.wing]||0)+u.max;}
const centroid=w=>{const L=M().filter(u=>u.wing===w&&alive(u)&&u.mode==='ok'&&!u.t.general);if(!L.length)return null;return{x:L.reduce((s,u)=>s+u.x,0)/L.length,y:L.reduce((s,u)=>s+u.y,0)/L.length,n:L.length};};
const known=()=>M().filter(u=>alive(u)&&u.mode==='ok'&&!u.t.general&&(u.vis||u.seen));
const nearest=(u,L)=>{let b=null,bd=1e9;for(const e of L){const d=Math.hypot(e.x-u.x,e.y-u.y);if(d<bd){bd=d;b=e;}}return b;};
function polTick(){const t=S.t;
 if(pol==='naive'){if(!S._go){S._go=1;sig('avancer');}return;}
 if(pol==='defensive')return;
 if(pol==='sortie'){if(t<30||S._ex)return;S._ex=1;for(const u of S.units){if(u.side!=='R'||!alive(u)||u.mode!=='ok')continue;const q=C.nearExit(u);if(q){u.order={k:'move',x:q.x,y:q.y};u.stance='tenir';}}return;}
 if(pol==='repli'||pol==='repli2'){const fr=(S.units.filter(u=>u.side==='R'&&(u.mode==='ok'||u.mode==='withdraw')).reduce((a,u)=>a+u.men,0)+(S.saved||0))/S.init.R;
  const lim=pol==='repli'?0.6:0.75;
  if(!S._ex&&(fr<lim||t>=LEN*0.7)){S._ex=1;}
  if(S._ex){if(((t*10)|0)%30)return;for(const u of S.units){if(u.side!=='R'||!alive(u)||u.mode!=='ok')continue;const q=C.nearExit(u);if(q){u.order={k:'move',x:q.x,y:q.y};u.stance='tenir';}}return;}}
 if(pol==='percee'){if(t<5||((t*10)|0)%30)return;for(const u of S.units){if(u.side!=='R'||!alive(u)||u.mode!=='ok'||u.contacts.length)continue;const q=C.nearExit(u);if(q){u.order={k:'move',x:q.x,y:q.y};u.stance='engager';}}return;}
 if(pol==='repli3'){const fr=(S.units.filter(u=>u.side==='R'&&(u.mode==='ok'||u.mode==='withdraw')).reduce((a,u)=>a+u.men,0)+(S.saved||0))/S.init.R;
  const io=(BT.objectives||[]).find(o=>o.k==='inflict'&&o.mission),need=io?io.frac+0.02:0;
  const out=S.units.filter(u=>u.side==='M').reduce((a,u)=>a+(u.max-(['dead','rout','fled'].includes(u.mode)?0:Math.max(0,u.men))),0)/S.init.M;
  if(!S._ex&&((out>=need&&t>40)||fr<0.42)){S._ex=1;}
  if(S._ex){if(((t*10)|0)%30)return;for(const u of S.units){if(u.side!=='R'||!alive(u)||u.mode!=='ok')continue;const q=C.nearExit(u);if(q){u.order={k:'move',x:q.x,y:q.y};u.stance='tenir';}}return;}}
 if(pol==='cible'&&t>=WAIT&&((t*10)|0)%30===0){const bo=(BT.objectives||[]).find(o=>o.k==='breakType'&&o.mission&&o.type);const tg=bo&&M().find(e=>e.type===bo.type&&alive(e)&&(e.mode==='ok'||e.mode==='withdraw'));
  if(tg){const C2=S.units.filter(u=>u.side==='R'&&alive(u)&&u.mode==='ok'&&!u.t.general&&(u.t.cav||u.t.chariot)).sort((a,b)=>Math.hypot(a.x-tg.x,a.y-tg.y)-Math.hypot(b.x-tg.x,b.y-tg.y)).slice(0,3);for(const u of C2){u.order={k:'attack',tgt:tg};u.stance='engager';u._cb=1;}}}
 if(pol==='cible'){if(t<WAIT)return;}
 if(pol==='zone'&&t>=WAIT&&((t*10)|0)%30===0){const ho=(BT.objectives||[]).find(o=>o.k==='hold'&&o.mission);if(ho){const inZ=M().filter(e=>alive(e)&&e.mode==='ok'&&Math.hypot(e.x-ho.x,e.y-ho.y)<(ho.r||120)+150);
  for(const u of S.units){if(u.side!=='R'||!alive(u)||u.mode!=='ok'||u.t.general||u.contacts.length||u.t.skirm||(u.t.rng&&u.t.rng.r>=60))continue;if(u.x<1000&&!u.t.cav)continue;const e=nearest(u,inZ);if(e){u.order={k:'attack',tgt:e};u.stance='engager';u._cb=1;}else if(!u.contacts.length){u.order={k:'move',x:ho.x,y:ho.y};u.stance='engager';u._cb=1;}}}}
 // historique
 if(t<WAIT)return;
 if(!S._go){S._go=1;sig('avancer');}
 if(((t*10)|0)%30)return;            // toutes les 3 s
 const K=known();
 for(const u of S.units){if(u.side!=='R'||!alive(u)||u.mode!=='ok'||u.t.general||u.contacts.length||isBack(u))continue;
  if(u.order&&(u.order.k==='attack'||u.order.k==='line'||u.order.charge))continue;if(u._cb&&u.order)continue;
  if(u.t.cav){ // aile ennemie la plus proche, de son côté
    let best=null,bd=1e9;for(const w in wingMen){const c=centroid(w);if(!c)continue;const side=(u.x<W/2)===(c.x<W/2)?0:400,d=Math.hypot(c.x-u.x,c.y-u.y)+side;if(d<bd){bd=d;best=c;}}
    if(best){const L=K.filter(e=>Math.hypot(e.x-best.x,e.y-best.y)<500),e=nearest(u,L);
      if(e&&e.vis)u.order={k:'attack',tgt:e};else u.order={k:'move',x:best.x,y:best.y,charge:true,face:-Math.PI/2};u.stance='engager';}
    continue;}
  if(u.t.skirm||(u.t.rng&&u.t.rng.r>=60))continue;   // tireurs : comportement automatique
  const e=nearest(u,K);
  if(e&&e.vis&&Math.hypot(e.x-u.x,e.y-u.y)<700){u.order={k:'attack',tgt:e};u.stance='engager';}
  else if(!u.order){u.order={k:'move',x:e?e.x:u.x,y:e?e.y:Math.max(60,u.y-200),charge:true};u.stance='engager';}}
}
let n=0;const ev=[];
const OBJL=(BT.objectives||[]).filter(o=>o&&o.k);S._mx=0;
const latch=()=>{const out=S.units.filter(u=>u.side==='M').reduce((a,u)=>a+(u.max-(['dead','rout','fled'].includes(u.mode)?0:Math.max(0,u.men))),0)/S.init.M;S._mx=Math.max(S._mx,out);OBJL.forEach((o,i)=>{if(o.k==='inflict'&&out>=(o.frac??0.4))S.ev['in'+i]=1;});};
while(!S.over&&n<LEN*10+50){if(n%10===0&&!S.over&&!S.ending&&C.MISS&&C.missionsMet()&&pol!=='historique'&&pol!=='defensive')C.finishMission();if(S.over)break;polTick();C.tick(0.1);n++;if(n%3===0&&!S.over)latch();
 if(n%5===0)for(const u of S.units){if(u.side==='M'&&u.contacts&&u.contacts.length&&wingFirst[u.wing]==null)wingFirst[u.wing]=Math.round(S.t);
  if(u._lm!==u.mode){if(u._lm!==undefined&&u.mode!=='ok')ev.push([Math.round(S.t),u.side,u.type,u.wing||'',u.mode,Math.round(100*u.men/u.max)]);u._lm=u.mode;}}}
const side=s=>S.units.filter(u=>u.side===s),lost=s=>side(s).reduce((a,u)=>a+(u.max-Math.max(0,u.mode==='dead'?0:u.men)),0);
const str=s=>side(s).filter(u=>u.mode==='ok'||u.mode==='withdraw').reduce((a,u)=>a+u.men,0);
const broken=side('M').filter(u=>u.mode!=='ok'&&u.mode!=='withdraw').length,wd=side('M').filter(u=>u.mode==='withdraw').length;
const never=Object.keys(wingMen).filter(w=>wingFirst[w]==null);
return{result:S.result,t:Math.round(S.t),lr:+(lost('R')/S.init.R).toFixed(3),le:+(lost('M')/S.init.M).toFixed(3),
 sr:+(str('R')/S.init.R).toFixed(3),sm:+(str('M')/S.init.M).toFixed(3),broken,withdraw:wd,nE:side('M').length,
 wings:wingFirst,never,neverMen:+(never.reduce((a,w)=>a+wingMen[w],0)/S.init.M).toFixed(3),eb:(BT.victory||{}).enemyBreak,ev,saved:+((S.saved||0)/S.init.R).toFixed(3),mx:+S._mx.toFixed(2),out:+(S.units.filter(u=>u.side==='M').reduce((a,u)=>a+(u.max-(['dead','rout','fled'].includes(u.mode)?0:Math.max(0,u.men))),0)/S.init.M).toFixed(2),obj:[...document.querySelectorAll('#endObj .dot')].map(d=>({'rgb(124, 194, 106)':'+','rgb(224, 90, 72)':'x','rgb(217, 171, 50)':'?'})[d.style.background]||d.style.background).join('')};}"""

async def route(r):
    u = r.request.url
    if 'three.min.js' in u: await r.fulfill(path='/home/claude/npmtmp/node_modules/three/build/three.min.js')
    elif 'GLTFLoader' in u: await r.fulfill(path='/home/claude/blender/GLTFLoader.js')
    elif 'fonts.g' in u or '.glb' in u: await r.fulfill(body='')
    else: await r.continue_()

TRACE = '--trace' in sys.argv

def fmt(t):
    return '%d:%02d' % (t // 60, t % 60) if t is not None else '?'

async def run_battle(browser, bid, pols, seeds):
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 800})
    await ctx.add_init_script(SEED_JS)
    pg = await ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.route('**/*', route)
    await pg.goto(BASE)
    await pg.wait_for_function("()=>window.__cyno&&window.GAME", timeout=20000)
    await pg.wait_for_timeout(300)
    out = []
    for pol in pols:
        for sd in seeds:
            r = await pg.evaluate(RUN_JS, [bid, pol, sd])
            r.update(id=bid, pol=pol, seed=sd)
            evs = r.pop('ev', [])
            if TRACE: print('  ' + '\n  '.join('%s %s %-22s %-10s %s %d%%' % (fmt(e[0]), e[1], e[2], e[3], e[4], e[5]) for e in evs))
            if errs: r['pageErrors'] = errs[:3]; errs.clear()
            out.append(r)
            print(json.dumps(r, ensure_ascii=False), flush=True)
    await ctx.close()
    return out

def summary(res):
    by = {}
    for r in res: by.setdefault(r['id'], {}).setdefault(r['pol'], []).append(r)
    lines = ['%-14s %-11s %s' % ('bataille', 'politique', 'issues (durée, pertes J/E, ailes jamais engagées)')]
    for bid, P in by.items():
        for pol, L in P.items():
            s = ' | '.join('%s %s %d/%d%% s%d %s%s' % ((x.get('result') or x.get('err') or '?')[:4], fmt(x.get('t')), round(100 * (x.get('lr') or 0)), round(100 * (x.get('le') or 0)), round(100*(x.get('saved') or 0)), x.get('obj','')+' o%d/%d'%(round(100*(x.get('out') or 0)),round(100*(x.get('mx') or 0))),
                                                 (' sans:' + ','.join(x['never'])) if x.get('never') else '') for x in L)
            lines.append('%-14s %-11s %s' % (bid, pol, s))
    return '\n'.join(lines)

async def main():
    a = sys.argv[1:]; pols = ['naive', 'historique', 'defensive']; seeds = [1, 2, 3]; jf = None; ids = []
    i = 0
    while i < len(a):
        if a[i] == '--pol': pols = a[i + 1].split(','); i += 2
        elif a[i] == '--seeds': seeds = [int(x) for x in a[i + 1].split(',')]; i += 2
        elif a[i] == '--trace': i += 1
        elif a[i] == '--json': jf = a[i + 1]; i += 2
        else: ids.append(a[i]); i += 1
    ids = ids or sorted(f[:-3] for f in os.listdir(os.path.join(HERE, '..', 'data', 'battles')) if f.endswith('.js'))
    res = []; t0 = time.time()
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for bid in ids:
            res += await run_battle(b, bid, pols, seeds)
        await b.close()
    print(summary(res))
    print('durée totale %.0f s' % (time.time() - t0))
    if jf:
        with open(jf, 'w') as f: json.dump(res, f, ensure_ascii=False, indent=0)

asyncio.run(main())
