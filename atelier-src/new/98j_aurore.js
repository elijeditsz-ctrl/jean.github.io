/* =====================================================================
   3.8i — AURORES BORÉALES : rideaux de lumière qui ondulent, rayons verts, turquoise et violets, frange rose.
   Les quatre bandes d'origine (module 89d, `window.__AUR`) sont remplacées ; la neige prend un peu leur couleur.
   ===================================================================== */
const XAUR=(()=>{const T=THREE,A=window.__AUR,PL=ME.PL;if(!A)return null;try{window.__aur2=1;const LO=MOBILE&&!XED.heavy,SG=LO?96:240,U={uT:{value:0},uK:{value:0}},S={k:0,U};
  const VS='uniform float uT;uniform vec4 uP;uniform vec2 uQ;varying vec3 vU;void main(){float s=uP.x*17.,x=position.x*uP.y;float w=sin(x*.00036+s*3.1+uT*.045)*2300.+sin(x*.00098+s*1.7-uT*.07)*1050.+sin(x*.0029+s+uT*.14)*250.;float b=sin(x*.00052+s*2.+uT*.035)*620.+sin(x*.0017+s*4.-uT*.05)*140.;vec3 p=vec3(x+sin(x*.0019+uT*.10+s)*520.,uQ.y+position.y*uP.z*(.78+.22*sin(x*.0008+s*5.+uT*.06))+b,uP.w+w);vU=vec3(x,position.y,position.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}';
  const FS='uniform float uT,uK;uniform vec4 uP;varying vec3 vU;float h(float n){return fract(sin(n*127.1+uP.x*311.7)*43758.5453);}float n1(float x){float i=floor(x),f=x-i;f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}'
    +'void main(){float x=vU.x,y=vU.y;float r=n1(x*.0062+uT*.10)*.46+n1(x*.019-uT*.21)*.32+n1(x*.055+uT*.33)*.22;r=pow(r,1.7)*2.;float a=smoothstep(.24,.74,n1(x*.00058+uT*.028+3.)*.68+n1(x*.0019-uT*.05)*.32);'
    +'float bas=smoothstep(0.,.05+.03*r,y),haut=exp(-y*(4.6-2.1*r))*(1.-smoothstep(.72,1.,y)),I=bas*haut*(.16+r)*a*(1.-smoothstep(.34,.5,abs(vU.z)));'
    +'vec3 c=mix(vec3(.13,1.,.45),vec3(.10,.78,.78),smoothstep(.10,.34,y));c=mix(c,vec3(.55,.24,1.),smoothstep(.26,.66,y));c=mix(vec3(1.,.30,.62),c,smoothstep(.015,.085,y)*.75+.25);gl_FragColor=vec4(c*I*uK*.92,1.);}';
  while(A.children.length)A.remove(A.children[0]);const G=new T.PlaneGeometry(1,1,SG,1);G.translate(0,.5,0);
  for(const[s,w,hh,z,y0,ry] of (LO?[[.13,38000,5600,-15000,3300,.10],[.57,32000,6600,-11000,3500,-.24],[.91,44000,5000,-21000,3300,.04]]:[[.13,38000,5600,-15000,3300,.10],[.57,32000,6600,-11000,3500,-.24],[.91,46000,5000,-21000,3300,.04],[.34,30000,7600,-7800,4600,.42],[.72,34000,6000,-13500,4900,-.55]])){
    const m=new T.Mesh(G,new T.ShaderMaterial({uniforms:{uT:U.uT,uK:U.uK,uP:{value:new T.Vector4(s,w,hh,z)},uQ:{value:new T.Vector2(0,y0)}},vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false,toneMapped:false}));m.rotation.y=ry;m.frustumCulled=false;m.renderOrder=-1;A.add(m)}
  const VERT=new T.Color(.20,1.,.55),tn=()=>typeof DAY!=='undefined'?DAY.t:12;
  XT.frame.push(dt=>{const t=tn(),nuit=t>19.4?Math.min(1,(t-19.4)/1.1):t<5.6?Math.min(1,(5.6-t)/1.1):0,on=PL.y<-78000&&typeof XGM!=='undefined'&&(PL.mode!=='pubIn'&&PL.mode!=='bizIn'),v=on?nuit:0;S.k+=(v-S.k)*Math.min(1,dt*1.4);if(Math.abs(v-S.k)<.004)S.k=v;A.visible=S.k>.01;if(!A.visible)return;U.uT.value+=Math.min(dt,.1);U.uK.value=S.k*(.92+.14*Math.sin(U.uT.value*.21));
    const c=camera.position,k=Math.min(1,camera.far*.80/30000);A.position.set(c.x,Math.max(0,c.y)*.96,c.z);A.scale.setScalar(k);A.updateMatrixWorld(true)});
  // la neige et les toits prennent un peu de la couleur du ciel
  if(XT.postDay)XT.postDay.push(()=>{if(S.k>.01&&typeof hemi!=='undefined'){hemi.color.lerp(VERT,.30*S.k);hemi.intensity*=1+.22*S.k}});
  return S}catch(e){XERR('aurores',e);return null}})();
