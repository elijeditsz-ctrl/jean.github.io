import asyncio,base64,sys,time
from playwright.async_api import async_playwright
B='http://localhost:8899/'
async def main(modes):
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        for nom in modes:
            moi=nom=='toi';c=await b.new_context(viewport={'width':1200,'height':660});pg=await c.new_page();E=[];K=[];t0=time.time()
            pg.on('pageerror',lambda e:E.append(str(e)[:200]));pg.on('response',lambda r:K.append((r.status,r.url)) if r.status>=400 and 'localhost' in r.url else None)
            if moi: await pg.goto(B+'jean.github.io/');await pg.wait_for_timeout(900)
            await pg.goto(B+'tgvm-jeu/');await pg.wait_for_timeout(500)
            a=await pg.evaluate("()=>{const a=[...document.querySelectorAll('.card')].find(x=>x.offsetParent);const h=a.getAttribute('href');setTimeout(()=>a.click(),50);return h}");print(nom,'bouton Jouer →',a,flush=True)
            for k in range(200):
                await asyncio.sleep(1)
                try:
                    if 'Bon voyage' in await pg.evaluate("()=>document.body.innerText.slice(0,200)"): break
                except Exception: pass
            await asyncio.sleep(10);print('  chargé en %.0f s'%(time.time()-t0),pg.url,flush=True)
            print('  bouton Accueil :',await pg.evaluate("()=>{const a=document.getElementById('tgvmHome');return a?[a.href,a.title]:null}"),'| manifeste',await pg.evaluate("()=>document.querySelector('link[rel=manifest]').href.slice(21)"),flush=True)
            r=await pg.request.head(B+'tgvm-jeu/lib/web-llm.js');print('  moteur de l’IA libre :',r.status)
            cdp=await c.new_cdp_session(pg);d=(await asyncio.wait_for(cdp.send('Page.captureScreenshot',{'format':'jpeg','quality':80}),150))['data'];open(f'/tmp/js_{nom}.jpg','wb').write(base64.b64decode(d))
            try:
                async with c.expect_page(timeout=60000) as q: await pg.evaluate("()=>{const b=document.querySelector('[data-serie]');b.click();setTimeout(()=>document.querySelector('#dlg [data-ep=\"3\"]').click(),900)}")
                w=await q.value;await w.wait_for_timeout(2500);print('  série en vidéo →',w.url[21:],'|',await w.title(),'| liens',await w.evaluate("()=>[...document.querySelectorAll('.top a')].filter(a=>a.offsetParent).map(a=>a.getAttribute('href'))"));await w.close()
            except Exception as e: print('  série : ',str(e)[:160])
            print('  partie enregistrée :',await pg.evaluate("()=>!!localStorage.getItem('tgvm_save_v1')"),'| erreurs',E[:4],'| manquants',K[:4],flush=True)
            await c.close()
        await b.close()
asyncio.run(main(sys.argv[1].split(',')))
