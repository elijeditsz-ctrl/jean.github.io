import asyncio, json, sys, time, os, argparse
from playwright.async_api import async_playwright
ARGS=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling','--disable-renderer-backgrounding']
async def run(url, steps, shots, w=1280, h=720, mobile=False, timeout=600):
    os.makedirs(shots, exist_ok=True); errs=[]; logs=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True,args=ARGS,executable_path='/usr/bin/google-chrome')
        ctx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=mobile,is_mobile=mobile)
        init="window.__TEST=1;"
        cf='/home/claude/atelier/secret/crea.txt'
        if os.path.exists(cf): init+="try{localStorage.setItem('tgvm_crea',%s)}catch(e){};"%json.dumps(open(cf).read().strip())
        await ctx.add_init_script(init)
        pg=await ctx.new_page()
        pg.on('console',lambda m: logs.append(f'[{m.type}] {m.text}'))
        pg.on('pageerror',lambda e: errs.append('PAGEERROR '+str(e)))
        t0=time.time(); await pg.goto(url,wait_until='load',timeout=timeout*1000)
        while time.time()-t0<timeout:
            if await pg.evaluate("()=>window.__err||null"): errs.append('INIT '+await pg.evaluate("()=>window.__err")); break
            if await pg.evaluate("()=>{const l=document.getElementById('loading');return !l||l.classList.contains('off')||!!window.__tgReady}"): break
            await asyncio.sleep(2)
        print(f'chargement : {time.time()-t0:.0f} s', flush=True); await asyncio.sleep(3)
        for i,st in enumerate(steps):
            try:
                if st[0]=='js':
                    r=await pg.evaluate(st[1]); print(f'  {st[2] if len(st)>2 else i} -> {json.dumps(r,ensure_ascii=False)[:700]}', flush=True)
                elif st[0]=='wait': await asyncio.sleep(st[1])
                elif st[0]=='key': await pg.keyboard.press(st[1])
                elif st[0]=='shot':
                    await pg.evaluate("()=>{window.__forceRender=3}")
                    for _ in range(60):
                        await asyncio.sleep(1)
                        if await pg.evaluate("()=>!(window.__forceRender>0)"): break
                    await pg.screenshot(path=f'{shots}/{st[1]}.png',timeout=180000); print('  capture',st[1], flush=True)
            except Exception as e: errs.append(f'STEP {i}: {e}')
        try:
            for x in await pg.evaluate("()=>window.__tg?window.__tg.errs():[]"): errs.append('JOURNAL '+x)
        except Exception: pass
        await b.close()
    bad=[l for l in logs if l.startswith('[error]') and 'ERR_TUNNEL' not in l and 'net::' not in l]
    print('console erreurs :',len(bad)); [print('  ',l[:300]) for l in bad[:15]]
    print('ERREURS :',len(errs)); [print('  ',e[:800]) for e in errs[:15]]
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('ed');ap.add_argument('steps');ap.add_argument('--shots',default='shots/x');ap.add_argument('--mobile',action='store_true')
    a=ap.parse_args();g={};exec(open(a.steps).read(),g)
    asyncio.run(run(f'http://localhost:8771/{a.ed}/index.html',g['STEPS'],a.shots,mobile=a.mobile))
