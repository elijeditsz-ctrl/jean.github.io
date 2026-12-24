# banc « en direct » : garde une page du jeu ouverte ; commandes par HTTP local (port 8790)
import asyncio,json,sys,os,time
from playwright.async_api import async_playwright
ARGS=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling','--disable-renderer-backgrounding','--js-flags=--max-old-space-size=4096']
PORT=int(os.environ.get('LVPORT','8790'));S={'logs':[],'pg':None,'b':None,'ctx':None,'p':None}
async def load(ed,w=1280,h=720,mobile=False,url=None,extra=''):
    if S['b']:
        try: await S['b'].close()
        except Exception: pass
    S['logs']=[];b=await S['p'].chromium.launch(headless=True,args=ARGS,executable_path='/usr/bin/google-chrome');S['b']=b
    ctx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1,has_touch=mobile,is_mobile=mobile);S['ctx']=ctx
    init="window.__TEST=1;"+extra;cf='/home/claude/atelier/secret/crea.txt'
    if os.path.exists(cf): init+="try{localStorage.setItem('tgvm_crea',%s)}catch(e){};"%json.dumps(open(cf).read().strip())
    await ctx.add_init_script(init);pg=await ctx.new_page();S['pg']=pg
    pg.on('console',lambda m:S['logs'].append(f'[{m.type}] {m.text}'[:600]));pg.on('pageerror',lambda e:S['logs'].append('PAGEERROR '+str(e)[:900]))
    t0=time.time();await pg.goto(url or f'http://localhost:8772/{ed}/index.html',wait_until='load',timeout=600000)
    while time.time()-t0<600:
        if await pg.evaluate("()=>window.__err||null"): return 'INIT '+await pg.evaluate("()=>window.__err")
        if await pg.evaluate("()=>{const l=document.getElementById('loading');return !l||l.classList.contains('off')||!!window.__tgReady}"): break
        await asyncio.sleep(1)
    return f'chargé en {time.time()-t0:.0f} s'
async def shot(path,wait=1):
    pg=S['pg'];await pg.evaluate("()=>{window.__forceRender=3}");t0=time.time()
    for _ in range(300):
        await asyncio.sleep(.2)
        if await pg.evaluate("()=>!(window.__forceRender>0)"): break
    await pg.screenshot(path=path,timeout=240000,type='jpeg' if path.endswith('.jpg') else 'png',**({'quality':88} if path.endswith('.jpg') else {}));return f'{path} ({time.time()-t0:.1f} s)'
async def handle(r,w):
    try:
        head=b''
        while not head.endswith(b'\r\n\r\n'):
            q1=await r.read(1)
            if not q1: w.close();return
            head+=q1
        n=0
        for l in head.decode().split('\r\n'):
            if l.lower().startswith('content-length:'): n=int(l.split(':')[1])
        q=json.loads((await r.readexactly(n)).decode());c=q['c'];pg=S['pg']
        try:
            if c=='load': o=await load(q.get('ed'),q.get('w',1280),q.get('h',720),q.get('mobile',False),q.get('url'),q.get('extra',''))
            elif c=='js': o=await pg.evaluate(q['code'])
            elif c=='ev': o=await pg.evaluate("async c=>{const r=await __tg.ev(c);try{JSON.stringify(r);return r===undefined?null:r}catch(e){return String(r)}}",q['code'])
            elif c=='shot': o=await shot(q['path'])
            elif c=='size': await pg.set_viewport_size({'width':q['w'],'height':q['h']});o='ok'
            elif c=='gc':
                cdp=await S['ctx'].new_cdp_session(pg);await cdp.send('HeapProfiler.collectGarbage');o=await cdp.send('Runtime.getHeapUsage');o={k:round(v/1e6) for k,v in o.items()};await cdp.detach()
            elif c=='heap':
                cdp=await S['ctx'].new_cdp_session(pg);await cdp.send('HeapProfiler.enable');await cdp.send('HeapProfiler.collectGarbage');chunks=[];cdp.on('HeapProfiler.addHeapSnapshotChunk',lambda e:chunks.append(e['chunk']));await cdp.send('HeapProfiler.takeHeapSnapshot',{'reportProgress':False});open(q['path'],'w').write(''.join(chunks));await cdp.detach();o=q['path']
            elif c=='key': await pg.keyboard.press(q['k']);o='ok'
            elif c=='logs': o=[l for l in S['logs'] if 'ERR_TUNNEL' not in l and 'net::' not in l and 'GPU stall' not in l][-q.get('n',30):]
            elif c=='prof':
                cdp=await S['ctx'].new_cdp_session(pg);await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{'interval':400});await cdp.send('Profiler.start');t0=time.time();r1=await pg.evaluate("async c=>{const r=await __tg.ev(c);return r===undefined?null:String(r)}",q['code']);T=time.time()-t0;P=(await cdp.send('Profiler.stop'))['profile'];await cdp.detach()
                N={n['id']:n for n in P['nodes']};par={k:n['id'] for n in P['nodes'] for k in n.get('children',[])};se={}
                for i,d in zip(P['samples'],P['timeDeltas']): se[i]=se.get(i,0)+d/1000
                nom=lambda n:(n['callFrame']['functionName'] or '(anonyme)')+':'+str(n['callFrame']['lineNumber']+1);A={};B={}
                for i,t in se.items():
                    A[nom(N[i])]=A.get(nom(N[i]),0)+t;vu=set();x=i
                    while x in N:
                        k=nom(N[x])
                        if k not in vu: B[k]=B.get(k,0)+t;vu.add(k)
                        if x not in par: break
                        x=par[x]
                o={'r':r1,'s':round(T,2),'propre':sorted(((round(v,1),k) for k,v in A.items()),reverse=True)[:45],'total':sorted(((round(v,1),k) for k,v in B.items()),reverse=True)[:70]}
            elif c=='quit': o='bye'
            else: o='?'
        except Exception as e: o={'erreur':str(e)[:1500]}
        b=json.dumps(o,ensure_ascii=False).encode();w.write(b'HTTP/1.1 200 OK\r\nContent-Length: '+str(len(b)).encode()+b'\r\n\r\n'+b);await w.drain();w.close()
        if c=='quit': os._exit(0)
    except Exception as e:
        try:w.close()
        except Exception:pass
async def main():
    async with async_playwright() as p:
        S['p']=p;srv=await asyncio.start_server(handle,'127.0.0.1',PORT)
        async with srv: await srv.serve_forever()
asyncio.run(main())
