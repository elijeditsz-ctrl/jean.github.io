/* =====================================================================
   OMBRES DE CONTACT PLUS LÉGÈRES (3.8s) — qualités Ultra, Cinéma et Ultime.
   L'image est la même, mais la deuxième passe (celle qui mesure les creux et les coins) ne fait plus de travail inutile :
   elle ne redessine plus les ombres du soleil, ne parcourt plus trois fois les 47 000 objets du monde
   et s'arrête à 500 m (au-delà, ces ombres fines ne se voient pas).
   ===================================================================== */
const XAO=(()=>{if(!aoPass)return null;const H=[],c2=new THREE.PerspectiveCamera(),FA=1100,mn=aoPass.minDistance,mx=aoPass.maxDistance,st={on:true,n:0};c2.matrixAutoUpdate=false;
  const ov0=aoPass.overrideVisibility,rv0=aoPass.restoreVisibility,ro0=aoPass.renderOverride,cacher=o=>{if(o.visible){o.visible=false;H.push(o)}};let neuf=false;
  /* ce qui vient d'être dessiné est déjà rangé dans deux listes : on y cache ce qui est transparent, les traits et les points */
  aoPass.overrideVisibility=function(){if(!st.on)return ov0.apply(this,arguments);H.length=0;neuf=true;const l=renderer.renderLists.get(scene,0);
    for(const it of l.transparent){const o=it.object;if(o&&!Array.isArray(o.material))cacher(o)}
    for(const it of l.opaque){const o=it.object;if(o&&(o.isSprite||o.isLine||o.isPoints||o.material&&!Array.isArray(o.material)&&o.material.alphaTest>0))cacher(o)}st.n=H.length};
  aoPass.restoreVisibility=function(){if(!neuf)return rv0.apply(this,arguments);neuf=false;for(let i=H.length-1;i>=0;i--)H[i].visible=true;H.length=0};
  aoPass.renderOverride=function(r,m){if(!st.on)return ro0.apply(this,arguments);const k=this.camera,U=this.ssaoMaterial.uniforms,sm=r.shadowMap.autoUpdate,au=scene.autoUpdate,V=typeof XVUE!=='undefined'?XVUE.st:null;
    c2.fov=k.fov;c2.aspect=k.aspect;c2.zoom=k.zoom;c2.near=k.near;c2.far=Math.max(k.near+1,Math.min(k.far,FA));c2.view=k.view;c2.layers.mask=k.layers.mask;c2.updateProjectionMatrix();c2.matrix.copy(k.matrixWorld);c2.matrixWorld.copy(k.matrixWorld);c2.matrixWorldInverse.copy(k.matrixWorldInverse);
    U.cameraNear.value=c2.near;U.cameraFar.value=c2.far;U.cameraProjectionMatrix.value.copy(c2.projectionMatrix);U.cameraInverseProjectionMatrix.value.copy(c2.projectionMatrixInverse);/* mêmes distances réelles qu'avant */const d=(k.far-k.near)/(c2.far-c2.near);this.minDistance=mn*d;this.maxDistance=mx*d;
    this.camera=c2;r.shadowMap.autoUpdate=false;scene.autoUpdate=false;if(V)V.ao=1;try{ro0.apply(this,arguments)}finally{this.camera=k;r.shadowMap.autoUpdate=sm;scene.autoUpdate=au;if(V)V.ao=0}};
  return{st,coupe:v=>{st.on=!v;if(v){aoPass.minDistance=mn;aoPass.maxDistance=mx}}}})();
/* lampes : les plus utiles d'abord, nombre fixe (voir 00r_lampes) ; l'ULTIME en garde deux de plus pour la lumière du visage */
XLUM.K=XED.k==='ultime'?5:3;{const r0=render3D;render3D=function(){try{XLUM.regle(scene,camera)}catch(e){if(!XLUM.err){XLUM.err=1;XERR('lampes',e)}}r0()};XLUM.regle(scene,camera)}
