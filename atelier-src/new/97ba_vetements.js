/* =====================================================================
   VÊTEMENTS 3.8s — dans les boutiques, ce qui pend aux portants a enfin la forme d'un vêtement :
   t-shirts, robes, vestes, pantalons, jupes, sur de vrais cintres (avant : des plaques de couleur).
   XVET.g(genre) : la forme seule, haut du col à y = 0 ; XVET.rail(B,x,y,z,n,genre,couleurs) : une tringle garnie.
   ===================================================================== */
const XVET=(()=>{const T=THREE,G0={};
  /* moitié droite de la silhouette, du col vers l'ourlet ; la gauche est son reflet */
  const O={tee:[[0,-.13],[.15,-.03],[.45,-.15],[.70,-.50],[.51,-.65],[.41,-.45],[.40,-1.05],[.42,-1.50],[0,-1.54]],
    chemise:[[0,-.10],[.13,0],[.46,-.14],[.60,-.75],[.63,-1.38],[.49,-1.41],[.44,-.62],[.43,-1.10],[.45,-1.62],[.20,-1.72],[0,-1.66]],
    robe:[[0,-.26],[.17,-.02],[.29,-.05],[.33,-.44],[.27,-.92],[.40,-1.45],[.60,-2.12],[.30,-2.20],[0,-2.17]],
    veste:[[0,-.42],[.14,-.01],[.49,-.13],[.61,-.72],[.62,-1.42],[.46,-1.45],[.43,-.60],[.43,-1.15],[.47,-1.78],[.03,-1.80],[.03,-.50]],
    pantalon:[[0,-.16],[.31,-.16],[.36,-.55],[.34,-1.25],[.30,-2.28],[.05,-2.28],[.04,-.95],[0,-.86]],
    jupe:[[0,-.14],[.28,-.14],[.36,-.55],[.52,-1.18],[.25,-1.24],[0,-1.20]]};
  function g(k){k=O[k]?k:'tee';if(!G0[k]){const P=O[k],s=new T.Shape();s.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length;i++)s.lineTo(P[i][0],P[i][1]);const d=P[P.length-1][0]>0?P.length-1:P.length-2;for(let i=d;i>0;i--)s.lineTo(-P[i][0],P[i][1]);
      const q=new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelThickness:.045,bevelSize:.035,bevelSegments:2,steps:1});q.translate(0,0,-.025);
      /* le tissu tombe : il ondule un peu vers le bas */const p=q.attributes.position;for(let i=0;i<p.count;i++){const y=-p.getY(i),x=p.getX(i);p.setZ(i,p.getZ(i)*(1+.25*Math.min(1,y))+Math.sin(x*7.5+.6)*.035*Math.min(1,y*.7))}q.computeVertexNormals();G0[k]=q}return G0[k].clone()}
  let CI=null;function cintre(){if(!CI){const L=[new T.CylinderGeometry(.016,.016,.92,5).rotateZ(Math.PI/2).translate(0,-.10,0),new T.CylinderGeometry(.012,.012,.16,5).translate(0,-.02,0),new T.TorusGeometry(.065,.012,5,10,Math.PI*1.35).rotateZ(-Math.PI*.42).translate(0,.115,0)];CI=mergeGeos(L)}return CI.clone()}
  /* tringle le long de z : x, hauteur de la tringle, milieu, nombre de pièces */
  function rail(B,x,y,z,n,k,C,L){L=L||4.7;for(let i=0;i<n;i++){const h=ihash(i*7+(x*3|0),(z*5|0)+n,11),a=(h-.5)*.34,zz=z-L/2+L*(i+.5)/n,q=g(k),c=cintre();q.rotateY(a).translate(x,y-.20,zz);c.rotateY(a).translate(x,y-.17,zz);B.put(C[((i/2|0)+(x|0)+40)%C.length]+'|tissu',q);B.put('#c9ced2|inox',c)}}
  /* ---- mannequins de vitrine : un vrai corps lisse, sans visage, habillé (front vers +z) ---- */
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  /* un membre : rayon qui varie le long d'une courbe */
  function membre(P,R,n,m){n=n||10;m=m||10;const c=new T.CatmullRomCurve3(P.map(p=>V(p[0],p[1],p[2]))),pos=[],nor=[],uv=[],id=[],q=V(0,0,0),t=V(0,0,0),a=V(0,0,0),b=V(0,0,0);
    for(let i=0;i<=n;i++){const u=i/n;c.getPoint(u,q);c.getTangent(u,t);a.set(0,0,1);if(Math.abs(t.z)>.9)a.set(1,0,0);b.crossVectors(t,a).normalize();a.crossVectors(b,t).normalize();const f=u*(R.length-1),k=Math.min(R.length-2,f|0),e=f-k,r=R[k]+(R[k+1]-R[k])*(e*e*(3-2*e));
      for(let j=0;j<=m;j++){const w=j/m*Math.PI*2,C=Math.cos(w),S=Math.sin(w);nor.push(a.x*C+b.x*S,a.y*C+b.y*S,a.z*C+b.z*S);pos.push(q.x+(a.x*C+b.x*S)*r,q.y+(a.y*C+b.y*S)*r,q.z+(a.z*C+b.z*S)*r);uv.push(j/m,u*2)}}
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){const o=i*(m+1)+j;id.push(o,o+1,o+m+1,o+1,o+m+2,o+m+1)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();return g}
  /* un tour de corps : profil [rayon,hauteur], section ovale, plis qui grandissent vers l'ourlet */
  function tour(P,o){o=o||{};const m=o.m||26,g=new T.LatheGeometry(P.map(p=>new T.Vector2(p[0],p[1])),m),p=g.attributes.position,y0=P[0][1],y1=P[P.length-1][1],k=o.z||.68;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const w=Math.atan2(z,x),t=o.pli?Math.max(0,((o.py||y1)-y)/((o.py||y1)-y0)):0,f=1+(o.pli||0)*t*Math.sin(w*(o.n||9)+.7);p.setXYZ(i,x*f,y,z*f*(k+(o.pli?(.94-k)*t:0)))}g.computeVertexNormals();
    /* couture : les deux bords du tour partagent la même normale */const n=g.attributes.normal,R=P.length;for(let i=0;i<R;i++){const a=i,b=m*R+i;if(b<n.count){const X=n.getX(a)+n.getX(b),Y=n.getY(a)+n.getY(b),Z=n.getZ(a)+n.getZ(b),L=Math.hypot(X,Y,Z)||1;n.setXYZ(a,X/L,Y/L,Z/L);n.setXYZ(b,X/L,Y/L,Z/L)}}return g}
  const BUSTE=[[.02,1.78],[.27,1.80],[.41,1.95],[.425,2.12],[.36,2.36],[.315,2.55],[.35,2.78],[.41,2.98],[.425,3.10],[.36,3.22],[.17,3.30],[.115,3.36],[.105,3.52]],
    /* bras : le long du corps, ou main sur la hanche */BRA=s=>[[s*.24,3.12,0],[s*.415,3.085,0],[s*.505,2.86,0],[s*.545,2.45,.02],[s*.55,2.12,.09],[s*.54,1.80,.17]],BRH=s=>[[s*.24,3.12,0],[s*.415,3.09,0],[s*.585,2.82,-.05],[s*.78,2.46,-.09],[s*.655,2.25,.06],[s*.46,2.13,.20]];
  function corps(h){const L=[tour(BUSTE,{m:24}),(()=>{const g=new T.SphereGeometry(.195,20,16);g.scale(.92,1.32,1.04);g.translate(0,3.735,.03);return g})()];
    for(const s of[-1,1]){L.push(membre(s>0&&h?BRH(s):BRA(s),[.09,.128,.108,.082,.074,.052],15,10));const e=s>0&&h?[.40,2.10,.25]:[s*.545,1.70,.21];const q=new T.SphereGeometry(.075,10,8);q.scale(.7,1.5,1);q.translate(e[0],e[1],e[2]);L.push(q);
      L.push(membre([[s*.19,1.95,0],[s*.20,1.45,.02],[s*.19,1.02,.03],[s*.19,.60,-.02],[s*.19,.16,-.03]],[.215,.18,.12,.125,.07],14,12));const f=new T.SphereGeometry(.12,12,8);f.scale(.8,.62,2.0);f.translate(s*.20,.13,.10);L.push(f)}return L}
  /* tenues : [pose, [couleur 0..2 | matière, formes]…] */
  const TEN={
    robe:()=>[1,[[0,'tissu',[tour([[.80,1.02],[.70,1.30],[.56,1.72],[.40,2.24],[.335,2.50],[.33,2.57],[.375,2.80],[.435,3.00],[.44,3.11],[.33,3.20]],{m:54,pli:.10,n:9,py:2.5}),...[-1,1].map(s=>membre([[s*.265,3.10,.245],[s*.255,3.215,.18],[s*.25,3.292,0],[s*.255,3.215,-.18],[s*.265,3.10,-.245]],[.026,.026,.026,.026,.026],12,6))]],[1,'cuir',[tour([[.345,2.47],[.352,2.50],[.352,2.57],[.342,2.60]],{m:26})]]]],
    tee:()=>[0,[[0,'tissu',[tour([[.455,1.97],[.46,2.08],[.415,2.34],[.385,2.58],[.40,2.80],[.445,3.00],[.447,3.12],[.37,3.24],[.17,3.315],[.13,3.33]],{m:28,pli:.022,n:7,py:2.7}),...[-1,1].map(s=>membre([[s*.24,3.13,0],[s*.415,3.10,0],[s*.515,2.90,0],[s*.555,2.66,0]],[.12,.162,.160,.168],9,12))]],[1,'tissu',jambes(.02)]]],
    veste:()=>[1,[[0,'tissu',[tour([[.495,1.72],[.50,1.88],[.47,2.12],[.405,2.42],[.395,2.58],[.42,2.80],[.462,3.00],[.464,3.13],[.38,3.255],[.19,3.33]],{m:30,pli:.016,n:5,py:2.6}),membre(BRA(-1).map((p,i)=>i===5?[p[0],1.90,.15]:p),[.13,.172,.155,.130,.120,.112],15,12),membre(BRH(1).map((p,i)=>i===5?[.50,2.155,.165]:p),[.13,.172,.155,.130,.120,.112],15,12)]],
      /* l'ouverture : chemise claire, cravate, revers, boutons */[2,'tissu',[pan(2.43,3.33,y=>-.02-(y-2.43)*.165,y=>.02+(y-2.43)*.165,.012,14,8)]],[5,'laque',[pan(2.45,3.24,y=>-.012-.040*Math.sin(Math.min(1,(y-2.45)/.55)*1.5),y=>.012+.040*Math.sin(Math.min(1,(y-2.45)/.55)*1.5),.026,10,3),(()=>{const q=new T.SphereGeometry(.05,10,8);q.scale(1,.9,.55);q.translate(0,3.222,.300);return q})()]],
      [3,'tissu',[-1,1].map(s=>{const a=y=>.012+(y-2.41)*.168,b=y=>a(y)+(y<3.02?.02+(y-2.41)/.61*.125:y<3.06?.085:.105-(y-3.06)*.14);return s>0?pan(2.41,3.345,a,b,.036,24,3):pan(2.41,3.345,y=>-b(y),y=>-a(y),.036,24,3)})],[4,'laque',[2.34,2.14].map(y=>{const g=new T.CylinderGeometry(.026,.026,.02,10);g.rotateX(Math.PI/2);g.translate(.03,y,y>2.2?.305:.336);return g})],[1,'tissu',jambes(.02)]]],
    jupe:()=>[1,[[0,'tissu',[tour([[.36,2.34],[.352,2.50],[.36,2.62],[.39,2.80],[.445,3.00],[.45,3.12],[.37,3.235],[.17,3.31],[.125,3.36],[.12,3.42]],{m:28}),membre(BRA(-1),[.115,.155,.142,.130,.140,.10],15,12),membre(BRH(1),[.115,.155,.142,.130,.140,.10],15,12)]],[1,'tissu',[tour([[.64,1.30],[.60,1.52],[.52,1.86],[.445,2.14],[.375,2.38],[.36,2.48]],{m:54,pli:.085,n:11,py:2.45})]],[4,'cuir',[tour([[.375,2.36],[.385,2.39],[.385,2.45],[.372,2.48]],{m:26})]]]]};
  /* un pantalon enfilé */
  function jambes(e){return[tour([[.03,1.74],[.30,1.76],[.44,1.94],[.452,2.12],[.40,2.32],[.385,2.38]],{m:26}),...[-1,1].map(s=>membre([[s*.20,1.98,0],[s*.205,1.45,.02],[s*.20,1.02,.02],[s*.195,.60,-.01],[s*.195,.24,-.02]],[.235+e,.205+e,.165+e,.15+e,.145+e],14,14))]}
  /* un panneau posé sur l'avant de la veste : il en suit la rondeur (gauche(y) → droite(y)) */
  const VR=[[1.72,.495],[1.88,.50],[2.12,.47],[2.42,.405],[2.58,.395],[2.80,.42],[3.00,.462],[3.13,.464],[3.255,.38],[3.33,.19],[3.40,.17]];
  function pan(y0,y1,A,Z,e,n,m){const p=[],id=[],uv=[];for(let i=0;i<=n;i++){const y=y0+(y1-y0)*i/n;let k=0;while(k<VR.length-2&&VR[k+1][0]<y)k++;const t=(y-VR[k][0])/(VR[k+1][0]-VR[k][0]),R=VR[k][1]+(VR[k+1][1]-VR[k][1])*t;for(let j=0;j<=m;j++){const x=A(y)+(Z(y)-A(y))*j/m;p.push(x,y,.68*Math.sqrt(Math.max(.004,R*R-x*x))+e);uv.push(j/m,i/n)}}for(let i=0;i<n;i++)for(let j=0;j<m;j++){const o=i*(m+1)+j;id.push(o,o+1,o+m+1,o+1,o+m+2,o+m+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();return g}
  /* pose un mannequin habillé : couleurs C = [haut, bas, chemise, revers, détail] */
  function mannequin(B,x,y,z,h,ten,C,o){o=o||{};const D=(TEN[ten]||TEN.tee)(),K=[C[0],C[1],C[2]||'#f6f3ec',C[3]||C[0],C[4]||'#1b1e22',C[5]||'#b3202c'],pose=g=>{g.scale(.94,1.045,.94);if(h)g.rotateY(h);g.translate(x,y+(o.socle===false?0:.1),z);return g};
    for(const g of corps(D[0]))B.put((o.peau||'#efe9df')+'|laque',pose(g));for(const[c,m,L]of D[1])for(const g of L)B.put(K[c]+'|'+m,pose(g));
    if(o.socle!==false){const s=new T.CylinderGeometry(.62,.66,.10,28);s.translate(x,y+.05,z);B.put('#c9ced2|inox',s)}}
  return{g,cintre,rail,O,mannequin,membre,tour,TEN:Object.keys(TEN)}})();
