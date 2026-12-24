/* régie : l'horloge du jeu n'avance que quand on le demande, d'un pas exact ; caméra libre ou normale ; images clés avec profondeur */
window.REG=(()=>{const R0=window.__raf0||(window.__raf0=window.requestAnimationFrame.bind(window)),P0=window.__pn0||(window.__pn0=performance.now.bind(performance)),nul=()=>true;let on=false,t=0,W=1280,H=720,K=null;
  function taille(w,h){W=w;H=h;renderer.setPixelRatio(1);renderer.setSize(w,h,false);if(composer){composer.setPixelRatio&&composer.setPixelRatio(1);composer.setSize(w,h);if(fxaaPass)fxaaPass.material.uniforms.resolution.value.set(1/w,1/h)}K=null}
  function start(q,w,h){if(!on){on=true;renderer.domElement.style.visibility="hidden";t=P0()+50;performance.now=()=>t;window.requestAnimationFrame=f=>(f===XFRAME||f===frame)?0:R0(f)}qUser=true;RSAUTO=false;RSCALE=1;const Q=q==null?1:q;if(QUALITY!==Q||W!==(w||1280)){QUALITY=Q;try{applyQuality()}catch(e){}}window.__noAO=Q<2?1:0;taille(w||1280,h||720);return on}
  function stop(){if(!on)return;on=false;renderer.domElement.style.visibility="visible";performance.now=P0;window.requestAnimationFrame=R0;R0(XFRAME)}
  /* n pas de dt secondes sans dessiner */
  function sim(n,dt){const o=XT.render;XT.render=nul;try{for(let i=0;i<n;i++){t+=(dt||.0333)*1000;frame(t)}}finally{XT.render=o}return t}
  /* n petits pas, le dernier est dessiné */
  function pas(dt,n){n=n||2;if(n>1)sim(n-1,dt/n);t+=dt/n*1000;if(renderer.domElement.width!==W||renderer.domElement.height!==H)taille(W,H);frame(t)}
  const jpg=q=>renderer.domElement.toDataURL('image/jpeg',q||.93).slice(23);
  /* caméra libre : [x,y,z, tx,ty,tz], champ, portée des ombres */
  function cam(c,fov,o){if(!c){window.__camAll=0;window.__camOv=null;return}window.__camAll=1;window.__camOv=c;window.__fov=fov||46;const d=Math.hypot(c[0]-c[3],c[1]-c[4],c[2]-c[5]);window.__cs=Math.min(d,o||200)}
  /* redessine sans faire avancer le temps, depuis une caméra précise */
  function vue(c,fov){camera.position.set(c[0],c[1],c[2]);camera.up.set(0,1,0);camera.lookAt(c[3],c[4],c[5]);camera.fov=fov;camera.aspect=W/H;camera.near=.3;camera.far=20000;camera.updateProjectionMatrix();camera.updateMatrixWorld(true);if(typeof sky!=='undefined'&&sky)sky.position.copy(camera.position);render3D()}
  function prof(){if(!K){K={};K.rt=new THREE.WebGLRenderTarget(W,H,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});K.rt.depthTexture=new THREE.DepthTexture(W,H,THREE.UnsignedIntType);K.rt.texture.encoding=composer&&QUALITY>0?composer.renderTarget1.texture.encoding:renderer.outputEncoding;K.o=new THREE.WebGLRenderTarget(W,H,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});
      K.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({uniforms:{t:{value:K.rt.depthTexture},n:{value:.3},f:{value:20000}},depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'precision highp float;varying vec2 v;uniform sampler2D t;uniform float n,f;void main(){float z=texture2D(t,v).x;float d=n*f/(f-z*(f-n));float e=z>=.9999999?65535.:clamp(log(d/.3)/log(1e5),0.,1.)*65499.;float h=floor(e/256.);gl_FragColor=vec4(h/255.,(e-h*256.)/255.,0.,1.);}'}));K.q.frustumCulled=false;K.s=new THREE.Scene();K.s.add(K.q);K.c=new THREE.Camera();K.b=new Uint8Array(W*H*4)}
    const au=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;renderer.setRenderTarget(K.rt);renderer.clear();renderer.render(scene,camera);const u=K.q.material.uniforms;u.n.value=camera.near;u.f.value=camera.far;renderer.setRenderTarget(K.o);renderer.render(K.s,K.c);renderer.readRenderTargetPixels(K.o,0,0,W,H,K.b);renderer.setRenderTarget(null);renderer.shadowMap.autoUpdate=au;
    const o=new Uint8Array(W*H*2);for(let q=0;q<H;q++)for(let i=0;i<W;i++){const s=((H-1-q)*W+i)*4,d=(q*W+i)*2;o[d]=K.b[s+1];o[d+1]=K.b[s]}let S='';for(let i=0;i<o.length;i+=32766)S+=String.fromCharCode.apply(null,o.subarray(i,i+32766));return btoa(S)}
  /* une image clé : couleur + profondeur */
  function cle(c,fov){vue(c,fov);const j=jpg(.95);return JSON.stringify([j,prof()])}
  /* décor : heure, météo, niveau de détail, chargement des zones */
  function decor(o){const D=ME._d,PL=ME.PL;o=o||{};D.closeDlgIf();try{selectTrain(PL.idx)}catch(e){}if(o.mode!==null){D.setCtrl(true);if(PL.mode!==(o.mode||'walk')){try{if(PL.mode==='pubIn')INTX.exit()}catch(e){}D.setMode(o.mode||'walk')}}PL.fp=!!o.fp;DAY.speed=0;DAY.mode='cycle';DAY.t=o.h==null?10.5:o.h;WEATHER.rain=WEATHER.tr=o.pluie||0;WEATHER.clouds=WEATHER.tc=o.nu==null?.22:o.nu;WEATHER.next=99;WEATHER.storm=o.orage||0;if(o.p){PL.x=o.p[0];PL.y=o.p[1];PL.h=null}if(o.hd!=null)PL.hd=o.hd;yawOff=o.yo||0;pitchOff=o.po||0;zoomMul=o.z||1;cam(null);CHUNKS.C.k=o.zone||'grande';sim(o.n||20,.05);for(let i=0;i<(o.ch||200);i++)CHUNKS.tick(.6);sim(6,.05);ME3V(o.moi!==false);return JSON.stringify([PL.mode,PL.x|0,PL.y|0,+DAY.t.toFixed(2),XT.errs.slice(-2).map(e=>e.m)])}
  function ME3V(v){try{ME._d.ME3.visible=v}catch(e){}}
  const orb=(x,h,y,yaw,pi,d)=>[x+Math.cos(yaw)*Math.cos(pi)*d,h+Math.sin(pi)*d,y+Math.sin(yaw)*Math.cos(pi)*d,x,h,y];
  const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u),dx=u=>u*u*(3-2*u);
  const sol=(x,y,h)=>Math.max(gH(x,y),SEA_LEVEL)+(h||0);
  return{start,stop,sim,pas,jpg,cam,vue,cle,decor,orb,mix,dx,sol,taille,ME3V,t:()=>t,on:()=>on}})();1
