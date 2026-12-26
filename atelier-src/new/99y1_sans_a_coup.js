/* =====================================================================
   SANS À-COUP (3.8s) — les programmes de la carte graphique se préparent en parallèle.
   Avant : la première fois qu'une matière apparaissait (une façade, un tissu, un train…), le jeu se figeait le temps
   de préparer son programme, l'un après l'autre (175 rien qu'au départ). Maintenant :
   1. pendant l'écran de chargement, les programmes de tout ce qui se voit sont préparés en même temps ;
   2. en jeu, un petit objet nouveau attend son programme quelques images, et tout le reste continue de bouger
      (un grand objet, lui, n'attend jamais : pas de trou dans le décor) ;
   3. dès que l'ordinateur est tranquille, ceux des objets cachés ou construits depuis sont préparés à l'avance.
   Sans l'extension KHR_parallel_shader_compile, rien ne change. Interrupteur : ?sync dans l'adresse.
   Crochets dans la bibliothèque 3D : LIB2 de build.py (place, pret, renderer.__om = scène des ombres).
   ===================================================================== */
const XPRE=(()=>{const faux=+(window.__PRFAUX||0),st={on:false,charge:true,fr:0,par:4,l:0,lf:-1,n:0,ok:0,vol:0,att:0,forces:0,gros:0,err:0,long:0,fond:0,mat:0,attente:0};let gl,ext=null;
  try{gl=renderer.getContext();ext=gl.getExtension('KHR_parallel_shader_compile')}catch(e){}
  st.on=!!(ext||faux)&&!/[?&]sync\b/.test(location.search);st.attend=async()=>{};if(!st.on)return st;
  const W=new Set(),fini=h=>faux?performance.now()-h.__t>faux*(.5+(h.id%7)/6):gl.getProgramParameter(h.program,0x91B1);
  function verifie(h){try{if(!gl.getProgramParameter(h.program,gl.LINK_STATUS)&&!gl.isContextLost()){st.err++;const L=[gl.getProgramInfoLog(h.program),gl.getShaderInfoLog(h.vertexShader),gl.getShaderInfoLog(h.fragmentShader)].filter(Boolean).join(' · ').slice(0,700);console.error('THREE.WebGLProgram: shader error (préparé à l’avance) '+h.name+' '+L);if(typeof XERR==='function')XERR('programme '+h.name,new Error(L))}}catch(e){}}
  const pretLa=(h,f)=>{h.__ok=1;W.delete(h);st.ok++;st.long=Math.max(st.long,Math.round(performance.now()-h.__t));verifie(h);return f};
  /* un grand objet (façades, sol, ciel, route, monument) : jamais de trou, on attend son programme comme avant */
  const gros=o=>{if(!o)return false;if(o.__gr!==undefined)return o.__gr;let r=1e9;try{const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const e=o.matrixWorld.elements;r=g.boundingSphere.radius*Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]))}catch(e){}return o.__gr=!(r<22)};
  /* appelés par la bibliothèque 3D ; o = l'objet, ou null pour une ombre */
  globalThis.__PR={
    place(o){if(st.charge||gros(o))return true;if(st.lf!==st.fr){st.lf=st.fr;st.l=0}if(st.l>=st.par){st.att++;return false}st.l++;return true},
    pret(h,o){if(h.__ok)return true;const t=performance.now();
      if(h.__t===undefined){if(h.usedTimes>1){h.__ok=1;return true}h.__t=t;h.__f=st.fr;st.n++;W.add(h);if(!st.charge&&gros(o)){st.gros++;return pretLa(h,true)}st.att++;return false}
      if(!st.charge&&gros(o)){st.gros++;return pretLa(h,true)}
      if(h.__f!==st.fr){h.__f=st.fr;const f=fini(h);if(f||t-h.__t>(st.charge?20000:6000)){if(!f)st.forces++;return pretLa(h,true)}}
      st.att++;return false}};
  scene.__asy=true;renderer.__om={isScene:true,__asy:true,__om:true,background:null,fog:null,environment:null,overrideMaterial:null};
  const r0=render3D;render3D=function(){st.fr++;st.att=0;r0();if(st.att)st.attente++};
  /* ---- préparation d'un lot d'objets, visibles ou non : un seul par sorte de programme ---- */
  const vu=new WeakMap(),SG=new Set(),F=[],LI=[],cle=o=>(o.isInstancedMesh?o.instanceColor?2:1:0)+(o.isSkinnedMesh?4:0)+(o.isPoints?8:0)+(o.isSprite?16:0);
  const visible=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true},tx=t=>t?t.encoding+1+(t.mapping||0):0;
  const sorte=(m,o,k)=>{const c=o.geometry.attributes&&o.geometry.attributes.color;return[k,m.type,m.customProgramCacheKey?m.customProgramCacheKey():'',m.side,m.vertexColors,c&&c.itemSize===4,m.fog,m.flatShading,m.alphaTest,m.toneMapped,m.premultipliedAlpha,m.dithering,m.combine,m.sizeAttenuation,m.skinning,m.morphTargets,m.morphNormals,m.normalMapType,m.clearcoat>0,m.transmission>0,m.sheen?1:0,m.clipping,m.lights,m.vertexTangents,m.depthPacking,
    tx(m.map),tx(m.envMap),tx(m.emissiveMap),tx(m.lightMap),!!m.aoMap,!!m.bumpMap,!!m.normalMap,!!m.roughnessMap,!!m.metalnessMap,!!m.alphaMap,!!m.specularMap,!!m.displacementMap,!!m.gradientMap,!!m.clearcoatMap,!!m.clearcoatNormalMap,!!m.clearcoatRoughnessMap,!!m.transmissionMap,m.defines?JSON.stringify(m.defines):'',m.isShaderMaterial?m.vertexShader+m.fragmentShader:'',o.isSkinnedMesh&&o.skeleton?o.skeleton.bones.length:0].join('|')};
  /* d'abord ce que l'on voit et les grands objets (en fin de liste : on prend par la fin) */
  const liste=()=>{try{XLUM.regle(scene,camera)}catch(e){}LI.length=0;const A=[];scene.traverse(o=>{if(o.isLight)LI.push(o);const m=o.material;if(!m||!o.geometry)return;const k=cle(o);let q=0;for(const x of Array.isArray(m)?m:[m]){if(!x)continue;const v=vu.get(x)|0;if(v&(1<<k))continue;vu.set(x,v|(1<<k));const g=sorte(x,o,k);if(!SG.has(g)){SG.add(g);q=1;st.mat++}}if(q)(visible(o)?F:A).push(o)});st.vis=F.length;F.unshift(...A);return F.length};
  const P={isScene:true,__asy:true,fog:null,environment:null,overrideMaterial:null,background:null,traverseVisible(g){for(const l of LI)if(visible(l))g(l)},traverse(g){for(const o of P.lot)g(o)},lot:[]};
  const faire=k=>{P.lot=F.splice(-k);P.fog=scene.fog;P.environment=scene.environment;const cible=renderer.getRenderTarget(),n=st.n,c=st.charge,a=st.att;st.charge=true;
    try{renderer.setRenderTarget(composer&&QUALITY>0?composer.readBuffer:null);renderer.compile(P,camera)}catch(e){if(!st.erf){st.erf=1;XERR('préparation des images',e)}}finally{st.charge=c;st.att=a;renderer.setRenderTarget(cible);P.lot=[]}st.fond+=st.n-n;return st.n-n};
  /* les programmes lancés sont-ils finis ? */
  const tri=()=>{for(const h of W)if(fini(h))pretLa(h);return W.size};
  /* ---- derrière l'écran de chargement : ce qui se voit d'abord ; le reste continue pendant le jeu ---- */
  st.attend=async()=>{const t0=performance.now(),dt=()=>performance.now()-t0,dodo=ms=>new Promise(r=>setTimeout(r,ms)),dit=(p,m)=>PROG(.955+.043*p,m);
    try{const tot=liste(),reste=tot-st.vis;while(F.length>reste&&dt()<8000){if(tri()<24)faire(Math.min(6,F.length-reste));const u=(tot-F.length)/Math.max(1,st.vis);await dit(.7*u,'Préparation des images… '+Math.round(90*u)+' %');if(W.size>=24)await dodo(20)}
      while(tri()&&dt()<10000){await dit(.75,'Préparation des images… 95 %');await dodo(30)}}catch(e){XERR('préparation des images',e)}
    st.t0=Math.round(dt());let calme=0,f=st.fr,k=0;requestAnimationFrame(XFRAME);const t1=dt();
    while(dt()-t1<7000&&!document.hidden){if(st.fr!==f){f=st.fr;k++;calme=st.att?0:calme+1;if(calme>=3&&k>5||calme&&dt()-t1>3500)break}await dit(.8+.2*Math.min(1,k/8),'Dernières images…');await dodo(16)}
    st.charge=false;st.t1=Math.round(dt());st.k=k};
  /* ---- en jeu, au calme : les objets construits depuis ---- */
  let tl=0,tf=0;XT.frame.push(()=>{if(st.charge)return;const t=performance.now();if(!st.t2){st.t2=t+1500;tl=t+20000}if(t<st.t2||document.hidden)return;if(W.size)tri();if(st.att||W.size>2)return;
    if(!F.length){if(t<tl)return;tl=t+30000;liste();return}
    if(t<tf)return;const a=faire(2);tf=t+(a?120:20)});
  st.tout=()=>{liste();let n=0;while(F.length)n+=faire(20);return n};
  return st})();
