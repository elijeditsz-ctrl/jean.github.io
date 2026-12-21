exec(open('/home/claude/atelier/tests/common.py').read())
STEPS=[START,('js',HIDE,'hide'),NATURE,('wait',10),
 cam(4,3,4,0,2.4,0),('wait',1),('shot','n01_perso'),
 cam(0,4,1,10,0,10),('wait',1),('shot','n02_sol'),
 cam(30,12,30,-60,0,-60),('wait',1),('shot','n03_arbres'),
 ('js',"()=>{const T=__tg,p=T.D.ME3.position;const ks=T.FAUNA.keys();T.FAUNA.spawn('biche',p.x+12,p.z);const a=T.FAUNA.land[T.FAUNA.land.length-1];return [ks,a&&Object.keys(a)]}",'fauna'),('wait',2),
 ('js',"()=>{const T=__tg,a=T.FAUNA.land[T.FAUNA.land.length-1];if(!a)return 0;a.calm=999;const o=a.g||a.mesh||a.o;const w=new T.THREE.Vector3();if(o)o.getWorldPosition(w);else w.set(a.x,T.gH(a.x,a.y),a.y);window.__camOv=[w.x+5,w.y+3,w.z+5,w.x,w.y+1.5,w.z];return [a.k,w.toArray().map(Math.round)]}",'animal'),('wait',1),('shot','n04_animal'),
 FIN]
