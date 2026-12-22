exec(open('/home/claude/atelier/tests/common.py').read())
STEPS=[START,('js',HIDE,'hide'),NATURE,('wait',10),
 ('js',"()=>__tg.X33sol?1:(typeof XSOL)",'x'),
 cam(4,3,4,0,2.4,0),('wait',2),('shot','s01_perso'),
 cam(0,4,1,10,0,10),('wait',1),('shot','s02_sol'),
 cam(1,1.6,1,8,0,5),('wait',1),('shot','s03_ras'),
 cam(30,12,30,-60,0,-60),('wait',1),('shot','s04_loin'),
 FIN]
