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
    uN:{value:noise},uF:{value:new T.Color(.72,.83,.93)},uDay:{value:1},uDusk:{value:0},uCl:{value:.2},uRn:{value:0},uSt:{value:0},uT:{value:0},uFl:{value:0},uAlt:{value:0},uSun:{value:new T.Vector3(0,1,0)},uEM:{value:0},uEt:{value:0},uNA:{value:null},uNB:{value:null},uNF:{value:0}};
  const m=new T.ShaderMaterial({uniforms:U,side:T.BackSide,depthWrite:false,depthTest:true,fog:false,toneMapped:false,
    vertexShader:'varying vec3 vD;void main(){vD=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
    fragmentShader:`precision highp float;varying vec3 vD;uniform sampler2D uN;uniform vec3 uF,uSun;uniform float uDay,uDusk,uCl,uRn,uSt,uT,uFl,uAlt,uEM,uEt,uNF;uniform sampler2D uNA,uNB;
    const mat2 RO=mat2(.809,.588,-.588,.809);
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
      float disc=smoothstep(.99965,.99985,sd)*uDay;c=mix(c+disc*vec3(1.,.96,.86)*(1.-uRn),vec3(1.,.90,.62),disc*uDusk*(1.-uRn));
      // nuages : carte de toute la voûte, calculée en volume (voir plus bas)
      if(d.y>0.){vec2 cu=d.xz/(1.+d.y)*.5+.5;vec4 nu=mix(texture2D(uNA,cu),texture2D(uNB,cu),uNF);float ka=.98-.25*uAlt;c=c*(1.-nu.a*ka)+nu.rgb*ka+uFl*nu.a*vec3(.40,.43,.52);}
      // champ électromagnétique : le ciel s'assombrit en violet et des aurores turquoise et roses ondulent (voir 96z_spectacle.js)
      if(uEM>.002){float g=dot(c,vec3(.3,.6,.1));c=mix(c,mix(vec3(g),c,.45)*vec3(.36,.30,.86)*mix(.62,1.,1.-uDay)+vec3(.050,.022,.17),uEM*.90);if(d.y>.0){vec3 au=vec3(0.);for(int k=0;k<${LOW?3:HV?9:6};k++){float h=float(k)/${LOW?'2.':HV?'8.':'5.'};vec2 p=d.xz/(d.y+.09+h*.15)*.034+vec2(uEt*.0015,uEt*.0008);float w=texture2D(uN,p).r*.66+texture2D(uN,p*2.3+.3).g*.34;float b=exp(-abs(w-.5)*24.)+.35*exp(-abs(w-.63)*30.);float ray=.45+.75*texture2D(uN,p*7.+vec2(uEt*.006,0.)).b;au+=mix(mix(vec3(.0,.80,.95),vec3(.16,.30,1.),smoothstep(.08,.36,h)),vec3(.66,.16,1.),smoothstep(.36,.78,h))*b*ray*(1.-h*.45);}c+=au*uEM*${LOW?'1.05':HV?'.36':'.54'}*smoothstep(.012,.12,d.y)*exp(-d.y*.9);}}
      // raccord avec la brume du sol
      vec3 hz=mix(uF,vec3(1.,.60,.29),uDusk*az*.66*(1.-uRn));c=mix(c,hz,exp(-max(d.y-.002,0.)*mix(17.,8.,max(uRn,uCl*.4))));if(d.y<0.)c=hz;
      gl_FragColor=vec4(clamp(c,0.,1.),1.);}`});
  sky.material.dispose();sky.material=m;window.__ciel=1;
  /* ---------- nuages en volume (3.8l) : une carte de toute la voûte (projection stéréographique) où chaque point traverse la couche de nuages
     pas à pas, avec l'ombre et la lumière du soleil. Elle est redessinée tuile par tuile, une à chaque image, et deux cartes se fondent l'une dans l'autre :
     des nuages bien plus beaux pour moins de travail qu'avant. ---------- */
  const NU=(()=>{const n=window.__nuageN||(LOW?640:HV?2048:1536),NS=LOW?12:HV?30:22,TL=LOW?4:HV?8:6,NT=TL*TL;
    const kt=(()=>{const D=new Uint8Array(262144),R=mulberry(4242),G=new Uint8Array(65536);for(let i=0;i<65536;i++)G[i]=R()*256|0;for(let y=0;y<256;y++)for(let x=0;x<256;x++){const k=y*256+x;D[k*4+1]=G[k];D[k*4]=G[((y+17)&255)*256+((x+37)&255)];D[k*4+3]=255}const t=new T.DataTexture(D,256,256,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=t.minFilter=T.LinearFilter;t.generateMipmaps=false;t.needsUpdate=true;return t})();
    const V={uK:{value:kt},uSun:{value:new T.Vector3(0,1,0)},uF:{value:new T.Color()},uDay:{value:1},uDusk:{value:0},uCl:{value:.2},uRn:{value:0},uT:{value:0}};
    const nm=new T.ShaderMaterial({uniforms:V,depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false,fog:false,vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`precision highp float;varying vec2 vU;uniform sampler2D uK;uniform vec3 uSun,uF;uniform float uDay,uDusk,uCl,uRn,uT;
      const float S=4.3,TH=.46;const mat3 M=mat3(0.,.80,.60,-.80,.36,-.48,-.60,-.48,.64);
      float n3(vec3 x){vec3 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);vec2 uv=p.xz+vec2(37.,17.)*p.y+f.xz;vec2 r=texture2D(uK,(uv+.5)/256.).yx;return mix(r.x,r.y,f.y);}
      float champ(vec3 p,float det){float s=.5*n3(p);p=M*p*2.02+vec3(3.1,1.7,.4);s+=.25*n3(p);p=M*p*2.03;s+=.125*n3(p);
        if(det>.01){p=M*p*2.01;s+=.0625*mix(.5,n3(p),det);${LOW?'s+=.0156;':'p=M*p*2.02;s+=.0312*mix(.5,n3(p),det);'}${HV?'p=M*p*2.03;s+=.0156*mix(.5,n3(p),det);':''}}else s+=.0469;return s;}
      vec3 w;float cov,net;
      float dens(vec3 q,float t,float det){vec3 p=q*S+w;float g=n3(p*.17+vec3(11.,3.,7.));float f=champ(p,det)+(g-.5)*.46;return clamp((f-cov-.27*t*t-.13*(1.-smoothstep(0.,.13,t)))*net,0.,1.);}
      void main(){vec2 q=vU*2.-1.;float r2=dot(q,q);if(r2>1.02){gl_FragColor=vec4(0.);return;}
        vec3 d=normalize(vec3(2.*q.x,max(1.-r2,0.),2.*q.y)),s=normalize(uSun);float y=d.y,sd=max(dot(d,s),0.),az=pow(max(dot(normalize(d.xz+1e-5),normalize(s.xz+1e-5))*.5+.5,0.),3.);
        w=vec3(uT*.034,0.,uT*.012);cov=mix(.612,.335,clamp(uCl*1.05+uRn*.25,0.,1.));net=mix(9.5,5.5,clamp(uCl+uRn,0.,1.));
        vec3 sh=mix(vec3(.035,.045,.075),vec3(.50,.565,.675),uDay),br=mix(vec3(.13,.16,.23),vec3(1.,.992,.975),uDay);sh=mix(sh,vec3(.40,.31,.42),uDusk*.8);br=mix(br,vec3(1.,.70,.50),uDusk*.85);
        sh=mix(sh,sh*vec3(.50,.53,.60),uRn*.8);br=mix(br,sh*1.35,uRn*.75);sh=mix(sh,vec3(.62,.30,.34),uDusk*az*.55);br=mix(br,vec3(1.,.62,.30),uDusk*az*exp(-y*2.2)*.75);
        // cirrus : voile haut, étiré par le vent
        vec3 cp=vec3(d.x,0.,d.z)/(y+.16);vec3 e=vec3(cp.x*1.25+cp.z*.35,2.,cp.z*4.6-cp.x*1.1)+vec3(uT*.010,0.,uT*.004);float ci=n3(e+2.4*n3(e*.35))*.5+n3(e*2.1+5.)*.25+n3(e*4.3+9.)*.15+n3(e*9.+1.)*.10;
        ci=smoothstep(.50,.82,ci)*(.34+.30*uCl)*smoothstep(.02,.30,y)*(1.-uRn);vec3 cc=mix(vec3(.10,.12,.18),mix(vec3(.97,.98,1.),vec3(1.,.66,.55),uDusk*.9),uDay);float A=ci*.72;vec3 C=cc*A;
        // cumulus : traversée de la couche
        float ns=floor(float(${NS})*mix(2.,1.,smoothstep(.05,.42,y))),di=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))));/* plus de pas vers l'horizon, départ décalé d'un point à l'autre : pas de marches visibles */
        float yy=y+.052,ds=TH/ns/yy,K=17.*mix(.30,1.,smoothstep(.02,.38,y)),Tr=1.,L=0.,det=smoothstep(.03,.24,y);vec3 sl=normalize(vec3(s.x,max(s.y,.16),s.z));
        for(int k=0;k<${NS*2};k++){if(float(k)>=ns)break;float t=(float(k)+.15+.7*di)/ns,a=1.+TH*t;vec3 P=vec3(d.x/yy*a,a,d.z/yy*a);float de=dens(P,t,det);if(de>.004){
            float o=0.;vec3 Q=P+sl*.030;o+=dens(Q,(Q.y-1.)/TH,det*.6)*.05;Q=P+sl*.085;o+=dens(Q,(Q.y-1.)/TH,0.)*.07;${LOW?'':'Q=P+sl*.19;float tt=(Q.y-1.)/TH;if(tt<1.)o+=dens(Q,tt,0.)*.13;'}
            float be=exp(-o*15.),li=max(be,.52*exp(-o*3.6)),al=1.-exp(-de*K*ds);L+=Tr*al*clamp(.05+.34*t+.80*li,0.,1.12);Tr*=1.-al;if(Tr<.015)break;}}
        float a1=1.-Tr;if(a1>.001){float li=L/a1;vec3 k1=mix(sh,br,li)+uDay*pow(sd,14.)*(1.-a1)*mix(vec3(1.,.9,.7),vec3(1.,.66,.30),uDusk)*.8;a1=smoothstep(.02,.98,a1);C=C*(1.-a1)+clamp(k1,0.,1.)*a1;A=A+a1-A*a1;}
        // vers l'horizon : les nuages se fondent dans la brume
        float hz=exp(-y*7.5);C=mix(C,uF*A,hz*.80);float fo=smoothstep(.006,.085,y);gl_FragColor=vec4(C*fo,A*fo);}`});
    const mk=()=>{const q=new T.WebGLRenderTarget(n,n,{minFilter:T.LinearFilter,magFilter:T.LinearFilter,format:T.RGBAFormat,type:T.UnsignedByteType,depthBuffer:false,stencilBuffer:false});q.texture.generateMipmaps=false;q.scissorTest=true;return q};
    let P=mk(),Q=mk(),W=mk(),k=0,sg=null;const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),tri=new T.Mesh(new T.PlaneGeometry(2,2),nm),st={n,NT,full:0,cyc:0};tri.frustumCulled=false;qs.add(tri);qs.autoUpdate=false;
    const sig=()=>[U.uDay.value,U.uDusk.value,U.uCl.value,U.uRn.value,U.uSun.value.x,U.uSun.value.y,U.uSun.value.z],fige=()=>{for(const q of['uDay','uDusk','uCl','uRn','uT'])V[q].value=U[q].value;V.uSun.value.copy(U.uSun.value);V.uF.value.copy(U.uF.value);sg=sig()};
    const tuile=i=>{const a=n/TL,x=i%TL,y=i/TL|0;W.scissor.set(Math.floor(x*a),Math.floor(y*a),Math.ceil(a),Math.ceil(a));renderer.setRenderTarget(W);renderer.render(qs,qc)};
    const lie=(a,b,f)=>{U.uNA.value=a.texture;U.uNB.value=b.texture;U.uNF.value=f};
    function pas(){const s=sig();let gros=!sg;if(sg)for(let i=0;i<7;i++)if(Math.abs(s[i]-sg[i])>(i<4?.09:.14))gros=true;
      const rt=renderer.getRenderTarget(),ac=renderer.autoClear,sm=renderer.shadowMap.autoUpdate;renderer.autoClear=false;renderer.shadowMap.autoUpdate=false;
      try{if(gros){fige();for(let i=0;i<NT;i++)tuile(i);const o=P;P=Q;Q=W;W=o;k=0;lie(Q,Q,0);st.neuf=1;st.full++}
        else{if(k===0)fige();tuile(k++);if(st.neuf)lie(Q,Q,0);else U.uNF.value=k/NT;if(k>=NT){const o=P;P=Q;Q=W;W=o;k=0;st.neuf=0;lie(P,Q,0);st.cyc++}}}
      finally{renderer.setRenderTarget(rt);renderer.autoClear=ac;renderer.shadowMap.autoUpdate=sm}}
    return Object.assign(st,{pas,V,tex:()=>Q.texture})})();
  const C=(r,g,b)=>new T.Color(r,g,b),fD=C(.705,.815,.915),fN=C(.035,.055,.10),fS=C(.93,.68,.53),fR=C(.545,.60,.655),W=WEATHER;
  const veil=()=>{const md=ME.PL.mode;return(typeof UNDER!=='undefined'&&UNDER)||md==='dive'||md==='grotte'||md==='metro'||(XT.modes[md]&&XT.modes[md].ownFog)};
  XT.postDay=XT.postDay||[];XT.postDay.push(()=>{const t=DAY.t,el=Math.sin((t-6)/14*Math.PI)*THREE.MathUtils.degToRad(50),dk=DAY.dayK,du=Math.max(0,1-Math.abs(el-.05)/.27)*(el>-.2?1:0);
    U.uT.value=performance.now()/1000;U.uDay.value=dk;U.uDusk.value=du;U.uCl.value=W.clouds;U.uRn.value=W.rain;U.uSt.value=W.storm?1:0;U.uFl.value=Math.max(0,W.flash)*4;U.uAlt.value=clamp((camera.position.y-900)/1500,0,1);
    if(dk>.02)U.uSun.value.copy(sunDir);else{const a=THREE.MathUtils.degToRad(70+(t-6)/14*180),e=Math.max(el,-.35);U.uSun.value.set(Math.cos(e)*Math.cos(a),Math.sin(e),Math.cos(e)*Math.sin(a))}
    if(!veil()&&dk<.6){const n=1-dk/.6;hemi.intensity=Math.max(hemi.intensity,.12+.24*n);sun.intensity=Math.max(sun.intensity,.32+.3*n*(1-W.clouds*.6))}
    if(typeof gradePass!=='undefined'&&gradePass){const q=du*Math.max(dk,.3)*(1-W.rain*.8)*(veil()?0:1);gradePass.uniforms.uTint.value.set(1.025+.055*q,1-.012*q,.965-.085*q)}
    if(!veil()&&dk>.02){const q=du*(1-W.rain*.8);sun.color.lerp(C2,q*.62);sun.intensity*=1+.22*q;hemi.color.lerp(C3,q*.5)}
    if(veil())return;const f=scene.fog.color;f.copy(fN).lerp(fD,dk);f.lerp(fS,du*.62*Math.max(dk,.25));f.lerp(C1.copy(fR).multiplyScalar(.12+.88*dk),clamp(W.rain*.8+W.clouds*.22,0,.85));if(W.flash>0)f.addScalar(W.flash*.8);U.uF.value.copy(f)});
  XT.postDay.push(()=>{if(veil())return;try{NU.pas()}catch(e){if(!NU.err){NU.err=1;XERR('nuages',e)}}});
  const C1=new T.Color(),C2=C(1,.40,.13),C3=C(.62,.46,.66);
  /* étoiles et lune : toujours tout au fond, même quand la distance de vue est réduite (téléphones) */
  for(const o of scene.children)if((o.isPoints&&o.renderOrder===-9)||(o.isSprite&&o.renderOrder===-8)){o.material.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\ngl_Position.z=gl_Position.w*.99998;')};o.material.customProgramCacheKey=()=>'cielLoin';o.material.needsUpdate=true}
  return{on:true,U,m,NU}})();
/* en avion : voir loin, brume légère (surtout quand la distance de vue est réduite) */
function volLoin(alt){alt=Math.max(0,alt||0);const m=typeof MOBILE!=='undefined'&&MOBILE&&!XED.heavy,f=(m?6500:15000)+alt*(m?3.2:8);if(camera.far<f)camera.far=f;if(scene.fog){const d=.55/((m?3500:6000)+alt*(m?1.7:2.6))*(DAY.fogK||1);if(scene.fog.density>d)scene.fog.density=d}}
