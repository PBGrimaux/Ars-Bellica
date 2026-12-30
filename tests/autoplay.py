#!/usr/bin/env python3
"""Joue chaque bataille de bout en bout dans Chromium sans écran.

Usage : python3 tests/autoplay.py [id ...]      (par défaut : toutes les batailles de data/battles)
Prérequis : le dossier du jeu servi sur http://localhost:8772 (python3 -m http.server 8772).
Pour chaque bataille : ?battle=<id>, capture du milieu de l'intro 3D, briefing, armée historique,
formation suggérée, lancement, signal « Avancer », simulation par __cyno.tick(0.1) jusqu'à la fin.
Résultats possibles : win, mission (missions accomplies), lose, time.
Captures dans tests/shots/<id>_{intro3d,brief,deploy,battle,battle3d,end}.png, résumé JSON sur la sortie.
"""
import asyncio, json, os, sys, time
from playwright.async_api import async_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
SH = os.path.join(HERE, 'shots')
BASE = os.environ.get('GAME_URL', 'http://localhost:8772/index.html')
os.makedirs(SH, exist_ok=True)

async def route(r):
    u = r.request.url
    if 'three.min.js' in u: await r.fulfill(path='/home/claude/npmtmp/node_modules/three/build/three.min.js')
    elif 'GLTFLoader' in u: await r.fulfill(path='/home/claude/blender/GLTFLoader.js')
    elif 'fonts.g' in u: await r.fulfill(body='')
    else: await r.continue_()

async def play(browser, bid):
    out = {'id': bid, 'result': None, 'time': None, 'losses': None, 'enemyLosses': None, 'errors': []}
    ctx = await browser.new_context(viewport={'width': 1440, 'height': 900})
    pg = await ctx.new_page()
    errs = out['errors']
    pg.on('pageerror', lambda e: errs.append('PAGE ' + str(e)))
    pg.on('console', lambda m: errs.append('CONSOLE ' + m.text) if m.type == 'error' and '404' not in m.text else None)
    await pg.route('**/*', route)
    shot = lambda n: pg.screenshot(path=os.path.join(SH, '%s_%s.png' % (bid, n)))
    ev = pg.evaluate
    t0 = time.time()
    try:
        await pg.goto(BASE + '?battle=' + bid)
        await pg.wait_for_timeout(2500)
        ok = await ev("(id)=>!!window.__cyno&&window.__cyno.battle===id&&window.__cyno.S.phase==='intro'", bid)
        if not ok:
            msg = await ev("()=>{const m=document.getElementById('bmsg');return m&&!m.hidden?m.textContent:'phase '+(window.__cyno&&window.__cyno.S.phase)}")
            errs.append('CHARGEMENT ' + str(msg)); return out
        md, ln = await ev("()=>window.__cyno.introLen()")
        await ev("(t)=>window.__cyno.setIntro(t)", md + ln / 2); await pg.wait_for_timeout(1500); await shot('intro3d')
        await ev("()=>document.getElementById('skipIntro').click()"); await pg.wait_for_timeout(500); await shot('brief')
        await ev("()=>{document.getElementById('goRecruit').click();document.getElementById('hist').click();document.getElementById('goDeploy').click();}")
        await pg.wait_for_timeout(500)
        if await ev("()=>window.__cyno.S.phase") != 'deploy':
            errs.append('DEPLOIEMENT impossible : ' + await ev("()=>document.getElementById('rmsg').textContent")); return out
        await ev("()=>document.getElementById('suggest').click()"); await pg.wait_for_timeout(600); await shot('deploy')
        await ev("()=>document.getElementById('goBattle').click()"); await pg.wait_for_timeout(200)
        await ev("()=>{window.__cyno.tick(0.1);const b=document.querySelector('#sigs [data-g=avancer]');if(b)b.click();}")
        dur = await ev("()=>(window.__cyno.BT.duration||600)")
        await ev("()=>{for(let i=0;i<1200&&!window.__cyno.S.over;i++)window.__cyno.tick(0.1)}")
        await pg.wait_for_timeout(500); await shot('battle')
        if await ev("()=>!window.__cyno.S.over&&!document.getElementById('v3Btn').disabled"):
            await ev("()=>document.getElementById('v3Btn').click()"); await pg.wait_for_timeout(1500); await shot('battle3d')
            await ev("()=>document.getElementById('v3Btn').click()"); await pg.wait_for_timeout(300)
        for _ in range(40):
            if await ev("()=>{for(let i=0;i<300&&!window.__cyno.S.over;i++)window.__cyno.tick(0.1);return window.__cyno.S.over}"): break
        await pg.wait_for_timeout(1500); await shot('end')
        r = await ev("""()=>{const S=window.__cyno.S,l=s=>S.units.filter(u=>u.side===s).reduce((a,u)=>a+(u.max-Math.max(0,u.mode==='dead'?0:u.men)),0);
          return {over:S.over,result:S.result,t:Math.round(S.t),lr:l('R')/S.init.R,le:l('M')/S.init.M,phase:S.phase,end:document.getElementById('end').classList.contains('show'),score:document.getElementById('score').textContent}}""")
        out.update(result=r['result'], time=r['t'], losses=round(r['lr'], 3), enemyLosses=round(r['le'], 3), score=r['score'])
        if not r['over']: errs.append('FIN non atteinte')
        if not r['end']: errs.append('ECRAN DE FIN absent (phase %s)' % r['phase'])
    except Exception as e:
        errs.append('EXCEPTION ' + str(e)[:300])
    finally:
        out['seconds'] = round(time.time() - t0, 1)
        await ctx.close()
    return out

async def main():
    ids = sys.argv[1:] or sorted(f[:-3] for f in os.listdir(os.path.join(HERE, '..', 'data', 'battles')) if f.endswith('.js'))
    res = []
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        for bid in ids:
            r = await play(b, bid); res.append(r)
            print(json.dumps(r, ensure_ascii=False), flush=True)
        await b.close()
    bad = [r['id'] for r in res if r['errors']]
    print(json.dumps({'total': len(res), 'ok': len(res) - len(bad), 'echecs': bad}, ensure_ascii=False))
    sys.exit(1 if bad else 0)

asyncio.run(main())
