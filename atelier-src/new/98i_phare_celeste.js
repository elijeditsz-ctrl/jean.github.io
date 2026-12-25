/* =====================================================================
   LA TOUR CÉLESTE, LA NUIT (3.8) : quatre rubans de lumière montent en spirale le long de la tour (turquoise, rose, or),
   une étoile brille au sommet et deux faisceaux tournent au-dessus de la Métropole : on la voit de très loin.
   ===================================================================== */
const XPHARE=(()=>{if(typeof XEMB==='undefined'||!XEMB)return null;const E=XEMB,T=THREE,LO=(MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy,top=E.H,lant=FLOOR*3,H1=top+lant,G=new T.Group(),U={uT:{value:0},uN:NIGHTU,uH:{value:H1}};G.name='phareCeleste';
  const ring=y=>{const A=E.at(y),h=A.s/2+.35,c=A.s*.13,ca=Math.cos(A.a),sa=Math.sin(A.a);return[[h-c,-h],[h,-h+c],[h,h-c],[h-c,h],[-h+c,h],[-h,h-c],[-h,-h+c],[-h+c,-h]].map(([x,y])=>[A.cx+x*ca-y*sa,A.cy+x*sa+y*ca,A.cx,A.cy])};
  /* rubans : assez larges pour rester visibles de loin */
  {const p=[],o=[],s=[],ix=[],N=LO?60:120;let v=0;for(const j of[0,2,4,6])for(let i=0;i<=N;i++){const y=E.PODH+(H1-E.PODH)*i/N,R=ring(Math.min(y,top)),a=R[j],b=R[(j+1)%8],x=(a[0]+b[0])/2,z=(a[1]+b[1])/2,dx=x-a[2],dz=z-a[3],l=Math.hypot(dx,dz)||1;for(const k of[-1,1]){p.push(x,y,z);o.push(dx/l,dz/l);s.push(k,j)}if(i<N)ix.push(v,v+2,v+1,v+1,v+2,v+3);v+=2}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('aO',new T.Float32BufferAttribute(o,2));g.setAttribute('aS',new T.Float32BufferAttribute(s,2));g.setIndex(ix);g.computeBoundingSphere();
    const m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,toneMapped:false,
      vertexShader:`attribute vec2 aO,aS;uniform float uH;varying vec3 vB;varying float vD;void main(){vec4 w=modelMatrix*vec4(position,1.);float d=distance(cameraPosition,w.xyz),h=max(.7,d*.0011);vec2 L=vec2(-aO.y,aO.x);w.xz+=L*aS.x*h+aO*(.5+d*.0004);vB=vec3(aS.x,position.y/uH,aS.y);vD=d;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:`uniform float uT,uN;varying vec3 vB;varying float vD;void main(){float e=1.-abs(vB.x),f=fract(vB.y*1.35-uT*.055+vB.z*.125),w=smoothstep(0.,.18,f)*(1.-smoothstep(.72,1.,f));vec3 c=f<.5?mix(vec3(.10,.95,1.),vec3(1.,.22,.62),smoothstep(.12,.5,f)):mix(vec3(1.,.22,.62),vec3(1.,.72,.26),smoothstep(.5,.85,f));float k=(.30+.95*w)*smoothstep(0.,.5,e);k*=.85+.15*sin(uT*2.+vB.y*60.);gl_FragColor=vec4(c*k*1.35*uN,1.);}`});
    const q=new T.Mesh(g,m);q.renderOrder=6;G.add(q)}
  const C=E.at(top),Y=H1+E.spire*.55;
  /* l'étoile du sommet */
  const tx=ctex(128,128,(g,w,h)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.12,'rgba(210,245,255,.75)');r.addColorStop(.38,'rgba(120,200,255,.16)');r.addColorStop(1,'rgba(80,160,255,0)');g.fillStyle=r;g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';for(const a of[0,Math.PI/2]){g.save();g.translate(64,64);g.rotate(a);const l=g.createLinearGradient(-64,0,64,0);l.addColorStop(0,'rgba(255,255,255,0)');l.addColorStop(.5,'rgba(255,255,255,.8)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(-64,-1.2,128,2.4);g.restore()}});
  const sp=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,fog:false}));sp.position.set(C.cx,H1+E.spire+1,C.cy);sp.renderOrder=7;G.add(sp);
  /* deux faisceaux qui tournent */
  let B=null;if(!LO){B=new T.Group();B.position.set(C.cx,Y,C.cy);const L=2600,g=new T.CylinderGeometry(95,2.5,L,20,1,true);g.translate(0,L/2,0);g.rotateZ(-Math.PI/2);g.computeBoundingSphere();const m=new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,toneMapped:false,
      vertexShader:`varying float vL,vF;void main(){vL=position.x/2600.;vec4 w=modelMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*normal),v=normalize(cameraPosition-w.xyz);vF=abs(dot(n,v));gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader:`uniform float uN;varying float vL,vF;void main(){float a=pow(1.-vL,1.7)*smoothstep(.02,.75,vF)*.17+pow(1.-vL,9.)*.35*vF;gl_FragColor=vec4(vec3(.74,.90,1.)*a*uN,1.);}`});
    for(const s of[0,Math.PI]){const q=new T.Mesh(g,m);q.rotation.set(0,s,.075);q.renderOrder=5;B.add(q)}G.add(B)}
  scene.add(G);G.visible=false;
  XT.frame.push(dt=>{const n=NIGHTU.value,m=ME.PL.mode,on=n>.03&&!(XT.modes[m]&&XT.modes[m].indoor)&&m!=='pubIn'&&m!=='dive'&&!(typeof UNDER!=='undefined'&&UNDER);if(G.visible!==on)G.visible=on;if(!on)return;U.uT.value=(U.uT.value+dt)%2000;if(B)B.rotation.y=(B.rotation.y+dt*.16)%(Math.PI*2);const d=Math.hypot(camera.position.x-C.cx,camera.position.y-H1,camera.position.z-C.cy);sp.scale.setScalar(Math.max(26,d*.055));sp.material.opacity=n*(.82+.18*Math.sin(U.uT.value*1.7))});
  return{G,U,B}})();