;/* caméra calculée à chaque image (u de 0 à 1, t en secondes), après le mouvement des acteurs */
if(!window.__cfW){window.__cfW=1;const _u=updateCamera;updateCamera=function(dt,T,SS){const f=window.__camFn;if(f){let c;try{c=f(REG.u||0,REG.s||0)}catch(e){window.__cfE=String(e)}if(c){window.__camAll=1;window.__camOv=c.slice(0,6);window.__fov=c[6]||46;window.__cs=c[7]||Math.min(200,Math.hypot(c[0]-c[3],c[1]-c[4],c[2]-c[5]))}}_u(dt,T,SS)}}
REG.u=0;REG.s=0;
/* remet tout à zéro entre deux plans */
REG.raz=()=>{const D=ME._d,PL=ME.PL;window.__camFn=null;window.__camOv=null;window.__camAll=0;window.__suiv=null;window.__suivM=null;window.__suivi=null;window.__symHold=null;window.__symO=null;window.__rang=null;window.__verFr=null;window.__cmp=null;window.__nv=null;REG.av=null;if(window.__vog)window.__vog.v=0;for(const k in D.K)D.K[k]=0;D.closeDlgIf();try{LIFE.toggle(false)}catch(e){}try{WORLD2.dash(false)}catch(e){}try{if(XVOL.S.on)XVOL.fermer()}catch(e){}try{if(PL.mode==='pubIn')INTX.exit()}catch(e){}PL.auto=null;PL.sitI=null;PL.fp=false;REG.ME3V(true);yawOff=0;pitchOff=0;zoomMul=1;D.toast=window.__t0||(window.__t0=D.toast);return 1};
/* une image de film : i-ème, à ips images par seconde, sur n */
REG.im=(i,n,ips,sub,q)=>{REG.u=n>1?i/(n-1):0;REG.s=i/ips;if(REG.av)REG.av(REG.u,REG.s,i);if(i===0)REG.pas(.0005,1);else REG.pas(1/ips,sub||2);return REG.jpg(q||.92)};
/* couche d'interface : tout sauf la 3D, fond transparent */
REG.couche=on=>{const c=renderer.domElement;document.documentElement.style.background=on?'transparent':'';document.body.style.background=on?'transparent':'';let s=document.getElementById('__cou');if(!s){s=document.createElement('style');s.id='__cou';document.head.appendChild(s)}s.textContent=on?'#__hideui{}canvas#c,#gl{visibility:hidden!important}#licBadge,#tgvmHome{display:none!important}*{animation-duration:0s!important;transition-duration:0s!important;caret-color:transparent!important}':'';return 1};
/* centre d'un bouton (par texte ou sélecteur), en pixels de page */
REG.ou=(q)=>{let e=null;if(/^[#.\[]/.test(q))e=document.querySelector(q);else{const L=[...document.querySelectorAll('button,.mebtn,[data-go],label,summary,a')].filter(b=>b.offsetParent&&b.textContent.includes(q));L.sort((a,b)=>a.textContent.length-b.textContent.length);e=L[0]}if(!e)return null;e.scrollIntoView&&e.scrollIntoView({block:'nearest'});const r=e.getBoundingClientRect();window.__el=e;return JSON.stringify([r.left+r.width/2,r.top+r.height/2,r.width,r.height])};
REG.clic=()=>{const e=window.__el;if(e)e.click();return !!e};
REG.app=k=>{ME._d.closeDlgIf();LIFE.toggle(false);LIFE.toggle(true);const u=[...document.querySelectorAll('button')].find(b=>/déverrouiller/.test(b.textContent)&&b.offsetParent);if(u)u.click();if(k){const b=document.querySelector('[data-go="'+k+'"]');if(b)b.click();else XT.phoneApps[k]&&XT.phoneApps[k]()}return 1};
/* disposition « le jeu avant tout », avec la petite carte */
REG.dispo=()=>{UI2.C.lay='plein';UI2.C.hide.plein={mini:1};UI2.apply();return document.body.className};1
