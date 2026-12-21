exec(open('/home/claude/atelier/tests/common.py').read())
STEPS=[START,('js',HIDE,'hide'),
 ('js',"()=>{const T=__tg,D=T.D;D.startFlight(T.AIRPORTS[1]);D.JET.warp=40;return 1}",'jet'),('wait',6),
 ('js',"""async()=>{const J=__tg.D.JET;for(let i=0;i<200;i++){await new Promise(r=>setTimeout(r,100));if(Math.abs(J.bank)>.15)break}J.warp=0;await new Promise(r=>setTimeout(r,300));
   const p=J.g.position,f=[Math.cos(J.hd),Math.sin(J.hd)];window.__camOv=[p.x-f[0]*140,p.y+18,p.z-f[1]*140,p.x,p.y+4,p.z];return {bank:+J.bank.toFixed(3)}}""",'virage'),
 ('wait',1),('shot','j01_virage'),FIN]
