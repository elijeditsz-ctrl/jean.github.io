/* =====================================================================
   LA CÉLESTE 3.4 — la meilleure voiture du jeu. Dessin original, aux couleurs de la SYMPHOR : blanc nacré,
   rayures rouges, filets or, turquoise et rose. Une seule peau continue, sculptée par une cage de points
   lissée (surface de subdivision), puis découpée au trait près : vitres, portes, prises d'air, optiques.
   Phares « comète », feux « constellation », toit de verre étoilé, aileron qui se lève avec la vitesse.
   Repère : avant = +x, haut = +y, droite = +z, sol à y = 0.
   ===================================================================== */
const CELESTE=(()=>{const T=THREE,PI=Math.PI,HI=!!XED.detail,LO=typeof MOBILE!=='undefined'&&MOBILE&&!XED.heavy;
  const cl=(v,a,b)=>v<a?a:v>b?b:v,lp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},curve=XAUTO.curve;
  const AX=[3.95,-3.72],RT=.93,RA=1.055,LG=12.0;
  /* ================= la cage : une ligne par tranche, de la queue au nez =================
     points d'une tranche, du milieu du toit au bas de caisse : [hauteur, demi-largeur]
     0 milieu · 1 toit · 2 arceau · 3 vitre · 4 bas de vitre · 5 creux · 6 crête d'aile · 7 épaule · 8 flanc haut · 9 creux du flanc · 10 bas · 11 seuil */
  const ST=[
    [-6.02,[[1.72,0],[1.72,.40],[1.72,.72],[1.72,.98],[1.715,1.2],[1.70,1.48],[1.67,1.76],[1.58,1.92],[1.42,1.98],[1.17,1.96],[.98,1.92],[.86,1.82]]],
    [-5.92,[[1.80,0],[1.80,.40],[1.80,.72],[1.80,.98],[1.79,1.2],[1.775,1.50],[1.74,1.81],[1.64,1.99],[1.44,2.06],[1.16,2.04],[.95,2.0],[.82,1.9]]],
    [-5.5,[[1.74,0],[1.74,.40],[1.74,.70],[1.735,.95],[1.74,1.18],[1.78,1.50],[1.83,1.86],[1.74,2.10],[1.49,2.22],[1.14,2.20],[.84,2.16],[.66,2.05]]],
    [-4.9,[[1.80,0],[1.795,.38],[1.77,.64],[1.72,.88],[1.71,1.12],[1.83,1.50],[1.95,1.92],[1.85,2.24],[1.55,2.37],[1.12,2.34],[.74,2.30],[.52,2.2]]],
    [-4.3,[[1.93,0],[1.92,.36],[1.86,.60],[1.77,.82],[1.74,1.06],[1.92,1.45],[2.08,1.94],[1.96,2.32],[1.61,2.46],[1.12,2.44],[.68,2.42],[.42,2.30]]],
    [-3.7,[[2.09,0],[2.07,.36],[1.99,.60],[1.85,.80],[1.79,1.04],[2.0,1.42],[2.15,1.95],[2.02,2.35],[1.65,2.49],[1.12,2.47],[.66,2.45],[.37,2.32]]],
    [-3.1,[[2.25,0],[2.23,.38],[2.13,.64],[1.93,.84],[1.80,1.08],[1.97,1.46],[2.13,1.95],[2.01,2.33],[1.64,2.47],[1.12,2.43],[.66,2.43],[.36,2.32]]],
    [-2.5,[[2.42,0],[2.40,.40],[2.28,.69],[2.02,.90],[1.81,1.17],[1.90,1.56],[2.05,1.95],[1.94,2.29],[1.60,2.41],[1.10,2.26],[.66,2.38],[.36,2.30]]],
    [-1.9,[[2.57,0],[2.55,.42],[2.42,.74],[2.12,.98],[1.83,1.26],[1.84,1.62],[1.94,1.96],[1.84,2.24],[1.52,2.33],[1.06,2.02],[.65,2.30],[.36,2.27]]],
    [-1.3,[[2.68,0],[2.66,.44],[2.53,.79],[2.20,1.07],[1.84,1.36],[1.78,1.68],[1.82,1.96],[1.73,2.18],[1.42,2.25],[1.02,1.84],[.64,2.24],[.36,2.24]]],
    [-.7,[[2.735,0],[2.715,.46],[2.58,.84],[2.23,1.15],[1.83,1.45],[1.72,1.73],[1.72,1.95],[1.62,2.12],[1.33,2.18],[.98,1.79],[.63,2.20],[.36,2.22]]],
    [-.1,[[2.72,0],[2.70,.48],[2.56,.88],[2.20,1.22],[1.80,1.52],[1.67,1.76],[1.65,1.93],[1.55,2.08],[1.28,2.14],[.96,1.80],[.62,2.18],[.36,2.21]]],
    [.5,[[2.63,0],[2.61,.50],[2.47,.93],[2.12,1.30],[1.76,1.58],[1.65,1.77],[1.62,1.91],[1.52,2.05],[1.26,2.12],[.95,1.82],[.62,2.17],[.36,2.20]]],
    [1.1,[[2.46,0],[2.44,.52],[2.31,.98],[2.0,1.36],[1.72,1.60],[1.64,1.77],[1.62,1.90],[1.52,2.04],[1.26,2.12],[.94,1.85],[.62,2.16],[.36,2.19]]],
    [1.7,[[2.23,0],[2.21,.52],[2.09,1.00],[1.84,1.38],[1.67,1.58],[1.64,1.76],[1.65,1.90],[1.54,2.05],[1.27,2.13],[.94,1.90],[.62,2.16],[.36,2.19]]],
    [2.3,[[1.95,0],[1.93,.50],[1.84,.98],[1.69,1.34],[1.63,1.52],[1.67,1.72],[1.72,1.90],[1.61,2.08],[1.31,2.17],[.95,2.0],[.62,2.18],[.36,2.20]]],
    [2.9,[[1.70,0],[1.69,.45],[1.65,.88],[1.58,1.20],[1.61,1.42],[1.80,1.61],[1.92,1.92],[1.77,2.17],[1.38,2.27],[.97,2.18],[.62,2.26],[.36,2.24]]],
    [3.5,[[1.55,0],[1.53,.40],[1.47,.81],[1.42,1.10],[1.50,1.27],[1.93,1.46],[2.06,1.90],[1.91,2.24],[1.47,2.39],[1.02,2.38],[.64,2.36],[.36,2.28]]],
    [4.1,[[1.42,0],[1.40,.37],[1.34,.78],[1.28,1.08],[1.36,1.25],[1.91,1.45],[2.06,1.90],[1.91,2.26],[1.45,2.42],[1.0,2.42],[.62,2.38],[.36,2.28]]],
    [4.7,[[1.29,0],[1.275,.36],[1.22,.78],[1.16,1.12],[1.21,1.32],[1.60,1.52],[1.77,1.89],[1.62,2.19],[1.20,2.30],[.87,2.31],[.58,2.28],[.36,2.2]]],
    [5.2,[[1.17,0],[1.155,.35],[1.12,.78],[1.07,1.18],[1.08,1.48],[1.16,1.72],[1.25,1.93],[1.15,2.11],[.97,2.19],[.76,2.20],[.56,2.18],[.38,2.10]]],
    [5.6,[[1.07,0],[1.06,.35],[1.03,.77],[.99,1.15],[.97,1.45],[.99,1.69],[1.02,1.88],[.95,2.03],[.83,2.10],[.68,2.11],[.52,2.09],[.38,2.01]]],
    [5.86,[[.985,0],[.98,.35],[.96,.76],[.93,1.12],[.905,1.42],[.895,1.65],[.885,1.82],[.83,1.95],[.74,2.01],[.62,2.02],[.50,2.0],[.39,1.93]]],
    [5.97,[[.91,0],[.905,.35],[.89,.75],[.87,1.10],[.85,1.39],[.835,1.62],[.82,1.78],[.77,1.90],[.70,1.95],[.60,1.96],[.50,1.94],[.41,1.87]]]];
  /* flèche en plan : le nez avance au milieu, la queue se resserre ; le dessous rentre (diffuseur) */
  const SN=[0,.02,.07,.16,.28,.42,.58,.76,.84,.86,.82,.66,.42,.26],SQ=[0,0,.02,.05,.09,.14,.22,.36,.40,.42,.46,.60,.95,1.05];
  const NL=14;
  function cage(){const V=[],F=[],ns=ST.length,id=(s,j)=>s*(NL+2)+j+1;// colonne −1 : reflet de la colonne 1 (milieu lisse)
    const P=ST.map(([X,L])=>{const a=L.slice(),b=X<-4?lp(.32,.80,ss(-4,-5.95,X)):.30;a.push([b+.0,L[11][1]*.72]);a.push([b,0]);
      const gn=Math.pow(ss(4.2,5.97,X),1.15),gq=Math.pow(ss(-4.5,-6.02,X),1.2);return a.map((q,j)=>[X-SN[j]*gn+SQ[j]*gq,q[0],q[1],X,j])});
    for(const row of P){const m=row[1];V.push([m[0],m[1],-m[2],m[3],-1]);for(const q of row)V.push(q.slice());const b=row[NL-2];V.push([b[0],b[1],-b[2],b[3],NL])}
    for(let s=0;s<ns-1;s++)for(let j=-1;j<NL;j++)F.push([id(s,j),id(s,j+1),id(s+1,j+1),id(s+1,j),j===NL-1?16:0]);
    /* faces avant et arrière : le haut de la tranche rejoint le bas */
    for(const[s,tag]of[[ns-1,1],[0,2]]){for(let j=0;j<=5;j++){const a=id(s,j),b=id(s,j+1),c=id(s,NL-2-j),d=id(s,NL-1-j);F.push(tag===1?[a,b,c,d,tag]:[d,c,b,a,tag])}
      // reflet de l'autre côté du milieu
      const m=id(s,-1),e=id(s,NL);F.push(tag===1?[m,id(s,0),id(s,NL-1),e,tag+8]:[e,id(s,NL-1),id(s,0),m,tag+8])}
    /* la surface lissée passe par les points dessinés */
    const G=V.map(q=>q.slice(0,3)),lim=(s,j)=>{const g=(a,b)=>V[id(cl(a,0,ns-1),b)],o=[0,0,0];for(let c=0;c<3;c++)o[c]=(16*g(s,j)[c]+4*(g(s-1,j)[c]+g(s+1,j)[c]+g(s,j-1)[c]+g(s,j+1)[c])+g(s-1,j-1)[c]+g(s-1,j+1)[c]+g(s+1,j-1)[c]+g(s+1,j+1)[c])/36;return o};
    for(let it=0;it<4;it++){const D=[];for(let s=2;s<ns-2;s++)for(let j=0;j<=11;j++){const l=lim(s,j),i=id(s,j);D.push([i,G[i][0]-l[0],G[i][1]-l[1],G[i][2]-l[2]])}for(const[i,a,b,c]of D){V[i][0]+=a;V[i][1]+=b;V[i][2]+=c}for(let s=0;s<ns;s++){const m=V[id(s,1)],n=V[id(s,-1)];n[0]=m[0];n[1]=m[1];n[2]=-m[2]}}
    return{V,F}}
  /* ---------- subdivision de Catmull-Clark ---------- */
  function sub(M){const{V,F}=M,n=V.length,K=5,N=n*4+F.length,E=new Map(),fp=[],ek=(a,b)=>a<b?a*1048576+b:b*1048576+a;
    for(const f of F){const p=[0,0,0,0,0];for(let k=0;k<4;k++)for(let c=0;c<K;c++)p[c]+=V[f[k]][c]*.25;fp.push(p)}
    F.forEach((f,i)=>{for(let k=0;k<4;k++){const key=ek(f[k],f[(k+1)&3]);let e=E.get(key);if(!e)E.set(key,e={a:f[k],b:f[(k+1)&3],f:[],i:0});e.f.push(i)}});
    const nV=[],vs=V.map(()=>({n:0,F:[0,0,0,0,0],E:[0,0,0,0,0],m:0,B:[0,0,0,0,0],nb:0}));
    F.forEach((f,i)=>{for(let k=0;k<4;k++){const v=vs[f[k]];v.n++;for(let c=0;c<K;c++)v.F[c]+=fp[i][c]}});
    for(const e of E.values()){const A=V[e.a],B=V[e.b],m=[];for(let c=0;c<K;c++)m.push((A[c]+B[c])*.5);for(const q of[e.a,e.b]){const v=vs[q];v.m++;for(let c=0;c<K;c++)v.E[c]+=m[c];if(e.f.length<2){v.nb++;for(let c=0;c<K;c++)v.B[c]+=m[c]}}
      e.p=e.f.length<2?m:m.map((q,c)=>(q*2+fp[e.f[0]][c]+fp[e.f[1]][c])*.25)}
    V.forEach((q,i)=>{const v=vs[i];nV.push(v.nb>=2?q.map((a,c)=>(a*2+v.B[c]*(2/v.nb))*.25):v.n?q.map((a,c)=>(v.F[c]/v.n+2*v.E[c]/v.m+(v.n-3)*a)/v.n):q.slice())});
    const f0=nV.length;for(const p of fp)nV.push(p);for(const e of E.values()){e.i=nV.length;nV.push(e.p)}
    const nF=[];F.forEach((f,i)=>{const e=[0,1,2,3].map(k=>E.get(ek(f[k],f[(k+1)&3])).i);for(let k=0;k<4;k++)nF.push([f[k],e[k],f0+i,e[(k+3)&3],f[4]])});return{V:nV,F:nF}}
  /* ---------- triangles libres : 9 nombres par sommet (position, normale, tranche, ligne, face) ---------- */
  const W=9;
  function peau(lv){let M=cage();for(let i=0;i<lv;i++)M=sub(M);const{V,F}=M,N=new Float64Array(V.length*3),S=[];
    const nf=(a,b,c)=>{const A=V[a],B=V[b],C=V[c],ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;for(const q of[a,b,c]){N[q*3]+=x;N[q*3+1]+=y;N[q*3+2]+=z}};
    for(const f of F){nf(f[0],f[1],f[2]);nf(f[0],f[2],f[3])}
    for(let i=0;i<V.length;i++){const l=Math.hypot(N[i*3],N[i*3+1],N[i*3+2])||1;N[i*3]/=l;N[i*3+1]/=l;N[i*3+2]/=l;if(Math.abs(V[i][2])<1e-4){V[i][2]=0}}
    for(const f of F){if(f[4]>=8||(V[f[0]][2]+V[f[1]][2]+V[f[2]][2]+V[f[3]][2])<1e-6)continue;for(const k of[0,1,2,0,2,3]){const i=f[k],q=V[i];S.push(q[0],q[1],q[2],N[i*3],N[i*3+1],N[i*3+2],q[3],q[4],f[4])}}
    return S}
  /* découpe : garde d'un côté f > 0, de l'autre le reste ; renvoie aussi les segments de la coupe */
  const FIN=HI?.055:LO?.24:.12;/* le long d'une coupe, les triangles plus grands que ça sont divisés : contours lisses */
  function affine(S,f){let O=null,file=null;const L2=FIN*FIN,mi=(a,b)=>{const o=[];for(let k=0;k<W;k++)o.push((a[k]+b[k])*.5);const l=Math.hypot(o[3],o[4],o[5])||1;o[3]/=l;o[4]/=l;o[5]/=l;o[8]=a[8];return o},d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2,F=q=>f(q[0],q[1],q[2],q[6],q[7],q[8],q[3],q[4],q[5])>0;
    for(let t=0;t<S.length;t+=W*3){const at=(i)=>f(S[i],S[i+1],S[i+2],S[i+6],S[i+7],S[i+8],S[i+3],S[i+4],S[i+5])>0,a=at(t),b=at(t+W),c=at(t+2*W);if(a===b&&b===c){if(O)for(let k=0;k<W*3;k++)O.push(S[t+k]);continue}
      if(!O)O=S.slice(0,t);file=[[S.slice(t,t+W),S.slice(t+W,t+2*W),S.slice(t+2*W,t+3*W),a,b,c]];
      while(file.length){const[p,q,u,e,g,h]=file.pop();if((e===g&&g===h)||Math.max(d2(p,q),d2(q,u),d2(u,p))<L2){O.push(...p,...q,...u);continue}const x=mi(p,q),y=mi(q,u),z=mi(u,p),X=F(x),Y=F(y),Z=F(z);file.push([p,x,z,e,X,Z],[x,q,y,X,g,Y],[z,y,u,Z,Y,h],[x,y,z,X,Y,Z])}}
    return O||S}
  function cut(S,f){S=affine(S,f);const A=[],B=[],C=[],v=[0,0,0],I=(i,j,t)=>{const o=[];for(let k=0;k<W;k++)o.push(S[i+k]+(S[j+k]-S[i+k])*t);const l=Math.hypot(o[3],o[4],o[5])||1;o[3]/=l;o[4]/=l;o[5]/=l;o[8]=S[i+8];return o},P=i=>S.slice(i,i+W);
    for(let t=0;t<S.length;t+=W*3){let n=0;for(let k=0;k<3;k++){const i=t+k*W;v[k]=f(S[i],S[i+1],S[i+2],S[i+6],S[i+7],S[i+8],S[i+3],S[i+4],S[i+5]);if(v[k]>0)n++}
      if(n===3){for(let k=0;k<W*3;k++)A.push(S[t+k]);continue}if(n===0){for(let k=0;k<W*3;k++)B.push(S[t+k]);continue}
      let s=0;if(n===1)while(!(v[s]>0))s++;else while(v[s]>0)s++;const a=t+s*W,b=t+((s+1)%3)*W,c=t+((s+2)%3)*W,va=v[s],vb=v[(s+1)%3],vc=v[(s+2)%3],p=I(a,b,va/(va-vb)),q=I(a,c,va/(va-vc)),one=n===1?A:B,two=n===1?B:A;
      one.push(...P(a),...p,...q);two.push(...p,...P(b),...P(c),...p,...P(c),...q);C.push(n===1?[p,q]:[q,p])}
    return[A,B,C]}
  /* la bande a < f < b, et tout le reste */
  const bande=(S,f,a,b)=>{const[A,B]=cut(S,(...q)=>f(...q)-a),[C,D]=cut(A,(...q)=>b-f(...q));return[C,B.concat(D)]};
  /* parois des fentes d'une persienne : bords à x constant */
  const bord=(S,x0,x1)=>{const o=[],e=1e-4;for(let t=0;t<S.length;t+=W*3){for(let k=0;k<3;k++){const p=S.slice(t+k*W,t+k*W+W),q=S.slice(t+((k+1)%3)*W,t+((k+1)%3)*W+W);for(const X of[x0,x1])if(Math.abs(p[0]-X)<e&&Math.abs(q[0]-X)<e){const d=.12,s=X===x0?1:-1,g=(r,h)=>[r[0]-r[3]*h,r[1]-r[4]*h,r[2]-r[5]*h,s,0,0,r[6],r[7],r[8]],a=g(p,0),b=g(q,0),c=g(q,d),f=g(p,d);o.push(...a,...f,...c,...a,...c,...b)}}}return o};
  const moved=(S,d)=>{const o=S.slice();for(let i=0;i<o.length;i+=W){o[i]-=o[i+3]*d;o[i+1]-=o[i+4]*d;o[i+2]-=o[i+5]*d}return o};
  /* parois d'un creux : la coupe, enfoncée de d */
  const paroi=(C,d,inv)=>{const o=[];for(const[p,q]of C){const a=p.slice(),b=q.slice();for(const r of[a,b]){r[0]-=r[3]*d;r[1]-=r[4]*d;r[2]-=r[5]*d}const ux=q[0]-p[0],uy=q[1]-p[1],uz=q[2]-p[2],vx=a[0]-p[0],vy=a[1]-p[1],vz=a[2]-p[2];let x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;const l=Math.hypot(x,y,z)||1;x/=l;y/=l;z/=l;const g=r=>[r[0],r[1],r[2],x,y,z,r[6],r[7],r[8]];o.push(...g(p),...g(q),...g(b),...g(p),...g(b),...g(a))}return o};
  /* géométrie, des deux côtés (miroir) */
  function geo(S,o){o=o||{};const n=S.length/W,k=o.un?1:2,P=new Float32Array(n*3*k),N=new Float32Array(n*3*k),U=new Float32Array(n*2*k),us=o.us||.5;
    for(let i=0;i<n;i++){const a=i*W;P[i*3]=S[a];P[i*3+1]=S[a+1];P[i*3+2]=S[a+2];N[i*3]=S[a+3];N[i*3+1]=S[a+4];N[i*3+2]=S[a+5];const top=Math.abs(S[a+4])>.6,fr=Math.abs(S[a+3])>.75;U[i*2]=(fr?S[a+2]:S[a])*us;U[i*2+1]=(top?S[a+2]:S[a+1])*us}
    if(k===2)for(let i=0;i<n;i++){const t=(i/3|0)*3,r=i%3,j=n+t+(r===0?0:3-r);P[j*3]=P[i*3];P[j*3+1]=P[i*3+1];P[j*3+2]=-P[i*3+2];N[j*3]=N[i*3];N[j*3+1]=N[i*3+1];N[j*3+2]=-N[i*3+2];U[j*2]=U[i*2];U[j*2+1]=U[i*2+1]}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('uv',new T.BufferAttribute(U,2));return g}
  /* ---------- un point de la peau : tranche X (position le long de la voiture), ligne j ; renvoie [point, normale] ---------- */
  let CG=null;const base=t=>[(1-t)**3/6,(3*t**3-6*t*t+4)/6,(-3*t**3+3*t*t+3*t+1)/6,t**3/6],dbase=t=>[-.5*(1-t)**2,(9*t*t-12*t)/6,(-9*t*t+6*t+3)/6,.5*t*t];
  function ev(s,j,d){const V=CG.V,ns=ST.length,i=Math.min(ns-2,Math.max(0,Math.floor(s))),k=Math.min(NL-2,Math.max(0,Math.floor(j))),bs=base(s-i),bj=base(j-k),o=[0,0,0,0],u=[0,0,0],v=[0,0,0],ds=dbase(s-i),dj=dbase(j-k);
    for(let a=0;a<4;a++)for(let b=0;b<4;b++){const q=V[cl(i+a-1,0,ns-1)*(NL+2)+cl(k+b-1,-1,NL)+1],w=bs[a]*bj[b];for(let c=0;c<4;c++)o[c]+=q[c]*w;if(d)for(let c=0;c<3;c++){u[c]+=q[c]*ds[a]*bj[b];v[c]+=q[c]*bs[a]*dj[b]}}
    if(!d)return o;const n=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]],l=Math.hypot(n[0],n[1],n[2])||1;return[o,n.map(q=>q/l)]}
  function pt(X,j){if(!CG)CG=cage();let a=0,b=ST.length-1;for(let i=0;i<26;i++){const m=(a+b)/2;if(ev(m,j)[3]<X)a=m;else b=m}return ev((a+b)/2,j,1)}
  const sur=(X,j,h)=>{const[p,n]=pt(X,j);return[p[0]+n[0]*(h||0),p[1]+n[1]*(h||0),p[2]+n[2]*(h||0)]};
  /* ---------- petites formes ---------- */
  const at=(g,x,y,z,rx,ry,rz)=>{if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g},cy=(r0,r1,h,n)=>new T.CylinderGeometry(r0,r1,h,HI?n:Math.max(6,n*.5|0)),rb=(w,h,d,r)=>{const k=XAUTO.rbox(Math.max(.01,w-2*r),Math.max(.01,h-2*r),d,r,HI?3:2);return k},
    tube=(p,r,n,q)=>new T.TubeGeometry(new T.CatmullRomCurve3(p.map(a=>new T.Vector3(a[0],a[1],a[2]))),n||Math.max(6,p.length*3),r,q||(HI?8:5),false),mir=g=>{const q=g.clone();q.scale(1,1,-1);if(q.index){const a=q.index.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+1];a[i+1]=t}}else for(const k of['position','normal','uv']){const A=q.attributes[k];if(!A)continue;const z=A.itemSize,a=A.array;for(let i=0;i<A.count;i+=3)for(let c=0;c<z;c++){const t=a[i*z+c];a[i*z+c]=a[(i+1)*z+c];a[(i+1)*z+c]=t}}return q};
  /* arrondi d'intersection et boîte arrondie : positifs dedans */
  const smin=(a,b,k)=>{const h=cl(.5+.5*(b-a)/k,0,1);return lp(b,a,h)-k*h*(1-h)},bte=(u,v,a,b,c,d,r)=>{const x=Math.abs(u-(a+b)/2)-(b-a)/2+r,y=Math.abs(v-(c+d)/2)-(d-c)/2+r;return-(Math.min(Math.max(x,y),0)+Math.hypot(Math.max(x,0),Math.max(y,0))-r)};
  /* ================= les pièces de la carrosserie ================= */
  /* lignes de dessin, en fonction de la tranche X et de la ligne j */
  const jp=curve([[3.55,5.35],[4.2,5.02],[4.8,4.72],[5.3,4.35],[5.75,3.85]]),wp=curve([[3.5,-.02],[3.9,.035],[4.6,.075],[5.2,.115],[5.55,.125],[5.78,.0]]),uj=curve([[-6,.27],[-3.7,.33],[-1,.32],[1,.31],[2.5,.25],[3.5,.21],[4.7,.24],[5.6,.27]]);
  const DES={
    /* l'arche avant se resserre un peu là où l'aile plonge vers le nez : un seul arc, sans cran */
    arche:(x,y,z,X,j,t)=>{if(t!==0||j<=6.05)return -1;const u=x-AX[0],h=y-RT,q=(Math.atan2(h,u)-.42)/.36,r=RA-(u>0&&h>-.5?.108*Math.exp(-q*q):0);return Math.max(r*r-u*u-h*h,RA*RA-(x-AX[1])**2-h*h)},
    phare:(x,y,z,X,j,t)=>t===0&&X>3.4?wp(X)-Math.abs(j-jp(X))*uj(X):-1,
    ouie:(x,y,z,X,j,t)=>t!==0||x>-.9||x<-2.75?-1:smin(smin((j-7.72)*.24,(10.35-j)*.22,.12),smin(x+2.62-(y-1)*.12,-.98-x-Math.abs(y-1.02)*.95,.12),.10),
    vitre:(x,y,z,X,j,t)=>t===0?smin(smin((1.74-Math.abs(j))*.46,2.92-.26*z*z-x,.22),x+2.18-.30*z*z,.30):-1,
    cote:(x,y,z,X,j,t)=>t!==0?-1:smin(smin((j-2.34)*.40,(3.92-j)*.30,.07),smin((2.30-x)*.42-(j-2.34)*.06,(x+1.86-(3.92-j)*.52)*.62,.10),.12),
    persienne:(x,y,z,X,j,t)=>t!==0?-1:smin(smin((1.50-Math.abs(j))*.36,-2.52-x,.10),x+4.62,.16),
    porte:(x,y,z,X,j,t)=>t!==0?-9:bte(X,j*.30,-1.22,2.34,2.10*.30,10.72*.30,.30),
    capot:(x,y,z,X,j,t)=>t!==0?-9:smin(smin((3.72-Math.abs(j))*.34,X-3.06-.16*z*z,.35),5.42-X,.30),
    grandCapot:(x,y,z,X,j,t)=>t!==0?-9:smin(smin((4.62-Math.abs(j))*.30,-2.34-X,.35),X+5.55,.30)};
  const bas=curve([[-6.1,.92],[-5.4,.74],[-4.75,.55],[-2.6,.50],[0,.47],[2.9,.47],[4.9,.50],[6,.50]]);
  /* x de la face avant (1) ou arrière (2) au point (z,y) */
  const CP={1:[],2:[]};const CAPS=S=>{for(const k of[1,2]){const L=CP[k]=[];for(let t=0;t<S.length;t+=W*3)if(S[t+8]===k)L.push([S[t],S[t+1],S[t+2],S[t+W],S[t+W+1],S[t+W+2],S[t+2*W],S[t+2*W+1],S[t+2*W+2]])}};
  function face(k,z,y){z=Math.abs(z);let b=null,bd=1e9;for(const q of CP[k]){const d=(q[4]-q[7])*(q[2]-q[8])+(q[8]-q[5])*(q[1]-q[7]);if(Math.abs(d)<1e-9)continue;const u=((q[4]-q[7])*(z-q[8])+(q[8]-q[5])*(y-q[7]))/d,v=((q[7]-q[1])*(z-q[8])+(q[2]-q[8])*(y-q[7]))/d,w=1-u-v;if(u>-1e-3&&v>-1e-3&&w>-1e-3)return u*q[0]+v*q[3]+w*q[6];const e=Math.hypot(z-(q[2]+q[5]+q[8])/3,y-(q[1]+q[4]+q[7])/3);if(e<bd){bd=e;b=(q[0]+q[3]+q[6])/3}}return b==null?(k===1?5.9:-5.9):b}
  function coque(o){const P=[],add=(S,m,q)=>{if(S.length)P.push([geo(S,q),m])},lv=HI?3:2;CG=null;pt(0,0);let S=peau(lv),A,C;CAPS(S);const S0=S,D=DES,cre=(f,h,fond,mur,q)=>{let I;[I,S,C]=cut(S,f);if(!I.length)return I;add(moved(I,h),fond,q);add(paroi(C,h),mur||'creux');return I};
    [,S,C]=cut(S,D.arche);{const J=[],fd=[];for(const[p,q]of C){const av=p[0]>0,ax=av?AX[0]:AX[1],zi=av?1.50:1.36,g=(a)=>{const f=Math.atan2(a[1]-RT,a[0]-ax),c=Math.cos(f),h=Math.sin(f);return[[a[0],a[1],a[2],-c,-h,0,a[6],a[7],0],[ax+c*.945,RT+h*.945,zi,-c,-h,0,a[6],a[7],0]]},[a,d]=g(p),[b2,c]=g(q);J.push(...a,...b2,...c,...a,...c,...d);const n=r=>{const k=r.slice();k[3]=0;k[4]=0;k[5]=1;return k},o=[ax,RT,zi,0,0,1,0,0,0];J.push(...o,...n(d),...n(c))}add(J,'creux')}
    /* dessous */[A,S]=cut(S,(x,y,z,X,j,t)=>t===0?j-11.55:-1);add(A,'dessous');
    /* phares : creux, optique, glace */A=cre(D.phare,.13,'optique','noir');add(A,'verre');
    /* ouïe latérale */cre(D.ouie,.42,'grille','creux',{us:1.1});
    /* face avant : bouche en deux ailes autour de l'éperon */
    cre((x,y,z,X,j,t)=>t!==1?-1:smin(bte(z,y,.17+(.86-y)*.30,1.66,.485,.785,.07),(1.72-z)*.9-(y-.48)*.5,.05),.34,'grille','creux',{us:1.4});
    /* face arrière : grand panneau noir, en creux */
    A=cre((x,y,z,X,j,t)=>t!==2?-1:smin(bte(z,y,-2,1.80,1.00,1.60,.12),(1.97-z)*.8-(1.62-y)*.22,.08),.10,'noir','noir');
    [A,S]=cut(S,(x,y,z,X,j,t)=>t===2?(bas(x)+.03)-y:-1);add(moved(A,.02),'carbon',{us:1.2});
    /* jeux de carrosserie : porte, capots */
    const w=HI?.0125:.017;for(const f of[D.porte,D.capot,D.grandCapot]){let J,K,C2;[J,S,C]=cut(S,(...a)=>f(...a)+w);[K,J,C2]=cut(J,(...a)=>f(...a)-w);if(J.length){add(moved(J,.035),'joint');add(paroi(C,.035),'joint');add(paroi(C2.map(q=>[q[1],q[0]]),.035),'joint')}S=S.concat(K)}
    /* vitrages : le joint d'abord, puis la vitre à l'intérieur */
    let G;[A,S]=cut(S,(...a)=>D.vitre(...a)+.034);[G,A]=cut(A,D.vitre);add(G,'glass');add(A,'noir');
    [A,S]=cut(S,(...a)=>D.cote(...a)+.030);[G,A]=cut(A,D.cote);add(G,'glass');add(A,'or');
    /* persiennes du moteur : lames blanches, fentes sombres */
    [G,S]=cut(S,D.persienne);for(let i=0;i<7;i++){const x0=-4.62+i*.30;[A,G]=bande(G,(x)=>x-x0,.05,.215);const I=A;[A]=[moved(I,.12)];add(A,'noir');add(bord(G,x0+.05,x0+.215),'noir')}S=S.concat(G);
    /* bas de caisse en carbone, filets turquoise et rose */
    const F=(x,y,z,X,j,t)=>t===2?-1:t===1?.455-y:j>8?bas(x)-y:-1,H=(x,y,z,X,j,t)=>t===0&&j>8?y-bas(x):-1;
    [A,S]=cut(S,F);add(A,'carbon',{us:1.2});
    let Q;[Q,S]=cut(S,(x,y,z,X,j,t)=>t===0&&j>8?Math.min(2.72-x,x+2.62):-1);[A,Q]=bande(Q,H,.034,.062);add(A,'turq');[A,Q]=bande(Q,H,.088,.104);add(A,'rose');S=S.concat(Q);
    /* rayures rouges : du nez à la queue sur les deux arceaux, et la flèche du flanc */
    if(o.stripe){const lar=curve([[-6.2,.055],[-4.5,.075],[-2,.085],[.5,.085],[2.6,.10],[4.4,.12],[6,.135]]),uz=curve([[-6,.29],[-4.3,.23],[-2.5,.25],[-.5,.36],[1,.45],[2.5,.42],[4,.36],[6,.38]]),d=(x,y,z,X,j,t)=>t===0?(j-2.02)*uz(X):-9;
      let B;[B,S]=bande(S,d,-.2,.2);[A,B]=bande(B,(...a)=>d(...a)/lar(a[3]),-1,1);add(A,'stripe');[A,B]=bande(B,(...a)=>d(...a)-lar(a[3]),.022,.040);add(A,'rose');[A,B]=bande(B,(...a)=>-d(...a)-lar(a[3]),.022,.034);add(A,'or');S=S.concat(B);
      const jf=curve([[-2.9,6.35],[-1.6,6.9],[0,7.45],[1.6,7.85],[2.85,8.1]]),wf=curve([[-3.0,.002],[-1.6,.030],[.4,.062],[2.2,.085],[2.9,.09]]);
      [B,S]=cut(S,(x,y,z,X,j,t)=>t===0&&j>5?Math.min(2.95-x,x+3):-1);[A,B]=bande(B,(x,y,z,X,j)=>(j-jf(x))*.24/wf(x),-1,1);add(A,'stripe');S=S.concat(B)}
    /* filet or de l'épine, sur le capot */
    [Q,S]=cut(S,(x,y,z,X,j,t)=>t===0&&j<1?Math.min(X-2.95,5.1-X):-1);[A,Q]=cut(Q,(x,y,z)=>.012-z);add(A,'or');S=S.concat(Q);
    /* doublure : l'envers des arceaux et des montants, garni de suédine */
    {let L=[];for(let t=0;t<S0.length;t+=W*3){let ok=true;for(let k=0;k<3;k++){const i=t+k*W;if(S0[i+8]!==0||S0[i]>3.0||S0[i]<-2.3||S0[i+7]>4.7)ok=false}if(ok)for(let k=0;k<W*3;k++)L.push(S0[t+k])}[,L]=cut(L,D.vitre);[,L]=cut(L,D.cote);const M=[];for(let t=0;t<L.length;t+=W*3)for(const k of[0,2,1]){const i=t+k*W;M.push(L[i]-L[i+3]*.045,L[i+1]-L[i+4]*.045,L[i+2]-L[i+5]*.045,-L[i+3],-L[i+4],-L[i+5],L[i+6],L[i+7],0)}add(M,'montant',{us:2});
      // tranche entre la vitre et la doublure
      for(const f of[D.vitre,D.cote]){const C2=cut(S0,f)[2].filter(q=>q[0][0]<3&&q[0][8]===0);add(paroi(C2.map(q=>[q[1],q[0]]),.045),'montant')}}
    add(S,'paint');return P}
  /* ================= emblème : une étoile à quatre branches et sa traîne ================= */
  function embleme(k,e){const s=new T.Shape(),P=[[0,1.15],[.2,.2],[.82,0],[.2,-.2],[0,-1.15],[-.2,-.2],[-.82,0],[-.2,.2]];s.moveTo(0,1.15);for(let i=1;i<=8;i++){const q=P[i%8],a=P[(i-1)%8];s.quadraticCurveTo(lp(a[0],q[0],.5)*.78,lp(a[1],q[1],.5)*.78,q[0],q[1])}
    const L=[s];for(const[a,b,w]of[[1.05,1.5,.075],[1.42,1.15,.05]]){const c=new T.Shape(),n=10,I=[],O=[];for(let i=0;i<=n;i++){const t=i/n,f=lp(-2.75,-1.9+.35*b,t),h=w*Math.sin(PI*Math.min(1,t*1.25+.0))*(1-t*.45)+.004;I.push([Math.cos(f)*(a-h),Math.sin(f)*(a-h)]);O.push([Math.cos(f)*(a+h),Math.sin(f)*(a+h)])}c.moveTo(I[0][0],I[0][1]);for(const q of I)c.lineTo(q[0],q[1]);for(const q of O.reverse())c.lineTo(q[0],q[1]);L.push(c)}
    const g=new T.ExtrudeGeometry(L,{depth:e/k,bevelEnabled:HI,bevelThickness:.03,bevelSize:.02,bevelSegments:1,curveSegments:HI?6:3});g.scale(k,k,k);return g}
  /* oriente une forme (dessinée dans le plan xy, face +z) sur la peau */
  const pose=(g,p,n,up)=>{const z=new T.Vector3(...n),x=new T.Vector3(...(up||[0,1,0])).cross(z).normalize(),y=z.clone().cross(x);g.applyMatrix4(new T.Matrix4().makeBasis(x,y,z).setPosition(p[0],p[1],p[2]));return g};
  /* lame courbe : ruban d'épaisseur e, le long de points, largeur w dans la direction d */
  function ruban(L,w,d,e,o){o=o||{};const n=L.length,P=[],N=[],I=[];for(let i=0;i<n;i++){const p=L[i],a=L[Math.max(0,i-1)],b=L[Math.min(n-1,i+1)],t=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),D=new T.Vector3(...(typeof d==='function'?d(i/(n-1)):d)).normalize(),u=new T.Vector3().crossVectors(t,D).normalize(),wi=typeof w==='function'?w(i/(n-1)):w,ei=typeof e==='function'?e(i/(n-1)):e;for(const[a1,b1]of[[-.5,0],[-.32,.5],[.32,.5],[.5,0],[.32,-.5],[-.32,-.5]])P.push(p[0]+D.x*a1*wi+u.x*b1*ei,p[1]+D.y*a1*wi+u.y*b1*ei,p[2]+D.z*a1*wi+u.z*b1*ei)}
    for(let i=0;i<n-1;i++)for(let k=0;k<6;k++){const a=i*6+k,b=i*6+(k+1)%6;I.push(a,b,b+6,a,b+6,a+6)}for(const[i,f]of[[0,1],[n-1,0]])for(let k=1;k<5;k++)f?I.push(i*6,i*6+k+1,i*6+k):I.push(i*6,i*6+k,i*6+k+1);
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g=g.toNonIndexed();g.computeVertexNormals();const q=g.attributes.position,U=new Float32Array(q.count*2);for(let i=0;i<q.count;i++){U[i*2]=q.getX(i);U[i*2+1]=q.getZ(i)+q.getY(i)}g.setAttribute('uv',new T.BufferAttribute(U,2));return g}
  const plaque=(P,e,ax)=>{const s=new T.Shape();P.forEach((q,i)=>i?s.lineTo(q[0],q[1]):s.moveTo(q[0],q[1]));s.closePath();const g=new T.ExtrudeGeometry(s,{depth:e,bevelEnabled:false});g.translate(0,0,-e/2);if(ax==='y')g.rotateX(PI/2);return g};
  /* normales adoucies, sauf aux arêtes vives (cosinus de l'angle limite) */
  function lisse(g,c){g.computeVertexNormals();const P=g.attributes.position.array,N=g.attributes.normal.array,M=new Map(),n=P.length/3,K=i=>Math.round(P[i*3]*2e3)+','+Math.round(P[i*3+1]*2e3)+','+Math.round(P[i*3+2]*2e3);for(let i=0;i<n;i++){const k=K(i),L=M.get(k);if(L)L.push(i);else M.set(k,[i])}const O=N.slice();for(const L of M.values())for(const i of L){let x=0,y=0,z=0;for(const j of L)if(N[i*3]*N[j*3]+N[i*3+1]*N[j*3+1]+N[i*3+2]*N[j*3+2]>c){x+=N[j*3];y+=N[j*3+1];z+=N[j*3+2]}const l=Math.hypot(x,y,z)||1;O[i*3]=x/l;O[i*3+1]=y/l;O[i*3+2]=z/l}N.set(O);return g}
  /* ================= roue « comète » : neuf lames, un filet or, un anneau turquoise ================= */
  function roue(s,w,st,base){const R=RT,rr=.735,L=[],n=HI?84:LO?26:64,o=w*.40,F=(g,m)=>L.push([s>0?g:mir(g.index?g.toNonIndexed():g),m]);
    const g1=.024,pf=[[rr*.97,-w*.41],[rr*1.02,-w*.485],[rr*1.05,-w*.505],[R*.905,-w*.528],[R*.965,-w*.49],[R*.992,-w*.42],[R,-w*.34]];const pr=pf.slice();if(!LO)for(const c of[-.24,-.08,.08,.24])pr.push([R,w*c-.018],[R-g1,w*c-.012],[R-g1,w*c+.012],[R,w*c+.018]);for(const q of pf.slice().reverse())pr.push([q[0],-q[1]]);
    F(new T.LatheGeometry(pr.map(q=>new T.Vector2(q[0],q[1])),n).rotateX(PI/2),'tyre');
    if(st&&st!=='comete'){for(const[g,m]of XAUTO.wheel(Object.assign({},base,{tyre:RT,tyreW:w,rimK:rr/RT}),HI?XAUTO.QH:XAUTO.QM,s,st))if(m!=='tyre')L.push([g,m]);return L}
    F(new T.CylinderGeometry(rr*.985,rr*.93,w*.84,n,1,true).rotateX(PI/2),'rimIn');F(new T.TorusGeometry(rr*.975,.026,HI?8:5,n).translate(0,0,o+.012),'rim');F(new T.TorusGeometry(rr*.925,.0085,HI?6:4,n).translate(0,0,o+.018),'turq');
    F(cy(rr*.80,rr*.80,.07,48).rotateX(PI/2).translate(0,0,w*.02),'disc');if(HI)for(let i=0;i<36;i++)F(cy(.013,.013,.076,6).rotateX(PI/2).translate(Math.cos(i*PI/18)*rr*(i%2?.70:.58),Math.sin(i*PI/18)*rr*(i%2?.70:.58),w*.02),'dark');
    F(at(rb(rr*.52,rr*.30,.23,.05),0,rr*.64,w*.08).rotateZ(-.75),'cal');F(new T.CylinderGeometry(rr*.34,rr*.42,.12,HI?28:14).rotateX(PI/2).translate(0,0,w*.05),'noir');
    // une lame : large au moyeu, vrillée, bord d'attaque net
    const nr=HI?12:LO?5:9,na=LO?3:4;for(let i=0;i<9;i++){const P=[],I=[],a0=i/9*PI*2,th=u=>a0+.62*Math.pow(u,1.35),hw=u=>(.074+.052*Math.sin(PI*Math.pow(u,.8))+.030*u)/lp(.17,rr*.955,u);
      for(let k=0;k<=nr;k++){const u=k/nr,q=lp(.145,rr*.955,u),z=o-.045+.055*Math.sin(PI*.5*u)+(u<.12?-.02:0);for(let c=0;c<=na;c++){const v=c/na*2-1,f=th(u)+hw(u)*v;P.push(Math.cos(f)*q,Math.sin(f)*q,z+.020*(1-v*v)-.035*Math.max(0,v))}for(const v of[-1,1]){const f=th(u)+hw(u)*v;P.push(Math.cos(f)*q,Math.sin(f)*q,z-.13)}}
      const m=na+3;for(let k=0;k<nr;k++){for(let c=0;c<na;c++){const a=k*m+c;I.push(a,a+m,a+m+1,a,a+m+1,a+1)}const a=k*m,b=k*m+na+1;I.push(a,b,b+m,a,b+m,a+m);const c1=k*m+na,d=k*m+na+2;I.push(c1,c1+m,d+m,c1,d+m,d)}
      let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);g=lisse(g.toNonIndexed(),.80);F(g,'rim');
      if(!LO){const L2=[];for(let k=0;k<=nr;k++){const u=lp(.10,.99,k/nr),q=lp(.145,rr*.955,u),f=th(u)-hw(u)*.93;L2.push([Math.cos(f)*q,Math.sin(f)*q,o-.041+.055*Math.sin(PI*.5*u)])}F(tube(L2,.0085,nr*2,HI?5:3),'or')}}
    F(cy(.15,.17,.13,32).rotateX(PI/2).translate(0,0,o-.03),'rim');F(cy(.118,.118,.02,32).rotateX(PI/2).translate(0,0,o+.042),'noir');F(new T.TorusGeometry(.119,.009,6,HI?30:14).translate(0,0,o+.05),'or');
    {const g=embleme(.075,.012);g.translate(0,0,o+.052);F(g,'or')}return L}
  /* ================= tout ce qui se pose sur la coque ================= */
  function details(o){const P=[],add=(g,m)=>P.push([g,m]),duo=(g,m)=>{const q=g.index?g.toNonIndexed():g;P.push([q,m],[mir(q),m])},N=HI?1:.5,seq=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
    /* phares « comète » : quatre lentilles, une traîne de lumière, un filet turquoise */
    for(const[X,q]of[[5.50,.062],[5.27,.056],[5.02,.049],[4.74,.041]]){const j=jp(X)+.02,[p,n]=pt(X,j),c=[p[0]-n[0]*.085,p[1]-n[1]*.085,p[2]-n[2]*.085],d=[lp(n[0],1,.62),lp(n[1],.05,.62),n[2]*.3],l=Math.hypot(...d),e=d.map(v=>v/l);
      const k=new T.TorusGeometry(q*1.15,q*.22,HI?8:5,HI?22:10);duo(pose(k,c,e),'chrome');const f=new T.SphereGeometry(q,HI?18:8,HI?10:5,0,PI*2,0,PI/2).rotateX(PI/2);f.scale(1,1,.55);duo(pose(f,c,e),'head');if(!LO){const b=new T.CylinderGeometry(q*1.35,q*.9,q*1.4,HI?20:10,1,true).rotateX(PI/2).translate(0,0,-q*.5);duo(pose(b,c,e),'noir')}}
    {const n=HI?46:20,e=(k,h)=>seq(n,t=>{const X=lp(5.66,3.62,t);return sur(X,jp(X)+k*Math.max(0,wp(X)-.012)/uj(X),-h)});duo(tube(e(.70,.018),.0125,n*2,HI?7:4),'drl');duo(tube(e(-.84,.030),.0065,n*2,HI?5:3),'turqL');if(HI)for(let i=0;i<26;i++){const X=lp(4.6,3.72,i/25),j0=jp(X),w=wp(X)*.62/uj(X);duo(tube([sur(X,j0-w,-.075),sur(X,j0+w*.7,-.075)],.0045,2,4),'chrome')}}
    /* bouche : lames, griffes de lumière */
    for(const[i,y]of[[0,.545],[1,.625],[2,.705]]){const z1=1.60-i*.05,L=seq(HI?18:9,t=>{const z=lp(.20+(.86-y)*.30,z1,t);return[face(1,z,y)-.13,y,z]});duo(ruban(L,.17,[1,.12,0],.020),'noir');if(i===0&&o.stripe)duo(tube(L.map(q=>[q[0]+.082,q[1]+.012,q[2]]),.0065,30,4),'stripe')}
    duo(tube([[face(1,1.52,.50)-.05,.50,1.545],[face(1,1.60,.62)-.05,.63,1.60],[face(1,1.62,.76)-.05,.765,1.605]],.013,14,6),'drl');
    /* lame avant, jupes, ailerettes */
    {const n=HI?22:12,L=seq(n,t=>{const z=1.90*t;return[z,face(1,z,.44)]}),S=[];for(const[z,x]of L)S.push([x+.13-.05*Math.pow(z/1.9,3),z]);for(const[z,x]of L.slice().reverse())S.push([x-.52,z]);const g=plaque(S,.034,'y');g.translate(0,.272,0);duo(g,'carbon');duo(tube(L.map(([z,x])=>[x+.13-.05*Math.pow(z/1.9,3),.272,z]),.017,n*2,5),'noir');
      const x1=L[n][1];duo(plaque([[x1-.50,.26],[x1+.06,.26],[x1-.02,.50],[x1-.42,.44]],.022).translate(0,0,1.90),'carbon');if(o.stripe)duo(tube([[x1+.05,.27,1.90],[x1-.02,.50,1.90],[x1-.42,.44,1.90]],.012,12,5),'stripe');
      duo(ruban(seq(HI?16:8,t=>{const x=lp(2.70,-2.55,t);return[x,.285,pt(x,10.9)[0][2]+.075]}),t=>.20-.05*Math.sin(PI*t),[0,.10,1],.030),'carbon');duo(plaque([[-2.55,.27],[-2.05,.27],[-2.42,.60],[-2.62,.62]],.024).translate(0,0,2.40),'carbon')}
    /* lame flottante de l'ouïe */
    {const L=seq(HI?16:8,t=>sur(lp(-1.52,-2.36,t),lp(9.55,8.15,t),-.05-.05*Math.sin(PI*t)));duo(ruban(L,t=>.12-.05*t,[1,.55,0],.030),'paint');duo(tube(L.map(q=>[q[0]+.062,q[1]+.034,q[2]+.004]),.0075,24,4),'or')}
    /* caméras à la place des rétroviseurs */
    {const a=sur(2.12,4.45,-.03),x=1.76,y=1.875,z=2.17;duo(ruban([a,[lp(a[0],x,.45),lp(a[1],y,.62),lp(a[2],z,.40)],[lp(a[0],x,.8),lp(a[1],y,.94),lp(a[2],z,.75)],[x+.02,y,z]],t=>.26-.10*t,[1,.05,0],.045),'noir');const g=new T.SphereGeometry(1,HI?24:10,HI?16:7);g.scale(.27,.075,.125);duo(g.translate(x,y+.01,z+.05),'paint');duo(cy(.052,.060,.06,20).rotateZ(PI/2).translate(x-.245,y+.01,z+.05),'noir');duo(new T.CircleGeometry(.038,16).rotateY(-PI/2).translate(x-.277,y+.01,z+.05),'mirror');if(o.stripe)duo(new T.TorusGeometry(1,.10,5,HI?26:12).rotateY(PI/2).scale(1,.0675,.1125).translate(x+.115,y+.01,z+.05),'stripe')}
    /* essuie-glace */
    add(tube(seq(8,t=>{const z=lp(-.62,.62,t),p=sur(lp(2.80,2.66,t),Math.abs(z)*2.05,.016);return[p[0],p[1],z]}),.0085,20,5),'dark');
    /* emblèmes : nez, panneau arrière */
    {const[p,n]=pt(5.42,0);add(pose(embleme(.112,.016),[p[0]+n[0]*.002,p[1]+n[1]*.002,0],n,[-1,.2,0]),'or')}
    /* arrière : arc de lumière, constellation, plaque, extracteur */
    {const X=(z,y,h)=>face(2,z,y)+.10-(h||.03),n=HI?40:20,ya=z=>1.545-.055*Math.pow(Math.abs(z)/1.66,2.2);add(tube(seq(n,t=>{const z=lp(-1.70,1.70,t);return[X(z,ya(z),.035),ya(z),z]}),.0145,n*2,HI?7:4),'tail');
      const E=[[1.58,1.38,.062],[1.40,1.31,.034],[1.24,1.40,.044],[1.05,1.33,.030],[1.47,1.19,.040],[1.20,1.17,.026],[.88,1.42,.030]],T4=(k)=>{const g=embleme(1,.02);return g};const et=(k)=>{const s=new T.Shape(),R2=.24;for(let i=0;i<8;i++){const a=i*PI/4+PI/2,q=i%2?R2:1;i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(Math.cos(a)*q,Math.sin(a)*q)}s.closePath();const g=new T.ExtrudeGeometry(s,{depth:.22,bevelEnabled:false});g.scale(k,k,k);return g};
      for(const[z,y,k]of E)duo(pose(et(k),[X(z,y,.03),y,z],[-1,0,.12]),'tail');for(const[a,b]of[[0,1],[1,2],[2,3],[2,6],[1,4],[4,5],[5,3]])duo(tube([[X(E[a][0],E[a][1],.022),E[a][1],E[a][0]],[X(E[b][0],E[b][1],.022),E[b][1],E[b][0]]],.0032,2,4),'tailD');
      add(pose(embleme(.078,.014),[X(0,1.445,.02),1.448,0],[-1,0,0]),'orL');add(new T.PlaneGeometry(.92,.115).rotateY(-PI/2).translate(X(0,1.30,.03),1.302,0),'nom');
      add(new T.PlaneGeometry(1.02,.232).rotateY(-PI/2).translate(X(0,1.13,.045),1.118,0),'plateR');add(at(rb(.03,.258,1.05,.012),X(0,1.13,.028),1.118,0),'noir');
      for(const z of[0,.44,.88,1.32]){const x1=face(2,z,.62),x2=face(2,z,.90),g=plaque([[-4.20,.27],[x1-.05,.36],[x1-.16,.62],[x2-.17,.88],[x2+.06,.90],[x1+.10,.60],[-4.20,.42]],.024).translate(0,0,z);z?duo(g,'carbon'):add(g,'carbon')}
      for(const z of[.22,.66,1.10])duo(at(rb(.03,.016,.34,.006),face(2,z,.90)-.004,bas(face(2,z,.90))-.05,z),'turqL');
      add(new T.PlaneGeometry(1.5,3.0).rotateX(PI/2).rotateZ(-.42).translate(-4.75,.58,0),'dessous')}
    /* plaque avant, sous l'éperon */
    add(new T.PlaneGeometry(.80,.182).rotateY(PI/2).translate(face(1,0,.56)+.052,.545,0),'plateF');add(at(rb(.03,.20,.82,.01),face(1,0,.56)+.032,.545,0),'noir');
    /* trappe de charge : un anneau qui respire */
    {const[p,n]=pt(-2.55,6.35);const g=new T.TorusGeometry(.105,.0065,6,HI?34:16);add(pose(g,[p[0]+n[0]*.004,p[1]+n[1]*.004,-p[2]-n[2]*.004],[n[0],n[1],-n[2]]),'turqL')}
    return P}
  /* aileron : une lame qui se lève */
  function aileron(o){const P=[],n=HI?26:12,m=HI?16:10,V=[],I=[];const sec=t=>{const z=lp(-1.76,1.76,t),k=Math.abs(z)/1.76,c=lp(.60,.40,Math.pow(k,1.6)),x=-.05-.20*k*k,y=.050*Math.pow(k,2.2);return{z,c,x,y}};
    for(let i=0;i<=n;i++){const q=sec(i/n);for(let k=0;k<m;k++){const a=k/m*PI*2,u=Math.cos(a),h=Math.sin(a),e=.062*Math.pow((1+u)/2+.04,.5)*(1-.35*(1+u)/2);V.push(q.x+q.c*.5*u,q.y+h*e*(h>0?1:.55)+.02*(1-u*u),q.z)}}
    for(let i=0;i<n;i++)for(let k=0;k<m;k++){const a=i*m+k,b=i*m+(k+1)%m;I.push(a,a+m,b+m,a,b+m,b)}for(const[i,f]of[[0,0],[n,1]])for(let k=1;k<m-1;k++)f?I.push(i*m,i*m+k,i*m+k+1):I.push(i*m,i*m+k+1,i*m+k);
    let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setIndex(I);g.computeVertexNormals();g=g.toNonIndexed();const by={paint:[],carbon:[],stripe:[]},p=g.attributes.position,q=g.attributes.normal;for(let i=0;i<p.count;i+=3){const zc=Math.abs(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3,ny=(q.getY(i)+q.getY(i+1)+q.getY(i+2))/3,k=ny<-.1?'carbon':zc>1.42&&zc<1.60&&o.stripe?'stripe':'paint';for(let c=0;c<3;c++)by[k].push(p.getX(i+c),p.getY(i+c),p.getZ(i+c),q.getX(i+c),q.getY(i+c),q.getZ(i+c))}
    for(const k in by){const a=by[k];if(!a.length)continue;const c=a.length/6,g2=new T.BufferGeometry(),A=new Float32Array(c*3),B=new Float32Array(c*3),U=new Float32Array(c*2);for(let i=0;i<c;i++){for(let d=0;d<3;d++){A[i*3+d]=a[i*6+d];B[i*3+d]=a[i*6+3+d]}U[i*2]=a[i*6];U[i*2+1]=a[i*6+2]}g2.setAttribute('position',new T.BufferAttribute(A,3));g2.setAttribute('normal',new T.BufferAttribute(B,3));g2.setAttribute('uv',new T.BufferAttribute(U,2));P.push([g2,k])}
    for(const s of[-1,1])P.push([plaque([[-.10,-.02],[.20,-.02],[.62,-.56],[.36,-.56]],.05).translate(0,0,s*.66),'noir']);P.push([at(rb(.03,.022,.72,.008),-.352,.0,0),'tail']);return P}
  /* ================= l'habitacle : la même pièce, vue de dehors et depuis le volant ================= */
  const SZ=.80,HX=-.08,HY=.745;// sièges : écart au milieu, point de hanche
  /* nappe : surface décrite par une fonction (u,v) */
  function nappe(nu,nv,f,o){o=o||{};const P=[],U=[],I=[];if(!HI){nu=Math.max(2,Math.round(nu*(LO?.4:.62)));nv=Math.max(2,Math.round(nv*(LO?.4:.62)))}for(let i=0;i<=nu;i++)for(let k=0;k<=nv;k++){const p=f(i/nu,k/nv);P.push(p[0],p[1],p[2]);U.push(i/nu*(o.ru||1),k/nv*(o.rv||1))}for(let i=0;i<nu;i++)for(let k=0;k<nv;k++){const a=i*(nv+1)+k,b=a+1,c=a+nv+2,d=a+nv+1;o.inv?I.push(a,c,b,a,d,c):I.push(a,b,c,a,c,d)}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g}
  /* siège baquet d'un seul tenant : profil (avant, haut), demi-largeur, bourrelets */
  const SG=[[.90,-.13,.34,.03],[.80,.045,.36,.07],[.50,.035,.37,.10],[.16,-.05,.37,.12],[-.13,-.075,.37,.15],[-.34,.07,.375,.18],[-.45,.40,.385,.19],[-.58,.80,.40,.18],[-.71,1.14,.405,.145],[-.79,1.32,.33,.08],[-.825,1.44,.20,.045],[-.865,1.555,.165,.025],[-.93,1.60,.12,.0]];
  const sgc=[0,1,2,3].map(c=>curve(SG.map((q,i)=>[i,q[c]])));
  function sp(r,s,h){const e=.02,x=sgc[0](r),y=sgc[1](r),w=sgc[2](r),b=sgc[3](r);let tx=sgc[0](r+e)-sgc[0](r-e),ty=sgc[1](r+e)-sgc[1](r-e);const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;const nx=ty,ny=-tx,a=Math.abs(s),n=b*ss(.46,.84,a)*(1-.30*ss(.86,1,a))-.16*Math.pow(cl((a-.90)/.10,0,1),1.6)+(a<.5?.0095*Math.cos(s*PI*12)*ss(.5,.42,a)*ss(0,1.2,r)*ss(9.6,8.8,r):0)+(h||0);return[HX+x+nx*n,HY+y+ny*n,w*(s+.05*Math.sign(s)*Math.pow(cl((a-.86)/.14,0,1),1.2))]}
  function siege(add,z){const n=SG.length-1,mv=(p)=>[p[0],p[1],p[2]+z],F=(s0,s1,m,ru,rv,nv)=>add(nappe(46,nv,(u,v)=>mv(sp(u*n,lp(s0,s1,v))),{ru,rv,inv:1}),m);
    F(-.5,.5,'perfo',9,2.6,26);F(-1,-.5,'cuir',16,3.6,14);F(.5,1,'cuir',16,3.6,14);
    add(nappe(34,16,(u,v)=>{const q=sp(u*n,lp(-1,1,v),0),a=Math.abs(v*2-1),k=sp(u*n,lp(-.96,.96,v),0);const b=sp(u*n,0,-.115-.02*Math.cos(a*PI/2));return mv([lp(b[0],q[0],Math.pow(a,7)),lp(b[1],q[1],Math.pow(a,7)),q[2]*1.004])}),'carbonI');
    const L=(s,h,a,b)=>Array.from({length:HI?40:18},(_,i)=>mv(sp(lp(a==null?.05:a,b==null?n-.15:b,i/((HI?40:18)-1)),s,h)));for(const s of[-1,1]){add(tube(L(s*.5,.004,.3,9.4),.0065,HI?80:30,5),'passe');add(tube(L(s*.93,.002),.0055,HI?80:30,5),'orI')}
    // harnais rouge
    for(const s of[-1,1]){const H=Array.from({length:12},(_,i)=>mv(sp(lp(8.9,5.15,i/11),s*lp(.30,.10,Math.pow(i/11,1.4)),.022)));add(ruban(H,.050,(t)=>[0,0,1],.008),'harnais');const B=Array.from({length:8},(_,i)=>mv(sp(lp(4.6,4.9,i/7),s*lp(.80,.08,i/7),.026)));add(ruban(B,.044,[1,.3,0],.008),'harnais')}
    {const q=mv(sp(5.0,0,.034));add(at(rb(.03,.075,.10,.012),q[0],q[1],q[2],0,0,.5),'metalI')}
    {const q=mv(sp(10.7,0,.004)),q2=mv(sp(10.7,0,.1));add(pose(embleme(.042,.006),q,[q2[0]-q[0],q2[1]-q[1],0]),'orI')}}
  function interieur(o){const P=[],add=(g,m)=>P.push([g,m]),duo=(g,m)=>{const q=g.index?g.toNonIndexed():g;add(q,m);add(mir(q),m)};
    siege(add,-SZ);siege(add,SZ);
    /* plancher, tunnel, tapis */
    add(nappe(10,12,(u,v)=>{const z=lp(-1.56,1.56,v),a=Math.abs(z);return[lp(-1.25,2.5,u),.355+.10*ss(1.30,1.56,a)+(u>.86?(u-.86)*2.6:0),z]},{inv:1,ru:6,rv:6}),'tapis');
    for(const s of[-1,1])add(at(rb(1.35,.02,.86,.04),.95,.375,s*SZ),'moquette'),add(tube([[.30,.387,s*SZ-.41],[1.60,.387,s*SZ-.41],[1.60,.387,s*SZ+.41],[.30,.387,s*SZ+.41]],.006,20,4),'orI');
    /* planche de bord : une aile qui traverse l'habitacle */
    const DP=[[2.62,1.60],[2.15,1.665],[1.62,1.665],[1.33,1.60],[1.235,1.515],[1.30,1.43],[1.55,1.34],[1.86,1.16],[2.08,.86],[2.16,.55]],dx=curve(DP.map((q,i)=>[i,q[0]])),dy=curve(DP.map((q,i)=>[i,q[1]])),dsh=(r,z)=>{const a=Math.abs(z)/1.62,k=ss(2,4,r)*(1-ss(6,9,r));return[dx(r)+k*(.13*a*a-.07*Math.exp(-((Math.abs(z)-.0)**2)/.10))-(r<2?.20*a*a:0),dy(r)-(r<2.5?.05*a*a:0)+k*.012*Math.cos(a*3),z]};
    add(nappe(18,44,(u,v)=>dsh(u*3.3,lp(-1.62,1.62,v)),{ru:6,rv:14,inv:1}),'suede');add(nappe(8,44,(u,v)=>dsh(lp(3.3,5.1,u),lp(-1.62,1.62,v)),{ru:2.4,rv:22,inv:1}),'cuir');add(nappe(14,44,(u,v)=>dsh(lp(5.1,9,u),lp(-1.62,1.62,v)),{ru:5,rv:14,inv:1}),'garni');
    const lg=(r,h,n)=>Array.from({length:n||40},(_,i)=>{const z=lp(-1.60,1.60,i/((n||40)-1)),a=dsh(r,z),b=dsh(r+.05,z),tx=b[0]-a[0],ty=b[1]-a[1],l=Math.hypot(tx,ty)||1;return[a[0]-Math.abs(ty/l)*h,a[1]+tx/l*-h*.0+(ty<0?0:0),z]});
    add(tube(lg(3.3,.004),.0075,80,5),'passe');add(tube(lg(5.1,.004),.007,80,5),'orI');add(tube(lg(5.35,.010),.0055,80,5),'neon');
    /* aérateurs : fentes sombres et lames */
    for(const z of[-1.36,-.34,.34,1.36]){const q=dsh(4.35,z);add(at(rb(.03,.055,.30,.02),q[0]-.004,q[1]-.012,z),'noirI');for(const e of[-.012,.012])add(at(rb(.012,.005,.27,.002),q[0]-.021,q[1]-.012+e,z),'metalI')}
    /* console centrale */
    {const top=curve([[-1.0,1.02],[-.35,1.03],[.10,.965],[.70,1.0],[1.15,1.18],[1.42,1.40]]),w=curve([[-1.0,.20],[0,.215],[.8,.20],[1.42,.17]]);
      add(nappe(30,8,(u,v)=>{const x=lp(-1.0,1.42,u);return[x,top(x)+.012*(1-Math.pow(v*2-1,2)),lp(-1,1,v)*w(x)*.86]},{inv:1,ru:6,rv:1.2}),'carbonI');
      for(const e of[-1,1]){add(nappe(30,8,(u,v)=>{const x=lp(-1.0,1.42,u),h=top(x);return[x,lp(h,.36,v),e*(w(x)*(.86+.22*ss(0,.35,v))+.05*v)]},{inv:e<0,ru:13,rv:4}),'cuir');add(tube(Array.from({length:22},(_,i)=>{const x=lp(-.98,1.40,i/21);return[x,top(x)+.003,e*w(x)*.86]}),.006,44,5),'orI');add(tube(Array.from({length:16},(_,i)=>{const x=lp(-.9,1.2,i/15);return[x,.52,e*(w(x)*1.08+.036)]}),.006,30,4),'neon')}
      add(at(rb(.66,.085,.33,.035),-.68,top(-.68)+.045,0),'cuir');add(tube([[-.98,top(-.68)+.089,0],[-.38,top(-.68)+.089,0]],.004,4,4),'passe');
      // porte-gobelets, plateau du téléphone, cristal, bouton de démarrage, interrupteurs
      for(const z of[-.078,.078]){add(cy(.062,.062,.012,28).translate(-.20,top(-.20)+.010,z),'noirI');add(new T.TorusGeometry(.064,.0055,6,HI?30:14).rotateX(PI/2).translate(-.20,top(-.20)+.018,z),'neon')}
      add(at(rb(.26,.012,.17,.02),.12,top(.12)+.012,0,0,0,.05),'noirI');add(pose(embleme(.030,.003),[.12,top(.12)+.0205,0],[0,1,0],[-1,0,0]),'neon');
      {const x=.45,y=top(x);add(cy(.060,.072,.03,30).translate(x,y+.018,0),'orI');const g=new T.IcosahedronGeometry(.056,1);g.scale(1,1.12,1);add(g.translate(x,y+.088,0),'cristal');add(new T.OctahedronGeometry(.022,0).translate(x,y+.088,0),'neon')}
      {const x=.70,y=top(x);add(cy(.040,.044,.022,28).translate(x,y+.018,0),'metalI');add(cy(.030,.030,.026,24).translate(x,y+.020,0),'rougeI');add(new T.TorusGeometry(.040,.004,6,HI?28:14).rotateX(PI/2).translate(x,y+.030,0),'neon')}
      for(let i=0;i<5;i++){const z=(i-2)*.058,x=.90,y=top(x)+.012;add(at(rb(.066,.012,.040,.005),x,y,z,0,0,.28),'noirI');add(at(rb(.020,.030,.016,.005),x,y+.020,z,0,0,.1),i===2?'orI':'metalI')}}
    /* portières */
    const PY=[[.40,1.52],[.56,1.60],[.82,1.62],[1.02,1.58],[1.12,1.50],[1.20,1.505],[1.34,1.585],[1.56,1.575],[1.70,1.52],[1.745,1.60]],py=curve(PY.map((q,i)=>[i,q[0]])),pz=curve(PY.map((q,i)=>[i,q[1]])),dr=(u,v)=>{const x=lp(-1.32,2.20,u),r=v*9;return[x,py(r)-.05*ss(1.3,2.2,x)+.02*ss(-.8,-1.3,x),pz(r)-.10*Math.pow(cl((x-.9)/1.3,0,1),1.6)+(r>3&&r<6?.05*ss(.95,1.7,x)+.05*ss(-.55,-1.1,x):0)]};
    for(const[a,b,m,n]of[[0,.36,'garni',10],[.36,.60,'cuir',12],[.60,.86,'suede',8],[.86,1,'cuir',5]])duo(nappe(26,n,(u,v)=>dr(u,lp(a,b,v)),{ru:15,rv:3.4}),m);
    const dl=(v,h)=>Array.from({length:26},(_,i)=>{const p=dr(lp(.015,.985,i/25),v);return[p[0],p[1],p[2]-(h||.003)]});duo(tube(dl(.36),.0065,50,5),'passe');duo(tube(dl(.60),.0055,50,5),'orI');duo(tube(dl(.665,.008),.0055,50,5),'neon');duo(tube(dl(.86),.006,50,5),'passe');
    duo(at(rb(.34,.024,.022,.008),.98,1.46,1.545),'metalI');duo(at(rb(.40,.010,.10,.012),.35,1.165,1.475,.12,0,0),'carbonI');for(const x of[.22,.33,.44])duo(at(rb(.07,.012,.034,.004),x,1.175,1.475,.12,0,0),'metalI');
    {const c=[1.52,.80,1.565];duo(cy(.17,.17,.012,36).rotateX(PI/2).translate(...c),'hp');duo(new T.TorusGeometry(.174,.010,6,HI?40:18).translate(c[0],c[1],c[2]-.004),'orI');duo(new T.TorusGeometry(.186,.004,5,HI?40:18).translate(c[0],c[1],c[2]-.002),'neon')}
    /* cloison arrière matelassée */
    add(nappe(26,34,(u,v)=>{const y=lp(.40,2.30,u),z=lp(-1.55,1.55,v),k=1-.62*ss(1.2,2.3,y),q=.016*Math.abs(Math.sin((z*3.4+y*3.4)*PI))*Math.abs(Math.sin((z*3.4-y*3.4)*PI));return[-1.12-.34*u+q,y,z*k]},{inv:1,ru:6,rv:9}),'garni');
    /* pédales */
    for(const[z,h]of[[-.62,.19],[-.93,.13]]){add(at(rb(.022,h,.115,.008),1.90,.66,z,0,0,.42),'metalI');for(let i=0;i<3;i++)add(at(rb(.012,.012,.09,.004),1.886,.62+i*.04,z,0,0,.42),'noirI')}add(at(rb(.022,.24,.13,.008),1.88,.60,-1.20,0,0,.5),'metalI');
    /* rétroviseur numérique, pare-soleil fins */
    add(at(rb(.05,.10,.44,.022),1.02,2.335,0,0,0,-.35),'noirI');add(tube([[1.17,2.44,0],[1.10,2.395,0],[1.045,2.345,0]],.013,6,6),'noirI');
    /* cadres d'écran */
    add(at(rb(.030,.275,.845,.014),1.345,1.722,-SZ,0,0,-.17),'noirI');add(at(rb(.034,.012,.86,.004),1.355,1.866,-SZ,0,0,-.17),'orI');add(at(rb(.028,.575,.435,.014),1.055,1.42,0,0,0,-.42),'noirI');add(at(rb(.032,.583,.443,.014),1.062,1.417,0,0,0,-.42),'orI');add(at(rb(.16,.05,.10,.015),1.16,1.40,0,0,0,.2),'noirI');add(at(rb(.024,.115,.66,.010),1.385,1.655,SZ,0,0,-.17),'noirI');
    return P}
  /* volant (sa face regarde +z) : méplats en haut et en bas, poignées garnies */
  function volant(o){const P=[],add=(g,m)=>P.push([g,m]),A=.292,B=.222,n=HI?96:44,q=f=>{const c=Math.cos(f),h=Math.sin(f);return[A*Math.sign(c)*Math.pow(Math.abs(c),.66),B*Math.sign(h)*Math.pow(Math.abs(h),.62),.018*Math.pow(Math.abs(h),4)]},arc=(a,b,rr,m,k)=>add(tube(Array.from({length:k||16},(_,i)=>q(lp(a,b,i/((k||16)-1)))),rr,HI?40:18,HI?12:7),m);
    for(const c of[0,PI]){arc(c-.80,c+.80,.036,'suede',18);for(const e of[-.80,.80]){const p=q(c+e);add(new T.TorusGeometry(.0355,.0045,5,HI?22:12).rotateY(PI/2).rotateZ(c+e+(e>0?.95:-.95)*(c?1:1)).translate(...p),'orI')}}
    arc(.80,PI-.80,.0315,'cuir',16);arc(PI+.80,2*PI-.80,.0315,'carbonI',16);{const p=q(PI/2);add(at(rb(.034,.072,.070,.012),p[0],p[1],p[2]),'rougeI')}
    const h=new T.Shape();h.moveTo(-.125,.075);h.quadraticCurveTo(0,.098,.125,.075);h.quadraticCurveTo(.150,0,.085,-.105);h.quadraticCurveTo(0,-.128,-.085,-.105);h.quadraticCurveTo(-.150,0,-.125,.075);const g=new T.ExtrudeGeometry(h,{depth:.035,bevelEnabled:true,bevelThickness:.014,bevelSize:.012,bevelSegments:HI?4:1,curveSegments:HI?14:6});g.translate(0,0,-.05);add(g,'cuir');add(pose(embleme(.044,.006),[0,.002,.0],[0,0,1]),'orI');
    for(const s of[-1,1]){add(at(rb(.150,.050,.022,.008),s*.195,.030,-.030,0,0,s*-.05),'carbonI');for(let i=0;i<3;i++)add(cy(.0095,.0095,.012,12).rotateX(PI/2).translate(s*(.165+i*.030),.032,-.014),i===1?'neon':'metalI');add(at(rb(.090,.150,.010,.004),s*.215,.055,-.085,0,s*-.25,s*-.12),'carbonI');add(tube([[s*.175,.130,-.078],[s*.258,.115,-.10]],.0035,4,4),'neon')}
    add(at(rb(.030,.15,.018,.006),0,-.165,-.03),'carbonI');add(cy(.045,.060,.42,16).rotateX(PI/2).translate(0,0,-.27),'noirI');return P}
  /* ================= matières ================= */
  const TX={};const tex=(k,f)=>TX[k]||(TX[k]=f());
  /* relief → carte de normales (répétable) */
  function relief(n,h,k){const H=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++)H[y*n+x]=h(x/n,y/n);const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),I=g.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const a=H[y*n+(x+1)%n]-H[y*n+(x+n-1)%n],b=H[((y+1)%n)*n+x]-H[((y+n-1)%n)*n+x],i=(y*n+x)*4;let X=-a*k,Y=b*k,l=Math.hypot(X,Y,1);I.data[i]=(X/l*.5+.5)*255;I.data[i+1]=(Y/l*.5+.5)*255;I.data[i+2]=(1/l*.5+.5)*255;I.data[i+3]=255}g.putImageData(I,0,0);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
  const cellule=(m,sd)=>{const R=mulberry(sd),P=Array.from({length:m*m},()=>[R(),R()]);return(u,v)=>{const x=u*m,y=v*m,i=Math.floor(x),j=Math.floor(y);let a=9,b=9;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const q=P[((j+dy+m)%m)*m+((i+dx+m)%m)],d=(i+dx+q[0]-x)**2+(j+dy+q[1]-y)**2;if(d<a){b=a;a=d}else if(d<b)b=d}return Math.sqrt(b)-Math.sqrt(a)}};
  const cuirN=()=>tex('cuir',()=>{const f=cellule(HI?52:34,5),n=HI?512:256;return relief(n,(u,v)=>Math.min(.30,f(u,v)),HI?2.0:1.4)}),
    perfoT=()=>tex('perfo',()=>ctex(256,256,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.fillStyle='#1c1c1e';for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.beginPath();g.arc((x+(y%2?.75:.25))*16,(y+.5)*16,2.9,0,7);g.fill()}},{rep:true})),
    suedeT=()=>tex('suede',()=>ctex(256,256,(g,w,h)=>{const R=mulberry(9);g.fillStyle='#e6e6e6';g.fillRect(0,0,w,h);for(let i=0;i<9000;i++){const v=R();g.fillStyle=v<.5?'rgba(0,0,0,.10)':'rgba(255,255,255,.12)';g.fillRect(R()*w,R()*h,1+R()*2,1)}},{rep:true})),
    tapisT=()=>tex('tapis',()=>ctex(128,128,(g,w,h)=>{const R=mulberry(3);g.fillStyle='#bdbdbd';g.fillRect(0,0,w,h);for(let i=0;i<5200;i++){g.fillStyle=R()<.5?'rgba(0,0,0,.22)':'rgba(255,255,255,.18)';g.fillRect(R()*w,R()*h,1.4,1.4)}},{rep:true})),
    hpT=()=>tex('hp',()=>ctex(128,128,(g,w,h)=>{g.fillStyle='#3a3d44';g.fillRect(0,0,w,h);g.fillStyle='#050506';for(let y=0;y<16;y++)for(let x=0;x<16;x++){g.beginPath();g.arc((x+(y%2?.75:.25))*8,(y+.5)*8,2.3,0,7);g.fill()}},{rep:true})),
    nomT=()=>tex('nom',()=>ctex(512,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#ffffff';g.font='600 48px "Barlow Condensed","Arial Narrow",Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';[...'CÉLESTE'].forEach((c,i)=>g.fillText(c,w/2+(i-3)*64,h/2+3))}));
  const BLANC='#f3f1ec',ROUGE='#b80f24';
  const phy=(c,o)=>new T.MeshPhysicalMaterial(Object.assign({color:SC(c),envMapIntensity:1.1},o)),lit=c=>new T.MeshBasicMaterial({color:SC(c),toneMapped:false});
  const nuitL=sh=>{sh.uniforms.uNightL=typeof NIGHTU!=='undefined'?NIGHTU:{value:0};sh.fragmentShader='uniform float uNightL;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*uNightL*vec3(.105,.10,.098)*(.55+.45*clamp(normal.y*.5+.5,0.,1.));`)};
  /* lumières sur la route : phares devant, halo turquoise dessous, rouge derrière */
  const lueurT=()=>tex('lueur',()=>ctex(256,256,(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h);const q=(x,y,rx,ry,c,a)=>{g.save();g.translate(x,y);g.scale(rx,ry);const k=g.createRadialGradient(0,0,0,0,0,1);k.addColorStop(0,`rgba(${c},${a})`);k.addColorStop(.45,`rgba(${c},${a*.45})`);k.addColorStop(1,`rgba(${c},0)`);g.fillStyle=k;g.fillRect(-1,-1,2,2);g.restore()};g.globalCompositeOperation='lighter';
    for(const e of[-1,1]){q(158,128+e*16,74,30,'255,246,224',.62);q(120,128+e*17,34,16,'255,250,236',.55)}q(74,128,30,24,'40,220,232',.42);q(44,128,12,19,'255,30,40',.34)}));
  function mats(o){const B=XAUTO.mats(o),c=SC(o.col),lum=c.r*.3+c.g*.55+c.b*.15,cl0=lum>.62;
    /* blanc nacré : presque pas métallique, avec un voile rose puis turquoise quand on tourne autour */
    if(cl0&&(o.fin||'metal')==='metal'){B.paint.metalness=.06;B.paint.roughness=.25}
    const P=B.paint,k0=cl0?1:.35;P.onBeforeCompile=sh=>{nuitL(sh);sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{float fz=1.-abs(dot(normalize(vViewPosition),normal));vec3 ir=mix(vec3(1.,.93,.90),mix(vec3(1.,.90,.94),vec3(.84,.97,1.),smoothstep(.45,.85,fz)),smoothstep(.15,.5,fz));diffuseColor.rgb*=mix(vec3(1.),ir,${(k0*.75).toFixed(2)}*smoothstep(.08,.6,fz));}`)};P.customProgramCacheKey=()=>'celeste'+k0;
    const NL2=m=>{m.onBeforeCompile=nuitL;m.customProgramCacheKey=()=>'celnuit';return m},S=!o.stripe||/^#d01f35$/i.test(o.stripe)?ROUGE:o.stripe,vc={vertexColors:true},cn=cuirN(),v2=(a)=>new T.Vector2(a,a);
    return Object.assign(B,{tyre:std('#16171a',{roughness:.9}),carbon:Object.assign(B.carbon,{roughness:.5,clearcoat:.35,clearcoatRoughness:.2,envMapIntensity:.7}),stripe:NL2(phy(S,{roughness:.34,clearcoat:.8,clearcoatRoughness:.06,envMapIntensity:.7})),glass:Object.assign(B.glass,{color:SC('#0b131b')}),noir:phy('#0b0c0f',{metalness:.35,roughness:.2,clearcoat:1,clearcoatRoughness:.05}),creux:std('#08090b',{roughness:.75,metalness:.2,side:T.DoubleSide}),joint:std('#050506',{roughness:.9}),dessous:std('#0b0c0e',{roughness:.95,side:T.DoubleSide}),optique:phy('#2a3038',{metalness:.9,roughness:.22}),
      verre:phy('#e4f2fa',{transparent:true,opacity:.14,roughness:.02,metalness:.1,clearcoat:1,depthWrite:false}),or:NL2(std('#c99a2e',{metalness:1,roughness:.24,envMapIntensity:1.2})),turq:std('#17c3cf',{metalness:.35,roughness:.3}),rose:std('#e23b63',{metalness:.25,roughness:.32}),turqL:lit('#35e6ee'),tail:lit('#e01428'),tailD:lit('#6a0c18'),orL:lit('#ffd98a'),drl:lit(o.drl||'#e8fbff'),head:lit('#f4fbff'),
      nom:new T.MeshStandardMaterial({map:nomT(),transparent:true,color:SC('#e8d9a8'),metalness:.6,roughness:.3,depthWrite:false}),
      cuir:std('#ece8df',Object.assign({roughness:.5,normalMap:cn,normalScale:v2(.35)},vc)),perfo:std('#33363c',Object.assign({map:perfoT(),roughness:.72,normalMap:cn,normalScale:v2(.25)},vc)),suede:std('#343840',Object.assign({map:suedeT(),roughness:.97},vc)),garni:std('#30333a',Object.assign({map:suedeT(),roughness:.95,side:T.DoubleSide},vc)),montant:std('#24262b',Object.assign({map:suedeT(),roughness:.95,side:T.DoubleSide},vc)),tapis:std('#202227',Object.assign({map:tapisT(),roughness:1},vc)),moquette:std('#26282d',Object.assign({map:tapisT(),roughness:1},vc)),
      passe:std(S,Object.assign({roughness:.5},vc)),harnais:std('#8e0c1c',Object.assign({map:suedeT(),roughness:.8},vc)),orI:std('#c99a2e',Object.assign({metalness:1,roughness:.28},vc)),metalI:std('#c9ced4',Object.assign({metalness:1,roughness:.26},vc)),carbonI:phy('#ffffff',Object.assign({map:B.carbon.map,metalness:.15,roughness:.38,clearcoat:.8,clearcoatRoughness:.1},vc)),noirI:phy('#0b0c0f',Object.assign({roughness:.18,clearcoat:1},vc)),rougeI:phy('#c2132a',Object.assign({roughness:.25,clearcoat:1},vc)),hp:std(null,Object.assign({map:hpT(),roughness:.6,metalness:.4},vc)),
      neon:lit('#35e6ee'),cristal:phy('#bff6fa',{transparent:true,opacity:.5,roughness:.03,metalness:.1,clearcoat:1,depthWrite:false,envMapIntensity:1.6}),etoile:new T.MeshBasicMaterial({color:SC('#dff6ff'),toneMapped:false,transparent:true,opacity:0,depthWrite:false})})}
  /* ================= pièces regroupées par matière, calculées une fois ================= */
  const GC=new Map();const fus=L=>{const b=new Map();for(const[g,m]of L){if(!b.has(m))b.set(m,[]);const q=g.index?g.toNonIndexed():g;if(!q.attributes.normal)q.computeVertexNormals();if(!q.attributes.uv)q.setAttribute('uv',new T.BufferAttribute(new Float32Array(q.attributes.position.count*2),2));b.get(m).push(q)}const o=[];for(const[m,l]of b)o.push([m,l.length===1?l[0]:mergeGeos(l)]);return o};
  /* ombre propre de l'habitacle : plus sombre en bas, sous la planche, entre les sièges et les portes */
  function ombre(L){for(const[,g]of L){const p=g.attributes.position,n=g.attributes.normal,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=Math.abs(p.getZ(i));let a=.30+.70*ss(.34,1.45,y);a*=1-.55*ss(1.15,1.8,x)*ss(1.62,1.2,y);a*=1-.42*ss(1.0,.55,y)*Math.max(ss(1.12,1.24,z),ss(.46,.36,z));if(n.getY(i)<-.25)a*=.72;c[i*3]=c[i*3+1]=c[i*3+2]=a}g.setAttribute('color',new T.BufferAttribute(c,3))}return L}
  const uvb=(g,k)=>{const u=g.attributes.uv.array;for(let i=0;i<u.length;i++)u[i]*=k};
  function pieces(o){const k=(o.stripe?1:0)+'|'+(o.rimS||'comete');if(GC.has(k))return GC.get(k);const q={stripe:o.stripe},R=CAT0();
    const E=fus(coque(q).concat(details(q))),A=fus(aileron(q)),I=ombre(fus(interieur(q))),V=fus(volant(q)),W2={};for(const[m,g]of V){const n=g.attributes.position.count;if(/cuir|suede|carbonI/.test(m))uvb(g,m==='cuir'?3.2:2);g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(.95),3))}
    for(const a of[0,1])for(const s of[-1,1])W2[a+'|'+s]=fus(roue(s,a?1.02:.84,o.rimS,R));
    // garniture de la coque : mêmes ombres que l'habitacle
    for(const e of E){if(e[0]==='montant')ombre([e]);if(e[0]==='carbon')uvb(e[1],3)}
    const et=[];{const R2=mulberry(77),n=HI?150:70;for(let i=0;i<n;i++){const X=lp(-1.85,2.0,R2()),j=lp(-1.55,1.55,R2()),p=sur(X,Math.abs(j),-.02);if(DES.vitre(p[0],p[1],p[2],X,Math.abs(j),0)<.08)continue;const k=.0045+.009*Math.pow(R2(),3);et.push([new T.OctahedronGeometry(k,0).translate(p[0],p[1],j<0?-p[2]:p[2]),'etoile'])}}
    const Z={E,A,I,V,W:W2,S:fus(et)};GC.set(k,Z);return Z}
  const CAT0=()=>XAUTO.CAT.ia;
  /* ================= la voiture complète ================= */
  const SUP={caisse:/^paint$/,vitrage:/^glass$/};
  function fit(G,o0){const o=Object.assign({},o0||{}),p=CAT0();if(!o.col||/^#dfe4ea$/i.test(o.col))o.col=BLANC;if(o.stripe===undefined)o.stripe=ROUGE;if(!o.rimS)o.rimS='comete';if(o.tint==null)o.tint=.72;o.rim=o.rim||p.rimC;o.cal=o.cal||p.calC;
    const Z=pieces(o),M=mats(o),K=G.children.filter(c=>c.userData.keep);for(const c of G.children.slice())G.remove(c);
    const mk=(par,L,sh,nm)=>L.map(([m,g])=>{const q=new T.Mesh(g,M[m]||M.dark);q.name=nm?nm(m):m;q.receiveShadow=!/L$|drl|head|tail|neon|etoile|verre/.test(m);q.castShadow=sh&&!/glass|verre|head|drl|tail|turqL|orL|nom|plate|joint|garni|montant|neon|cristal|etoile/.test(m);if(m==='glass')q.renderOrder=3;if(/verre|cristal|nom/.test(m))q.renderOrder=2;par.add(q);return q});
    const rang=m=>m==='paint'?0:m==='glass'?1:2,E=Z.E.slice().sort((a,b)=>rang(a[0])-rang(b[0]));mk(G,E,true,m=>m==='paint'?'caisse':m==='glass'?'vitrage':m);
    const AL=new T.Group();AL.name='aileron';AL.position.set(-5.42,1.822,0);mk(AL,Z.A,true);G.add(AL);
    const IN=new T.Group();IN.name='interieur';mk(IN,Z.I,false);mk(IN,Z.S,false);const VG=new T.Group();VG.position.set(.76,1.50,-SZ);VG.rotation.z=-.40;const Wi=new T.Group();Wi.rotation.y=-PI/2;VG.add(Wi);const SP2=new T.Group();Wi.add(SP2);mk(SP2,Z.V,false);IN.add(VG);G.add(IN);
    /* écrans */
    const k=LO?.5:HI?1:.75,ec=(w,h)=>{const c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return{c,g:c.getContext('2d'),t,w,h,k}},e1=ec(1024,300),e2=ec(576,780),e3=ec(640,96),pose2=(e,w,h,x,y,z,rz)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h).rotateY(-PI/2),new T.MeshBasicMaterial({map:e.t,toneMapped:false}));q.position.set(x,y,z);q.rotation.z=rz;q.name='ecran';IN.add(q);return q};
    pose2(e1,.81,.237,1.3275,1.7205,-SZ,-.17);pose2(e2,.405,.548,1.0395,1.4265,0,-.42);pose2(e3,.63,.0945,1.3715,1.6545,SZ,-.17);
    const WH=[],fr=[];for(const a of[0,1])for(const s of[-1,1]){const g=new T.Group();g.name='roue';g.position.set(AX[a],RT,s*(a?1.90:1.93));for(const[m,q]of Z.W[a+'|'+s]){const w=new T.Mesh(q,M[m]||M.dark);w.castShadow=m==='tyre';w.receiveShadow=true;g.add(w)}G.add(g);WH.push(g);if(!a)fr.push(g)}
    const LU=new T.Mesh(new T.PlaneGeometry(48,40).rotateX(-PI/2),new T.MeshBasicMaterial({map:lueurT(),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:false}));LU.position.set(10.2,.14,0);LU.renderOrder=2;LU.visible=false;LU.raycast=()=>{};G.add(LU);
    for(const c of K)G.add(c);
    G.userData.auto={id:'ia',o:Object.assign({},o0||{}),wheels:WH,front:fr,p,M,tick};G.userData.cel={M,AL,IN,LU,SP:SP2,e1,e2,e3,tint:o.tint,w:0,v:0,br:0,t:0};
    accueil(G.userData.cel);return G}
  /* ---------- vie de la voiture : aileron, feux, étoiles du toit ---------- */
  function tick(G,v,dt){const U=G.userData.cel;if(!U)return;const a=(Math.abs(v)-Math.abs(U.v))/Math.max(dt,1e-3);U.v=v;U.t+=dt;const nt=typeof NIGHTU!=='undefined'?NIGHTU.value:0,sp=Math.abs(v),want=ss(24,75,sp);U.w+=(want-U.w)*Math.min(1,dt*1.6);const fr=a<-14&&sp>1?1:0;U.br+=(fr-U.br)*Math.min(1,dt*9);
    U.AL.position.y=1.822+.40*U.w;U.AL.position.x=-5.42-.10*U.w;U.AL.rotation.z=.16*U.w+.34*U.br*U.w;const M=U.M,b=.55+.45*Math.max(nt,U.br);M.tail.color.copy(SC('#ff1a30')).multiplyScalar(b*(1+.8*U.br));M.drl.color.copy(SC('#e8fbff')).multiplyScalar(.95+.75*nt);M.head.color.copy(SC('#f4fbff')).multiplyScalar(.45+1.3*nt);M.turqL.color.copy(SC('#35e6ee')).multiplyScalar(.7+.7*nt+.12*Math.sin(U.t*1.7));M.neon.color.copy(SC('#35e6ee')).multiplyScalar(.75+.25*nt);
    U.LU.visible=nt>.05;U.LU.material.opacity=.85*nt;
    if(M.etoile){M.etoile.opacity=nt;M.etoile.visible=nt>.03}
    if(typeof camera!=='undefined'){const c=camera.position,e=G.matrixWorld.elements,d=(e[12]-c.x)**2+(e[13]-c.y)**2+(e[14]-c.z)**2;U.IN.visible=d<(HI?9000:3600)}}
  /* ================= écrans ================= */
  const FT='"Barlow Condensed","Arial Narrow",Arial,sans-serif';
  const etoileC=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x,y-r*1.15);g.quadraticCurveTo(x+r*.12,y-r*.12,x+r*.82,y);g.quadraticCurveTo(x+r*.12,y+r*.12,x,y+r*1.15);g.quadraticCurveTo(x-r*.12,y+r*.12,x-r*.82,y);g.quadraticCurveTo(x-r*.12,y-r*.12,x,y-r*1.15);g.fill()};
  const fond=(e)=>{const g=e.g;g.setTransform(e.k,0,0,e.k,0,0);const q=g.createLinearGradient(0,0,0,e.h);q.addColorStop(0,'#04070d');q.addColorStop(1,'#0a121c');g.fillStyle=q;g.fillRect(0,0,e.w,e.h);return g};
  function accueil(U){for(const e of[U.e1,U.e2,U.e3]){const g=fond(e);const h=Math.min(e.w,e.h);etoileC(g,e.w/2,e.h/2-h*.10,h*.17,'#e9c56a');g.fillStyle='#dfe9f2';g.font=`600 ${h*.13}px ${FT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('C É L E S T E',e.w/2,e.h/2+h*.24);e.t.needsUpdate=true}}
  const heure=()=>{try{const t=DAY.t;return String(Math.floor(t)).padStart(2,'0')+':'+String(Math.floor((t%1)*60)).padStart(2,'0')}catch(e){return''}},pile=()=>{try{return XSURV.fuelK()}catch(e){return .82}},ia=()=>{try{return XIA.S}catch(e){return null}};
  /* devant le conducteur : vitesse au centre, comète de puissance à gauche, voie et pilote à droite */
  function compteur(U,c,kmh){const e=U.e1,g=fond(e),w=e.w,h=e.h,S=ia(),on=S&&S.on,v=on?Math.round(S.kmh||0):kmh,K=pile();
    /* arc de puissance */const cx=172,cy=168,r=112,a0=PI*.78,a1=PI*2.22,f=cl(v/460,0,1),ar=a0+(a1-a0)*f;g.lineCap='round';g.lineWidth=9;g.strokeStyle='#142030';g.beginPath();g.arc(cx,cy,r,a0,a1);g.stroke();const q=g.createLinearGradient(cx-r,0,cx+r,0);q.addColorStop(0,'#17c3cf');q.addColorStop(.6,'#e9c56a');q.addColorStop(1,'#ff2f55');g.strokeStyle=q;if(f>.004){g.beginPath();g.arc(cx,cy,r,a0,ar);g.stroke()}
    etoileC(g,cx+Math.cos(ar)*r,cy+Math.sin(ar)*r,15,'#ffffff');g.fillStyle='#5f7690';g.font=`600 19px ${FT}`;g.textAlign='center';g.textBaseline='middle';for(let i=0;i<=4;i++){const a=a0+(a1-a0)*i/4;g.fillText(i*115,cx+Math.cos(a)*(r-26),cy+Math.sin(a)*(r-26))}
    const kw=Math.round((c&&c.v?Math.abs(c.v):0)*2.1);g.fillStyle='#ffffff';g.font=`700 46px ${FT}`;g.fillText(on?'IA':c&&c.v<-.5?'R':v<1?'P':'D',cx,cy-6);g.fillStyle='#7f95ab';g.font=`500 19px ${FT}`;g.fillText(kw+' kW',cx,cy+32);
    /* vitesse */g.fillStyle='#f4fbff';g.font=`700 168px ${FT}`;g.fillText(v,w/2,h/2-8);g.fillStyle='#35e6ee';g.font=`600 28px ${FT}`;g.fillText('km/h',w/2,h/2+84);
    g.fillStyle='#b9c7d6';g.font=`600 26px ${FT}`;g.textAlign='left';g.fillText(heure(),w/2-150,30);g.textAlign='right';g.fillText(Math.round(K*100)+' %',w/2+150,30);g.fillStyle='#142030';g.fillRect(w/2-150,h-26,300,8);g.fillStyle=K<.15?'#ff2f55':'#7ee08f';g.fillRect(w/2-150,h-26,300*K,8);
    /* la voie */const x0=w-190,Y0=h-24,Y1=62;g.strokeStyle=on?'#35e6ee':'#3a4c60';g.lineWidth=5;for(const s of[-1,1]){g.beginPath();g.moveTo(x0+s*88,Y0);g.lineTo(x0+s*22,Y1);g.stroke()}const d=(U.t*(20+v*.8))%60;g.setLineDash([16,20]);g.lineDashOffset=-d;g.strokeStyle='#24384c';g.lineWidth=3;for(const s of[-1,1]){g.beginPath();g.moveTo(x0+s*150,Y0);g.lineTo(x0+s*38,Y1);g.stroke()}g.setLineDash([]);
    g.save();g.translate(x0,Y0-46);g.fillStyle='#f3f1ec';g.beginPath();g.ellipse(0,0,30,38,0,0,7);g.fill();g.fillStyle='#0b131b';g.beginPath();g.ellipse(0,-4,17,20,0,0,7);g.fill();g.fillStyle='#d0142a';for(const s of[-1,1])g.fillRect(s*14-2.5,-36,5,70);g.restore();
    g.textAlign='center';g.font=`700 26px ${FT}`;g.fillStyle=on?'#35e6ee':'#7f95ab';g.fillText(on?'PILOTE IA':'CONDUITE LIBRE',x0,30);if(on&&S.dest){g.font=`500 21px ${FT}`;g.fillStyle='#e9c56a';g.fillText('vers '+S.dest.n,x0,56)}
    const pn=c&&c.occ&&c.occ.p&&c.occ.p.visible&&c.occ.pid?((ME.NPCS.find(n=>n.id===c.occ.pid)||{}).name||''):'';if(pn){g.fillStyle='#ff8fb8';g.font=`600 24px ${FT}`;g.textAlign='left';g.fillText('💖 '+pn,24,28)}
    e.t.needsUpdate=true}
  /* au centre : la carte, Aïa et le confort ; devant le passager : vitesse et musique */
  function carte(U,c){const e=U.e2,g=fond(e),w=e.w,h=e.h,H1=h*.60,mm=document.getElementById('minimap');g.save();g.beginPath();g.rect(0,0,w,H1);g.clip();g.fillStyle='#071a22';g.fillRect(0,0,w,H1);
    try{if(mm&&mm.width>8){const[px,py]=window.__MC?window.__MC.px(c.x,c.y):window.__MM?window.__MM.px(c.x,c.y):[(c.x-WX0)/(WX1-WX0)*mm.width,(c.y-WY0)/(WY1-WY0)*mm.height],cw=window.__MC?window.__MC.cw():150,ch=cw*H1/w;g.globalAlpha=.95;g.drawImage(mm,px-cw/2,py-ch/2,cw,ch,0,0,w,H1);g.globalAlpha=1}}catch(q){}
    const vg=g.createRadialGradient(w/2,H1/2,H1*.2,w/2,H1/2,w*.62);vg.addColorStop(0,'rgba(4,14,20,0)');vg.addColorStop(1,'rgba(4,10,16,.85)');g.fillStyle=vg;g.fillRect(0,0,w,H1);
    g.save();g.translate(w/2,H1/2);g.rotate((c.hd||0)+PI/2);g.fillStyle='#35e6ee';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(0,-24);g.lineTo(17,18);g.lineTo(0,9);g.lineTo(-17,18);g.closePath();g.fill();g.stroke();g.restore();g.restore();
    let best=null,bd=1e12;try{for(const C of CITIES){const t=C.town||C;if(t.x==null)continue;const d=Math.hypot(t.x-c.x,t.y-c.y);if(d<bd){bd=d;best=C}}}catch(q){}
    g.fillStyle='rgba(4,10,16,.78)';g.fillRect(0,0,w,58);g.textBaseline='middle';g.textAlign='left';g.fillStyle='#f4fbff';g.font=`700 34px ${FT}`;g.fillText(best?best.name:'Carte',22,31);g.textAlign='right';g.fillStyle='#e9c56a';g.font=`600 28px ${FT}`;g.fillText(best&&bd>2500?(bd/480).toFixed(bd<48000?1:0).replace('.',',')+' km':heure(),w-22,31);
    /* Aïa : une onde qui respire */const y0=H1+70,S=ia(),on=S&&S.on;for(let k=0;k<3;k++){g.strokeStyle=['rgba(53,230,238,.95)','rgba(233,197,106,.75)','rgba(226,59,99,.75)'][k];g.lineWidth=3-k*.6;g.beginPath();for(let x=0;x<=w-44;x+=6){const u=x/(w-44),a=Math.sin(u*PI)*(on?20:11)*(1-.22*k),y=y0+a*Math.sin(u*(9+k*3)+U.t*(2.2+k*.7)+k);x?g.lineTo(22+x,y):g.moveTo(22+x,y)}g.stroke()}
    g.textAlign='left';g.fillStyle='#f4fbff';g.font=`700 30px ${FT}`;g.fillText('Aïa',22,H1+24);g.textAlign='right';g.fillStyle='#8fa3b8';g.font=`500 24px ${FT}`;g.fillText(on?'je conduis':'prête à t’aider',w-22,H1+24);
    const T0=(()=>{try{const t=parseInt(XT.tempTxt());return isFinite(t)?t:21}catch(q){return 21}/* 3.8n : la vraie température dehors */})(),B=[['21°','clim'],[Math.round(pile()*900)+' km','autonomie'],[T0+'°','dehors']];B.forEach((b,i)=>{const x=22+i*(w-44)/3,bw=(w-44)/3-10,y=H1+126;g.fillStyle='#101b28';g.fillRect(x,y,bw,104);g.fillStyle=['#35e6ee','#7ee08f','#e9c56a'][i];g.fillRect(x,y,bw,4);g.textAlign='center';g.fillStyle='#f4fbff';g.font=`700 38px ${FT}`;g.fillText(b[0],x+bw/2,y+44);g.fillStyle='#7f95ab';g.font=`500 22px ${FT}`;g.fillText(b[1],x+bw/2,y+82)});g.textAlign='center';g.fillStyle='#e9c56a';etoileC(g,w/2,h-36,15,'#e9c56a');e.t.needsUpdate=true;
    const p=U.e3,q=fond(p),kmh=on?Math.round(S.kmh||0):Math.round(Math.abs(c.v||0)/(typeof KMH!=='undefined'?KMH:1));q.textBaseline='middle';q.textAlign='left';q.fillStyle='#f4fbff';q.font=`700 60px ${FT}`;q.fillText(kmh,24,50);q.fillStyle='#35e6ee';q.font=`600 24px ${FT}`;q.fillText('km/h',34+String(kmh).length*31,60);q.textAlign='right';q.fillStyle='#e9c56a';q.font=`600 30px ${FT}`;q.fillText('♪  Nuit sur la corniche',p.w-24,34);for(let i=0;i<34;i++){const a=8+26*Math.abs(Math.sin(i*1.7+U.t*3.1)*Math.sin(i*.6+U.t*1.3));q.fillStyle=i%3?'#17c3cf':'#e23b63';q.fillRect(p.w-24-(34-i)*8.6,82-a,5,a)}p.t.needsUpdate=true}
  /* habitacle vu du volant : la vraie voiture reste affichée autour */
  function cabine(c){const U=c.g.userData.cel,I=new T.Group();I.position.set(-.12,-.19,1-SZ);I.userData.cab=1;c.g.add(I);return c.cab={cel:U,I,SP:U.SP,M:U.M,wa:0,ct:0,nt:0,hd0:null}}
  const vue=(c,on)=>{const U=c.g.userData.cel;U.M.glass.opacity=on?.06:U.tint;U.M.glass.envMapIntensity=on?.5:1.6;U.M.glass.needsUpdate=true;const m=U.M.montant;m.transparent=on;m.opacity=on?.34:1;m.depthWrite=!on;m.needsUpdate=true};
  return{fit,tick,cabine,vue,compteur,carte,mats,BLANC,ROUGE,T,PI,HI,LO,cl,lp,ss,curve,AX,RT,RA,LG,ST,peau,cut,moved,paroi,geo,W,pt,sur,face,coque,details,aileron,interieur,volant,nappe,SZ,HX,HY,roue,embleme,pose,ruban,plaque,at,cy,rb,tube,mir,jp,wp,uj}})();
