# temps de chargement réel, sans crochet de test : python3 charge_t.py <url> <max s> [test]
import asyncio,sys,time,json
from playwright.async_api import async_playwright
async def main():
    url,W=sys.argv[1],int(sys.argv[2])
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=sys.argv[3].split() if len(sys.argv)>3 else ['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--js-flags=--max-old-space-size=4096'])
        c=await b.new_context(viewport={'width':960,'height':540});pg=await c.new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)[:200]))
        cdp=await c.new_cdp_session(pg);await cdp.send('Performance.enable');t0=time.time();await pg.goto(url,wait_until='commit',timeout=120000);L='';n=0
        while time.time()-t0<W:
            await asyncio.sleep(.5)
            try: s=await asyncio.wait_for(pg.evaluate("()=>{const e=document.getElementById('load')||document.getElementById('loader')||document.body;return e.innerText.slice(0,120).replace(/\\s+/g,' ')+' #'+[...document.querySelectorAll('[id]')].filter(q=>/^(load|chg|boot|splash)/i.test(q.id)&&getComputedStyle(q).display!=='none'&&getComputedStyle(q).opacity!=='0').map(q=>q.id).join(',')}"),200)
            except Exception as e: print('…',str(e)[:80]);continue
            if s!=L:
                m={q['name']:q['value'] for q in (await cdp.send('Performance.getMetrics'))['metrics']}
                print('%6.1f s  tâches %.1f script %.1f'%(time.time()-t0,m.get('TaskDuration',0),m.get('ScriptDuration',0)),s[:150],flush=True);L=s
        print('erreurs',E[:4]);await b.close()
asyncio.run(main())
