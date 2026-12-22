exec(open('/home/claude/atelier/tests/common.py').read())
STEPS=[START,('js',HIDE,'hide'),NATURE,('wait',8),
 ('js',"""()=>{const T=__tg,P=T.PL;const L=[{hair:'short',skin:'#8d5a3b',top:'#2c6fd6',bottom:'#1f2a44'},{hair:'long',female:1,skin:'#e8bf9a',top:'#f28cb3',skirt:'#ffffff',earrings:1},{hair:'afro',skin:'#4f3020',top:'#3f8f5a',bottom:'#e8e2d4',shorts:1}];
  const hd=P.hd,cx=P.x+Math.cos(hd)*14,cy=P.y+Math.sin(hd)*14,px=-Math.sin(hd),py=Math.cos(hd);window.__line=[];
  L.forEach((o,i)=>{const g=T.ME.buildHuman(Object.assign({face:1},o));const k=(i-1)*2.4;const x=cx+px*k,y=cy+py*k;g.position.set(x,T.gH(x,y),y);g.rotation.y=-(hd+Math.PI);T.scene.add(g);window.__line.push(g);
   try{T.D.animHuman(g,.3,1.2)}catch(e){}});
  const g=window.__line[1],p=g.position,a=-g.rotation.y;window.__camOv=[p.x+Math.cos(a+.6)*6,p.y+3,p.z+Math.sin(a+.6)*6,p.x,p.y+2.2,p.z];return Object.keys(window.__line[0].userData)}""",'humains'),
 ('wait',1),('shot','h01_groupe'),
 ('js',"()=>{const g=window.__line[0],p=g.position,a=-g.rotation.y+1.2;window.__camOv=[p.x+Math.cos(a)*2.4,p.y+3.2,p.z+Math.sin(a)*2.4,p.x,p.y+2.6,p.z];return 1}",'epaule'),('wait',1),('shot','h02_epaule'),
 ('js',"()=>{const g=window.__line[2],p=g.position,a=-g.rotation.y+.9;window.__camOv=[p.x+Math.cos(a)*2.4,p.y+1.4,p.z+Math.sin(a)*2.4,p.x,p.y+1.3,p.z];return 1}",'genou'),('wait',1),('shot','h03_genou'),
 ('js',"()=>{const T=__tg,P=T.PL,x=P.x-20,y=P.y;T.FAUNA.spawn('biche',x,y);T.FAUNA.spawn('zebre',x,y+8);const A=T.FAUNA.land.slice(-2);for(const a of A){a.calm=999;a.st='idle'}const a=A[0],o=a.g;const w=new T.THREE.Vector3();o.getWorldPosition(w);window.__camOv=[w.x+4,w.y+2.5,w.z+4,w.x,w.y+1.2,w.z];return [A.map(a=>a.k),w.toArray().map(Math.round)]}",'betes'),('wait',1),
 ('js',"()=>{const T=__tg,a=T.FAUNA.land[T.FAUNA.land.length-1],o=a.g;const w=new T.THREE.Vector3();o.getWorldPosition(w);window.__camOv=[w.x+5,w.y+3,w.z-5,w.x,w.y+1.5,w.z];return a.k}",'zebre'),('wait',1),
 FIN]
