exec(open('/home/claude/atelier/tests/common.py').read())
STEPS=[START,('js',HIDE,'hide'),
 ('js',"()=>{const T=__tg,A=T.AIRPORTS;T.D.startPlane(A[0],A[1]);return [A.length,T.PL.mode]}",'avion'),('wait',4),
 ('shot','p01_cabine'),
 ('js',"()=>{__tg.setYaw(2.6);__tg.setPitch(-.1);return 1}",'yaw'),('wait',2),('shot','p02_allee'),
 ('js',"()=>{__tg.setYaw(-.3);__tg.setPitch(-.35);return 1}",'yaw2'),('wait',2),('shot','p03_hublot'),
 ('js',"()=>{const T=__tg;T.D.rideClear();T.D.setMode('walk');const L=T.METRO_LINES[0];T.D.startMetro(L,L.st[0],L.st[2]);return [T.PL.mode,L.st.length]}",'metro'),('wait',4),
 ('js',"()=>{__tg.setYaw(1.6);__tg.setPitch(-.05);return 1}",'y3'),('wait',1),('shot','m01_metro'),
 ('js',"()=>{__tg.setYaw(.4);__tg.setPitch(-.25);return 1}",'y4'),('wait',1),('shot','m02_metro'),
 FIN]
