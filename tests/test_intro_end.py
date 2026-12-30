import os
SH=os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots')+'/'
import asyncio,json
from playwright.async_api import async_playwright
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
    await pg.goto('http://localhost:8772/index.html?battle=cynoscephales'); await pg.wait_for_timeout(2000)
    ev=pg.evaluate;out={}
    for T,name in [(10,'i_map'),(18,'i_s1'),(25,'i_s2'),(31,'i_s3'),(37,'i_s4'),(43,'i_end')]:
      await ev(f"()=>window.__cyno.setIntro({T})");await pg.wait_for_timeout(1200);await pg.screenshot(path=SH+''+name+'.png')
    out['dbg']=await ev("()=>window.__cyno.dbg()")
    await ev("()=>{document.getElementById('skipIntro').click()}");await pg.wait_for_timeout(500)
    await pg.screenshot(path=SH+'i_brief.png')
    await ev("()=>{document.getElementById('goRecruit').click();document.getElementById('hist').click();document.getElementById('goDeploy').click();document.getElementById('suggest').click();document.getElementById('goBattle').click();for(let i=0;i<300;i++)window.__cyno.tick(0.1)}")
    for k in ['win','lose','draw']:
      await ev(f"()=>window.__cyno.endBattle('{k}')");await pg.wait_for_timeout(1300);await pg.screenshot(path=SH+'e_'+k+'.png',full_page=False)
      if k=='win':
        await ev("()=>{document.getElementById('end').scrollTop=700}");await pg.wait_for_timeout(300);await pg.screenshot(path=SH+'e_win2.png')
        await ev("()=>{document.getElementById('end').scrollTop=5000}");await pg.wait_for_timeout(300);await pg.screenshot(path=SH+'e_win3.png')
    await ev("()=>document.getElementById('restartAll').click()");await pg.wait_for_timeout(800)
    out['after_restart_phase']=await ev("()=>window.__cyno.S? 'ok':'?'")
    out['intro_shown']=await ev("()=>document.getElementById('intro').classList.contains('show')")
    out['errs']=errs;print(json.dumps(out,indent=1));await b.close()
asyncio.run(main())
