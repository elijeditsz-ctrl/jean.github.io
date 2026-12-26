/* =====================================================================
   LA NUIT EN VILLE (3.8) : les lampadaires éclairaient les murs et le sol, mais pas les gens, les voitures ni les fleurs, qui restaient tout noirs.
   Dans une ville ou un village, la nuit, une lumière chaude tombe maintenant sur tout ce qui est dans la rue.
   ===================================================================== */
const XNUIT=(()=>{const H=SC('#d8b48a'),G=SC('#54402c'),S={k:0,v:.78};let ta=0,cible=0;
  function ou(){const c=camera.position;let k=0;for(const C of CITIES){const T=C.town;if(!T)continue;const dx=Math.max(0,Math.abs(c.x-T.x)-T.w/2),dy=Math.max(0,Math.abs(c.z-T.y)-T.h/2),d=Math.hypot(dx,dy);if(d<260)k=Math.max(k,1-d/260)}
    if(k<1)for(const t of TOWNS){if(t.type==='city')continue;const d=Math.hypot(c.x-t.x,c.z-t.y)-(t.r||250);if(d<140)k=Math.max(k,.8*(d<0?1:1-d/140))}if(k<=0)return 0;/* 3.8r : cette lumière chaude reste dans la rue ; au-dessus des toits, la ville reprend le bleu de la nuit (avant : toits et neige tout bruns) */const a=c.y-gH(c.x,c.z);return k*(a<16?1:Math.max(.10,1-(a-16)/46))*Math.max(0,Math.min(1,(300-a)/150))}
  XT.postDay=XT.postDay||[];XT.postDay.push(()=>{const n=NIGHTU.value;if(n<.03){S.k=0;return}const m=ME.PL.mode;if((XT.modes[m]&&XT.modes[m].indoor)||m==='pubIn'||m==='dive'||m==='space'||m==='metro'||m==='inside'||m==='bizIn'||(typeof UNDER!=='undefined'&&UNDER)||(ME.PL.view==='in'&&m!=='walk')||(typeof TWALK!=='undefined'&&TWALK.S.on))return;/* dedans, chaque lieu a sa propre lumière */
    const t=performance.now();if(t>ta||t<ta-900){ta=t+300;cible=ou()}S.k+=(cible-S.k)*.12;const k=S.k*n;if(k<.01)return;hemi.color.lerp(H,.9*k);hemi.groundColor.lerp(G,.85*k);hemi.intensity+=(S.v-hemi.intensity)*k});
  /* 3.8h : vues de loin (avion, colline, viaduc), les rues gardent la lueur orange des lampadaires */
  const UH={value:0};/* 3.8r : 1 quand on survole (avion, hélicoptère, tour) : les avenues dessinent des traits de lumière */
  const loin=(m,k)=>{if(!m||!m.isMaterial)return;const o=m.onBeforeCompile,ck=m.customProgramCacheKey;m.onBeforeCompile=(sh,r)=>{if(o)o.call(m,sh,r);sh.uniforms.uNl=NIGHTU;sh.uniforms.uNh=UH;sh.vertexShader='varying vec3 vNl;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n#ifdef USE_INSTANCING\nvNl=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvNl=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif');
      sh.fragmentShader='uniform float uNl,uNh;varying vec3 vNl;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
if(uNl>.01){float fl=smoothstep(240.,1000.,length(vViewPosition));if(fl>0.){float lp=.5+.5*cos(vNl.x*.2094)*cos(vNl.z*.2094);totalEmissiveRadiance+=uNl*fl*vec3(1.,.56,.22)*${k.toFixed(3)}*(.35+1.1*lp*lp)*(1.+3.2*uNh);}}`)};
    m.customProgramCacheKey=function(){return(ck?ck.call(this):'')+'|nl'+k};m.needsUpdate=true};
  try{loin(streetMats.sm,.20);loin(streetMats.im,.26);loin(streetMats.pm,.13);loin(streetMats.wm,.07)}catch(e){XERR('rues de nuit',e)}
  /* 3.8r : la lumière des villes monte dans le ciel : un dôme orangé au-dessus de chacune, qu'on voit de loin, depuis la campagne, la mer ou l'avion */
  const DOME=(()=>{try{const L=[];for(const C of CITIES){const T=C.town;if(T)L.push([T.x,gH(T.x,T.y),T.y,Math.max(T.w,T.h)/2,1])}for(const t of TOWNS)if(t.type!=='city')L.push([t.x,gH(t.x,t.y),t.y,(t.r||250)*1.25,.42]);
    const b=new THREE.PlaneGeometry(2,1,1,1),g=new THREE.InstancedBufferGeometry();g.index=b.index;g.setAttribute('position',b.attributes.position);const A=new Float32Array(L.length*4),K=new Float32Array(L.length);L.forEach((q,i)=>{A.set(q.slice(0,4),i*4);K[i]=q[4]});g.setAttribute('aP',new THREE.InstancedBufferAttribute(A,4));g.setAttribute('aK',new THREE.InstancedBufferAttribute(K,1));g.instanceCount=L.length;
    const U={uN:NIGHTU,uF:{value:0},uC:{value:0}},m=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false,
      vertexShader:`attribute vec4 aP;attribute float aK;uniform float uN,uF,uC;varying vec2 vU;varying float vA;
void main(){vec3 d=cameraPosition-aP.xyz;float l=max(1.,length(d.xz)),R=aP.w;vec3 r=vec3(d.z,0.,-d.x)/l;vU=vec2(position.x,position.y+.5);vA=aK*uN*(1.+.5*uC)*smoothstep(.30,1.15,l/R)*exp(-l*uF);
vec3 p=aP.xyz+r*position.x*R*1.7+vec3(0.,vU.y*R*.72-R*.03,0.);gl_Position=vA<.004?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader:`varying vec2 vU;varying float vA;
void main(){float x=1.-vU.x*vU.x,a=x*x*x*(exp(-vU.y*4.2)-.015)*vA;a=max(0.,a+(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.012*step(.004,a));gl_FragColor=vec4(vec3(1.,.50,.19)*a*.47,1.);}`});
    const o=new THREE.Mesh(g,m);o.frustumCulled=false;o.renderOrder=-1;o.visible=false;scene.add(o);return{o,U,n:L.length}}catch(e){XERR('dôme de lumière',e);return null}})();
  XT.postDay.push(()=>{const y=camera.position.y,n=NIGHTU.value;UH.value=Math.max(0,Math.min(1,(y-110)/520));if(!DOME)return;const m=ME.PL.mode,v=n>.03&&m!=='space'&&m!=='dive'&&m!=='metro'&&y<9000&&!(typeof UNDER!=='undefined'&&UNDER);DOME.o.visible=v;if(v){DOME.U.uF.value=(scene.fog&&scene.fog.density||0)*.32;DOME.U.uC.value=typeof WEATHER!=='undefined'?WEATHER.clouds:0}});
  S.DOME=DOME;S.UH=UH;
  /* l'eau des bassins et des fontaines bouge */XT.frame.push(dt=>{EAUF.U.uTe.value=(EAUF.U.uTe.value+dt)%6283});
  return S})();
