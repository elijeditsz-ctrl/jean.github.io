/* =====================================================================
   SOL VIVANT 3.3 — autour de toi, le sol n'est plus une nappe lisse :
   tapis d'herbe courte qui ondule au vent, fleurs (tige + corolle), cailloux et pierres,
   plaques de terre et de feuilles mortes qui adoucissent le passage herbe / terre.
   ULTIME, ULTRA, Gamer-Pro, Mac : plein détail (≈ 80 m autour de toi).
   Chromebook et PC : version allégée. Mobile et Gratuite : rien (fluidité).
   ===================================================================== */
const XSOL=(()=>{
  const ED=typeof XED!=='undefined'?XED:{k:'base'},FULL=!!ED.detail,LIGHT=!FULL&&(ED.k==='chromebook'||ED.k==='base');
  if(!FULL&&!LIGHT)return{on:false};
  const T=10,R=FULL?180:110,K=FULL?1:.45;            // tuiles de 10 unités (4,5 m), rayon
  const NG=Math.round((FULL?24:16)*K),NF=0,NS=FULL?1.4:.7,ND=.22;
  const RT=Math.ceil(R/T),TILES=Math.ceil(Math.PI*(RT+1)*(RT+1));
  const MG=TILES*NG,MF=Math.ceil(TILES*NF*4),MS=Math.ceil(TILES*NS*1.5),MD=Math.ceil(TILES*ND*1.5);
  /* herbe courte et fine (brins dessinés) */
  const bladeTex=ctex(256,128,(g,w,h)=>{for(let i=0;i<220;i++){const x=4+Math.random()*(w-8),hh=h*(.35+Math.random()*.62)*(.35+.65*Math.pow(Math.sin(Math.PI*x/w),.6)),b=(Math.random()-.5)*26;
      const l=22+Math.random()*30;g.strokeStyle=`hsl(${80+Math.random()*30},${35+Math.random()*25}%,${l}%)`;g.lineWidth=1+Math.random()*1.8;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x+b*.3,h-hh*.55,x+b,h-hh);g.stroke()}
    const gr=g.createLinearGradient(0,h*.6,0,h);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(20,30,10,.35)');g.globalCompositeOperation='source-atop';g.fillStyle=gr;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'});
  const carpetGeo=(()=>{const P=[];for(let k=0;k<3;k++){const g=new THREE.PlaneGeometry(1.6,.62);g.translate(0,.31,0);g.rotateY(k*Math.PI/3+.3);P.push(g)}const m=mergeGeos(P),N=m.attributes.normal;for(let i=0;i<N.count;i++)N.setXYZ(i,0,1,0);return m})();
  bladeTex.premultiplyAlpha=true;const carpetMat=std(null,{map:bladeTex,alphaTest:.45,side:THREE.DoubleSide,roughness:.95});
  carpetMat.onBeforeCompile=sh=>{sh.uniforms.uTime=windU;sh.vertexShader='uniform float uTime;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 gp=instanceMatrix[3].xyz;\n#else\nvec3 gp=vec3(0.);\n#endif\nfloat gw=uv.y*uv.y;transformed.x+=sin(uTime*2.3+gp.x*.11+gp.z*.07)*.13*gw;transformed.z+=cos(uTime*1.7+gp.z*.09)*.09*gw;');sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',LISERE).replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')};
  const carpet=inst(carpetGeo,carpetMat,MG,false,true);
  /* fleurs : tige et corolle (deux maillages aux mêmes positions) */
  const stemGeo=(()=>{const P=[];for(let k=0;k<2;k++){const g=new THREE.PlaneGeometry(.05,.5);g.translate(0,.25,0);g.rotateY(k*Math.PI/2);P.push(g)}
    const lf=new THREE.PlaneGeometry(.16,.07);lf.rotateZ(.5);lf.translate(.06,.16,0);P.push(lf);const m=mergeGeos(P),N=m.attributes.normal;for(let i=0;i<N.count;i++)N.setXYZ(i,0,1,0);return m})();
  const headGeo=(()=>{const n=10,pos=[0,0,0],idx=[],col=[.35,.28,.05];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=i%2?.07:.15;pos.push(Math.cos(a)*r,.012*(i%2?1:-1),Math.sin(a)*r);col.push(1,1,1)}
    for(let i=1;i<=n;i++){idx.push(0,i,i+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();g.rotateZ(.12);g.translate(0,.5,0);return g})();
  const upN=m=>{m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')};return m};
  const stems=inst(stemGeo,upN(std('#4f7a2c',{side:THREE.DoubleSide,roughness:.9})),MF,false,true);
  const heads=inst(headGeo,upN(std(null,{vertexColors:true,side:THREE.DoubleSide,roughness:.7})),MF,false,true);
  const FC=['#f4f1ea','#f2c230','#e8457a','#9b5de5','#ff8c42','#f7f3a1','#d62828','#7ab8ff'].map(SC);
  /* cailloux : formes irrégulières, posées et à moitié enfoncées */
  const stoneGeo=(()=>{const g=new THREE.IcosahedronGeometry(1,1),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=.75+hash2(x*3.1+z*1.3,y*2.7)*.45;P.setXYZ(i,x*k,y*k*.55,z*k)}g.computeVertexNormals();return g})();
  const stoneTex=ctex(128,128,(g,w,h)=>{g.fillStyle='#8f8b83';g.fillRect(0,0,w,h);speck(g,w,h,3000,.3,1.8,.6);for(let i=0;i<14;i++){g.strokeStyle='rgba(40,36,30,.35)';g.lineWidth=1;g.beginPath();g.moveTo(Math.random()*w,Math.random()*h);g.lineTo(Math.random()*w,Math.random()*h);g.stroke()}g.fillStyle='rgba(90,120,50,.35)';for(let i=0;i<40;i++)g.fillRect(Math.random()*w,Math.random()*h*.4,4+Math.random()*8,3+Math.random()*5)},{rep:true});
  const stones=inst(stoneGeo,std(null,{map:stoneTex,roughness:.88}),MS,false,true);
  const SCOL=['#8d8a84','#9e968a','#7c776f','#a8a196','#6f6a63'].map(SC);
  /* plaques de terre et de feuilles mortes (bords doux) */
  const dirtTex=ctex(256,256,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,w*.05,w/2,h/2,w*.5);gr.addColorStop(0,'rgba(120,96,64,.85)');gr.addColorStop(.6,'rgba(120,96,64,.5)');gr.addColorStop(1,'rgba(120,96,64,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);
    for(let i=0;i<900;i++){const a=Math.random()*6.28,r=Math.random()*w*.42,x=w/2+Math.cos(a)*r,y=h/2+Math.sin(a)*r;g.fillStyle=Math.random()<.5?`rgba(60,44,26,${.2+Math.random()*.3})`:`rgba(170,140,90,${.15+Math.random()*.3})`;g.fillRect(x,y,1+Math.random()*3,1+Math.random()*3)}
    for(let i=0;i<70;i++){const a=Math.random()*6.28,r=Math.random()*w*.38,x=w/2+Math.cos(a)*r,y=h/2+Math.sin(a)*r;g.save();g.translate(x,y);g.rotate(Math.random()*6.28);g.fillStyle=`hsla(${20+Math.random()*30},${50+Math.random()*30}%,${28+Math.random()*20}%,.8)`;g.beginPath();g.ellipse(0,0,6,3,0,0,7);g.fill();g.restore()}});
  const dirtMat=std(null,{map:dirtTex,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const dirt=inst(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),dirtMat,MD,false,true);dirt.renderOrder=-1;
  const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),QY=new THREE.Quaternion(),V=new THREE.Vector3(),S=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0),NR=new THREE.Vector3(),C=new THREE.Color();
  function put(m,i,x,y,z,s,sy,rot,nrm){QY.setFromAxisAngle(UP,rot);if(nrm){Q.setFromUnitVectors(UP,nrm);Q.multiply(QY)}else Q.copy(QY);V.set(x,y,z);S.set(s,sy,s);M4.compose(V,Q,S);m.setMatrixAt(i,M4)}
  const nrmAt=(x,y)=>{const e=1.5,hx=gH(x+e,y)-gH(x-e,y),hy=gH(x,y+e)-gH(x,y-e);return NR.set(-hx,2*e,-hy).normalize()};
  let key='',on=true;const all=[carpet,stems,heads,stones,dirt];for(const m of [carpet,heads,stones])m.setColorAt(0,new THREE.Color(1,1,1));for(const m of all)m.count=0;
  const okC=new Map();const ok=(x,y)=>{try{return grassOk(x,y)}catch(e){return false}};
  function rebuild(cx0,cy0){const tx0=Math.floor(cx0/T),ty0=Math.floor(cy0/T);let ng=0,nf=0,ns=0,nd=0;
    for(let j=-RT;j<=RT;j++)for(let i=-RT;i<=RT;i++){const d=Math.hypot(i,j)*T;if(d>R)continue;const tx=tx0+i,ty=ty0+j,fade=1-Math.max(0,(d-R*.72)/(R*.28));
      const bx=tx*T,by=ty*T;if(!ok(bx+T/2,by+T/2))continue;
      const lush=hash2(tx*.13,ty*.17);                                    // prairies plus ou moins fournies
      const ngT=Math.round(NG*(.55+lush*.7));
      for(let k=0;k<ngT&&ng<MG;k++){const x=bx+hash2(tx+k*.37,ty-k*.91)*T,y=by+hash2(ty+k*1.13,tx+k*.29)*T,s=(.75+hash2(x,y)*.6)*fade;if(s<.08)continue;
        put(carpet,ng,x,gH(x,y)-.04,y,s*1.1,s*(.8+hash2(y,x)*.6),hash2(x*.3,y*.2)*6.28);const v=.78+hash2(x*.7,y*.9)*.32;C.setRGB(.62*v,.74*v,.42*v);carpet.setColorAt(ng,C);ng++}
      const nfT=hash2(tx*.71,ty*.53)<NF/4?Math.floor(3+hash2(tx,ty)*7):0,fc=FC[(hash2(tx*.11,ty*.07)*FC.length)|0];
      for(let k=0;k<nfT&&nf<MF;k++){const x=bx+T*.3+hash2(tx*2+k,ty)*T*.4,y=by+T*.3+hash2(ty*2-k,tx)*T*.4,s=(.8+hash2(y,x)*.5)*fade;if(s<.1)continue;const r=hash2(x,y)*6.28,h=gH(x,y)-.02;
        put(stems,nf,x,h,y,s,s*(.8+hash2(x*2,y)*.5),r);put(heads,nf,x,h,y,s,s*(.8+hash2(x*2,y)*.5),r);heads.setColorAt(nf,fc);nf++}
      const nsT=hash2(tx*.31,ty*.77)<NS/2?1+(hash2(tx,ty*3)*2|0):0;
      for(let k=0;k<nsT&&ns<MS;k++){const x=bx+hash2(tx+k*3.1,ty)*T,y=by+hash2(ty-k*2.3,tx)*T,s=(.12+Math.pow(hash2(x,y),3)*.6)*fade;if(s<.06)continue;
        put(stones,ns,x,gH(x,y)-s*.25,y,s,s,hash2(y,x)*6.28,nrmAt(x,y));stones.setColorAt(ns,SCOL[(hash2(x*.5,y*.5)*5)|0]);ns++}
      if(hash2(tx*.93,ty*.41)<ND&&nd<MD){const x=bx+T/2,y=by+T/2,s=(5+hash2(tx,ty)*7)*Math.max(.3,fade);put(dirt,nd,x,gH(x,y)+.04,y,s,1,hash2(ty,tx)*6.28,nrmAt(x,y));nd++}}
    carpet.count=ng;stems.count=heads.count=nf;stones.count=ns;dirt.count=nd;
    for(const m of all){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}
  let acc=0;
  XT.frame.push(dt=>{acc+=dt;if(acc<.2)return;acc=0;try{
    const cp=camera.position,gy=gH(cp.x,cp.z),P=typeof ME!=='undefined'?ME.PL:null,m=P?P.mode:'';
    const vis=cp.y-gy<90&&!(typeof UNDER!=='undefined'&&UNDER)&&!['plane','jet','metro','inside','bizIn'].includes(m);
    if(vis!==on){on=vis;for(const o of all)o.visible=vis}if(!vis)return;
    const k=Math.floor(cp.x/(T*2))+','+Math.floor(cp.z/(T*2));if(k===key)return;key=k;rebuild(cp.x,cp.z)}catch(e){if(typeof XERR==='function')XERR('sol vivant',e)}});
  return{on:true,rebuild,count:()=>({herbe:carpet.count,fleurs:heads.count,cailloux:stones.count,terre:dirt.count})}})();
