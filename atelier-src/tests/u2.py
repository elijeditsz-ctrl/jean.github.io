exec(open('/home/claude/atelier/tests/common.py').read())
STEPS=[START,('js',HIDE,'hide'),
 ('js',"()=>{const T=__tg,A=T.AIRPORTS;T.D.startPlane(A[0],A[1]);return [A.length,T.PL.mode]}",'avion'),('wait',4),
 ('js',"()=>{__tg.setYaw(2.6);__tg.setPitch(.5);return 1}",'yaw'),('wait',1),('shot','p04_plafond'),
 ('js',"()=>{const T=__tg,F=T.PL.fl;F.t=F.dur*.5;return 1}",'croisiere'),('wait',3),
 ('js',"()=>{__tg.setYaw(-.3);__tg.setPitch(-.2);return 1}",'yaw2'),('wait',1),('shot','p05_vol'),
 FIN]
