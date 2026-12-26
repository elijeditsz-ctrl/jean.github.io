/* =====================================================================
   CASCADES ET TORRENTS 3.4 — l'eau des lieux remarquables de 06b_relief :
   ruisseau du haut, nappes d'eau qui tombent (plusieurs épaisseurs), bassin, torrent avec un rapide,
   étang ; écume, brume, gouttes, arc-en-ciel quand le soleil est dans ton dos, rochers et galets.
   On l'entend de loin ; le courant du torrent t'emporte ; on peut nager et plonger dans le bassin.
   ===================================================================== */
const XFALL=(()=>{const T=THREE,TAU=Math.PI*2,PL=ME.PL,D=ME._d,X=XREL;if(!X.on)return{on:false};
  const LOW=(MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy,HV=!!XED.detail,NOI=typeof XCIEL!=='undefined'&&XCIEL.on?XCIEL.U.uN.value:null;
  /* ---------- matière de l'eau douce : ciel reflété, fond visible, écume, courant ---------- */
  const U={uT:{value:0},uF:{value:new T.Color()},uZ:{value:new T.Color(.12,.34,.68)},uS:{value:new T.Vector3()},uD:{value:1},uN:{value:NOI},uW:{value:waterNormal},uFog:{value:.0002},uC:{value:new T.Color(1,1,1)},uNA:XCIEL.U?XCIEL.U.uNA:{value:null},uNB:XCIEL.U?XCIEL.U.uNB:{value:null},uNF:XCIEL.U?XCIEL.U.uNF:{value:0}};
  const VS='attribute vec2 fo;varying vec2 vU,vF;varying vec3 vP;void main(){vU=uv;vF=fo;vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}';
  const FOGF='float fd=length(vP-cameraPosition)*uFog;float fg=1.-exp(-fd*fd);c=mix(c,uF,fg);';
  const HD='precision highp float;varying vec2 vU,vF;varying vec3 vP;uniform sampler2D uN,uW,uNA,uNB;uniform float uNF;uniform vec3 uF,uZ,uS,uC;uniform float uT,uD,uFog;';
  const surfM=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:VS,fragmentShader:HD+`
    void main(){float fl=vF.y;vec2 q=vP.xz*.035;vec2 f1=vU*vec2(.055,.03)-vec2(0.,uT*fl*.42);
      vec3 n1=texture2D(uW,mix(q+uT*.012,f1,step(.05,fl))).xyz*2.-1.,n2=texture2D(uW,mix(q*2.3-uT*.017,f1*2.1+.3,step(.05,fl))).xyz*2.-1.;
      vec3 n=normalize(vec3((n1.xy+n2.xy)*(.055+.2*fl+.22*vF.x),1.)).xzy;vec3 v=normalize(cameraPosition-vP);float fr=.03+.97*pow(1.-clamp(dot(n,v),0.,1.),4.2);
      vec3 r=reflect(-v,n);vec3 sk=mix(uF,uZ,smoothstep(0.,.6,abs(r.y)));{vec3 q3=normalize(vec3(r.x,abs(r.y)+.02,r.z));vec2 cu=q3.xz/(1.+q3.y)*.5+.5;vec4 nu=mix(texture2D(uNA,cu),texture2D(uNB,cu),uNF);sk=sk*(1.-nu.a*.8)+nu.rgb*.8;}vec3 deep=vec3(.025,.20,.22)*(.18+.82*uD),sh=vec3(.12,.46,.44)*(.18+.82*uD);
      vec3 c=mix(mix(deep,sh,clamp(.25+n1.x*.35+vF.x*.5,0.,1.)),sk,clamp(fr*.92,0.,1.));c+=uC*pow(max(dot(r,normalize(uS)),0.),220.)*1.6*uD;
      float fo=texture2D(uN,vP.xz*.021+vec2(0.,-uT*.02)).r*.55+texture2D(uN,(fl>.05?vU*vec2(.03,.012)-vec2(0.,uT*fl*.17):vP.xz*.073+uT*.01)).g*.45;float w=smoothstep(1.10-vF.x*.95,1.32-vF.x*.8,fo+.30);
      c=mix(c,vec3(.93,.97,1.)*(.16+.84*uD),w*.92);${FOGF}gl_FragColor=vec4(c,mix(.86,1.,max(fr,w)));}`});
  const fallM=new T.ShaderMaterial({uniforms:Object.assign({uK:{value:0}},U),transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:VS,fragmentShader:HD+`
    void main(){float y=vU.y,x=vU.x;float sp=uT*(.55+.15*vF.y);float a=texture2D(uN,vec2(x*.012+vF.y*.37,y*.0052-sp*.55)).r,b=texture2D(uN,vec2(x*.034+vF.y*.11,y*.0091-sp*.95)).g,d=texture2D(uN,vec2(x*.09,y*.016-sp*1.5)).b;
      float s=a*.45+b*.35+d*.2;float t=vF.x;float al=smoothstep(.30-.14*t,.60-.06*t,s+.10)*smoothstep(0.,.05,t);vec2 e=vec2(fract(vF.y*3.3),0.);
      vec3 c=mix(vec3(.50,.74,.80),vec3(.97,.99,1.),smoothstep(.34,.66,s+.25*t));c*=(.13+.87*uD)*(.80+.34*d);${FOGF}gl_FragColor=vec4(c,al*(.97-.2*(1.-t)*step(.5,vF.y)));}`});
  /* gouttes et brume : positions calculées par la carte graphique */
  const PVS=`attribute vec4 sd;uniform float uT,uH,uPx,uG;uniform vec3 uDir;varying float vA;varying float vR;void main(){float l=fract(uT*sd.w+sd.z);vec3 p=position;float t=l;
      p+=uDir*(sd.x*t*uG)+vec3(sd.y*t*uG*.7,0.,sd.x*sd.y*t*uG*.3);p.y+=uH*(1.6*t-(uG>60.?.55:1.75)*t*t)*(.45+.55*abs(sd.y)+.3*sd.x);vA=smoothstep(0.,.14,l)*(1.-smoothstep(.45,1.,l));vR=sd.z;vec4 m=viewMatrix*vec4((modelMatrix*vec4(p,1.)).xyz,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(900.,uPx*(.6+l*1.5)*(.7+.6*sd.z)/max(1.,-m.z));}`;
  const partM=(px,h,g,al,soft)=>new T.ShaderMaterial({uniforms:{uT:U.uT,uD:U.uD,uF:U.uF,uH:{value:h},uPx:{value:px},uG:{value:g},uDir:{value:new T.Vector3(1,0,0)},uA:{value:al}},transparent:true,depthWrite:false,vertexShader:PVS,
    fragmentShader:`precision mediump float;varying float vA,vR;uniform float uD,uA;uniform vec3 uF;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float a=${soft?'pow(1.-r,1.6)*(.75+.25*sin(q.x*5.+vR*9.)*sin(q.y*4.+vR*5.))':'smoothstep(1.,.2,r)'};gl_FragColor=vec4(mix(uF,vec3(.96,.98,1.),.72)*(.2+.8*uD),a*vA*uA);}`});
  const bowM=new T.ShaderMaterial({uniforms:{uA:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'varying vec2 vU;void main(){vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`precision mediump float;varying vec2 vU;uniform float uA;vec3 h(float x){return clamp(vec3(1.5-abs(4.*x-3.2),1.5-abs(4.*x-2.05),1.5-abs(4.*x-.9)),0.,1.);}void main(){float r=length(vec2(vU.x,vU.y));float k=(r-.80)/.13;float k2=1.-(r-1.0+.02)/.07;float a=step(0.,k)*step(k,1.)*sin(clamp(k,0.,1.)*3.1416);float lo=smoothstep(-.02,.35,vU.y);gl_FragColor=vec4(h(k)*a*lo*uA,1.);}`});
  const rockG=[0,1,2].map(q=>{const g=new T.IcosahedronGeometry(1,HV?3:2),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=.72+.5*fbm(x*1.3+q*7,y*1.3+z*1.1+q*3,3)+.12*(vnoise(x*5+q,y*5+z*4)-.5);P.setXYZ(i,x*k,y*k*.72,z*k)}g.computeVertexNormals();return g});
  const rockM=std('#ffffff',{roughness:.82});rockM.onBeforeCompile=sh=>{sh.uniforms.rk={value:rockLin};sh.vertexShader='varying vec3 vQ;varying vec3 vNn;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=(instanceMatrix*vec4(position,1.)).xyz;vNn=normalize(mat3(instanceMatrix)*normal);');
    sh.fragmentShader='varying vec3 vQ;varying vec3 vNn;uniform sampler2D rk;\n'+sh.fragmentShader.replace('#include <map_fragment>','vec3 bw=abs(vNn);bw/=bw.x+bw.y+bw.z;vec4 r=texture2D(rk,vQ.zy*.045)*bw.x+texture2D(rk,vQ.xz*.045)*bw.y+texture2D(rk,vQ.xy*.045)*bw.z;vec3 rc=r.rgb*r.rgb*.62;float mo=smoothstep(.45,.85,vNn.y+(r.a-.5)*.7);diffuseColor.rgb*=mix(rc,vec3(.075,.13,.035)*(.6+r.a),mo*.75);')};
  /* ---------- géométrie d'un lieu ---------- */
  const geo=(pos,uv,fo,idx)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('fo',new T.Float32BufferAttribute(fo,2));g.setIndex(idx);g.computeBoundingSphere();return g};
  function disc(S,cu,cv,ru,rv,lv,foam){const pos=[],uv=[],fo=[],idx=[],A=48,B=LOW?6:12;for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){const a=i/A*TAU,r=j/B,u=cu+Math.cos(a)*r*ru,v=cv+Math.sin(a)*r*rv,[x,y]=X.abs(S,u,v);pos.push(x-S.x,lv,y-S.y);uv.push(u,v);fo.push(foam(u,v,r),0)}
    for(let j=0;j<B;j++)for(let i=0;i<A;i++){const a=j*(A+1)+i,c=a+A+1;idx.push(a,c,a+1,a+1,c,c+1)}return geo(pos,uv,fo,idx)}
  function ribbon(S,u0,u1,axis,hw,lev,foam,speed,n){const pos=[],uv=[],fo=[],idx=[],K=6;for(let j=0;j<=n;j++){const u=u0+(u1-u0)*j/n,ax=axis(u),w=hw(u),y=lev(u);for(let i=0;i<=K;i++){const f=i/K*2-1,[x,z]=X.abs(S,u,ax+f*w);pos.push(x-S.x,y,z-S.y);uv.push(f*w,u-u0);fo.push(foam(u,f),speed(u))}}
    for(let j=0;j<n;j++)for(let i=0;i<K;i++){const a=j*(K+1)+i,c=a+K+1;idx.push(a,c,a+1,a+1,c,c+1)}return geo(pos,uv,fo,idx)}
  function sheet(S,layer){const pos=[],uv=[],fo=[],idx=[],NX=LOW?10:22,NY=LOW?12:26,W=S.W*(layer?.36:.5)*(1+layer*.08),D0=S.L0-S.L1+1;for(let j=0;j<=NY;j++){const t=j/NY;for(let i=0;i<=NX;i++){const f=i/NX*2-1,v=f*W+(layer?S.W*.09*(layer-1.5):0),e=X.edge(S,v),n=vnoise(v*.13+S.i,layer*3.1)-.5;
        const u=e-7+(21+layer*4.5+n*7)*Math.pow(t,.45),y=S.L0+.2-D0*Math.pow(t,1.12)*(1+0*n),sp=1+t*.12,[x,z]=X.abs(S,u,v*sp);pos.push(x-S.x,y,z-S.y);uv.push(v,D0*t);fo.push(t,layer+.1)}}
    for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,c=a+NX+1;idx.push(a,c,a+1,a+1,c,c+1)}return geo(pos,uv,fo,idx)}
  function build(S){const G=new T.Group();G.position.set(S.x,0,S.y);const add=(g,m,o)=>{const q=new T.Mesh(g,m);q.renderOrder=o||2;q.frustumCulled=true;G.add(q);return q};
    const imp=u=>1-sstep(0,30+S.W*.3,Math.abs(u-X.edge(S,0)-16));
    add(disc(S,S.pu,0,S.pr*1.1,S.pr*1.22,S.L1,(u,v,r)=>Math.max(Math.abs(v)<S.W*.75?imp(u-(X.edge(S,v)-X.edge(S,0))):0,r>.93?.5:.05+.12*r)),surfM);
    add(disc(S,S.u3+S.er*.7,X.strm(S,S.u3),S.er*1.16,S.er*1.16,S.L2,(u,v,r)=>r>.94?.42:.03),surfM);
    const rp=u=>u<S.u2-3?S.L1:u>S.u2+16?S.L2:lerp(S.L1,S.L2,sstep(S.u2-3,S.u2+16,u));
    add(ribbon(S,S.pu+S.pr*.55,S.u3+S.er*.1,u=>X.strm(S,u),u=>S.sw*1.7,u=>rp(u)+.05,(u,f)=>Math.max(u>S.u2-9&&u<S.u2+34?.95:.12,Math.abs(f)>.8?.4:0),u=>u>S.u2-9&&u<S.u2+34?2.4:.85,LOW?40:90),surfM);
    const e0=X.edge(S,0);add(ribbon(S,-S.R*.36,e0-3,u=>X.strmU(S,u)*sstep(e0,e0-40,u),u=>lerp(S.W*.56,S.sw*1.15,sstep(S.W*1.1,S.W*2.2,-u)),()=>S.L0+.05,(u,f)=>u>e0-26?.55:Math.abs(f)>.8?.3:.08,u=>u>e0-30?1.5:.7,LOW?20:44),surfM);
    add(disc(S,-S.R*.36,X.strmU(S,-S.R*.36),S.sw*1.5+10,S.sw*1.5+10,S.L0,(u,v,r)=>r>.9?.4:.1),surfM);
    for(let k=0;k<(LOW?2:3);k++)add(sheet(S,k),fallM,3+k);
    // rapide : second petit saut dans le torrent, rochers, galets
    const R=mulberry(S.i*1000|0),N=LOW?26:HV?120:64,im=[0,1,2].map(q=>{const m=new T.InstancedMesh(rockG[q],rockM,N);m.castShadow=m.receiveShadow=true;m.count=0;m.frustumCulled=false;G.add(m);return m}),M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),SC3=new T.Vector3(),RK=[];
    const put=(u,v,s,dy)=>{const[x,y]=X.abs(S,u,v),m=im[(R()*3)|0];if(m.count>=N||X.slope(x,y,5)>1.15)return;const g=gH(x,y);E.set(R()*.7-.35,R()*TAU,R()*.7-.35);Q.setFromEuler(E);V.set(x-S.x,g+s*(dy==null?.12:dy),y-S.y);SC3.set(s*(.8+R()*.5),s*(.7+R()*.5),s*(.8+R()*.5));M.compose(V,Q,SC3);m.setMatrixAt(m.count++,M);if(s>2.6)RK.push([x,y,s*.86])};
    for(let k=0;k<N*.9;k++){const a=R()*TAU,q=1.02+R()*.34;put(S.pu+Math.cos(a)*S.pr*q,Math.sin(a)*S.pr*1.12*q,.8+Math.pow(R(),2.4)*7)}
    for(let k=0;k<N*.9;k++){const u=S.pu+S.pr+R()*(S.u3-S.pu-S.pr),sd=R()<.5?-1:1;put(u,X.strm(S,u)+sd*S.sw*(1.05+R()*1.2),.6+Math.pow(R(),2.6)*4.6)}
    for(let k=0;k<(LOW?6:16);k++)put(S.u2+R()*20-5,X.strm(S,S.u2)+(R()-.5)*S.sw*2.4,1.2+R()*2.6,.45);
    for(let k=0;k<N*.35;k++){const v=(R()<.5?-1:1)*(S.W*.62+R()*S.W*1.1);put(X.edge(S,v)+12+R()*24,v,2+Math.pow(R(),2)*9)}
    for(let k=0;k<(LOW?4:10);k++)put(-S.R*.36+(R()-.5)*S.sw*4,X.strmU(S,-S.R*.36)+(R()-.5)*S.sw*4,1.5+R()*4);
    if(!S.cd){S.cd=1;for(const r of RK)COL.disc(r[0],r[1],r[2],-1e5,1e5)}
    // gouttes et brume
    const mk=(n,mat,spread)=>{const p=[],sd=[];for(let k=0;k<n;k++){const v=(R()-.5)*S.W*1.05,u=X.edge(S,v)+15+(R()-.5)*spread,[x,y]=X.abs(S,u,v);p.push(x-S.x,S.L1+.5,y-S.y);sd.push(R(),R()*2-1,R(),.16+R()*.2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('sd',new T.Float32BufferAttribute(sd,4));const o=new T.Points(g,mat);o.frustumCulled=false;o.renderOrder=9;G.add(o);mat.uniforms.uDir.value.set(S.c,0,S.s);return o};
    const h=S.L0-S.L1;mk(LOW?90:HV?520:260,partM(900,h*.2+10,46,.8,false),10);mk(LOW?16:HV?60:34,partM(h*330+16000,h*.42+20,96,LOW?.16:.13,true),24);
    const bow=new T.Mesh(new T.PlaneGeometry(1,1),bowM.clone());bow.scale.setScalar(S.W*3.4+h*.7);bow.renderOrder=12;G.add(bow);S.bow=bow;const[bx,by]=X.abs(S,X.edge(S,0)+44,0);bow.position.set(bx-S.x,S.L1+4,by-S.y);
    scene.add(G);S.G=G}
  function drop(S){scene.remove(S.G);S.G.traverse(o=>{if(o.geometry&&!rockG.includes(o.geometry))o.geometry.dispose();if(o.isPoints||o===S.bow)o.material.dispose()});S.G=null;S.bow=null}
  /* ---------- son : grondement et chuintement selon la distance ---------- */
  let A=null,g1=null,g2=null,flt=null;const sndOn=()=>{try{return localStorage.getItem('tgvm_snd')!=='0'}catch(e){return true}};
  function audio(){if(A)return true;A=xac();if(!A)return false;const n=A.sampleRate*3,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;l=(l+.03*w)/1.03;d[i]=l*3+w*.12}for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[n-4000+i]*(1-k)}
    const mk=(ty,f,q)=>{const s=A.createBufferSource(),fl=A.createBiquadFilter(),g=A.createGain();s.buffer=b;s.loop=true;s.playbackRate.value=ty==='lowpass'?.8:1.2;fl.type=ty;fl.frequency.value=f;fl.Q.value=q;g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(A.destination);s.start(0,Math.random()*2);return[g,fl]};
    [g1]=mk('lowpass',420,.4);[g2,flt]=mk('bandpass',1900,.5);return true}
  let tk=0,push=0;const st={near:null,d:1e9,built:0,f:0,ex:[]};
  XT.frame.push(dt=>{tk-=dt;if(tk<=0){tk=.4;const p=PL.pos?PL.pos():PL,cx=camera.position.x,cy=camera.position.z;let nb=null,nd=1e9;st.built=0;for(const S of X.FALLS){const d=Math.min(Math.hypot(S.x-cx,S.y-cy),Math.hypot(S.x-p.x,S.y-p.y));const RB=LOW?2600:HV?5200:4000;if(d<RB&&!S.G){try{build(S)}catch(e){S.G=new T.Group();XERR('cascade',e)}}else if(d>RB*1.35&&S.G)drop(S);if(S.G)st.built++;const[fx,fy]=X.abs(S,X.edge(S,0)+14,0),q=Math.hypot(fx-cx,fy-cy)/(S.big?1.8:1);if(q<nd){nd=q;nb=S}}for(const S of st.ex){const q=Math.hypot(S.x-cx,S.y-cy)/1.8;if(q<nd){nd=q;nb=S}}st.near=nb;st.d=nd;
      const mode=PL.mode,ind=(XT.modes[mode]&&XT.modes[mode].indoor)||(typeof UNDER!=='undefined'&&UNDER);const k=nb&&!ind&&sndOn()&&!document.hidden?clamp(1-nd/1500,0,1):0;if(k>0&&XAC&&XAC.state==='running'&&audio()){const t=A.currentTime;g1.gain.setTargetAtTime(.9*k*k,t,.35);g2.gain.setTargetAtTime(.32*k*k*k,t,.35);flt.frequency.setTargetAtTime(900+1500*k,t,.4)}else if(A){g1.gain.setTargetAtTime(0,A.currentTime,.3);g2.gain.setTargetAtTime(0,A.currentTime,.3)}
      if(k>.02&&nb&&!nb.told&&PL.ctrl&&nd>220&&nd<1300){nb.told=1;ME.toast('💧 Tu entends une cascade : '+nb.n+' est à '+Math.round(nd*(nb.big?1.8:1)*.45/10)*10+' m')}}
    // le courant du torrent
    if(PL.mode==='walk'&&PL.swimS!=null){const q=X.water(PL.x,PL.y);if(q&&q.fx!=null){const v=q.k==='torrent'?5.5:3;PL.x+=q.fx*v*dt;PL.y+=q.fy*v*dt}}});
  XT.postDay.push(()=>{if(!st.built&&!st.f)return;U.uT.value=performance.now()/1000%4000;U.uD.value=DAY.dayK*(1-.35*WEATHER.clouds)+.02;U.uF.value.copy(scene.fog.color);U.uZ.value.setRGB(.02+.10*DAY.dayK,.03+.31*DAY.dayK,.07+.6*DAY.dayK).lerp(scene.fog.color,clamp(WEATHER.clouds*.7+WEATHER.rain*.6,0,.9));U.uS.value.copy(sunDir);U.uC.value.copy(sun.color);U.uFog.value=scene.fog.density;
    for(const S of X.FALLS)if(S.bow){const b=S.bow,dx=b.position.x+S.x-camera.position.x,dz=b.position.z+S.y-camera.position.z,l=Math.hypot(dx,dz)||1;b.rotation.y=Math.atan2(-dx,-dz);const k=-(dx*sunDir.x+dz*sunDir.z)/l;b.material.uniforms.uA.value=.34*sstep(-.1,.6,k)*DAY.dayK*(1-WEATHER.clouds*.8)*sstep(90,260,l)*(sunDir.y<.72?1:.3)}});
  /* lieux à voir et carte */
  for(const S of X.FALLS)POIS.push({name:S.n,icon:'💧',x:X.abs(S,S.pu,0)[0],y:X.abs(S,S.pu,0)[1],h:S.L1+S.H*.35,yaw:S.a+.35,pitch:.12,dist:S.pr*2.6+S.H*1.25,fall:S,txt:'Une chute de '+Math.round((S.L0-S.L1)*.45)+' mètres près de '+(CITIES[S.ci]?CITIES[S.ci].name:'nulle part')+'. On peut se baigner dans le bassin et suivre le torrent jusqu’à l’étang.'});
  return{on:true,U,st,build,drop,surfM,fallM,partM,bowM,rockG,rockM}})();
/* pose d'escalade : bras levés, jambes qui cherchent des prises */
XT.postDay.push(()=>{const PL=ME.PL;if(!(PL.climb>0))return;PL.climb-=.016;if(PL.mode!=='walk')return;const u=ME._d.ME3.userData,t=performance.now()/1000*5.2;if(!u.arms)return;u.arms[0].rotation.z=2.35+Math.sin(t)*.45;u.arms[1].rotation.z=2.35-Math.sin(t)*.45;u.legs[0].rotation.z=.55+Math.sin(t+1)*.4;u.legs[1].rotation.z=.55-Math.sin(t+1)*.4;if(u.knees){u.knees[0].rotation.z=-1-Math.sin(t+1)*.4;u.knees[1].rotation.z=-1+Math.sin(t+1)*.4}});
