exec(open('/home/claude/atelier/tests/common.py').read())
STEPS=[START,('js',HIDE,'hide'),NATURE,('wait',8),
 ('js',"""()=>{const T=__tg,P=T.PL;const L=[{hair:'long',female:1,skin:'#e8bf9a',top:'#f28cb3',bottom:'#24324f',earrings:1},{hair:'braids',female:1,skin:'#5a3a28',top:'#7a4fd0',skirt:'#1f2a44'},{hair:'short',skin:'#8d5a3b',top:'#2c6fd6',bottom:'#1f2a44'}];
  const hd=P.hd,cx=P.x+Math.cos(hd)*14,cy=P.y+Math.sin(hd)*14,px=-Math.sin(hd),py=Math.cos(hd);window.__line=[];
  L.forEach((o,i)=>{const g=T.ME.buildHuman(Object.assign({face:1},o));const k=(i-1)*2.4;const x=cx+px*k,y=cy+py*k;g.position.set(x,T.gH(x,y),y);g.rotation.y=-(hd+Math.PI);T.scene.add(g);window.__line.push(g)});
  const g=window.__line[1],p=g.position,a=-g.rotation.y;window.__camOv=[p.x+Math.cos(a+.3)*8,p.y+3.4,p.z+Math.sin(a+.3)*8,p.x,p.y+2.6,p.z];return 1}""",'h'),
 ('wait',1),('shot','f01_face'),
 ('js',"()=>{const g=window.__line[0],p=g.position,a=-g.rotation.y+1.5;window.__camOv=[p.x+Math.cos(a)*5,p.y+2.6,p.z+Math.sin(a)*5,p.x,p.y+2.4,p.z];return 1}",'profil'),('wait',1),('shot','f02_profil'),
 FIN]
