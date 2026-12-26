import asyncio,sys,time,base64,json
from playwright.async_api import async_playwright
PX="""(()=>{const c=document.createElement('canvas');c.width=64;c.height=36;const x=c.getContext('2d');render3D();x.drawImage(renderer.domElement,0,0,64,36);const d=x.getImageData(0,0,64,36).data;let s=0;for(let i=0;i<d.length;i+=4)s+=d[i]+d[i+1]+d[i+2];const v=new THREE.Vector2();renderer.getDrawingBufferSize(v);return JSON.stringify({moy:+(s/(64*36*3)).toFixed(1),buf:[v.x,v.y],R:RSCALE,Q:QUALITY,err:renderer.getContext().getError(),errs:XT.errs.map(e=>e.m).slice(-3)})})()"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True,executable_path='/usr/bin/google-chrome',args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        c=await b.new_context(viewport={'width':1100,'height':620});await c.add_init_script("window.__TEST=1;");pg=await c.new_page();E=[];pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.on('console',lambda m:E.append(m.type+' '+m.text[:300]) if m.type in('error','warning') and 'net::' not in m.text else None)
        t0=time.time();ev=lambda q:pg.evaluate("c=>String(__tg.ev(c))",q)
        await pg.goto(sys.argv[1],wait_until='commit')
        for k in range(150):
            await asyncio.sleep(1)
            if 'Bon voyage' in await pg.evaluate("()=>document.body.innerText.slice(0,200)"): break
        await asyncio.sleep(8)
        for q in sys.argv[2:]:
            r=await ev(q) if q else '';print('%.0f s'%(time.time()-t0),'>>',q[:90],r[:300],flush=True)
            for k in range(3): await asyncio.sleep(2);print('   ',await ev(PX),flush=True)
        print('erreurs',E[:10]);await b.close()
asyncio.run(main())
