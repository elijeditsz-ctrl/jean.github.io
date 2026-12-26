/* =====================================================================
   LAMPES UTILES SEULEMENT (3.8s) — chaque lampe ponctuelle était calculée pour chaque point de l'image, même éteinte,
   même à 100 km : 25 lampes (dont une par hôtel du monde). Maintenant :
   · seules les plus proches et les plus fortes comptent (XLUM.K), les autres sont mises de côté pour l'image ;
   · leur nombre ne change jamais (des lampes éteintes complètent), donc plus de grand arrêt quand un feu s'allume ;
   · un point hors de portée d'une lampe ne fait aucun calcul pour elle.
   ===================================================================== */
const XLUM=(()=>{const st={K:3,on:true,n:0,vues:0,L:[],D:[]};if(typeof THREE==='undefined'||!THREE.PointLight)return st;
  /* 1. dans les programmes : rien à calculer si la lampe n'éclaire pas ce point */
  {const C=THREE.ShaderChunk,k='lights_fragment_begin',a='RE_Direct( directLight, geometry, material, reflectedLight );',i=C[k].indexOf(a);if(i>0)C[k]=C[k].slice(0,i)+'if ( directLight.visible ) { '+a+' }'+C[k].slice(i+a.length)}
  /* 2. toutes les lampes créées sont notées */
  const P0=THREE.PointLight,L=st.L;const P1=function(...a){const l=new P0(...a);l.__pl=1;L.push(l);return l};P1.prototype=P0.prototype;THREE.PointLight=P1;
  /* 0 : ailleurs que dans le monde (portrait, espace…), on n'y touche pas ; 1 : dans un objet caché ; 2 : visible */
  const ou=(l,scene)=>{let v=2,o=l.parent;for(;o;o=o.parent){if(!o.visible)v=1;if(o===scene)return v}return 0};
  /* 3. avant chaque image : les K plus utiles */
  st.regle=(scene,cam)=>{if(!st.on)return;const D=st.D;while(D.length<st.K){const d=new P0(0xffffff,0,1,2);d.position.set(0,-5e4,0);d.name='lampe éteinte';scene.add(d);d.updateMatrixWorld(true);D.push(d)}
    const e=cam.matrixWorld.elements,cx=e[12],cy=e[13],cz=e[14],T=[],M=[];
    for(let i=L.length-1;i>=0;i--){const l=L[i];if(l.__mis===undefined||l.visible!==l.__mis)l.__v=l.visible;/* un module vient de l'allumer ou de l'éteindre */const q=ou(l,scene);if(!q){if(l.__mis===false){l.visible=l.__v;l.__mis=undefined}continue}M.push(l);l.__s=0;
      if(l.__v&&l.intensity>.002&&q===2){const w=l.matrixWorld.elements;if(!l.__vu){l.__vu=1;l.updateWorldMatrix(true,false)}const R=l.distance||400,d=Math.max(0,Math.hypot(w[12]-cx,w[13]-cy,w[14]-cz)-R);l.__s=l.intensity*Math.max(l.color.r,l.color.g,l.color.b)*R*R/((d+R*.6)*(d+R*.6));if(l.__s>.0006)T.push(l)}}
    T.sort((a,b)=>b.__s-a.__s);const n=Math.min(st.K,T.length);st.n=n;st.vues=T.length;for(const l of M)l.visible=l.__mis=false;for(let i=0;i<n;i++)T[i].visible=T[i].__mis=true;for(let i=0;i<D.length;i++)D[i].visible=i<st.K-n};
  return st})();
