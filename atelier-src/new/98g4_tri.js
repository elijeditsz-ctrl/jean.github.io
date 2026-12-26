/* =====================================================================
   TRI DU MONDE (3.8s) — à chaque image, le moteur parcourait trois fois les 47 000 objets du monde (places, image, ombres),
   y compris ceux de l'autre bout du pays. Maintenant, chaque objet immobile a sa bulle (mesurée une fois, revérifiée
   environ chaque seconde) : si la bulle n'est ni dans l'image ni dans la zone des ombres, l'objet n'est même pas ouvert.
   Ce qui bouge, ce qui est nouveau et ce qui doit toujours être dessiné n'est jamais écarté : l'image est exactement la même.
   ===================================================================== */
const XTRI=(()=>{const T=THREE,st={on:true,tous:0,gardes:0,mob:0,libres:0,tour:0},M=new T.Matrix4(),PI=new Float64Array(24),PO=new Float64Array(24),IDm=new T.Matrix4();
  /* o.__tr = [x,y,z,rayon, stable, px,py,pz, trace, nombre d'enfants] ; rayon -1 : toujours gardé ; o.__tg : sa forme */
  const trace=o=>{if(!o.matrixAutoUpdate){const e=o.matrix.elements;return e[0]*1.31+e[1]*2.17+e[2]*3.71+e[4]*4.93+e[5]*5.77+e[6]*6.11+e[8]*7.43+e[9]*8.29+e[10]*9.53}const q=o.quaternion,s=o.scale;return q._x*1.731+q._y*2.693+q._z*3.917+q._w*5.119+s.x*7.333+s.y*11.71+s.z*13.93};
  const pil=[];let x0,y0,z0,x1,y1,z1,libre,nb;
  const boule=(x,y,z,r)=>{if(!(r>=0)||r>1e7||x!==x){libre=true;return}if(x-r<x0)x0=x-r;if(y-r<y0)y0=y-r;if(z-r<z0)z0=z-r;if(x+r>x1)x1=x+r;if(y+r>y1)y1=y+r;if(z+r>z1)z1=z+r};
  /* objets répétés posés une fois pour toutes (hublots, sièges, rambardes…) : la vraie bulle de tous les exemplaires, au lieu de « toujours dessiner » */
  const OBR=T.Object3D.prototype.onBeforeRender,OBC=T.Material.prototype.onBeforeCompile;
  function semis(o){const im=o.instanceMatrix;if(!im||im.version>6||!(o.count>0)||o.onBeforeRender!==OBR)return null;const c=o.__tb;if(c&&c[4]===im.version&&c[5]===o.count&&c[6]===o.geometry.id)return c;const A=im.array,g=o.geometry,m=o.material;if(!A||A.length<o.count*16||!g||!m)return null;
    if(Array.isArray(m)?m.some(q=>q.onBeforeCompile!==OBC||q.isShaderMaterial):m.onBeforeCompile!==OBC||m.isShaderMaterial)return null;for(const k in g.attributes)if(g.attributes[k].isInstancedBufferAttribute)return null;
    if(g.boundingSphere===null){const P=g.attributes.position;if(!P||!(P.array||P.data&&P.data.array))return null;g.computeBoundingSphere()}const b=g.boundingSphere;if(!b||!(b.radius>0)||b.radius>1e6)return null;const q=b.center;let a1=1e30,a2=1e30,a3=1e30,b1=-1e30,b2=-1e30,b3=-1e30;
    for(let i=0,j=0;i<o.count;i++,j+=16){const s=b.radius*Math.sqrt(Math.max(A[j]*A[j]+A[j+1]*A[j+1]+A[j+2]*A[j+2],A[j+4]*A[j+4]+A[j+5]*A[j+5]+A[j+6]*A[j+6],A[j+8]*A[j+8]+A[j+9]*A[j+9]+A[j+10]*A[j+10]));if(!(s>0))continue;const x=A[j]*q.x+A[j+4]*q.y+A[j+8]*q.z+A[j+12],y=A[j+1]*q.x+A[j+5]*q.y+A[j+9]*q.z+A[j+13],z=A[j+2]*q.x+A[j+6]*q.y+A[j+10]*q.z+A[j+14];
      if(x-s<a1)a1=x-s;if(y-s<a2)a2=y-s;if(z-s<a3)a3=z-s;if(x+s>b1)b1=x+s;if(y+s>b2)b2=y+s;if(z+s>b3)b3=z+s}
    if(!(b1>=a1))return null;o.__tb=[(a1+b1)/2,(a2+b2)/2,(a3+b3)/2,Math.hypot(b1-a1,b2-a2,b3-a3)/2,im.version,o.count,g.id];return null/* on attend la mesure suivante : rien ne doit avoir changé */}
  /* points et traits qui ne changent jamais (guirlandes, câbles, lampes) */
  function nuage(o){const g=o.geometry,m=o.material,P=g&&g.attributes.position;if(!P||P.version>3||!m||Array.isArray(m)||m.isShaderMaterial||m.onBeforeCompile!==OBC||o.onBeforeRender!==OBR)return null;if(g.boundingSphere===null){if(!(P.array||P.data&&P.data.array))return null;g.computeBoundingSphere()}const b=g.boundingSphere;return b&&b.radius>0&&b.radius<1e6?[b.center.x,b.center.y,b.center.z,b.radius]:null}
  /* bulle de tout ce que contient l'objet, montré ou caché */
  function ouvre(o,W,k){if(libre)return;if(++nb>1500||o.isLight||o.isLOD||o.__fs||o.__vue!==undefined){libre=true;return}
    if(o.isMesh||o.isLine||o.isPoints||o.isSprite){if(!o.frustumCulled){const b=o.isInstancedMesh?semis(o):o.isPoints||o.isLine?nuage(o):null;if(!b){libre=true;return}{const e=W.elements;boule(e[0]*b[0]+e[4]*b[1]+e[8]*b[2]+e[12],e[1]*b[0]+e[5]*b[1]+e[9]*b[2]+e[13],e[2]*b[0]+e[6]*b[1]+e[10]*b[2]+e[14],b[3]*Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10])))}
        for(const q of o.children){libre=true;return}return}const e=W.elements,s=Math.sqrt(Math.max(e[0]*e[0]+e[1]*e[1]+e[2]*e[2],e[4]*e[4]+e[5]*e[5]+e[6]*e[6],e[8]*e[8]+e[9]*e[9]+e[10]*e[10]));
      if(o.isSprite)boule(e[12],e[13],e[14],s*1.5);else{const g=o.geometry;if(g){if(g.boundingSphere===null){const A=g.attributes.position;if(!A||!(A.array||A.data&&A.data.array)){libre=true;return}/* tableau déjà rendu à la mémoire */g.computeBoundingSphere()}const b=g.boundingSphere;if(!b){libre=true;return}const c=b.center;if(b.radius>=0)boule(e[0]*c.x+e[4]*c.y+e[8]*c.z+e[12],e[1]*c.x+e[5]*c.y+e[9]*c.z+e[13],e[2]*c.x+e[6]*c.y+e[10]*c.z+e[14],b.radius*s);else if(b.radius!==-1){libre=true;return}}}}
    const C=o.children;if(!C.length)return;const Q=pil[k]||(pil[k]=new T.Matrix4());for(let i=0;i<C.length&&!libre;i++){const q=C[i];if(q.matrixAutoUpdate){const p=q.position,e=q.matrix.elements;if(p.x!==e[12]||p.y!==e[13]||p.z!==e[14]||trace(q)!==q.__h)q.updateMatrix()}Q.multiplyMatrices(W,q.matrix);ouvre(q,Q,k+1)}}
  function mesure(o){let r=o.__tr;if(r===undefined)r=o.__tr=new Float64Array(14);if(o.matrixAutoUpdate){const p=o.position;if(p.x!==o.matrix.elements[12]||p.y!==o.matrix.elements[13]||p.z!==o.matrix.elements[14]||trace(o)!==o.__h)o.updateMatrix()}
    const e=o.matrix.elements,t=trace(o);const bouge=r[4]===0||r[5]!==e[12]||r[6]!==e[13]||r[7]!==e[14]||r[8]!==t;x0=y0=z0=1e30;x1=y1=z1=-1e30;libre=false;nb=0;ouvre(o,o.matrix,0);
    let R,B=-1,g=0,X=0,Y=0,Z=0;if(libre||x1<x0)R=-1;else{X=(x0+x1)/2;Y=(y0+y1)/2;Z=(z0+z1)/2;B=Math.hypot(x1-x0,y1-y0,z1-z0)/2;/* un groupe dont le contenu se promène (oiseaux, foule) : sa bulle grandit d'autant qu'elle a bougé depuis la dernière mesure */g=r[12]>0?Math.hypot(X-r[0],Y-r[1],Z-r[2])+Math.abs(B-r[12]):0;R=B*1.04+1.5+3*g;if(R>2e5||g>80)R=-1}
    /* une bulle qui change (roue de moulin, foule…) : on attend qu'elle se calme */
    const mem=R>0&&r[12]>0&&g<B*.25+1;r[12]=B;r[4]=bouge||R<0||!mem?1:Math.min(9,r[4]+1);r[0]=X;r[1]=Y;r[2]=Z;r[3]=R;r[5]=e[12];r[6]=e[13];r[7]=e[14];r[8]=t;r[9]=o.children.length;r[10]=o.isInstancedMesh?o.instanceMatrix.version:-1;r[11]=o.isInstancedMesh?o.count:-1;o.__tg=o.geometry}
  function plans(P){const e=M.elements;let j=0;const f=(a,b,c,d)=>{const l=1/(Math.hypot(a,b,c)||1);P[j++]=a*l;P[j++]=b*l;P[j++]=c*l;P[j++]=d*l};f(e[3]-e[0],e[7]-e[4],e[11]-e[8],e[15]-e[12]);f(e[3]+e[0],e[7]+e[4],e[11]+e[8],e[15]+e[12]);f(e[3]+e[1],e[7]+e[5],e[11]+e[9],e[15]+e[13]);f(e[3]-e[1],e[7]-e[5],e[11]-e[9],e[15]-e[13]);f(e[3]-e[2],e[7]-e[6],e[11]-e[10],e[15]-e[14]);f(e[3]+e[2],e[7]+e[6],e[11]+e[10],e[15]+e[14])}
  let pos=0,ORI=null;const G=[],V=new T.Vector3(),oc=new T.Matrix4();
  function choisit(){const C=scene.children,n=C.length;st.tous=n;/* une tranche de bulles à revoir */
    {let k=Math.min(n,Math.ceil(n/55));while(k-->0){if(pos>=n){pos=0;st.tour++}const o=C[pos++];if(o.visible)mesure(o)}}
    camera.updateMatrixWorld();M.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);plans(PI);const e=camera.matrixWorld.elements,cx=e[12],cy=e[13],cz=e[14],h=renderer.domElement.height||720,KK=(h/(1.1*Math.tan(camera.fov*Math.PI/360)))**2;
    const om=renderer.shadowMap.enabled&&sun.castShadow&&sun.visible;if(om){const s=sun.shadow.camera;oc.lookAt(sun.position,sun.target.position,s.up);oc.setPosition(sun.position);oc.invert();M.multiplyMatrices(s.projectionMatrix,oc);plans(PO)}
    let g=0,mob=0,lib=0;const F3=(st.im=(st.im|0)+1)&3;for(let i=0;i<n;i++){const o=C[i];if(!o.visible)continue;const r=o.__tr;if(r===undefined||r[4]<3){mob++;G[g++]=o;continue}const R=r[3];if(R<0){lib++;G[g++]=o;continue}
      const x=r[0],y=r[1],z=r[2],l=-R;if((x-cx)*(x-cx)+(y-cy)*(y-cy)+(z-cz)*(z-cz)<=R*R*KK&&PI[0]*x+PI[1]*y+PI[2]*z+PI[3]>=l&&PI[4]*x+PI[5]*y+PI[6]*z+PI[7]>=l&&PI[8]*x+PI[9]*y+PI[10]*z+PI[11]>=l&&PI[12]*x+PI[13]*y+PI[14]*z+PI[15]>=l&&PI[16]*x+PI[17]*y+PI[18]*z+PI[19]>=l&&PI[20]*x+PI[21]*y+PI[22]*z+PI[23]>=l){G[g++]=o;continue}
      if(om){const q=l-12;if(PO[0]*x+PO[1]*y+PO[2]*z+PO[3]>=q&&PO[4]*x+PO[5]*y+PO[6]*z+PO[7]>=q&&PO[8]*x+PO[9]*y+PO[10]*z+PO[11]>=q&&PO[12]*x+PO[13]*y+PO[14]*z+PO[15]>=q&&PO[16]*x+PO[17]*y+PO[18]*z+PO[19]>=q&&PO[20]*x+PO[21]*y+PO[22]*z+PO[23]>=q){G[g++]=o;continue}}
      /* hors de l'image : a-t-il bougé, changé de contenu ? (un objet sur quatre à chaque image ; les objets répétés, tout de suite) */
      if(r[10]>=0&&(o.instanceMatrix.version!==r[10]||o.count!==r[11])){r[4]=0;mob++;G[g++]=o;continue}if((i&3)!==F3)continue;let b=o.children.length!==r[9]||o.geometry!==o.__tg;if(!b){if(o.matrixAutoUpdate){const p=o.position;b=p.x!==r[5]||p.y!==r[6]||p.z!==r[7]}else{const m=o.matrix.elements;b=m[12]!==r[5]||m[13]!==r[6]||m[14]!==r[7]}}if(b){r[4]=0;mob++;G[g++]=o}}
    G.length=g;st.gardes=g;st.mob=mob;st.libres=lib}
  /* un module qui ajoute ou enlève un objet pendant le dessin travaille aussi sur la vraie liste */
  const ad=scene.add,re=scene.remove;scene.add=function(...a){const r=ad.apply(this,a);if(ORI)for(const o of a)if(o&&o.parent===this&&!ORI.includes(o))ORI.push(o);return r};
  scene.remove=function(...a){if(ORI)for(const o of a){const i=ORI.indexOf(o);if(i>=0)ORI.splice(i,1)}return re.apply(this,a)};
  const r0=render3D;render3D=function(){if(!st.on||ORI||XT.sansTri)return r0();try{choisit()}catch(e){st.on=false;XERR('tri du monde',e);return r0()}ORI=scene.children;scene.children=G;try{r0()}finally{scene.children=ORI;ORI=null}};
  return st})();
