exec(open('/home/claude/atelier/tests/common.py').read())
STEPS=[START,('js',HIDE,'hide'),
 ('js',"()=>{const T=__tg,D=T.D,J=D.JET;D.startFlight(T.AIRPORTS[1]);return [T.PL.mode,J.st]}",'jet'),('wait',2),
 ('js',"()=>{const J=__tg.D.JET;J.warp=40;return J.leg.len|0}",'warp'),
 ('js',"""async()=>{const J=__tg.D.JET,out=[];let ph=J.hd;for(let i=0;i<60;i++){await new Promise(r=>setTimeout(r,300));const d=((J.hd-ph+Math.PI)%(2*Math.PI))-Math.PI;ph=J.hd;if(Math.abs(d)>.002)out.push([d>0?'droite':'gauche',+J.bank.toFixed(3)])}
   const ok=out.filter(o=>(o[0]==='droite')===(o[1]>0)).length;return {virages:out.length,bon_sens:ok,ex:out.slice(0,6)}}""",'sens'),
 FIN]
