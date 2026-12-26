# vraie page, vrais boutons : téléphone > Livraison > acheter ; python3 livraison_reel.py edition [mobile]
import asyncio,base64,sys,time
from playwright.async_api import async_playwright
ed=sys.argv[1];mob='mobile' in sys.argv[2:]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=await b.new_context(viewport={'width':780,'height':360} if mob else {'width':900,'height':560},has_touch=mob,is_mobile=mob);pg=await c.new_page();E=[]
        pg.on('pageerror',lambda e:E.append(str(e)[:200]));t0=time.time();await pg.goto('http://localhost:8899/jean.github.io/'+ed+'/')
        for k in range(240):
            await asyncio.sleep(1)
            if await pg.evaluate("()=>{const l=document.getElementById('loading');return !l||l.classList.contains('off')}"): break
        print(ed,'chargé en %.0f s'%(time.time()-t0),flush=True);await asyncio.sleep(12)
        txt=await pg.evaluate("()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim().slice(0,30)).slice(0,14)");print('boutons',txt,flush=True)
        for n in range(8):
            r=await pg.evaluate("()=>{const d=document.getElementById('dlg');if(!d||!d.offsetParent)return 0;const B=[...d.querySelectorAll('button')].filter(b=>b.offsetParent);const q=B.find(b=>/Plus tard|Fermer|Non|Jouer|C.est parti|OK|Compris|Débutant|Continuer/i.test(b.textContent))||B[B.length-1];if(q)q.click();return q?q.textContent.slice(0,40):1}");await asyncio.sleep(2.5)
            if not r: break
            print('  fenêtre :',r,flush=True)
        r=await pg.evaluate("()=>{const b=document.getElementById('phoneBtn');if(!b)return'pas de bouton';b.click();return getComputedStyle(b).display}");print('téléphone',r);await asyncio.sleep(3)
        for k in range(6):
            r=await pg.evaluate("()=>{const a=document.querySelector('#phone [data-go=\"livr\"]');if(a){a.click();return 1}const h=document.querySelector('#phone');const u=h&&(h.querySelector('[class*=lock]')||h.querySelector('button')||h);if(u)u.click();return 0}");await asyncio.sleep(2)
            if r: break
        cdp=await c.new_cdp_session(pg)
        async def photo(n): open(n,'wb').write(base64.b64decode((await asyncio.wait_for(cdp.send('Page.captureScreenshot',{'format':'jpeg','quality':80}),200))['data']))
        await photo(f'/tmp/lr_{ed}_1.jpg')
        print('liste',await pg.evaluate("()=>[...document.querySelectorAll('#phone [data-livr] .it')].slice(0,3).map(e=>e.textContent)"))
        await pg.evaluate("()=>{const b=document.querySelector('#phone [data-obj=\"jus\"]');b.click()}");T0=time.time();vu=set()
        while time.time()-T0<330:
            await asyncio.sleep(3);t=await pg.evaluate("()=>document.body.innerText")
            for k in('Le camion arrive','Livré : ','Sors d’abord'):
                if k in t and k not in vu: vu.add(k);print('  ',k,'%.0f s'%(time.time()-T0),flush=True)
            if 'Livré : ' in vu or 'Sors d’abord' in vu: break
        await photo(f'/tmp/lr_{ed}_2.jpg');print('erreurs',E);await b.close()
asyncio.run(main())
