# vrai joueur, sans crochet : python3 joueur6.py mobile,gratuite  (images /tmp/k_<édition>_1.jpg, _2.jpg)
import asyncio,sys,time,base64
from playwright.async_api import async_playwright
async def un(p,ed):
    mob=ed=='mobile';b=await p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    c=await b.new_context(viewport={'width':844,'height':390} if mob else {'width':1366,'height':700},has_touch=mob,is_mobile=mob);pg=await c.new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda m:E.append(m.type+' '+m.text[:260]) if m.type in('error','warning') and 'net::' not in m.text and 'GPU stall' not in m.text and '404' not in m.text else None)
    cdp=await c.new_cdp_session(pg);t0=time.time()
    async def ph(n):
        b64=(await asyncio.wait_for(cdp.send('Page.captureScreenshot',{'format':'jpeg','quality':82}),150))['data'];open('/tmp/k_%s_%s.jpg'%(ed,n),'wb').write(base64.b64decode(b64));print(ed,n,'%.0f s'%(time.time()-t0),flush=True)
    await pg.goto('http://localhost:8898/%s/index.html'%ed,wait_until='commit')
    for k in range(200):
        await asyncio.sleep(1)
        if 'Bon voyage' in await pg.evaluate("()=>document.body.innerText.slice(0,200)"): break
    await asyncio.sleep(14);await ph('1')
    async def clic(rx):
        r=await pg.evaluate("rx=>{const k=[...document.querySelectorAll('button,a,div[role=button]')].filter(b=>b.offsetParent&&new RegExp(rx,'i').test(b.innerText||''))[0];if(!k)return 0;k.click();return (k.innerText||'').slice(0,50)}",rx);print('  clic',rx,'→',r,flush=True);await asyncio.sleep(4);return r
    await clic('débutant');await clic('passer le tuto');await clic('^fermer');await clic('c.est parti');await clic('moyen');await clic('^fermer');await asyncio.sleep(5);await ph('2')
    print('  erreurs',E[:5]);await b.close()
async def main():
    async with async_playwright() as p:
        for ed in sys.argv[1].split(','):
            try: await un(p,ed)
            except Exception as e: print(ed,'ERREUR',str(e)[:300],flush=True)
asyncio.run(main())
