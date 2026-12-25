/* =====================================================================
   CIEL 3.4 — un vrai ciel : bleu profond au zénith, horizon clair raccordé à la brume, soleil et halo,
   levers et couchers orange et roses, nuages dessinés par le calcul (cumulus éclairés par le soleil,
   voile de cirrus, ciel d'orage), Voie lactée la nuit. Remplace les taches grises d'avant.
   ===================================================================== */
const XCIEL=(()=>{const T=THREE;if(typeof sky==='undefined'||!sky)return{on:false};
  const HV=!!XED.detail,LOW=(MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy;
  /* bruit doux qui se répète sans couture (4 canaux décalés) */
  const N=LOW?128:256,noise=(()=>{const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N),D=im.data,L=N/8,R=mulberry(77),V=[0,1,2,3].map(()=>Float32Array.from({length:L*L},()=>R()));
    const s=(v,x,y)=>{const xi=Math.floor(x),yi=Math.floor(y);let fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);const a=(yi%L)*L,b=((yi+1)%L)*L,i=xi%L,j=(xi+1)%L;return(v[a+i]*(1-fx)+v[a+j]*fx)*(1-fy)+(v[b+i]*(1-fx)+v[b+j]*fx)*fy};
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=(y*N+x)*4;for(let q=0;q<3;q++)D[k+q]=255*s(V[q],x/8,y/8);D[k+3]=255}g.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearFilter;t.generateMipmaps=false;return t})();
  const U={sunPosition:{value:new T.Vector3(0,1,0)},turbidity:{value:4},rayleigh:{value:1},mieCoefficient:{value:.004},mieDirectionalG:{value:.8},up:{value:new T.Vector3(0,1,0)},
    uN:{value:noise},uF:{value:new T.Color(.72,.83,.93)},uDay:{value:1},uDusk:{value:0},uCl:{value:.2},uRn:{value:0},uSt:{value:0},uT:{value:0},uFl:{value:0},uAlt:{value:0},uSun:{value:new T.Vector3(0,1,0)},uEM:{value:0},uEt:{value:0}};
  const m=new T.ShaderMaterial({uniforms:U,side:T.BackSide,depthWrite:false,depthTest:true,fog:false,toneMapped:false,
    vertexShader:'varying vec3 vD;void main(){vD=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
    fragmentShader:`precision highp float;varying vec3 vD;uniform sampler2D uN;uniform vec3 uF,uSun;uniform float uDay,uDusk,uCl,uRn,uSt,uT,uFl,uAlt,uEM,uEt;
    const mat2 RO=mat2(.809,.588,-.588,.809);
    float fb(vec2 p){float s=texture2D(uN,p).r*.5;p=RO*p*2.07+.13;s+=texture2D(uN,p).g*.25;p=RO*p*2.05+.37;s+=texture2D(uN,p).b*.125;${LOW?'':'p=RO*p*2.03+.71;s+=texture2D(uN,p).r*.0625;'}${HV?'p=RO*p*2.04+.23;s+=texture2D(uN,p).g*.036;p=RO*p*2.05+.51;s+=texture2D(uN,p).b*.02;':''}return s*${LOW?'1.143':HV?'1.008':'1.067'};}
    void main(){vec3 d=normalize(vD),s=normalize(uSun);float y=max(d.y,0.),sd=max(dot(d,s),0.);
      // dégradé du jour, du crépuscule et de la nuit
      vec3 zen=mix(vec3(.016,.026,.066),vec3(.13,.37,.76),uDay),mid=mix(vec3(.028,.045,.10),vec3(.36,.62,.90),uDay);
      zen=mix(zen,vec3(.17,.20,.44),uDusk*.75);mid=mix(mid,vec3(.72,.47,.52),uDusk*.7);
      vec3 c=mix(mid,zen,pow(smoothstep(0.,.75,y),.72));
      // lueur chaude du côté du soleil
      float az=pow(max(dot(normalize(vec2(d.x,d.z)+1e-5),normalize(vec2(s.x,s.z)+1e-5))*.5+.5,0.),3.);
      c=mix(c,vec3(.88,.44,.50),uDusk*(1.-az)*exp(-y*5.)*.42);c=mix(c,vec3(1.,.46,.20),uDusk*az*exp(-y*4.4)*.95);c=mix(c,vec3(1.,.72,.32),uDusk*az*az*exp(-y*12.)*.86);
      c+=uDusk*(1.-uRn)*(vec3(1.,.50,.16)*pow(sd,14.)*.22+vec3(1.,.74,.36)*pow(sd,120.)*.42);
      c+=uDay*vec3(1.,.93,.78)*(pow(sd,7.)*.13*(1.-uDusk*.4)+pow(sd,90.)*.22);
      float gr=uRn*.8+uCl*.25;c=mix(c,mix(vec3(.02,.025,.035),vec3(.50,.55,.61),uDay),clamp(gr,0.,.85)*(1.-.35*y));
      float disc=smoothstep(.99965,.99985,sd)*uDay;float clA=0.;vec3 clC=vec3(1.);
      if(d.y>.004){
        // cirrus : voile haut et étiré
        vec2 q=d.xz/(d.y+.18);float ci=fb(q*vec2(.055,.17)+uT*.00035+3.);ci=smoothstep(.5,.86,ci)*(.42+.3*uCl)*smoothstep(.02,.3,d.y)*(1.-uRn);
        c=mix(c,mix(vec3(.10,.12,.18),mix(vec3(.97,.98,1.),vec3(1.,.66,.55),uDusk*.9),uDay),ci*.75);
        // cumulus : ${HV?'plusieurs couches superposées pour l’épaisseur':'une couche'}
        float di=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float cov=mix(.60,.33,clamp(uCl*1.05+uRn*.25,0.,1.)),T=1.,L=0.;vec2 w=vec2(uT*.0011,uT*.0004),lp=normalize(s.xz+1e-4)*.022;
        for(int k=0;k<${HV?6:LOW?1:3};k++){float h=(float(k)+.5+(di-.5)*.34)/${HV?'6.':LOW?'1.':'3.'};vec2 p=d.xz/(d.y+.075+h*.05*smoothstep(.04,.4,d.y))*.115+w;float n=fb(p)+(texture2D(uN,p*.23+.4).g-.5)*.34;
          float a=smoothstep(cov+h*.1,cov+.17+h*.1,n);if(a>.003){float n2=fb(p+lp)+(texture2D(uN,(p+lp)*.23+.4).g-.5)*.34;float li=clamp(.62+(n-n2)*4.2+h*.42-smoothstep(cov+.12,cov+.42,n)*.3*(1.-h),0.,1.1);
            float al=a*${HV?'.42':LOW?'.92':'.62'};L+=T*al*li;T*=1.-al;}}
        clA=(1.-T)*smoothstep(.02,.24,d.y);float li=clA>.001?L/max(1.-T,.001):0.;
        vec3 sh=mix(vec3(.035,.045,.075),vec3(.56,.62,.72),uDay),br=mix(vec3(.13,.16,.23),vec3(1.,.995,.985),uDay);sh=mix(sh,vec3(.40,.31,.42),uDusk*.8);br=mix(br,vec3(1.,.70,.50),uDusk*.85);
        sh=mix(sh,sh*vec3(.50,.53,.60),uRn*.8);br=mix(br,sh*1.35,uRn*.75);sh=mix(sh,vec3(.62,.30,.34),uDusk*az*.55);br=mix(br,vec3(1.,.62,.30),uDusk*az*exp(-y*2.2)*.75);clC=mix(sh,br,li)+uDay*pow(sd,18.)*(1.-clA)*mix(vec3(1.,.9,.7),vec3(1.,.66,.30),uDusk)*.9;clC+=uFl*vec3(.7,.75,.9)*li;}
      c=mix(c+disc*vec3(1.,.96,.86)*(1.-uRn),vec3(1.,.90,.62),disc*uDusk*(1.-uRn));c=mix(c,clC,clA*(.97-.25*uAlt));
      // champ électromagnétique : le ciel s'assombrit en violet et des aurores turquoise et roses ondulent (voir 96z_spectacle.js)
      if(uEM>.002){float g=dot(c,vec3(.3,.6,.1));c=mix(c,mix(vec3(g),c,.45)*vec3(.36,.30,.86)*mix(.62,1.,1.-uDay)+vec3(.050,.022,.17),uEM*.90);if(d.y>.0){vec3 au=vec3(0.);for(int k=0;k<${LOW?3:HV?9:6};k++){float h=float(k)/${LOW?'2.':HV?'8.':'5.'};vec2 p=d.xz/(d.y+.09+h*.15)*.034+vec2(uEt*.0015,uEt*.0008);float w=texture2D(uN,p).r*.66+texture2D(uN,p*2.3+.3).g*.34;float b=exp(-abs(w-.5)*24.)+.35*exp(-abs(w-.63)*30.);float ray=.45+.75*texture2D(uN,p*7.+vec2(uEt*.006,0.)).b;au+=mix(mix(vec3(.0,.80,.95),vec3(.16,.30,1.),smoothstep(.08,.36,h)),vec3(.66,.16,1.),smoothstep(.36,.78,h))*b*ray*(1.-h*.45);}c+=au*uEM*${LOW?'1.05':HV?'.36':'.54'}*smoothstep(.012,.12,d.y)*exp(-d.y*.9);}}
      // raccord avec la brume du sol
      vec3 hz=mix(uF,vec3(1.,.60,.29),uDusk*az*.66*(1.-uRn));c=mix(c,hz,exp(-max(d.y+.006,0.)*mix(17.,8.,max(uRn,uCl*.4))));if(d.y<0.)c=hz;
      gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});
  sky.material.dispose();sky.material=m;window.__ciel=1;
  const C=(r,g,b)=>new T.Color(r,g,b),fD=C(.705,.815,.915),fN=C(.035,.055,.10),fS=C(.93,.68,.53),fR=C(.545,.60,.655),W=WEATHER;
  const veil=()=>{const md=ME.PL.mode;return(typeof UNDER!=='undefined'&&UNDER)||md==='dive'||md==='grotte'||md==='metro'||(XT.modes[md]&&XT.modes[md].ownFog)};
  XT.postDay=XT.postDay||[];XT.postDay.push(()=>{const t=DAY.t,el=Math.sin((t-6)/14*Math.PI)*THREE.MathUtils.degToRad(50),dk=DAY.dayK,du=Math.max(0,1-Math.abs(el-.05)/.27)*(el>-.2?1:0);
    U.uT.value=performance.now()/1000;U.uDay.value=dk;U.uDusk.value=du;U.uCl.value=W.clouds;U.uRn.value=W.rain;U.uSt.value=W.storm?1:0;U.uFl.value=Math.max(0,W.flash)*4;U.uAlt.value=clamp((camera.position.y-900)/1500,0,1);
    if(dk>.02)U.uSun.value.copy(sunDir);else{const a=THREE.MathUtils.degToRad(70+(t-6)/14*180),e=Math.max(el,-.35);U.uSun.value.set(Math.cos(e)*Math.cos(a),Math.sin(e),Math.cos(e)*Math.sin(a))}
    if(!veil()&&dk<.6){const n=1-dk/.6;hemi.intensity=Math.max(hemi.intensity,.12+.24*n);sun.intensity=Math.max(sun.intensity,.32+.3*n*(1-W.clouds*.6))}
    if(typeof gradePass!=='undefined'&&gradePass){const q=du*Math.max(dk,.3)*(1-W.rain*.8)*(veil()?0:1);gradePass.uniforms.uTint.value.set(1.025+.055*q,1-.012*q,.965-.085*q)}
    if(!veil()&&dk>.02){const q=du*(1-W.rain*.8);sun.color.lerp(C2,q*.62);sun.intensity*=1+.22*q;hemi.color.lerp(C3,q*.5)}
    if(veil())return;const f=scene.fog.color;f.copy(fN).lerp(fD,dk);f.lerp(fS,du*.62*Math.max(dk,.25));f.lerp(C1.copy(fR).multiplyScalar(.12+.88*dk),clamp(W.rain*.8+W.clouds*.22,0,.85));if(W.flash>0)f.addScalar(W.flash*.8);U.uF.value.copy(f)});
  const C1=new T.Color(),C2=C(1,.40,.13),C3=C(.62,.46,.66);
  /* étoiles et lune : toujours tout au fond, même quand la distance de vue est réduite (téléphones) */
  for(const o of scene.children)if((o.isPoints&&o.renderOrder===-9)||(o.isSprite&&o.renderOrder===-8)){o.material.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\ngl_Position.z=gl_Position.w*.99998;')};o.material.customProgramCacheKey=()=>'cielLoin';o.material.needsUpdate=true}
  return{on:true,U,m}})();
/* en avion : voir loin, brume légère (surtout quand la distance de vue est réduite) */
function volLoin(alt){alt=Math.max(0,alt||0);const m=typeof MOBILE!=='undefined'&&MOBILE&&!XED.heavy,f=(m?6500:15000)+alt*(m?3.2:8);if(camera.far<f)camera.far=f;if(scene.fog){const d=.55/((m?3500:6000)+alt*(m?1.7:2.6))*(DAY.fogK||1);if(scene.fog.density>d)scene.fog.density=d}}
