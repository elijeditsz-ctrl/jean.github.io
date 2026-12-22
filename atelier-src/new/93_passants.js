/* =====================================================================
   PASSANTS 3.3 — habitants et voyageurs vus de près : corps modelé (épaules, taille, hanches),
   membres arrondis qui se fondent (aucune articulation visible), vrai visage en relief (yeux, sourcils,
   nez, lèvres, oreilles), coiffures dégagées du front, mains avec pouce, baskets à semelle.
   Éditions légères : mêmes personnages, seule la coiffure est dégagée du visage.
   ===================================================================== */
const XPASS=(()=>{
  const HI=typeof XED!=='undefined'&&!!XED.detail,tr=(g,x,y,z)=>{g.translate(x,y,z);return g},rb=(w,h,d,r,s)=>XSEAT.rbox(w,h,d,r,s||2),flat=g=>g.index?g.toNonIndexed():g,vc=(g,c)=>tint(flat(g),c);
  if(!HI){for(const k of ['hairS','hairL','hairB'])DM[k].geometry.rotateX(.42);return{on:false}}
  /* capsule : rayon r0 en haut (y=0), r1 en bas (y=-l) */
  const caps=(r0,r1,l,n,K)=>{const P=[];K=K||4;for(let i=0;i<=K;i++){const t=-Math.PI/2+i/K*Math.PI/2;P.push(new THREE.Vector2(Math.max(.0005,Math.cos(t)*r1),-l+Math.sin(t)*r1))}for(let i=0;i<=K;i++){const t=i/K*Math.PI/2;P.push(new THREE.Vector2(Math.max(.0005,Math.cos(t)*r0),Math.sin(t)*r0))}const g=new THREE.LatheGeometry(P,n||12),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*2,u.getY(i)*l*2.6);return g};
  /* corps lofté : anneaux en superellipse [y, demi-largeur, demi-profondeur, avancée] */
  function loft(R,n,ex){const pos=[],uv=[],idx=[];R.forEach((r,j)=>{for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,c=Math.cos(a),s=Math.sin(a),q=2/(ex||2.35);pos.push(Math.sign(c)*Math.pow(Math.abs(c),q)*r[1],r[0],Math.sign(s)*Math.pow(Math.abs(s),q)*r[2]+(r[3]||0));uv.push(i/n*4,r[0]*1.6)}});
    for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+1,c=a+n+1,d=c+1;idx.push(a,c,b,b,c,d)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
    const N=g.attributes.normal;for(let j=0;j<R.length;j++){const a=j*(n+1),b=a+n,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}return g}
  const torso=loft([[-.31,.06,.05],[-.32,.385,.262],[-.16,.4,.272],[.06,.385,.262],[.3,.362,.24],[.62,.392,.256],[.95,.436,.282,-.012],[1.14,.476,.272,-.008],[1.28,.515,.236],[1.38,.505,.198],[1.45,.43,.18],[1.505,.31,.162],[1.55,.185,.146],[1.6,.128,.128]],24);
  const head=(()=>{const g=new THREE.SphereGeometry(.3,22,16),P=g.attributes.position;for(let i=0;i<P.count;i++){let x=P.getX(i),y=P.getY(i),z=P.getZ(i);const low=Math.max(0,-y/.3);x*=.87*(1-.27*Math.pow(low,1.3));y*=1.13;z*=.97*(1-.14*Math.pow(low,1.6));if(z<0&&low>.35)z-=.028*(low-.35);const ax=Math.abs(x);if(z<-.12&&y>-.03&&y<.09)z+=.016*Math.exp(-((ax-.095)**2)/.0016);P.setXYZ(i,x,y,z)}g.computeVertexNormals();
    const nose=new THREE.SphereGeometry(.035,10,8);nose.scale(.76,1.25,1.05);nose.rotateX(.25);tr(nose,0,-.028,-.29);const br=new THREE.SphereGeometry(.024,8,6);br.scale(.8,2.2,1);tr(br,0,.035,-.283);
    const ears=[-1,1].map(s=>{const e=new THREE.SphereGeometry(.06,10,8);e.scale(.38,1.15,.72);return tr(e,s*.262,.005,.018)});
    return mergeGeos([g,nose,br,...ears].map(flat))})();
  const faceG=(()=>{const A=[];for(const s of [-1,1]){const w=new THREE.SphereGeometry(.034,12,8);w.scale(1.2,.74,.5);A.push(vc(tr(w,s*.093,.036,-.262),'#f4f0ea'));const ir=new THREE.SphereGeometry(.0175,10,8);ir.scale(1,1,.5);A.push(vc(tr(ir,s*.09,.035,-.2755),'#4a3018'));const pu=new THREE.SphereGeometry(.0085,8,6);pu.scale(1,1,.5);A.push(vc(tr(pu,s*.0895,.035,-.283),'#0a0705'));
      const lid=new THREE.SphereGeometry(.0375,12,6,0,Math.PI*2,0,Math.PI*.36);lid.scale(1.2,.8,.56);lid.rotateX(.28);A.push(vc(tr(lid,s*.093,.036,-.262),'#3a241a'));
      const b=rb(.088,.017,.022,.008,1);b.rotateZ(s*-.1);b.rotateY(s*-.3);A.push(vc(tr(b,s*.096,.094,-.272),'#2a1a10'))}
    const up=rb(.092,.018,.03,.008,2);A.push(vc(tr(up,0,-.118,-.266),'#8f4a42'));const lo=rb(.082,.021,.032,.0095,2);A.push(vc(tr(lo,0,-.137,-.262),'#a85a50'));return mergeGeos(A)})();
  /* coiffures : calotte inclinée (front dégagé), nuque couverte */
  const cap=(r,th,tilt,s)=>{const g=new THREE.SphereGeometry(r,22,12,0,Math.PI*2,0,Math.PI*th);g.scale(s||.9,1.14,1.02);g.rotateX(tilt);return g};
  const hS=mergeGeos([cap(.322,.5,.5),tr(cap(.3,.42,.95),0,-.03,.035)].map(flat));
  const curtain=(()=>{const g=new THREE.LatheGeometry([[.27,.16],[.318,.06],[.336,-.1],[.34,-.3],[.322,-.5],[.27,-.6],[.2,-.62]].map(p=>new THREE.Vector2(p[0],p[1])),20,-Math.PI*.62,Math.PI*1.24);g.scale(.9,1,.98);return tr(g,0,0,.02)})();
  const hL=mergeGeos([cap(.328,.52,.46,.92),curtain].map(flat)),hB=mergeGeos([hS.clone(),tr(new THREE.SphereGeometry(.13,14,10),0,.2,.29),tr(new THREE.TorusGeometry(.07,.022,6,14),0,.16,.22)].map(flat));
  const cp=mergeGeos([cap(.332,.46,.12,.92),(()=>{const b=rb(.4,.035,.3,.017,2);b.rotateX(.1);return tr(b,0,.06,-.4)})(),tr(cap(.306,.5,.85),0,-.045,.03)].map(flat));
  const hand=(()=>{const p=rb(.085,.15,.13,.036,2);tr(p,0,.0,0);const f=rb(.07,.15,.115,.032,2);f.rotateX(-.12);tr(f,0,-.12,-.008);const t=caps(.027,.021,.09,8,2);t.rotateX(-.5);tr(t,0,.03,-.065);return mergeGeos([p,f,t].map(flat))})();
  const shoe=(()=>{const so=rb(.215,.065,.56,.03,2);tr(so,0,.033,-.1);const up=rb(.19,.15,.36,.07,3);tr(up,0,.12,-.02);const toe=new THREE.SphereGeometry(.1,14,8);toe.scale(.94,.78,1.55);tr(toe,0,.075,-.23);const tg=rb(.1,.05,.2,.02,2);tg.rotateX(.42);tr(tg,0,.165,-.13);const an=caps(.1,.1,.08,12,3);tr(an,0,.24,.05);return mergeGeos([vc(so,'#efece6'),vc(up,'#ffffff'),vc(toe,'#ffffff'),vc(tg,'#dcdcdc'),vc(an,'#ffffff')])})();
  /* textures : tissu plus fin, peau */
  const clothT=ctex(256,256,(g,w,h)=>{g.fillStyle='#ececec';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){const k=((x>>1)+(y>>1))&1;g.fillStyle=k?'rgba(255,255,255,.09)':'rgba(0,0,0,.075)';g.fillRect(x,y,2,1)}speck(g,w,h,5000,.05,1.2)},{rep:true});
  dMatC.map=clothT;dMatC.needsUpdate=true;const skinT=ctex(256,256,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);speck(g,w,h,3500,.04,1.6,.6);const cx=w*.75;for(const s of [-1,1]){const gr=g.createRadialGradient(cx+s*24,h*.6,2,cx+s*24,h*.6,24);gr.addColorStop(0,'rgba(190,80,60,.16)');gr.addColorStop(1,'rgba(190,80,60,0)');g.fillStyle=gr;g.fillRect(cx+s*24-24,h*.6-24,48,48)}});
  dMatF.map=skinT;dMatF.roughness=.55;dMatF.needsUpdate=true;
  const hairM=std(null,{roughness:.62,side:THREE.DoubleSide}),shoeM=std(null,{vertexColors:true,roughness:.55}),faceM=std(null,{vertexColors:true,roughness:.4});
  const set=(k,g,m)=>{DM[k].geometry=g;if(m)DM[k].material=m};
  set('torso',torso);set('head',head);set('neck',tr(caps(.118,.14,.3,14,3),0,.15,0));set('hL',hand);set('hR',hand);set('fL',shoe,shoeM);set('fR',shoe,shoeM);
  set('uaL',caps(.132,.102,.68,14));set('uaR',DM.uaL.geometry);set('faL',caps(.1,.072,.62,14));set('faR',DM.faL.geometry);set('thL',caps(.205,.152,.98,14));set('thR',DM.thL.geometry);set('shL',caps(.15,.1,.94,14));set('shR',DM.shL.geometry);
  set('hairS',hS,hairM);set('hairL',hL,hairM);set('hairB',hB,hairM);set('cap',cp,hairM);
  DM.face=inst(faceG,faceM,DMAX,false);DM.face.instanceMatrix.setUsage(THREE.DynamicDrawUsage);lay1(DM.face);
  /* le visage suit la tête ; couleurs de baskets variées */
  const oPD=personD,oCD=colorD,SHC=['#1d1f22','#f2f2f0','#7a1f2b','#1d3557','#3a3d42','#5a4a3a','#2f5d4a'].map(SC);
  personD=function(n,x,y,z,hd,sw,o,ride){oPD(n,x,y,z,hd,sw,o,ride);const A=DM.head.instanceMatrix.array,B=DM.face.instanceMatrix.array,i=n*16;for(let k=0;k<16;k++)B[i+k]=A[i+k]};
  colorD=function(n,o){oCD(n,o);if(o.shC==null)o.shC=(Math.random()*SHC.length)|0;DM.fL.setColorAt(n,SHC[o.shC]);DM.fR.setColorAt(n,SHC[o.shC])};
  return{on:true,caps,loft,orig:{pd:oPD,cd:oCD}}})();
