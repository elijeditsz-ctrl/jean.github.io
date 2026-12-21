HIDE="()=>{let s=document.getElementById('__hideui');if(!s){s=document.createElement('style');s.id='__hideui';document.head.appendChild(s)}s.textContent='body *:not(canvas){visibility:hidden!important} canvas{visibility:visible!important}';return 1}"
START=('js',"()=>{__tg.opt('Débutant');__tg.take();const k=[...document.querySelectorAll('button')].find(b=>/Passer le tutoriel/.test(b.textContent));if(k)k.click();__tg.D.closeDlgIf();__tg.PL.money=5e9;return __tg.PL.mode}",'depart')
NATURE=('js',"""()=>{const T=__tg,P=T.PL;let best=null;for(let i=0;i<6000;i++){const a=Math.random()*6.283,r=800+Math.random()*9000,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r,h=T.gH(x,y);if(h<T.SEA_LEVEL+8)continue;const f=T.forestAt?T.forestAt(x,y):0;if(f>.25&&f<.6){best=[x,y,h,f];break}}if(!best)return 'rien';T.tp(best[0],best[1],0);return best.map(v=>Math.round(v))}""",'nature')
def cam(dx,dy,dz,tx,ty,tz):
    return ('js',"()=>{const g=__tg.D.ME3,p=g.position;window.__camOv=[p.x+%f,p.y+%f,p.z+%f,p.x+%f,p.y+%f,p.z+%f];return 1}"%(dx,dy,dz,tx,ty,tz),'cam')
FIN=('js',"()=>({errs:__tg.errs()})",'fin')
