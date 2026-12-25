/* =====================================================================
   LA NUIT EN VILLE (3.8) : les lampadaires éclairaient les murs et le sol, mais pas les gens, les voitures ni les fleurs, qui restaient tout noirs.
   Dans une ville ou un village, la nuit, une lumière chaude tombe maintenant sur tout ce qui est dans la rue.
   ===================================================================== */
const XNUIT=(()=>{const H=SC('#d8b48a'),G=SC('#54402c'),S={k:0,v:.78};let ta=0,cible=0;
  function ou(){const c=camera.position;let k=0;for(const C of CITIES){const T=C.town;if(!T)continue;const dx=Math.max(0,Math.abs(c.x-T.x)-T.w/2),dy=Math.max(0,Math.abs(c.z-T.y)-T.h/2),d=Math.hypot(dx,dy);if(d<260)k=Math.max(k,1-d/260)}
    if(k<1)for(const t of TOWNS){if(t.type==='city')continue;const d=Math.hypot(c.x-t.x,c.z-t.y)-(t.r||250);if(d<140)k=Math.max(k,.8*(d<0?1:1-d/140))}return k*Math.max(0,Math.min(1,(300-c.y)/220))}
  XT.postDay=XT.postDay||[];XT.postDay.push(()=>{const n=NIGHTU.value;if(n<.03){S.k=0;return}const m=ME.PL.mode;if((XT.modes[m]&&XT.modes[m].indoor)||m==='pubIn'||m==='dive'||m==='space'||m==='metro'||m==='inside'||m==='bizIn'||(typeof UNDER!=='undefined'&&UNDER)||(ME.PL.view==='in'&&m!=='walk')||(typeof TWALK!=='undefined'&&TWALK.S.on))return;/* dedans, chaque lieu a sa propre lumière */
    const t=performance.now();if(t>ta||t<ta-900){ta=t+300;cible=ou()}S.k+=(cible-S.k)*.12;const k=S.k*n;if(k<.01)return;hemi.color.lerp(H,.9*k);hemi.groundColor.lerp(G,.85*k);hemi.intensity+=(S.v-hemi.intensity)*k});
  /* 3.8h : vues de loin (avion, colline, viaduc), les rues gardent la lueur orange des lampadaires */
  const loin=(m,k)=>{if(!m||!m.isMaterial)return;const o=m.onBeforeCompile,ck=m.customProgramCacheKey;m.onBeforeCompile=(sh,r)=>{if(o)o.call(m,sh,r);sh.uniforms.uNl=NIGHTU;sh.vertexShader='varying vec3 vNl;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n#ifdef USE_INSTANCING\nvNl=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvNl=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif');
      sh.fragmentShader='uniform float uNl;varying vec3 vNl;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
if(uNl>.01){float fl=smoothstep(240.,1000.,length(vViewPosition));if(fl>0.){float lp=.5+.5*cos(vNl.x*.2094)*cos(vNl.z*.2094);totalEmissiveRadiance+=uNl*fl*vec3(1.,.56,.22)*${k.toFixed(3)}*(.35+1.1*lp*lp);}}`)};
    m.customProgramCacheKey=function(){return(ck?ck.call(this):'')+'|nl'+k};m.needsUpdate=true};
  try{loin(streetMats.sm,.20);loin(streetMats.im,.26);loin(streetMats.pm,.13);loin(streetMats.wm,.07)}catch(e){XERR('rues de nuit',e)}
  /* l'eau des bassins et des fontaines bouge */XT.frame.push(dt=>{EAUF.U.uTe.value=(EAUF.U.uTe.value+dt)%6283});
  return S})();
