import sys,time,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':960,'height':540});er=[]
    pg.on('pageerror',lambda e:er.append(str(e)[:300]));pg.on('console',lambda m:er.append(m.text[:200]) if m.type=='error' else None)
    if sys.argv[1]=='foot':
        pg.goto('http://localhost:8771/foot/');pg.wait_for_function('window.__foot',timeout=40000);time.sleep(1.5);pg.screenshot(path='/home/claude/atelier/shots/f0.png')
        pg.evaluate('__stop=1;__foot.debut();for(let i=0;i<70;i++)__foot.pas(.05);__foot.rendre()');pg.screenshot(path='/home/claude/atelier/shots/f1.png')
        print(pg.evaluate("""()=>{const F=__foot,o=[];let k=0;const t0=performance.now();while(F.et==='jeu'&&k++<7000){if(k%50===0)F.K.ArrowRight=1;if(k%130===0){F.K.KeyX=1}if(k%130===12){dispatchEvent(new KeyboardEvent('keyup',{code:'KeyX'}))}if(k%70===0)dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}));F.pas(.05);if(!isFinite(F.B.x+F.B.y+F.B.h)){o.push('NaN');break}if(F.J.some(j=>!isFinite(j.x+j.y))){o.push('NaN joueur');break}}return JSON.stringify([F.et,F.sco,k,Math.round(performance.now()-t0),o])}"""))
        pg.evaluate("__foot.rendre()");pg.screenshot(path='/home/claude/atelier/shots/f2.png')
    else:
        for n in sys.argv[2:]:
            pg.goto('http://localhost:8771/forge/instant/%s.html'%n);time.sleep(.6);pg.screenshot(path='/home/claude/atelier/shots/j_%s0.png'%n);pg.mouse.click(480,300);time.sleep(.3)
            for q in range(14):
                pg.keyboard.down('ArrowRight');pg.mouse.click(300+q*30,200+q*17);pg.keyboard.press('Space');time.sleep(.16)
            pg.screenshot(path='/home/claude/atelier/shots/j_%s1.png'%n);pg.keyboard.up('ArrowRight');print(n,pg.evaluate('JSON.stringify([state,score])'),er);er.clear()
    print('erreurs',er);b.close()
