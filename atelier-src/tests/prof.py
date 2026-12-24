# profil du chargement : python3 tests/prof.py chromebook → temps par module et par fonction
import asyncio,sys,time,json,re,collections
from playwright.async_api import async_playwright
ED=sys.argv[1] if len(sys.argv)>1 else 'chromebook'
ARGS=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--js-flags=--max-old-space-size=4096']
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(headless=True,args=ARGS,executable_path='/usr/bin/google-chrome');ctx=await b.new_context(viewport={'width':960,'height':540});pg=await ctx.new_page()
        await ctx.add_init_script("window.__PL=[];(()=>{const o=new MutationObserver(()=>{});})()")
        c=await ctx.new_cdp_session(pg);await c.send('Profiler.enable');await c.send('Profiler.setSamplingInterval',{'interval':2000});await c.send('Profiler.start');t0=time.time()
        await pg.goto(f'http://localhost:8771/{ED}/index.html',wait_until='commit',timeout=600000);L=[];last=''
        while time.time()-t0<300:
            try:
                q=await pg.evaluate("()=>{const l=document.getElementById('loading');return [l?l.textContent.replace(/\\s+/g,' ').slice(0,90):'',!!l&&l.classList.contains('off'),window.__err||'']}")
            except Exception as e: q=['?',False,'']
            if q[0]!=last: L.append((round(time.time()-t0,1),q[0]));last=q[0]
            if q[1] or q[2]: break
            await asyncio.sleep(.15)
        T=time.time()-t0;P=(await c.send('Profiler.stop'))['profile'];print('total',round(T,1),'s',q[2])
        for a in L: print(' ',a)
        src=await pg.evaluate("()=>fetch(location.href).then(r=>r.text())");lines=src.split('\n');mod=[];cur='(page)'
        for l in lines:
            m=re.search(r'/\* ==== ([\w.]+) ==== \*/',l);cur=m.group(1) if m else cur;mod.append(cur)
        dt=P['timeDeltas'];S=P['samples'];N={n['id']:n for n in P['nodes']};self=collections.Counter()
        for s,d in zip(S,dt): self[s]+=d/1000
        par={}
        for n in P['nodes']:
            for k in n.get('children',[]): par[k]=n['id']
        F=collections.Counter();M=collections.Counter();TM=collections.Counter()
        def nom(n):
            f=n['callFrame'];ln=f['lineNumber'];md=mod[ln] if f['url'].endswith('index.html') and 0<=ln<len(mod) else f['url'][-20:]
            return (f['functionName'] or '(anonyme)')+' '+md+':'+str(ln+1)
        for i,t in self.items():
            n=N[i];F[nom(n)]+=t;x=i;seen=None
            while x in N:# module le plus proche qui n'est pas three.js
                f=N[x]['callFrame'];ln=f['lineNumber']
                if f['url'].endswith('index.html') and 0<=ln<len(mod) and mod[ln]!='(page)': seen=mod[ln];break
                if x not in par: break
                x=par[x]
            M[seen or n['callFrame']['functionName']]+=t
        print('--- par module');[print(round(t),'ms',k) for k,t in M.most_common(34)];print('--- fonctions');[print(round(t),'ms',k) for k,t in F.most_common(46)]
        await b.close()
asyncio.run(main())
