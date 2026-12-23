/* BES(liste, {x,y,d,h}) : fait venir des animaux devant la caméra, dans la campagne */
window.BES=(L,o)=>{o=o||{};DAY.speed=0;DAY.t=o.t==null?15.5:o.t;const P=ME.PL;P.mode='walk';let bx=o.x,by=o.y;if(bx==null){for(let i=0;i<4000;i++){const x=20000+Math.random()*30000,y=-9000+Math.random()*30000;if(!isWater(x,y)&&!nearRoad(x,y,60)&&XREL.slope(x,y,16)<.10&&forestAt(x,y)<.2&&!inObst(x,y,20)&&FAUNA.landOK===undefined){bx=x;by=y;break}}}window.__bes=[bx,by];P.x=bx;P.y=by+(o.r||34);P.h=null;selectTrain(P.idx);
  for(const a of FAUNA.land)a.dead=true;const R=[];L.forEach((k,i)=>{const w=FAUNA.spawn(k,bx+(i-(L.length-1)/2)*(o.e||6),by);w.hd=o.hd==null?.5:o.hd;w.t=60;w.st=o.st||'idle';R.push(w)});window.__bl=R;const h=gHm(bx,by),d=o.d||13;__cam3(bx+(o.dx||0),h+(o.h||4),by+d,bx,h+(o.lh||2),by,o.f||46);updateTerrain(true);for(let i=0;i<60;i++)CHUNKS.tick(.6);return JSON.stringify([bx|0,by|0,h|0,FAUNA.land.length])};
/* COM(race) : ton compagnon, à côté de toi */
window.COM=(k,o)=>{o=o||{};const S=XT.get?null:null;PETS.pet?0:0;return 0};1

/* CMP(race, {a angle, d}) : adopter et photographier son compagnon en ville */
window.CMP=(k,o)=>{o=o||{};const P=ME.PL;if(!PETS.pet){const g=XT.saveF.life();g.pet={k,n:'Rex',food:80,joy:80,t:Date.now()}}else PETS.pet.k=k;PETS.spawn();P.mode='walk';if(o.x!=null){P.x=o.x;P.y=o.y;P.h=null}window.__cmp=[o.a==null?.6:o.a,o.d||6,o.h||2.6,o.lh||1.2];return PETS.pet.k};
if(!window.__cmpF){window.__cmpF=1;XT.camLate=XT.camLate||null;const _uc3=updateCamera;updateCamera=function(dt,T,SS){const c=window.__cmp;if(c&&PETS.G){const g=PETS.G.position,a=-PETS.G.rotation.y+c[0];window.__camAll=1;window.__fov=40;window.__cs=20;window.__camOv=[g.x+Math.cos(a)*c[1],g.y+c[2],g.z+Math.sin(a)*c[1],g.x,g.y+c[3],g.z]}_uc3(dt,T,SS)}};1
