# banc « en direct » : garde une page du jeu ouverte ; commandes par HTTP local (port 8790)
import asyncio,json,sys,os,time
from playwright.async_api import async_playwright
ARGS=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required','--disable-background-timer-throttling','--disable-renderer-backgrounding','--js-flags=--max-old-space-size=4096']
if os.environ.get('JSGC'): ARGS=ARGS[:-1]+['--js-flags=--max-old-space-size=4096 --expose-gc','--enable-precise-memory-info']  # mesure de la mémoire par module
os.environ.setdefault('CHROMIUM_LAVAPIPE_THREADS','2')  # les deux cœurs pour le dessin
PORT=int(os.environ.get('LVPORT','8790'));S={'logs':[],'pg':None,'b':None,'ctx':None,'p':None}
async def load(ed,w=1280,h=720,mobile=False,url=None,extra='',d=1,sans=False):
    if S['b']:
        try: await S['b'].close()
        except Exception: pass
    S['logs']=[];b=await S['p'].chromium.launch(headless=True,args=ARGS,executable_path='/usr/bin/google-chrome');S['b']=b
    ctx=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=d,has_touch=mobile,is_mobile=mobile);S['ctx']=ctx
    init="window.__TEST=1;"+extra;cf='/home/claude/atelier/secret/crea.txt'
    if os.path.exists(cf) and not sans: init+="try{localStorage.setItem('tgvm_crea',%s)}catch(e){};"%json.dumps(open(cf).read().strip())
    await ctx.add_init_script(init);pg=await ctx.new_page();S['pg']=pg
    pg.on('console',lambda m:S['logs'].append(f'[{m.type}] {m.text}'[:600]));pg.on('pageerror',lambda e:S['logs'].append('PAGEERROR '+str(e)[:900]))
    if os.environ.get('HSAMP'):
        S['cdp']=await ctx.new_cdp_session(pg);await S['cdp'].send('HeapProfiler.enable');await S['cdp'].send('HeapProfiler.startSampling',{'samplingInterval':262144})
    t0=time.time();await pg.goto(url or f'http://localhost:{os.environ.get("SITEPORT","8772")}/{ed}/index.html',wait_until='load',timeout=600000)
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
            if c=='load': o=await load(q.get('ed'),q.get('w',1280),q.get('h',720),q.get('mobile',False),q.get('url'),q.get('extra',''),q.get('d',1),q.get('sans',False))
            elif c=='relire':  # recharge la même page (la sauvegarde reste) : pour vérifier une reprise de partie
                S['logs']=[];await pg.evaluate("()=>{try{__tg.ev('ME._d.saveGame()')}catch(e){}}");await pg.reload(wait_until='load',timeout=600000);t0=time.time()
                while time.time()-t0<600 and not await pg.evaluate("()=>{const l=document.getElementById('loading');return !l||l.classList.contains('off')||!!window.__tgReady}"): await asyncio.sleep(1)
                o=f'relu en {time.time()-t0:.0f} s'
            elif c=='js': o=await pg.evaluate(q['code'])
            elif c=='ev': o=await pg.evaluate("async c=>{const r=await __tg.ev(c);try{JSON.stringify(r);return r===undefined?null:r}catch(e){return String(r)}}",q['code'])
            elif c=='shot': o=await shot(q['path'])
            elif c=='size': await pg.set_viewport_size({'width':q['w'],'height':q['h']});o='ok'
            elif c=='gc':
                cdp=await S['ctx'].new_cdp_session(pg);await cdp.send('HeapProfiler.collectGarbage');o=await cdp.send('Runtime.getHeapUsage');o={k:round(v/1e6) for k,v in o.items()};await cdp.detach()
            elif c=='hs':
                cd=S['cdp'];await cd.send('HeapProfiler.collectGarbage');P=(await cd.send('HeapProfiler.getSamplingProfile'))['profile'];A={}
                def vis(n,ch):
                    f=n['callFrame'];k=(f['functionName'] or '(anonyme)')+':'+str(f['lineNumber']+1);z=n.get('selfSize',0)
                    if z:
                        q0=A.setdefault(k,[0,{}]);q0[0]+=z;p=' < '.join(ch[-1:-4:-1]);q0[1][p]=q0[1].get(p,0)+z
                    for x in n.get('children',[]): vis(x,ch+[k])
                sys.setrecursionlimit(9000);vis(P['head'],[]);o=[[k,round(v[0]/1048576,1),[[p,round(z/1048576,1)] for p,z in sorted(v[1].items(),key=lambda e:-e[1])[:3]]] for k,v in sorted(A.items(),key=lambda e:-e[1][0])[:q.get('n',45)]]
            elif c=='heap':
                cdp=await S['ctx'].new_cdp_session(pg);await cdp.send('HeapProfiler.enable');await cdp.send('HeapProfiler.collectGarbage');chunks=[];cdp.on('HeapProfiler.addHeapSnapshotChunk',lambda e:chunks.append(e['chunk']));await cdp.send('HeapProfiler.takeHeapSnapshot',{'reportProgress':False});open(q['path'],'w').write(''.join(chunks));await cdp.detach();o=q['path']
            elif c=='key': await pg.keyboard.press(q['k']);o='ok'
            elif c=='logs': o=[l for l in S['logs'] if 'ERR_TUNNEL' not in l and 'net::' not in l and 'GPU stall' not in l][-q.get('n',30):]
            elif c=='pile0':
                S['dbg']=await S['ctx'].new_cdp_session(pg);S['pz']=[];S['dbg'].on('Debugger.paused',lambda e:S['pz'].append(e));await S['dbg'].send('Debugger.enable');o='prêt'
            elif c=='pile':
                # où en est la page en ce moment (même si elle calcule sans fin) ; appeler pile0 avant
                S['pz'].clear();t=asyncio.ensure_future(S['dbg'].send('Debugger.pause'));o=['pas de réponse']
                for _ in range(100):
                    await asyncio.sleep(.1)
                    if S['pz']: o=[f['functionName']+':'+str(f['location']['lineNumber']+1)+':'+str(f['location'].get('columnNumber',0)) for f in S['pz'][-1]['callFrames'][:25]];await S['dbg'].send('Debugger.resume');break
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
            elif c=='film': # n images : q['code'] rend une image JPEG (base64) pour l'indice i ; page=1 : photo de la page entière
                import base64;t0=time.time();os.makedirs(q['dir'],exist_ok=True);cdp=await S['ctx'].new_cdp_session(pg) if q.get('page') else None
                await pg.evaluate("async c=>{await __tg.ev('window.__fr='+c+';1')}",q['code']);k=0
                for i in range(q.get('i0',0),q['n']):
                    f=os.path.join(q['dir'],q.get('nom','f')+'%05d.jpg'%i)
                    if q.get('page'):
                        await pg.evaluate("async i=>{await window.__fr(i);await new Promise(r=>(window.__raf0||requestAnimationFrame)(()=>(window.__raf0||requestAnimationFrame)(r)))}",i);b=(await cdp.send('Page.captureScreenshot',{'format':'jpeg','quality':q.get('q',92),'fromSurface':True,'captureBeyondViewport':False}))['data']
                    else: b=await pg.evaluate("i=>window.__fr(i)",i)
                    open(f,'wb').write(base64.b64decode(b));k+=1
                if cdp: await cdp.detach()
                o={'n':k,'s':round(time.time()-t0,1)}
            elif c=='couche': # photo de l'interface seule, fond transparent (PNG)
                import base64
                if S.get('cdpg') is not pg: S['cdp']=await S['ctx'].new_cdp_session(pg);S['cdpg']=pg
                await S['cdp'].send('Emulation.setDefaultBackgroundColorOverride',{'color':{'r':0,'g':0,'b':0,'a':0}});await pg.evaluate("()=>REG.couche(1)")
                await pg.evaluate("()=>new Promise(r=>(window.__raf0||requestAnimationFrame)(()=>(window.__raf0||requestAnimationFrame)(r)))")
                b=(await S['cdp'].send('Page.captureScreenshot',{'format':'png','fromSurface':True,'captureBeyondViewport':False,'optimizeForSpeed':True}))['data'];await pg.evaluate("()=>REG.couche(0)");await S['cdp'].send('Emulation.setDefaultBackgroundColorOverride',{})
                os.makedirs(os.path.dirname(q['path']),exist_ok=True);open(q['path'],'wb').write(base64.b64decode(b));o=q['path']
            elif c=='dpr':
                cdp=await S['ctx'].new_cdp_session(pg);await cdp.send('Emulation.setDeviceMetricsOverride',{'width':q['w'],'height':q['h'],'deviceScaleFactor':q['d'],'mobile':False});await cdp.detach();o='ok'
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
