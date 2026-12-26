# les vidéos se lisent-elles, dans le Studio et sur le site séparé ? + identités des applis + caches séparés
import asyncio,re,os
from playwright.async_api import async_playwright
B='http://localhost:8899/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'])
        c=await b.new_context(viewport={'width':1200,'height':760});pg=await c.new_page();E=[];K=[]
        pg.on('pageerror',lambda e:E.append(str(e)[:160]));pg.on('response',lambda r:K.append((r.status,r.url)) if r.status>=400 else None)
        await pg.goto(B+'jean.github.io/');await pg.wait_for_timeout(1500)
        lit="""async()=>{const v=[...document.querySelectorAll('video')].find(v=>!v.hidden);v.muted=true;v.scrollIntoView();await v.play().catch(e=>{});await new Promise(r=>setTimeout(r,2500));return {t:+v.currentTime.toFixed(1),l:v.videoWidth,d:Math.round(v.duration),src:decodeURI(v.currentSrc).slice(21),err:v.error&&v.error.code}}"""
        for u in('jean.github.io/galerie/','jean.github.io/galerie/grande.html#ep7','tgvm-videos/','tgvm-videos/grande.html#ep12'):
            await pg.goto('about:blank');await pg.goto(B+u);await pg.wait_for_timeout(600);print(u,await pg.evaluate(lit))
        # tous les liens et vidéos des pages existent-ils ?
        for u in('jean.github.io/','jean.github.io/galerie/','jean.github.io/galerie/youtube.html','jean.github.io/infos/','tgvm-videos/','tgvm-videos/youtube.html','tgvm-fichiers/','tgvm-fichiers/android/','tgvm-fichiers/mes-fichiers/','tgvm-jeu/'):
            await pg.goto(B+u);L=await pg.evaluate("()=>[...new Set([...document.querySelectorAll('a[href],img[src],video[src],video[poster],link[href]')].flatMap(e=>[e.href,e.src,e.poster]).filter(Boolean).filter(x=>x.startsWith(location.origin)).map(x=>x.split('#')[0]))]")
            mq=[]
            for x in L:
                q=await pg.request.head(x)
                if q.status!=200: mq.append((q.status,x))
            print(f'{u:36s} {len(L):4d} adresses, manquantes : {mq}')
        cdp=await c.new_cdp_session(pg)
        for u in('jean.github.io/','jean.github.io/gratuite/','tgvm-videos/','tgvm-fichiers/','tgvm-jeu/','tgvm-jeu/gratuite/'):
            await pg.goto(B+u,wait_until='commit');await asyncio.sleep(1.2);print('identité',u,(await cdp.send('Page.getAppId')).get('appId'))
        await pg.goto(B+'jean.github.io/');await pg.wait_for_timeout(1500)
        print('copies hors ligne :',await pg.evaluate("async()=>{const o={};for(const k of await caches.keys())o[k]=(await (await caches.open(k)).keys()).length;return o}"))
        print('sites actifs :',await pg.evaluate("async()=>(await navigator.serviceWorker.getRegistrations()).map(r=>r.scope.slice(21))"))
        print('erreurs',E,'manquants',K[:6]);await b.close()
asyncio.run(main())
