import os
SH=os.path.join(os.path.dirname(os.path.abspath(__file__)),'shots')+'/'
import asyncio,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    pg=await b.new_page(viewport={'width':1440,'height':900})
    errs=[]
    pg.on('pageerror',lambda e: errs.append('PAGEERR: '+str(e)))
    pg.on('console',lambda m: errs.append('CONSOLE: '+m.text) if m.type=='error' and '404' not in m.text else None)
    async def route(r):
      u=r.request.url
      if 'three.min.js' in u: await r.fulfill(path='/home/claude/npmtmp/node_modules/three/build/three.min.js')
      elif 'GLTFLoader' in u: await r.fulfill(path='/home/claude/blender/GLTFLoader.js')
      elif 'fonts.g' in u: await r.fulfill(body='')
      else: await r.continue_()
    await pg.route('**/*',route)
    await pg.goto('http://localhost:8772/index.html?battle=cynoscephales'); await pg.wait_for_timeout(1200)
    ev=pg.evaluate
    await ev("()=>{document.getElementById('skipIntro').click()}"); await pg.wait_for_timeout(300)
    await ev("()=>{document.getElementById('goRecruit').click();document.getElementById('hist').click();document.getElementById('goDeploy').click()}"); await pg.wait_for_timeout(800)
    await pg.click('#suggest'); await pg.wait_for_timeout(400)
    async def scr(x,y):
      return await ev(f"()=>{{const r=document.getElementById('cv').getBoundingClientRect();return [r.left+{x}/1600*r.width, r.top+{y}/1000*r.height]}}")
    async def unitpos(q):
      return await ev("(q)=>{const u=window.__cyno.S.units.filter(u=>u.side==='R'&&u.type===q[0])[q[1]];const r=document.getElementById('cv').getBoundingClientRect();return [r.left+u.x/1600*r.width,r.top+u.y/1000*r.height,u.id]}",q)
    out={}
    # 1 deploy: click one velite, open cmd, Marcher, click point
    x,y,vid=await unitpos(['velites',1]); await pg.mouse.click(x,y); await pg.wait_for_timeout(300)
    out['cmd_visible']=await pg.is_visible('#cmd')
    await pg.click('#cmd [data-c=open]'); await pg.click('#cmd [data-c=go]')
    out['cursor']=await ev("()=>document.getElementById('cv').style.cursor.slice(0,20)")
    tx,ty=await scr(800,690); await pg.mouse.click(tx,ty); await pg.wait_for_timeout(300)
    out['deploy_march']=await ev("()=>window.__cyno.S.units.filter(u=>u.side==='R'&&u.march).map(u=>u.t.n)")
    await pg.screenshot(path=SH+'d1.png')
    # 2 box select hastati 0,1 and set formation colonne
    a=await unitpos(['hastati',0]); c=await unitpos(['hastati',1])
    await pg.mouse.move(a[0]-30,a[1]-30); await pg.mouse.down(); await pg.mouse.move(c[0]+30,c[1]+30,steps=6); await pg.mouse.up(); await pg.wait_for_timeout(300)
    out['box_sel']=await ev("()=>document.querySelector('#cmd .t').textContent")
    await pg.click('#cmd [data-c=open]'); await pg.click('#cmd [data-f=colonne]')
    out['forms']=await ev("()=>window.__cyno.S.units.filter(u=>u.side==='R'&&u.form==='colonne').map(u=>u.t.n)")
    # 3 launch battle
    await pg.click('#goBattle'); await pg.wait_for_timeout(300)
    out['aside_hidden']=await ev("()=>getComputedStyle(document.getElementById('side')).visibility")
    await ev("()=>{for(let i=0;i<20;i++)window.__cyno.tick(0.1)}")
    # select one principes (back line), Marcher
    x,y,pid=await unitpos(['principes',0]); await pg.mouse.click(x,y); await pg.wait_for_timeout(300)
    out['sel_principes']=await ev("()=>document.querySelector('#cmd .t').textContent")
    await pg.click('#cmd [data-c=open]'); await pg.click('#cmd [data-c=go]')
    tx,ty=await scr(300,760); await pg.mouse.click(tx,ty); await pg.wait_for_timeout(200)
    await ev("()=>{for(let i=0;i<40;i++)window.__cyno.tick(0.1)}")
    out['principes_order']=await ev("(id)=>{const S=window.__cyno.S;return S.units.filter(u=>u.side==='R'&&u.order&&u.order.k==='move'&&Math.abs(u.order.x-300)<5).map(u=>u.t.n+'#'+u.id)}",pid)
    out['toast']=await ev("()=>document.getElementById('toast').innerText")
    # 4 attack: select hastati 0 and attack nearest visible enemy
    await ev("()=>{for(let i=0;i<400;i++)window.__cyno.tick(0.1)}")
    x,y,hid=await unitpos(['hastati',0]); await pg.mouse.click(x,y); await pg.wait_for_timeout(300)
    await pg.click('#cmd [data-c=open]'); await pg.click('#cmd [data-c=atk]')
    epos=await ev("()=>{const S=window.__cyno.S,E=S.units.filter(u=>u.side==='M'&&u.vis&&u.mode!=='dead'&&u.mode!=='fled');const e=E[0];const r=document.getElementById('cv').getBoundingClientRect();return e?[r.left+e.x/1600*r.width,r.top+e.y/1000*r.height,e.t.n,e.contacts.length]:null}")
    out['enemy']=epos
    if epos:
      await pg.mouse.click(epos[0],epos[1]); await pg.wait_for_timeout(300)
      out['pop']=await ev("()=>document.getElementById('pop').hidden?null:document.getElementById('pop').innerText.slice(0,120)")
      out['flank_disabled']=await ev("()=>document.querySelector('#pop [data-a=flank]').disabled")
      await pg.screenshot(path=SH+'b_pop.png')
      await pg.click('#pop [data-a=front]')
      await ev("()=>{for(let i=0;i<40;i++)window.__cyno.tick(0.1)}")
      out['hastati_attack']=await ev("(id)=>{const u=window.__cyno.S.units.find(u=>u.id===id);return u.order?u.order.k+' '+(u.order.tgt?u.order.tgt.t.n:''):u.contacts.length?'melee':null}",hid)
    # 6 question during an order
    x,y,hid2=await unitpos(['hastati',1]); await pg.mouse.click(x,y); await pg.wait_for_timeout(300)
    await pg.click('#cmd [data-c=open]'); await pg.click('#cmd [data-c=atk]')
    bb1=await pg.locator('#cmd [data-c=cancel]').bounding_box()
    await ev("()=>{const S=window.__cyno.S;const r=S.units.find(u=>u.side==='R'&&u.type==='socii'&&u.mode==='ok');const m=S.units.find(u=>u.side==='M'&&u.type==='thraces'&&u.mode!=='dead');r.lastFoe=m;r.lastFoeT=S.t;m.mode='rout';m.vis=true;for(let i=0;i<30;i++)window.__cyno.tick(0.1)}")
    await pg.wait_for_timeout(300)
    bb2=await pg.locator('#cmd [data-c=cancel]').bounding_box()
    out['cmd_moved']=abs(bb1['y']-bb2['y'])
    out['pq_collapsed']=await ev("()=>document.getElementById('pq').innerText.slice(0,90)")
    await pg.screenshot(path=SH+'q_busy.png')
    ep=await ev("()=>{const S=window.__cyno.S,e=S.units.find(u=>u.side==='M'&&u.vis&&u.mode==='ok');const r=document.getElementById('cv').getBoundingClientRect();return [r.left+e.x/1600*r.width,r.top+e.y/1000*r.height]}")
    await pg.mouse.click(ep[0],ep[1]); await pg.wait_for_timeout(200); await pg.click('#pop [data-a=front]'); await ev("()=>window.__cyno.tick(0.1)"); await pg.wait_for_timeout(200)
    out['pq_after']=await ev("()=>document.getElementById('pq').innerText.slice(0,90)")
    out['pq_timer']=await ev("()=>document.getElementById('pqT')&&document.getElementById('pqT').textContent")
    await pg.screenshot(path=SH+'q_open.png')
    await pg.wait_for_timeout(600)
    if await pg.is_visible('#pq [data-q=hold]'): await pg.click('#pq [data-q=hold]')
    await pg.wait_for_timeout(600)
    # 5 pursuit
    await ev("()=>{const S=window.__cyno.S;const r=S.units.find(u=>u.side==='R'&&u.type==='velites'&&u.mode==='ok');const m=S.units.find(u=>u.side==='M'&&u.type==='peltasts'&&u.mode!=='dead');r.lastFoe=m;r.lastFoeT=S.t;m.mode='rout';m.vis=true;window._pr=r.id;window._pm=m.id;window.__cyno.tick(0.1)}")
    await pg.wait_for_timeout(300)
    out['pq']=await ev("()=>document.getElementById('pq').hidden?null:document.getElementById('pq').innerText.slice(0,140)")
    await pg.screenshot(path=SH+'b_pq.png')
    if out['pq']:
      await pg.click('#pq [data-q=go]'); await ev("()=>{for(let i=0;i<40;i++)window.__cyno.tick(0.1)}")
      out['pursuit_order']=await ev("()=>{const u=window.__cyno.S.units.find(u=>u.id===window._pr);return u.order?u.order.k+' '+u.order.tgt.t.n:null}")
    await ev("()=>{for(let i=0;i<300;i++)window.__cyno.tick(0.1)}");await pg.wait_for_timeout(300);await pg.screenshot(path=SH+'z1.png')
    cvb=await pg.locator('#cv').bounding_box();await pg.mouse.move(cvb['x']+cvb['width']*0.42,cvb['y']+cvb['height']*0.45)
    for i in range(6): await pg.mouse.wheel(0,-200);await pg.wait_for_timeout(60)
    await pg.wait_for_timeout(300);await pg.screenshot(path=SH+'z2.png')
    out['zoom']=await ev('()=>1')
    await pg.click('#infoBtn'); await pg.wait_for_timeout(400); await pg.screenshot(path=SH+'b_info.png')
    out['errs']=errs
    print(json.dumps(out,ensure_ascii=False,indent=1))
    await b.close()
asyncio.run(main())
