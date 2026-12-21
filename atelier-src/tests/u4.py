exec(open('/home/claude/atelier/tests/common.py').read())
STEPS=[START,('js',HIDE,'hide'),
 ('js',"()=>{const T=__tg,A=window.__AP||null;const P=T.D;return 1}",'x'),
 ('js',"()=>{const T=__tg;let A=T.AIRPORTS;if(!A){return 'pas AIRPORTS'}T.D.startPlane(A[0],A[1]);return 1}",'avion'),('wait',4),
 ('js',"()=>{__tg.setYaw(2.6);__tg.setPitch(-.1);return 1}",'yaw'),('wait',1),('shot','old_allee'),
 ('js',"()=>{__tg.setQ(1);return __tg.q}",'q1'),('wait',2),('shot','q1_allee'),
]
