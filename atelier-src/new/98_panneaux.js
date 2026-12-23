/* =====================================================================
   PANNEAUX 3.3 — les enseignes et panneaux à texte visibles des deux côtés se lisaient à l'envers
   (en miroir) quand on les regardait de dos. L'image est maintenant retournée sur la face arrière.
   ===================================================================== */
(()=>{const T=THREE,seen=new WeakSet();
  function fix(m){if(seen.has(m))return;seen.add(m);const prev=m.onBeforeCompile,k0=m.customProgramCacheKey?m.customProgramCacheKey.call(m):'';m.onBeforeCompile=(sh,r)=>{if(prev)prev.call(m,sh,r);sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',T.ShaderChunk.map_fragment).replace('texture2D( map, vUv )','texture2D( map, gl_FrontFacing ? vUv : vec2( 1.0 - vUv.x, vUv.y ) )')};m.customProgramCacheKey=()=>k0+'|dos';m.needsUpdate=true}
  // un panneau : plan simple, image de texte plus large que haute, affichée une seule fois
  function look(o){if(!o.isMesh||o.isInstancedMesh)return;const m=o.material,g=o.geometry;if(!m||Array.isArray(m)||!m.isMeshBasicMaterial||m.side!==T.DoubleSide||!m.map||!g||g.type!=='PlaneGeometry'||!g.parameters)return;const p=g.parameters,r=m.map.repeat;if(p.width/p.height<1.2||p.width>2000||r.x!==1||r.y!==1)return;fix(m)}
  const run=()=>{try{scene.traverse(look)}catch(e){XERR('panneaux',e)}};
  // plusieurs lieux se construisent quelques secondes après le démarrage : on repasse, puis toutes les 20 secondes
  XT.ready.push(()=>{run();for(const s of[4,9,20])setTimeout(run,s*1000)});let t=performance.now();XT.frame.push(()=>{const n=performance.now();if(n-t>20000){t=n;run()}})})();
