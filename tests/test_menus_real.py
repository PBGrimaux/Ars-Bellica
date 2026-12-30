# Test des menus dans la vraie page du jeu. Usage : python3 tests/test_menus_real.py
import asyncio
from playwright.async_api import async_playwright
SH='/home/claude/r/tests/shots/'
fails=[]
def check(c,msg):
  print(('OK   ' if c else 'FAIL ')+msg)
  if not c:fails.append(msg)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':1440,'height':900})
    errs=[];pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)));pg.on('console',lambda m:errs.append('C '+m.text) if m.type=='error' and '404' not in m.text else None)
    async def route(r):
      u=r.request.url
      if 'three.min.js' in u: await r.fulfill(path='/home/claude/npmtmp/node_modules/three/build/three.min.js')
      elif 'GLTFLoader' in u: await r.fulfill(path='/home/claude/blender/GLTFLoader.js')
      elif 'fonts.g' in u: await r.fulfill(body='')
      else: await r.continue_()
    await pg.route('**/*',route)
    await pg.goto('http://localhost:8773/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(1500)
    ev=pg.evaluate
    check(await ev("!!window.GAME&&!!window.MENUS"),'GAME et MENUS présents')
    check(await ev("!document.getElementById('menu').hidden&&!!document.querySelector('.mn-logo')"),'menu affiché au chargement')
    await pg.screenshot(path=SH+'menu_real_title.png')
    await pg.click('[data-act=new]');await pg.click('.mn-civ[data-id=rome]');await pg.wait_for_timeout(300)
    await pg.screenshot(path=SH+'menu_real_campaign.png')
    first=await ev("document.querySelector('.mn-node.mn-sel').dataset.id")
    tabs=await ev("document.querySelectorAll('[role=tab]').length")
    check(tabs==2,f'Rome : {tabs} onglets de phase')
    for W,H in [(1440,900),(1024,768),(1920,1080)]:
      await pg.set_viewport_size({'width':W,'height':H});await pg.wait_for_timeout(250)
      await pg.screenshot(path=SH+f'menu_real_campaign_{W}.png')
      await pg.click('[role=tab][data-id=empire]');await pg.wait_for_timeout(250)
      await pg.screenshot(path=SH+f'menu_real_empire_{W}.png')
      await pg.click('[role=tab][data-id=republique]')
    await pg.set_viewport_size({'width':1440,'height':900})
    await pg.click('.mn-launch');await pg.wait_for_timeout(2500)
    check(await ev("document.getElementById('menu').hidden"),'menu caché après « Lancer la bataille »')
    ph=await ev("document.getElementById('phase').textContent");bt=await ev("GAME.battle")
    check(bt==first and ph in ('Introduction','Briefing'),f'bataille lancée : {bt}, phase {ph}')
    await pg.screenshot(path=SH+'menu_real_launched.png')
    await ev(f"GAME.onEnd({{battle:'{first}',result:'win',tier:'Victoire',score:800,maxScore:1150,losses:0.1}})")
    nxt=await ev(f"MENUS.next('{first}')")
    check(nxt and await ev(f"MENUS.isUnlocked('{nxt}')"),f'onEnd chaîné débloque la suite ({nxt})')
    await ev("GAME.menu()");await pg.wait_for_timeout(400)
    check(await ev("!document.getElementById('menu').hidden&&!!document.querySelector('[data-act=continue]')"),'GAME.menu() : retour au menu avec Continuer')
    # options : intro désactivée puis lancement direct au briefing
    await ev("MENUS.show('options')");await pg.click('[data-act=toggle][data-key=intro]')
    check(await ev("GAME.settings.intro===false"),'option intro écrite dans GAME.settings')
    await pg.click('[data-act=back]');await pg.click('[data-act=continue]');await pg.wait_for_timeout(1500)
    ph=await ev("document.getElementById('phase').textContent");bt=await ev("GAME.battle")
    check(bt==nxt and ph=='Briefing',f'Continuer lance {nxt} au briefing ({bt}, {ph})')
    # bataille libre : toutes les batailles présentes se lancent
    ids=await ev("Object.keys(GAME.data.battles)")
    for i in ids:
      await ev("GAME.menu()");await pg.wait_for_timeout(150)
      await ev("MENUS.show('free')");await pg.click(f'.mn-fb[data-id={i}]');await pg.click('.mn-modal .mn-launch');await pg.wait_for_timeout(700)
      hid=await ev("document.getElementById('menu').hidden");bt=await ev("GAME.battle")
      check(hid and bt==i,f'bataille libre {i} : lancée={hid and bt==i}')
    # ?battle=
    await pg.goto('http://localhost:8773/index.html?battle=marathon');await pg.wait_for_timeout(1500)
    check(await ev("!document.getElementById('menu')||document.getElementById('menu').hidden") and await ev("GAME.battle")=='marathon','?battle= ne montre pas le menu')
    check(not errs,f'console propre {errs[:5]}')
    await b.close()
  print('ÉCHECS :',len(fails))
asyncio.run(main())
