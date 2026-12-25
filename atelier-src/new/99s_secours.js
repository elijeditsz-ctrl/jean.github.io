/* =====================================================================
   SECOURS 3.4 — si la carte graphique décroche (mémoire pleine, ordinateur sorti de veille), la partie est gardée et le jeu
   se relance tout seul au même endroit. Si ça recommence, l'image est un peu allégée.
   ===================================================================== */
const XSOS=(()=>{const K='tgvm_sos',LS='tgvm_regl_'+XED.k;let fait=0;
  const lire=()=>{try{return(JSON.parse(sessionStorage.getItem(K))||[]).filter(x=>Date.now()-x<9e5)}catch(e){return[]}};
  function dire(t,b){const d=document.createElement('div');d.id='sos';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#0b1016;color:#fff;display:flex;flex-direction:column;gap:16px;align-items:center;justify-content:center;text-align:center;padding:24px;font:600 21px/1.5 var(--display)';d.innerHTML='<div style="font-size:54px">🔧</div><div>'+t+'</div>';if(b){const q=document.createElement('button');q.className='mebtn pri';q.style.cssText='font-size:19px;padding:12px 22px';q.textContent='🔄 Relancer le jeu';q.onclick=()=>{try{sessionStorage.removeItem(K)}catch(e){}location.reload()};d.appendChild(q)}document.body.appendChild(d)}
  function alleger(){try{const r=JSON.parse(localStorage.getItem(LS)||'{}')||{};for(const k of['far','dens','people','traf','life'])r[k]=Math.max(.4,Math.round((r[k]||1)*7)/10);localStorage.setItem(LS,JSON.stringify(r));sessionStorage.setItem(K+'_a','1');/* deuxième panne : on garde seulement le pays de départ (réglable dans Réglages) */if(localStorage.getItem('tgvm_petit')!=='0')localStorage.setItem('tgvm_petit','1')}catch(e){}}
  renderer.domElement.addEventListener('webglcontextlost',()=>{if(fait)return;fait=1;const L=lire();L.push(Date.now());try{sessionStorage.setItem(K,JSON.stringify(L))}catch(e){}if(L.length>1)alleger();
    if(L.length>3)dire('Ton appareil manque de mémoire.<br>Ferme quelques onglets, puis relance. Ta partie est gardée.',1);else{dire('L’image s’est coupée un instant.<br>Ta partie est gardée, le jeu redémarre tout seul…');setTimeout(()=>location.reload(),1500)}});
  if(lire().length)XT.ready.push(()=>setTimeout(()=>{let a=0;try{a=sessionStorage.getItem(K+'_a');sessionStorage.removeItem(K+'_a')}catch(e){}ME._d.toast(a?'🔧 Jeu relancé, avec une image un peu plus légère (📱 Éditions pour changer)':'🔧 Jeu relancé tout seul, ta partie est là')},4200));
  return{lire,alleger}})();
/* devant la villa, la caméra se retrouvait au-dessus du balcon : une dalle blanche cachait la moitié de l'écran. Elle reste devant. */
XT.camLate=(()=>{const prev=XT.camLate,PL=ME.PL,B=12.9;return()=>{if(prev&&prev())return true;if(!follow||PL.mode!=='walk'||PL.fp||PL.h==null)return false;const[X,Z]=ELOC(PL.x,PL.y);if(X<B+1.5||X>45||Z<-52||Z>82)return false;const c=camera.position,cX=ELOC(c.x,c.z)[0];if(cX>=B||c.y-PL.h<7.5)return false;const k=Math.max(.16,(X-B)/(X-cX)),t=PL.h+3.4;c.x=PL.x+(c.x-PL.x)*k;c.z=PL.y+(c.z-PL.y)*k;c.y=t+(c.y-t)*k;return false}})();
/* deux séries d'objets qui partagent la même matière, l'une avec des couleurs et l'autre sans (la neige des toits de Valneige), figeaient l'image :
   on donne du blanc à celles qui n'ont pas de couleur. Fait au départ, puis aussitôt si le cas se présente. */
const XSERIE=(()=>{function repare(){const C=new Set(),N=[];let n=0;scene.traverse(o=>{if(!o.isInstancedMesh)return;const L=Array.isArray(o.material)?o.material:[o.material];if(o.instanceColor)for(const m of L)C.add(m);else N.push([o,L])});
    for(const[o,L]of N)if(L.some(m=>C.has(m))){o.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(o.instanceMatrix.count*3).fill(1),3);n++}return n}
  XT.ready.push(()=>{try{repare()}catch(e){XERR('séries',e)}setTimeout(()=>{try{repare()}catch(e){}},8000)});
  return{repare}})();
