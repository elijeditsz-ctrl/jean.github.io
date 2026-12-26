/* =====================================================================
   IMAGE PLUS RAPIDE (3.8) : même image, beaucoup moins de travail pour l'ordinateur.
   1. Le moteur recalculait à chaque image la place de 47 000 objets, même immobiles ou invisibles : il ne le fait plus que pour ce qui bouge.
   2. Les objets répétés (potelets, bancs, palmiers, poubelles, voitures…) étaient dessinés même derrière toi : seuls ceux que l'on voit le sont.
   ===================================================================== */
const XVUE=(()=>{const T=THREE,O=T.Object3D.prototype,OBR=O.onBeforeRender,st={on:true,mat:true,n:0,vus:0,tous:0,env:0};
  /* ---------- 1. places des objets : seulement ce qui a changé ---------- */
  const base=O.updateMatrixWorld,um=O.updateMatrix;let SK=false;const trace=o=>{const q=o.quaternion,s=o.scale;return q._x*1.731+q._y*2.693+q._z*3.917+q._w*5.119+s.x*7.333+s.y*11.71+s.z*13.93};
  /* la trace de l'orientation et de la taille est notée au moment où la matrice est calculée, qui que ce soit qui la calcule */
  O.updateMatrix=function(){um.call(this);this.__h=trace(this)};
  O.updateMatrixWorld=function(force){if(!st.mat)return base.call(this,force);
    if(this.matrixAutoUpdate){const p=this.position,e=this.matrix.elements;if(p.x!==e[12]||p.y!==e[13]||p.z!==e[14]||trace(this)!==this.__h)this.updateMatrix()}
    else{/* matrice posée à la main par un module, sans prévenir : on la reconnaît à sa signature */const e=this.matrix.elements,h=e[0]*1.31+e[1]*2.17+e[2]*3.71+e[4]*4.93+e[5]*5.77+e[6]*6.11+e[8]*7.43+e[9]*8.29+e[10]*9.53+e[12]*10.7+e[13]*11.9+e[14]*12.1;if(h!==this.__hm){this.__hm=h;this.matrixWorldNeedsUpdate=true}}
    if(this.matrixWorldNeedsUpdate||force||this.__mp!==this.parent){this.__mp=this.parent;if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=false;force=true}
    const c=this.children;for(let i=0;i<c.length;i++){const k=c[i];if(SK&&!k.visible){if(force)k.matrixWorldNeedsUpdate=true;continue}k.updateMatrixWorld(force)}};
  /* un objet qu'on vient d'accrocher quelque part se replace toujours */
  const ad=O.add;O.add=function(o){const r=ad.apply(this,arguments);if(arguments.length>1)for(let i=0;i<arguments.length;i++)arguments[i]&&(arguments[i].matrixWorldNeedsUpdate=true);else if(o)o.matrixWorldNeedsUpdate=true;return r};
  /* pour l'image, ce qui est caché attend : il sera remis à jour quand il redeviendra visible */
  scene.updateMatrixWorld=function(force){SK=true;try{O.updateMatrixWorld.call(this,force)}finally{SK=false}};
  /* la sphère qui entoure un objet n'est recalculée que s'il a bougé ; un objet plus petit qu'un point de l'écran n'est pas dessiné */
  const FP=T.Frustum.prototype,ioB=FP.intersectsObject,sfB=FP.setFromProjectionMatrix;let FM=null,attend=false,ST=false,nx=0;/* ST : dans le métro, sous terre, la ville du dessus n'est pas dessinée */
  FP.setFromProjectionMatrix=function(m){sfB.call(this,m);const Q=this.__p||(this.__p=new Float64Array(24)),P=this.planes;for(let i=0,j=0;i<6;i++){const n=P[i].normal;Q[j++]=n.x;Q[j++]=n.y;Q[j++]=n.z;Q[j++]=P[i].constant}if(attend){attend=false;FM=this}else if(FM===this)FM=null;/* même objet pour les filtres plein écran : la règle des petits objets ne vaut que pour le monde */return this};
  FP.intersectsObject=function(o){const Q=this.__p;if(!st.mat||!Q)return ioB.call(this,o);if(ST&&o.__surf)return false;let x,y,z,R;const f=o.__fs;if(f){x=f[0];y=f[1];z=f[2];R=f[3]}else{const g=o.geometry;let b=g.boundingSphere;if(b===null){g.computeBoundingSphere();b=g.boundingSphere;if(b===null)return true}const c=b.center,e=o.matrixWorld.elements;let w=o.__ws;
      if(w===undefined||w[4]!==c.x||w[5]!==c.y||w[6]!==c.z||w[7]!==b.radius||w[8]!==e[12]||w[9]!==e[13]||w[10]!==e[14]||w[11]!==e[0]||w[12]!==e[5]||w[13]!==e[2]||w[14]!==e[6]||w[15]!==e[10]){if(w===undefined)w=o.__ws=new Float64Array(16);const X=c.x,Y=c.y,Z=c.z;w[0]=e[0]*X+e[4]*Y+e[8]*Z+e[12];w[1]=e[1]*X+e[5]*Y+e[9]*Z+e[13];w[2]=e[2]*X+e[6]*Y+e[10]*Z+e[14];
        w[3]=b.radius*Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]));w[4]=X;w[5]=Y;w[6]=Z;w[7]=b.radius;w[8]=e[12];w[9]=e[13];w[10]=e[14];w[11]=e[0];w[12]=e[5];w[13]=e[2];w[14]=e[6];w[15]=e[10]}
      x=w[0];y=w[1];z=w[2];R=w[3]}
    if(R!==R)return ioB.call(this,o);const l=-R;if(Q[0]*x+Q[1]*y+Q[2]*z+Q[3]<l||Q[4]*x+Q[5]*y+Q[6]*z+Q[7]<l||Q[8]*x+Q[9]*y+Q[10]*z+Q[11]<l||Q[12]*x+Q[13]*y+Q[14]*z+Q[15]<l||Q[16]*x+Q[17]*y+Q[18]*z+Q[19]<l||Q[20]*x+Q[21]*y+Q[22]*z+Q[23]<l)return false;
    return!(this===FM&&(x-cx)*(x-cx)+(y-cy)*(y-cy)+(z-cz)*(z-cz)>R*R*KK)};
  /* ---------- 2. objets répétés : tri à l'unité ---------- */
  /* l'objet d'origine passe sur une couche que personne ne dessine ; si un autre module le cache (masque 0) ou change sa couche, on suit */
  const CACHE=1<<30,L=[],PL=new Float64Array(24),PM=new Float64Array(24),M=new T.Matrix4(),ID=new T.Matrix4().elements,V=new T.Vector3();let cx=0,cy=0,cz=0,KK=1e12,mx=0,my=0,mz=0,MG=24,main=false;
  function plans(cam,P){const e=M.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse).elements;let j=0;const f=(a,b,c,d)=>{const l=1/(Math.hypot(a,b,c)||1);P[j++]=a*l;P[j++]=b*l;P[j++]=c*l;P[j++]=d*l};
    f(e[3]-e[0],e[7]-e[4],e[11]-e[8],e[15]-e[12]);f(e[3]+e[0],e[7]+e[4],e[11]+e[8],e[15]+e[12]);f(e[3]+e[1],e[7]+e[5],e[11]+e[9],e[15]+e[13]);f(e[3]-e[1],e[7]-e[5],e[11]-e[9],e[15]-e[13]);f(e[3]+e[2],e[7]+e[6],e[11]+e[10],e[15]+e[14]);f(e[3]-e[2],e[7]-e[6],e[11]-e[10],e[15]-e[14])}
  const dans=(P,x,y,z,R)=>{for(let j=0;j<24;j+=4)if(P[j]*x+P[j+1]*y+P[j+2]*z+P[j+3]<-R)return false;return true};
  const ident=m=>{const e=m.elements;for(let i=0;i<16;i++)if(e[i]!==ID[i])return false;return true};
  function bon(o){if(!o.isInstancedMesh||o.frustumCulled||o.__vue!==undefined||o.userData.vue||!o.visible||!o.layers.mask||o.count<6||o.onBeforeRender!==OBR)return false;const g=o.geometry,m=o.material,a=o.instanceMatrix.array;if(!g||!m||!a||a.length<o.count*16)return false;
    if(Array.isArray(m)?m.some(q=>q.transparent):m.transparent)return false;for(const k in g.attributes)if(g.attributes[k].isInstancedBufferAttribute)return false;
    const c=g.index?g.index.count:g.attributes.position?g.attributes.position.count:0;if(c/3*o.count<2000)return false;if(!g.boundingSphere){try{g.computeBoundingSphere()}catch(e){return false}}if(!(g.boundingSphere&&g.boundingSphere.radius>0))return false;return ident(o.matrixWorld)}
  function prend(o){const g=o.geometry,cap=o.instanceMatrix.count,p=new T.InstancedMesh(g,o.material,1);p.instanceMatrix=new T.InstancedBufferAttribute(new Float32Array(cap*16),16);p.instanceMatrix.setUsage(T.DynamicDrawUsage);
    if(o.instanceColor){p.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cap*3),3);p.instanceColor.setUsage(T.DynamicDrawUsage)}
    p.count=0;p.visible=false;p.frustumCulled=true;p.__fs=[0,0,0,1e9];p.castShadow=o.castShadow;p.receiveShadow=o.receiveShadow;p.renderOrder=o.renderOrder;p.matrixAutoUpdate=false;p.raycast=()=>{};p.name=o.name;if(o.customDepthMaterial)p.customDepthMaterial=o.customDepthMaterial;p.userData.vue=1;p.layers.mask=o.layers.mask;
    const r={o,p,m:o.layers.mask,im:o.instanceMatrix,cap,v:-1,vc:-1,n:-1,g:null,S:new Float32Array(cap*4),B:[0,0,0,0],I:new Int32Array(cap),k:0};o.layers.mask=CACHE;o.__vue=r;o.parent.add(p);L.push(r);st.n=L.length}
  function rend(r){const i=L.indexOf(r);if(i>=0)L.splice(i,1);if(r.p.parent)r.p.parent.remove(r.p);if(r.o.layers.mask)r.o.layers.mask=r.m;r.o.__vue=undefined;st.n=L.length}
  /* sphère autour de chaque exemplaire, et sphère autour de tous */
  function spheres(r){const o=r.o,g=o.geometry,A=o.instanceMatrix.array,n=o.count,S=r.S,b=g.boundingSphere,x0=b.center.x,y0=b.center.y,z0=b.center.z;let a1=1e30,a2=1e30,a3=1e30,b1=-1e30,b2=-1e30,b3=-1e30;
    for(let i=0,j=0,q=0;i<n;i++,j+=16,q+=4){const s=Math.sqrt(Math.max(A[j]*A[j]+A[j+1]*A[j+1]+A[j+2]*A[j+2],A[j+4]*A[j+4]+A[j+5]*A[j+5]+A[j+6]*A[j+6],A[j+8]*A[j+8]+A[j+9]*A[j+9]+A[j+10]*A[j+10])),x=A[j]*x0+A[j+4]*y0+A[j+8]*z0+A[j+12],y=A[j+1]*x0+A[j+5]*y0+A[j+9]*z0+A[j+13],z=A[j+2]*x0+A[j+6]*y0+A[j+10]*z0+A[j+14],R=b.radius*s;S[q]=x;S[q+1]=y;S[q+2]=z;S[q+3]=R;
      if(R>0){if(x-R<a1)a1=x-R;if(y-R<a2)a2=y-R;if(z-R<a3)a3=z-R;if(x+R>b1)b1=x+R;if(y+R>b2)b2=y+R;if(z+R>b3)b3=z+R}}
    const B=r.B;B[0]=(a1+b1)/2;B[1]=(a2+b2)/2;B[2]=(a3+b3)/2;B[3]=b1>=a1?Math.hypot(b1-a1,b2-a2,b3-a3)/2:-1;r.v=o.instanceMatrix.version;r.n=n;r.g=g}
  function trie(r){const o=r.o,p=r.p,im=o.instanceMatrix,ic=o.instanceColor;if(o.parent===null||im!==r.im||(ic&&!p.instanceColor)){rend(r);return}
    const lm=o.layers.mask;if(lm!==CACHE&&lm!==0){r.m=(lm&CACHE?r.m:0)|(lm&~CACHE);p.layers.mask=r.m;o.layers.mask=CACHE}
    if(!lm||!o.visible||!o.count||!im.array||im.array.length<o.count*16){p.visible=false;return}
    let ch=false;if(im.version!==r.v||o.count!==r.n||o.geometry!==r.g){if(p.geometry!==o.geometry)p.geometry=o.geometry;spheres(r);ch=true}if(p.material!==o.material)p.material=o.material;if(p.castShadow!==o.castShadow)p.castShadow=o.castShadow;
    const n=r.n,B=r.B,S=r.S,I=r.I,mg=o.castShadow?MG:3;st.tous+=n;if(B[3]<0||ST&&B[1]-B[3]>-4||!dans(PL,B[0],B[1],B[2],B[3]+mg)&&(B[0]-cx)**2+(B[1]-cy)**2+(B[2]-cz)**2>(B[3]+70)**2){p.visible=false;if(ch)r.k=-1;return}
    let k=0,a1=1e30,a2=1e30,a3=1e30,b1=-1e30,b2=-1e30,b3=-1e30;for(let i=0,q=0;i<n;i++,q+=4){const x=S[q],y=S[q+1],z=S[q+2],R=S[q+3];if(!(R>0)||ST&&y-R>-4)continue;const d=(x-cx)*(x-cx)+(y-cy)*(y-cy)+(z-cz)*(z-cz);
      if(d>4900){if(d>R*R*KK)continue;const l=-(R+mg);if(PL[0]*x+PL[1]*y+PL[2]*z+PL[3]<l||PL[4]*x+PL[5]*y+PL[6]*z+PL[7]<l||PL[8]*x+PL[9]*y+PL[10]*z+PL[11]<l||PL[12]*x+PL[13]*y+PL[14]*z+PL[15]<l||PL[16]*x+PL[17]*y+PL[18]*z+PL[19]<l||PL[20]*x+PL[21]*y+PL[22]*z+PL[23]<l)continue}
      if(x-R<a1)a1=x-R;if(y-R<a2)a2=y-R;if(z-R<a3)a3=z-R;if(x+R>b1)b1=x+R;if(y+R>b2)b2=y+R;if(z+R>b3)b3=z+R;if(I[k]!==i){I[k]=i;ch=true}k++}
    if(k!==r.k){ch=true;r.k=k}st.vus+=k;p.count=k;p.visible=k>0;if(!k)return;{const f=p.__fs;f[0]=(a1+b1)/2;f[1]=(a2+b2)/2;f[2]=(a3+b3)/2;f[3]=Math.hypot(b1-a1,b2-a2,b3-a3)/2}
    const cc=ic&&ic.version!==r.vc;if(ch){const A=im.array,D=p.instanceMatrix.array;for(let q=0,t=0;q<k;q++){const s=I[q]*16;for(let z=0;z<16;z++)D[t++]=A[s+z]}const u=p.instanceMatrix.updateRange;u.offset=0;u.count=k*16;p.instanceMatrix.needsUpdate=true;st.env+=k}
    if(ic&&(ch||cc)){const A=ic.array,D=p.instanceColor.array;for(let q=0,t=0;q<k;q++){const s=I[q]*3;D[t++]=A[s];D[t++]=A[s+1];D[t++]=A[s+2]}const u=p.instanceColor.updateRange;u.offset=0;u.count=k*3;p.instanceColor.needsUpdate=true;r.vc=ic.version}}
  const av=scene.onBeforeRender;scene.onBeforeRender=function(r,sc,cam){av.apply(this,arguments);if(!st.on)return;attend=true;if(st.ao)return;/* passe des ombres de contact : mêmes objets, rien à retrier (98g2) */ST=ME.PL.mode==='metro'&&cam.matrixWorld.elements[13]<-6;{const a=sun.position,b=sun.target.position,l=Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z)||1;MG=Math.min(95,14+10/Math.max(.1,(a.y-b.y)/l))/* soleil bas : ombres longues */}plans(cam,PL);const e=cam.matrixWorld.elements;cx=e[12];cy=e[13];cz=e[14];
    if(cam.isPerspectiveCamera){const h=renderer.domElement.height||720,t=Math.tan(cam.fov*Math.PI/360);KK=(h/(1.3*t))**2}else KK=1e30;if(cam===camera){PM.set(PL);mx=cx;my=cy;mz=cz;main=true}st.vus=st.tous=st.env=0;for(let i=L.length-1;i>=0;i--)trie(L[i])};
  /* un véhicule (ou autre) est-il à l'image ? D'après la dernière image dessinée, avec de la marge */
  const vu=(x,y,z,R)=>!st.on||!main||(x-mx)*(x-mx)+(z-mz)*(z-mz)<8100||dans(PM,x,y,z,R+26);
  /* recherche des objets répétés : par petites tranches ; ceux qui changent à chaque image sont laissés à leur module */
  let pos=0,ta=0,tour=0;function visite(o){if(o.isInstancedMesh){if(o.__vue===undefined&&bon(o)){const v=o.instanceMatrix.version;if(o.__vt===undefined){o.__vt=tour;o.__vs=v}else if(tour>o.__vt){if(v-o.__vs>12){o.__vt=tour+12;o.__vs=v}else prend(o)}}}
    else if(o.children.length&&o.visible&&o.isGroup&&ident(o.matrixWorld))for(let i=o.children.length-1;i>=0;i--)visite(o.children[i])}
  function cherche(tout){for(;nx<XCHUNK.list.length;nx++)XCHUNK.list[nx].m.__surf=1;const C=scene.children;let n=tout?C.length:Math.ceil(C.length/9);while(n-->0){if(pos>=C.length){pos=0;tour++;if(!tout)break}const o=C[pos++];if(o&&(o.isInstancedMesh?!o.frustumCulled:o.children.length))visite(o)}}
  XT.ready.push(()=>{XT.frame.push(dt=>{ta-=dt;if(ta>0||!st.on)return;ta=.2;cherche(false)})});
  /* pour comparer : tout remettre comme avant */
  function coupe(v){st.on=!v;st.mat=!v;if(v)for(let i=L.length-1;i>=0;i--)rend(L[i])}
  window.__vu=vu;return{st,L,vu,cherche,coupe,trie}})();
