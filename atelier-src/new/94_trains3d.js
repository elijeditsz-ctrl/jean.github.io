/* =====================================================================
   TRAINS 3.3 — extérieur réaliste de près (tous les trains, SYMPHOR et TGV M en tête)
   La peinture d'origine est gardée telle quelle (mêmes couleurs, mêmes textes) ; de près, la caisse
   devient un vrai volume : baies découpées dans la tôle avec joint de caoutchouc et vitre en retrait
   (intérieur visible en profondeur, éclairé la nuit), portes à deux vantaux encastrées, poignées,
   marchepieds, joncs métalliques, grilles à lames, pare-brise bombé en verre, phares à optique.
   Vu de dehors, le wagon où se trouve le joueur est identique aux autres : la cabine intérieure ne
   s'affiche que lorsque la caméra est dedans.
   ===================================================================== */
const XTR3=(()=>{const T=THREE,HI=typeof XED!=='undefined'&&!!XED.detail,LO=typeof XED!=='undefined'&&(XED.k==='mobile'||XED.k==='gratuite'),NEAR=HI?460:270,LEN=CAR,H2=CAR/2;
  const rb=(w,h,d,r,s)=>XSEAT.rbox(w,h,d,r,s||(HI?2:1)),tr=(g,x,y,z)=>{g.translate(x,y,z);return g},S0={wf:1,bot:0,top:1,m:0},SE={wf:.94,bot:.04,top:.97,m:.15};
  const mk=()=>({p:[],n:[],u:[]}),geo=a=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(a.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(a.u,2));return g};
  const dimsOf=t=>{const pr=PROF[t.model]||PROF['ICE 3'],mag=!!(t.lead||t.mag);return Object.assign({len:LEN,box:pr.box||0},mag?{w:8.6,h:MH,y0:0,sc:1}:{w:TW,h:TH,y0:TY0,sc:pr.nl>14?.75:0})};
  /* profil : points du bas vers le faîte (côté +z), avec coupes exactes aux hauteurs demandées */
  function prof(o,cuts){const q=[0,0],L=[],n=RMAX/2,st=HI?1:2;for(let j=0;j<=n;j+=st){ringPos(o,S0,j/RMAX,q);L.push({y:q[1],z:q[0],v:j/RMAX})}
    for(const f of cuts){const y=o.y0+f*o.h;for(let j=1;j<L.length;j++){const a=L[j-1],b=L[j];if(a.y<y-1e-3&&b.y>y+1e-3){const k=(y-a.y)/(b.y-a.y);L.splice(j,0,{y,z:a.z+(b.z-a.z)*k,v:a.v+(b.v-a.v)*k});break}}}
    L.forEach((p,i)=>{const a=L[Math.max(0,i-1)],b=L[Math.min(L.length-1,i+1)],dz=b.z-a.z,dy=b.y-a.y,l=Math.hypot(dz,dy)||1;p.ny=-dz/l;p.nz=dy/l});L[0].ny=-1;L[0].nz=0;L[L.length-1].ny=1;L[L.length-1].nz=0;return L}
  const zAt=(P,y)=>{for(let j=1;j<P.length;j++)if(P[j].y>=y&&P[j].y>P[j-1].y){const a=P[j-1],b=P[j],k=(y-a.y)/(b.y-a.y);return{z:a.z+(b.z-a.z)*k,ny:a.ny+(b.ny-a.ny)*k,nz:a.nz+(b.nz-a.nz)*k}}const q=P[P.length-1];return q};
  /* mêmes fenêtres et mêmes portes que la peinture */
  function layout(t,kind){const pr=PROF[t.model]||PROF['ICE 3'],mag=!!(t.lead||t.mag),nl=pr.nl,R={win:[],door:[],x0:-H2,x1:H2},X=u=>u*LEN-H2,dw=2.4/LEN;
    if(mag){if(kind!=='mid'){R.x1=H2-nl;return R}const ww=2.5/LEN,wp=3.1/LEN;for(const[f0,f1,u0,u1] of[[.225,.43,.15,.85],[.585,.78,.055,.945]]){const n=Math.floor((u1-u0-ww)/wp)+1,off=(u1-u0-(ww+(n-1)*wp))/2;for(let i=0;i<n;i++){const u=u0+off+i*wp;R.win.push({x0:X(u),x1:X(u+ww),f0,f1,r:.36})}}for(const d of[.075,.925])R.door.push({x:X(d),x0:X(d-dw/2),x1:X(d+dw/2),f0:.065,f1:.49,w0:.27,w1:.44});return R}
    const dup=!!pr.duplex,tram=!!pr.tram,rows=dup?[[.30,.47],[.58,.76]]:tram?[[.34,.80]]:[[.50,.76]],DU=kind==='mid'?[.075,.925]:kind==='rear'?[.9]:[.1],uNR=kind==='rear'?nl/LEN:0,wp=(tram?5.2:dup?3.0:3.3)/LEN,ww=(tram?4.3:dup?2.35:2.45)/LEN,uNF=kind==='front'?(LEN-nl)/LEN:1;if(kind==='front')R.x1=H2-nl;if(kind==='rear')R.x0=-(H2-nl);
    for(let u=uNR+.05;u+ww<uNF-.03;u+=wp){if(DU.some(d=>Math.abs(u+ww/2-d)<dw*1.2))continue;for(const[f0,f1] of rows)R.win.push({x0:X(u),x1:X(u+ww),f0,f1,r:tram?.4:.32})}
    for(const d of DU)R.door.push({x:X(d),x0:X(d-dw/2),x1:X(d+dw/2),f0:.1,f1:.83,w0:.56,w1:.78});return R}
  function rrPts(w,h,r,n){const o=[];n=n||(HI?6:3);r=Math.min(r,w/2-.01,h/2-.01);for(const[cx,cy,a0] of[[w/2-r,h/2-r,0],[-w/2+r,h/2-r,1],[-w/2+r,-h/2+r,2],[w/2-r,-h/2+r,3]])for(let i=0;i<=n;i++){const a=(a0+i/n)*Math.PI/2;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}return o}
  const shp=(pts,holes)=>{const s=new T.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));s.closePath();for(const h of holes||[]){const q=new T.Path();h.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.closePath();s.holes.push(q)}return new T.ShapeGeometry(s)};
  // applique une forme plane sur le flanc s, à la hauteur yc, avec une saillie off (z local ajouté)
  function side(P,g,xc,yc,s,off){if(g.index)g=g.toNonIndexed();const A=g.attributes.position,N=g.attributes.normal;for(let i=0;i<A.count;i++){const x=A.getX(i),y=A.getY(i)+yc,q=zAt(P,y),d=off+A.getZ(i);const ny=N.getY(i),nz=N.getZ(i),nx=N.getX(i);A.setXYZ(i,xc+s*x,y+q.ny*d,s*(q.z+q.nz*d));if(nz>.7)N.setXYZ(i,0,q.ny,s*q.nz);else N.setXYZ(i,s*nx,ny,s*nz)}return g}
  const GEO={},NOFF=.07;
  function build(t,kind){const mag=!!(t.lead||t.mag),key=t.model+'|'+kind+'|'+TQ+(mag&&t.edition?'|s':'');if(GEO[key])return GEO[key];const o=dimsOf(t),L=layout(t,kind),pr=PROF[t.model]||PROF['ICE 3'],cuts=new Set(),xs=new Set();
    const xa=kind==='rear'?L.x0:-H2+.6,xb=kind==='front'?L.x1:H2-.6;for(const w of L.win){cuts.add(w.f0);cuts.add(w.f1);xs.add(w.x0);xs.add(w.x1)}for(const d of L.door){for(const f of[d.f0,d.f1,d.w0,d.w1])cuts.add(f);for(const k of[-.5,-.4,-.08,-.012,.012,.08,.4,.5])xs.add(d.x+k*2.4)}xs.add(xa);xs.add(xb);
    const P=prof(o,[...cuts].sort((a,b)=>a-b)),XS=[...xs].filter(x=>x>=xa-1e-6&&x<=xb+1e-6).sort((a,b)=>a-b),Y=f=>o.y0+f*o.h,B=mk(),K=mk(),G=mk(),TR=[],GD=[];
    const inR=(r,x,y)=>x>r.x0&&x<r.x1&&y>Y(r.f0)&&y<Y(r.f1);
    const quad=(a,x0,x1,p,q,s,off)=>{const A=[x0,p.y+p.ny*off,s*(p.z+p.nz*off)],Bq=[x1,A[1],A[2]],D=[x0,q.y+q.ny*off,s*(q.z+q.nz*off)],C=[x1,D[1],D[2]],n0=[0,p.ny,s*p.nz],n1=[0,q.ny,s*q.nz],u0=(x0+H2)/LEN,u1=(x1+H2)/LEN,v0=s>0?p.v:1-p.v,v1=s>0?q.v:1-q.v;
      const V=s>0?[[A,n0,u0,v0],[Bq,n0,u1,v0],[C,n1,u1,v1],[A,n0,u0,v0],[C,n1,u1,v1],[D,n1,u0,v1]]:[[Bq,n0,u1,v0],[A,n0,u0,v0],[D,n1,u0,v1],[Bq,n0,u1,v0],[D,n1,u0,v1],[C,n1,u1,v1]];for(const[p3,n3,u,v] of V){a.p.push(p3[0],p3[1],p3[2]);a.n.push(n3[0],n3[1],n3[2]);a.u.push(u,v)}};
    for(let j=0;j<P.length-1;j++){const p=P[j],q=P[j+1],yc=(p.y+q.y)/2;if(Math.hypot(q.y-p.y,q.z-p.z)<1e-5)continue;const busy=L.win.some(w=>yc>Y(w.f0)&&yc<Y(w.f1))||L.door.some(d=>yc>Y(d.f0)&&yc<Y(d.f1));
      for(const s of[1,-1]){if(!busy){quad(B,xa,xb,p,q,s,0);continue}
        for(let i=0;i<XS.length-1;i++){const x0=XS[i],x1=XS[i+1],xc=(x0+x1)/2;if(x1-x0<1e-4)continue;const d=L.door.find(r=>inR(r,xc,yc));if(d){const e=Math.abs(xc-d.x)/2.4,gl=e>.08&&e<.4&&yc>Y(d.w0)&&yc<Y(d.w1);if(e<.012)continue;if(!gl)quad(B,x0,x1,p,q,s,-NOFF);else quad(G,x0,x1,p,q,s,-NOFF-.03);continue}if(L.win.some(r=>inR(r,xc,yc)))continue;quad(B,x0,x1,p,q,s,0)}}}
    // bouts de caisse : arrondi puis fond
    const ring=(S,x)=>{const a=[],q=[0,0],n=HI?RMAX:RMAX/2;for(let j=0;j<=n;j++){ringPos(o,S,j/n,q);a.push([x,q[1],q[0],j/n])}return a};
    for(const e of kind==='mid'?[-1,1]:kind==='rear'?[1]:[-1]){const R0=ring(S0,e*(H2-.6)),R1=ring(SE,e*H2);let cy=0;for(const r of R1)cy+=r[1]/R1.length;for(let j=0;j<R0.length-1;j++){const a=R0[j],b=R0[j+1],c=R1[j],d=R1[j+1];const tri=e>0?[a,c,b,b,c,d]:[a,b,c,b,d,c];for(const q of tri){B.p.push(q[0],q[1],q[2]);const dz=q[2]/(o.w*.5),dy=(q[1]-cy)/(o.h*.5),l=Math.hypot(dz,dy,.5)||1;B.n.push(e*.45/l,dy/l,dz/l);B.u.push(e>0?.99:.01,q[3])}
        const f=e>0?[[e*H2,cy,0],c,d]:[[e*H2,cy,0],d,c];for(const q of f){K.p.push(q[0],q[1],q[2]);K.n.push(e,0,0);K.u.push(0,0)}}}
    // baies : joint noir, jonc métallique, vitre en retrait
    for(const s of[1,-1]){for(const w of L.win){const W=w.x1-w.x0,Hh=Y(w.f1)-Y(w.f0),xc=(w.x0+w.x1)/2,yc=(Y(w.f0)+Y(w.f1))/2,out=[[-W/2,-Hh/2],[W/2,-Hh/2],[W/2,Hh/2],[-W/2,Hh/2]],inn=rrPts(W-.16,Hh-.16,w.r);
        TR.push(tint(side(P,shp(out,[inn]),xc,yc,s,.004),'#0c0d10'));(mag?GD:TR).push(mag?side(P,shp(rrPts(W-.1,Hh-.1,w.r+.03),[rrPts(W-.17,Hh-.17,w.r)]),xc,yc,s,.014):tint(side(P,shp(rrPts(W-.1,Hh-.1,w.r+.03),[rrPts(W-.16,Hh-.16,w.r)]),xc,yc,s,.012),'#aeb5bc'));
        const gl=side(P,new T.PlaneGeometry(W-.06,Hh-.06,1,HI?4:2),xc,yc,s,-.055);const A=gl.attributes;for(let i=0;i<A.position.count;i++){G.p.push(A.position.getX(i),A.position.getY(i),A.position.getZ(i));G.n.push(A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i));G.u.push(0,0)}
        if(HI&&W>2.3&&!pr.tram)TR.push(tint(side(P,new T.PlaneGeometry(.07,Hh-.1),xc,yc,s,-.03),'#14161a'))}
      for(const d of L.door){const yc=(Y(d.f0)+Y(d.f1))/2,Hh=Y(d.f1)-Y(d.f0),W=2.4;// fond sombre, encadrement, seuil, poignées, bouton
        TR.push(tint(side(P,new T.PlaneGeometry(W+.02,Hh,1,HI?10:5),d.x,yc,s,-.13),'#050607'));for(const e of[-1,1])TR.push(tint(side(P,tr(new T.PlaneGeometry(NOFF+.02,Hh,1,HI?8:4).rotateY(-e*Math.PI/2),e*W/2,0,-NOFF/2),d.x,yc,s,0),'#0c0d10'),tint(side(P,new T.PlaneGeometry(.07,Hh+.1,1,HI?8:4),d.x+e*(W/2+.035),yc,s,.012),'#1a1c20'));
        TR.push(tint(side(P,new T.PlaneGeometry(W+.2,.08),d.x,Y(d.f1)+.04,s,.012),'#1a1c20'),tint(side(P,rb(W+.3,.09,.34,.03),d.x,Y(d.f0)-.03,s,.06),'#b9bfc6'),tint(side(P,rb(W-.1,.03,.3,.01),d.x,Y(d.f0)+.03,s,.07),'#d8b23a'));
        for(const e of[-1,1]){const g=new T.CylinderGeometry(.03,.03,1.7,HI?10:6);TR.push(tint(side(P,g,d.x+e*(W/2+.2),Y(d.f0)+1.7,s,.11),'#cfd5da'));for(const q of[-.8,.8])TR.push(tint(side(P,tr(new T.BoxGeometry(.05,.05,.12),0,q,-.05),d.x+e*(W/2+.2),Y(d.f0)+1.7,s,.11),'#cfd5da'));const we=side(P,shp(rrPts(.82,Y(d.w1)-Y(d.w0)+.04,.16),[rrPts(.72,Y(d.w1)-Y(d.w0)-.07,.12)]),d.x+e*.576,(Y(d.w0)+Y(d.w1))/2,s,-NOFF+.006);TR.push(tint(we,'#0c0d10'))}
        TR.push(tint(side(P,new T.CylinderGeometry(.075,.075,.05,HI?18:8).rotateX(Math.PI/2),d.x+W/2+.42,Y(d.f0)+1.75,s,.02),'#c9ced4'))}
      // joncs longitudinaux : l'or de la SYMPHOR devient du vrai métal ; caniveau et gouttière partout
      const strip=(f0,f1,off)=>side(P,new T.PlaneGeometry(xb-xa,(f1-f0)*o.h,1,2),(xa+xb)/2,Y((f0+f1)/2),s,off);if(mag&&kind==='mid'){GD.push(strip(.5035,.5205,.02));GD.push(strip(.1125,.1205,.016))}TR.push(tint(strip(.886,.892,.018),'#5d646b'));
      if(!mag)TR.push(tint(strip(.094,.1,.02),'#1a1c20'))}
    const R={body:geo(B),cap:K.p.length?tint(geo(K),'#1c1e22'):null,glass:geo(G),trim:TR.length?mergeGeos(TR.map(g=>g.index?g.toNonIndexed():g)):null,gold:GD.length?mergeGeos(GD.map(g=>g.index?g.toNonIndexed():g)):null};if(R.cap){R.trim=mergeGeos([R.trim,R.cap])}
    if(kind==='front')Object.assign(R,nose(t,o,pr,mag));if(kind==='rear')R.nose=cutNose(loftGeo(Object.assign({},o,{front:null,rear:pr,ring:HI?RMAX+32:mag?96:48,K:HI?84:mag?64:30})),x=>x<=-(H2-pr.nl)+.02);return GEO[key]=R}
  function cutNose(full,ok){const I=full.index.array,A=full.attributes.position,k=[];for(let i=0;i<I.length;i+=3)if(ok(A.getX(I[i]))&&ok(A.getX(I[i+1]))&&ok(A.getX(I[i+2])))k.push(I[i],I[i+1],I[i+2]);const g=new T.BufferGeometry();for(const n of['position','normal','uv'])g.setAttribute(n,full.attributes[n]);g.setIndex(k);return g}
  /* nez : partie avant du maillage peint d'origine, pare-brise bombé, optiques, grilles, emblème */
  function nose(t,o,pr,mag){const of=Object.assign({},o,{front:pr,rear:null}),R={};R.nose=cutNose(loftGeo(Object.assign({},of,{ring:HI?RMAX+32:mag?96:48,K:HI?84:mag?64:30})),x=>x>=H2-pr.nl-.02);
    const X=s=>H2-pr.nl+s*pr.nl,lg=pr.nl>12,s0=mag?.30:lg?.28:.1,s1=mag?.735:lg?.74:.52,fA=mag?.62:lg?.6:.55,fB=mag?.755:.72;
    const HAUT=n=>{if(mag&&n.y<0)n.negate();return n};/* sur le dessus du nez, la normale regarde toujours vers le haut */
    {const nx=mag?(HI?96:64):HI?40:14,nv=mag?(HI?60:44):HI?44:16,p=[],n=[],idx=[];for(let i=0;i<=nx;i++){const q=mag?1-Math.pow(1-i/nx,1.7):i/nx,s=mag?XB0+.004+(XB1-XB0-.005)*q:s0+.012+(s1-s0-.03)*q,f=mag?Math.min(.9995,XBORD(s)+.004):fA+.012+(fB-fA-.02)*q,va=vAt(f,1),vb=vAt(f,-1);for(let j=0;j<=nv;j++){const v=va+(vb-va)*j/nv,a=surfPt(of,X(s),v),b=HAUT(surfN(of,X(s),v));const ed=Math.min(1,Math.min(q,1-q)*14)*Math.min(1,Math.min(j/nv,1-j/nv)*14),h=mag?.05+.04*ed:.012+.05*ed;p.push(a.x+b.x*h,a.y+b.y*h,a.z+b.z*h);n.push(b.x,b.y,b.z)}}for(let i=0;i<nx;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+1,c=a+nv+1,d=c+1;idx.push(a,c,b,b,c,d)}const c=new T.BufferGeometry();c.setAttribute('position',new T.Float32BufferAttribute(p,3));c.setAttribute('normal',new T.Float32BufferAttribute(n,3));c.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));c.setIndex(idx);R.can=c}
    const TR=[],LE=[],GD=[],put=(g,s,f,sd,off,rz)=>{const a=surfPt(of,X(s),vAt(f,sd)),b=surfN(of,X(s),vAt(f,sd)),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),b);if(g.index)g=g.toNonIndexed();if(rz)g.rotateZ(rz);g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q));return tr(g,a.x+b.x*off,a.y+b.y*off,a.z+b.z*off)};
    // optique : verrière sombre en amande posée sur l'aile, projecteurs à LED et feu de jour
    const patch=(s0,s1,fl,fh,sd,off)=>{const nx=HI?22:8,ny=HI?8:3,p=[],n=[],ix=[];for(let i=0;i<=nx;i++){const q=i/nx,e=Math.pow(Math.sin(Math.PI*Math.min(1,.12+q*.88)),.55),c=(fl(q)+fh(q))/2,h=(fh(q)-fl(q))/2*e;for(let j=0;j<=ny;j++){const f=c+h*(j/ny*2-1),v=vAt(f,sd),a=surfPt(of,X(s0+(s1-s0)*q),v),b=surfN(of,X(s0+(s1-s0)*q),v);p.push(a.x+b.x*off,a.y+b.y*off,a.z+b.z*off);n.push(b.x,b.y,b.z)}}for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const a=i*(ny+1)+j,b=a+1,c=a+ny+1,d=c+1;sd>0?ix.push(a,c,b,b,c,d):ix.push(a,b,c,b,d,c)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setIndex(ix);return g};
    for(const sd of[1,-1]){if(mag){const lo=q=>.385+.03*q,hi=q=>.50+.02*q;TR.push(tint(patch(.755,.935,lo,hi,sd,.035).toNonIndexed(),'#07090d'));LE.push(patch(.765,.93,q=>lo(q)+.004,q=>lo(q)+.022,sd,.06).toNonIndexed());for(const[s,r] of[[.795,.17],[.832,.17],[.868,.15],[.899,.12]]){LE.push(put(new T.CircleGeometry(r,HI?24:10),s,.452,sd,.065));GD.push(put(new T.TorusGeometry(r+.025,.022,8,HI?28:12),s,.452,sd,.06))}
        // grilles latérales à lames
        const P=prof(o,[]);for(const[u0,u1] of[[.05,.17],[.2,.32]])for(let k2=0;k2<(HI?11:5);k2++){const f=.672+.13*k2/(HI?10:4);TR.push(tint(side(P,rb((u1-u0)*LEN-.3,.06,.12,.02).rotateX(.5),((u0+u1)/2)*LEN-H2,o.y0+f*o.h,sd,.03),k2%2?'#8a9097':'#6d737a'))}}
      else{const s=.93,f=.33;LE.push(put(new T.CircleGeometry(.24,HI?26:10),s,f,sd,.05));TR.push(tint(put(new T.TorusGeometry(.27,.045,8,HI?28:12),s,f,sd,.05),'#cfd5da'));LE.push(put(new T.CircleGeometry(.12,HI?18:8),.86,.42,sd,.04));TR.push(tint(put(new T.TorusGeometry(.14,.03,8,HI?20:10),.86,.42,sd,.04),'#cfd5da'))}}
    if(mag){// jonc doré tout autour du pare-brise
      const P=[],N=HI?64:26,pt=(s,v)=>{const a=surfPt(of,X(s),v),b=HAUT(surfN(of,X(s),v));P.push(new T.Vector3(a.x+b.x*.045,a.y+b.y*.045,a.z+b.z*.045))};
      for(const sd of[1,-1])for(let i=sd>0?0:1;i<=N;i++){const e=sd>0?i/N:1-i/N,s=XB0+.004+(XB1-XB0-.0045)*(1-Math.pow(1-e,2.1));pt(s,vAt(XBORD(s),sd))}{const f=XBORD(XB0+.004),va=vAt(f,-1),vb=vAt(f,1);for(let j=1;j<22;j++)pt(XB0+.004,va+(vb-va)*j/22)}
      GD.push(new T.TubeGeometry(new T.CatmullRomCurve3(P,true,'centripetal'),HI?320:120,.075,HI?8:5,true))}
    if(mag){// emblème doré sur le capot
      const a=surfPt(of,X(.925),.5),b=HAUT(surfN(of,X(.925),.5)),q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),b),e=[new T.TorusGeometry(.36,.035,10,HI?40:16).rotateX(Math.PI/2),new T.CylinderGeometry(.3,.3,.03,HI?32:12)];for(const g0 of e){let g1=g0.toNonIndexed();g1.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q));GD.push(tr(g1,a.x+b.x*.045,a.y+b.y*.045,a.z+b.z*.045))}}
    const mg=l=>l.length?mergeGeos(l.map(x=>x.index?x.toNonIndexed():x)):null;R.ntrim=mg(TR);R.lamp=mg(LE);R.ngold=mg(GD);return R}
  /* ---------- vitrage : intérieur en profondeur, éclairé, avec sièges et voyageurs ---------- */
  const GM=new Map(),UL={uLit:{value:.62},uSky:{value:new T.Color(.5,.6,.72)}};
  function glassMat(t){const mag=!!(t.lead||t.mag),k=t.model+(t.edition||'');if(GM.has(k))return GM.get(k);const pr=PROF[t.model]||PROF['ICE 3'],o=dimsOf(t),dk=mag?[.07,.5,.53,.93,.515]:pr.duplex?[.13,.52,.55,.92,.525]:[.12,.9,.12,.9,0];const m=new T.MeshPhysicalMaterial({color:SC('#0a1017'),roughness:.04,metalness:.0,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.5});
    const sym=/^symphor/.test(t.edition||'');m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,UL,{uIB:{value:new T.Vector4(o.y0,o.h,o.w*.5-.36,dk[4])},uDK:{value:new T.Vector4(dk[0],dk[1],dk[2],dk[3])},uSeat:{value:SC(sym?'#7a1f2b':SEATC[t.model]||'#555a66')},uWm:{value:mag?new T.Color(1.12,.94,.70):new T.Color(1.05,.99,.9)},uOcc:occOf(t)});
      sh.vertexShader='varying vec3 vOP,vOC;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;{vec3 dC=cameraPosition-modelMatrix[3].xyz;vOC=vec3(dot(modelMatrix[0].xyz,dC),dot(modelMatrix[1].xyz,dC),dot(modelMatrix[2].xyz,dC));}');
      sh.fragmentShader='varying vec3 vOP,vOC;uniform float uLit,uOcc;uniform vec4 uIB,uDK;uniform vec3 uSeat,uSky,uWm;float hh(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{vec3 ro=vOP;vec3 rd=normalize(vOP-vOC);float sz=ro.z>0.?1.:-1.;if(rd.z*sz<-.02){float H=uIB.y,hw=uIB.z,fy=(ro.y-uIB.x)/H;vec2 dk=(uIB.w>0.&&fy>uIB.w)?uDK.zw:uDK.xy;float yF=uIB.x+H*dk.x,yC=uIB.x+H*dk.y,hI=yC-yF;
 float tW=(-sz*hw-ro.z)/rd.z,tF=rd.y<-.001?(yF-ro.y)/rd.y:1e4,tC=rd.y>.001?(yC-ro.y)/rd.y:1e4,t=min(tW,min(tF,tC));vec3 hp=ro+rd*t,ic;float em=0.;
 if(t==tF){ic=mix(vec3(.10,.085,.09),vec3(.34,.10,.12),step(abs(hp.z),.5));em=step(abs(abs(hp.z)-.56),.035)*.9;}
 else if(t==tC){float l=step(abs(abs(hp.z)-hw*.45),.16);ic=vec3(.86,.84,.8)*(.62+.1*step(.04,fract(hp.x*.27)));em=l*2.2;}
 else{float wy=(hp.y-yF)/hI;float wx=abs(fract(hp.x*.3)-.5);float wn=step(.36,wy)*step(wy,.80)*step(wx,.40);ic=mix(vec3(.74,.70,.64),uSky,wn);if(wn>.5)em=0.;}
 // porte-bagages
 {float ty=(yF+hI*.86-ro.y)/rd.y;if(ty>0.&&ty<t){vec3 q=ro+rd*ty;if(abs(q.z)>hw-.95){float lug=hh(vec2(floor(q.x*.9),sz));ic=mix(vec3(.45,.47,.5),mix(vec3(.12,.13,.16),vec3(.42,.16,.12),hh(vec2(floor(q.x*.9),3.))),step(.62,lug));t=ty;em=0.;}}}
 float P=2.35,sT=yF+min(2.62,hI*.62),sg=rd.x>0.?1.:-1.,x0=(floor(ro.x/P)+(sg>0.?1.:0.))*P;
 for(int k=0;k<6;k++){float xs=x0+sg*float(k)*P,ts=(xs-ro.x)/rd.x;if(ts<=0.||ts>=t)break;if(abs(xs)>15.8)continue;vec3 q=ro+rd*ts;float az=abs(q.z);if(az<.58||az>hw-.05)continue;float cell=(az-.58)/1.14,sid=floor(cell),fx=fract(cell);
  float top=sT-.34*pow(abs(fx-.5)*2.,4.);
  if(q.y<top&&q.y>yF&&fx>.05&&fx<.95){float hd=smoothstep(sT-.62,sT-.52,q.y);vec3 sc=uSeat*(.55+.45*hd);sc=mix(sc,vec3(.93,.91,.86),step(sT-.42,q.y)*step(abs(fx-.5),.26)*.75);sc*=.82+.18*smoothstep(.05,.2,fx)*smoothstep(.95,.8,fx);ic=sc;t=ts;em=0.;break;}
  float id=hh(vec2(xs*.37,sz*7.+sid+floor(yF)));vec2 hc=vec2((fx-.5)/.24,(q.y-(sT+.30))/.36);if(id<uOcc){if(dot(hc,hc)<1.){float hair=step(.05,hc.y+.35*sin(id*40.));ic=mix(mix(vec3(.16,.09,.06),vec3(.62,.44,.33),hh(vec2(id,2.))),mix(vec3(.02,.015,.012),vec3(.24,.14,.07),step(.8,hh(vec2(id,5.)))),hair);t=ts;em=0.;break;}}}
 ic*=uWm*mix(1.,.46,smoothstep(1.,11.,t));float fr=smoothstep(.02,.42,-rd.z*sz);totalEmissiveRadiance+=(ic*uLit+em*uWm*(.35+uLit*.6))*fr;}}`)};
    m.customProgramCacheKey=()=>'trainGlass33';GM.set(k,m);return m}
  const trimM=std(null,{vertexColors:true,roughness:.42,metalness:.35,side:T.DoubleSide,envMapIntensity:1}),canM=new T.MeshPhysicalMaterial({color:SC('#0b1420'),roughness:.02,metalness:.15,clearcoat:1,clearcoatRoughness:.01,envMapIntensity:1.25,transparent:true,opacity:.55,depthWrite:false}),GLD={};
  function goldMat(t){const sym=/^symphor/.test(t.edition||''),k=sym?t.edition.split(':')[1]:'lead';if(GLD[k])return GLD[k];const c={noir:'#d9b24c',perle:'#d9b24c',nuit:'#d5dbe2',emeraude:'#d9b24c',bordeaux:'#e0bf6a',platine:'#4a4f58',lead:'#d4237a'}[k]||'#d9b24c';return GLD[k]=std(c,k==='lead'?{roughness:.24,metalness:.25,envMapIntensity:1.2,side:T.DoubleSide}:{roughness:.2,metalness:1,envMapIntensity:1.5,side:T.DoubleSide})}
  /* reflets : ciel, nuages, ligne d'horizon (immeubles, arbres) et sol, pour que la carrosserie vive */
  const EV={d:null,n:null,cur:null,set:new Set()};function envT(night){const k=night?'n':'d';if(EV[k])return EV[k];const sc=new T.Scene(),B=(c,i)=>new T.MeshBasicMaterial({color:SC(c).multiplyScalar(i==null?1:i),side:T.DoubleSide,toneMapped:false}),R=n=>{const x=Math.sin(n*127.1+3.7)*43758.5;return x-Math.floor(x)};
    {const g=new T.SphereGeometry(900,40,24),P=g.attributes.position,a=[],z=SC(night?'#04060e':'#86aad2'),h=SC(night?'#1a2338':'#eceff2');for(let i=0;i<P.count;i++){const e=Math.max(0,P.getY(i)/900),c=h.clone().lerp(z,Math.pow(e,.55)).multiplyScalar(night?.8:1.15);a.push(c.r,c.g,c.b)}g.setAttribute('color',new T.Float32BufferAttribute(a,3));sc.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,toneMapped:false})))}
    const gd=new T.Mesh(new T.CircleGeometry(880,40).rotateX(-Math.PI/2),B(night?'#0a0d0c':'#66744c',.8));gd.position.y=-26;sc.add(gd);const rd=new T.Mesh(new T.PlaneGeometry(1700,46).rotateX(-Math.PI/2),B(night?'#15171a':'#a7a59c',.9));rd.position.y=-24;sc.add(rd);
    for(let i=0;i<96;i++){const a=i/96*Math.PI*2+R(i)*.05,r=250+R(i+50)*330,tree=R(i+9)<.55,hh=tree?14+R(i+3)*16:22+R(i+3)*58,w=tree?20+R(i)*26:18+R(i+7)*26,m=new T.Mesh(new T.BoxGeometry(w,hh,w),B(tree?(night?'#050a06':'#2f4a26'):night?'#0b0d14':['#8a5a48','#b9b2a4','#75808c','#c9c2b2','#5b636e'][i%5],night?1:.62));m.position.set(Math.cos(a)*r,-26+hh/2,Math.sin(a)*r);m.lookAt(0,m.position.y,0);sc.add(m);if(night&&!tree)for(let q=0;q<4;q++){const l=new T.Mesh(new T.BoxGeometry(2.4,2.4,.6),B('#ffd9a0',2.4));l.position.set(Math.cos(a)*(r-w*.55)+(R(i*4+q)-.5)*w*.5,-20+R(i+q*3)*hh*.8,Math.sin(a)*(r-w*.55)+(R(i*5+q)-.5)*w*.5);sc.add(l)}}
    if(!night){for(let i=0;i<22;i++){const a=R(i+200)*6.283,e=.16+R(i+300)*.8,m=new T.Mesh(new T.SphereGeometry(1,12,8),B('#ffffff',1.25));m.scale.set(60+R(i)*110,9+R(i+4)*16,40+R(i+8)*50);m.position.set(Math.cos(a)*Math.cos(e)*760,Math.sin(e)*760,Math.sin(a)*Math.cos(e)*760);m.lookAt(0,0,0);sc.add(m)}const su=new T.Mesh(new T.SphereGeometry(34,16,12),B('#fff3d8',34));su.position.copy(sunDir).multiplyScalar(800);sc.add(su)}
    else for(let i=0;i<26;i++){const a=i/26*6.283,l=new T.Mesh(new T.SphereGeometry(3.2,8,6),B(i%5?'#ffd08a':'#9fd0ff',9));l.position.set(Math.cos(a)*150,-8,Math.sin(a)*150);sc.add(l)}
    const pm=new T.PMREMGenerator(renderer);EV[k]=pm.fromScene(sc,.004,1,1800).texture;pm.dispose();sc.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});return EV[k]}
  function useEnv(m,k){if(!m||EV.set.has(m))return m;EV.set.add(m);m.envMap=EV.cur||envT(false);if(k)m.envMapIntensity=k;m.needsUpdate=true;return m}
  function envTick(n){const e=envT(n>.55);if(e===EV.cur)return;EV.cur=e;for(const m of EV.set)m.envMap=e}
  /* ---------- pose sur une voiture ---------- */
  function kit(t,i){const g=t.g3[i];if(g.userData.k3)return g.userData.k3;const n=t.g3.length,front=i===0,rear=i===n-1&&!t.freight,mag=!!(t.lead||t.mag),b=g.children.find(o=>o.isMesh&&o.userData.t===t);if(!b)return null;const D=build(t,front||(rear&&mag)?'front':rear?'rear':'mid'),N=front||rear?build(t,'front'):null,K={b,L:[]},pm=b.material;
    const add=(ge,m,fl,o)=>{if(!ge)return;if(HI)useEnv(m,m===pm?1.35:0);const me=new T.Mesh(ge,m);if(fl)me.rotation.y=Math.PI;me.castShadow=!o;me.receiveShadow=true;if(o)me.renderOrder=o;me.userData.noLiv=1;me.visible=false;me.layers.enable(1);g.add(me);K.L.push(me);return me},f=rear&&mag;
    K.body=add(D.body,pm,f);if(D.nose)K.nose=add(D.nose,pm,f);add(D.glass,glassMat(t),f);add(D.trim,trimM,f);add(D.gold,goldMat(t),f);
    if(N){add(N.can,canM,rear,2);add(N.ntrim,trimM,rear);{const o=add(N.ngold,goldMat(t),rear);if(o)o.castShadow=false}const l=add(N.lamp,front?ledMatW:ledMatR,rear);if(l)l.castShadow=false}
    g.userData.k3=K;return K}
  /* ---------- niveau de détail et wagon du joueur ---------- */
  const V=new T.Vector3();let nT=0;
  function lod(){const c=camera.position;for(const t of trains){if(!t.g3||!t.g3.length||t.freight||t.__vap||!PROF[t.model]&&t.model!=='Glacier Express')continue;if(!t.vis3){continue}for(let i=0;i<t.g3.length;i++){const g=t.g3[i];if(!g||!g.visible)continue;const d=Math.hypot(g.position.x-c.x,g.position.y-c.y,g.position.z-c.z),nr=d<NEAR,K=nr?kit(t,i):g.userData.k3;if(!K)continue;if(K.on===nr&&!K.dirty)continue;K.on=nr;K.dirty=0;for(const m of K.L)m.visible=nr;K.b.visible=!nr;
          // la couleur choisie (livrée) reste la même de près
          if(K.body&&K.body.material!==K.b.material){K.body.material=K.b.material;if(HI)useEnv(K.b.material,1.35);if(K.nose)K.nose.material=K.b.material}}}}
  // wagon du joueur : dehors, exactement comme les autres ; dedans, la cabine intérieure
  const seen=new Set();function rest(car){const R=ME._d.RIDE;for(const ch of car.children){const u=ch.userData||{};if(u.twInt||ch===R.cab||u.noLiv===1)continue;ch.visible=true}if(car.userData.k3)car.userData.k3.dirty=1}
  function carView(){const R=ME._d.RIDE,P=ME.PL,W=typeof TWALK!=='undefined'?TWALK.S:null;if(P.mode!=='train'){if(seen.size){for(const c of seen)rest(c);seen.clear()}return}
    const on=!!(W&&W.on&&W.C),list=on?[W.t.g3[W.ci],...(W.side||[]).map(q=>q.car)]:[R.car];if(!list[0])return;for(const c of[...seen])if(!list.includes(c)){rest(c);seen.delete(c)}
    list[0].updateWorldMatrix(true,false);list[0].worldToLocal(V.copy(camera.position));const ins=Math.abs(V.x)<H2+6&&Math.abs(V.z)<5.6&&V.y>-2&&V.y<16.5;
    for(const car of list){if(!car)continue;seen.add(car);const K=car.userData.k3,nr=!!K&&Math.hypot(car.position.x-camera.position.x,car.position.y-camera.position.y,car.position.z-camera.position.z)<NEAR;
      for(const ch of car.children){const u=ch.userData||{},mine=K&&(ch===K.b||K.L.includes(ch));
        if(ins){if(u.twInt)ch.visible=true;else if(ch===R.cab)ch.visible=!on&&P.view==='in';else if(on||(ch.isMesh&&(u.t||mine)))ch.visible=false}
        else if(u.twInt||ch===R.cab)ch.visible=false;else if(mine)ch.visible=ch===K.b?!nr:nr;else if(u.noLiv!==1)ch.visible=true}}}
  function tick(){if(LO)return carView();const n=typeof DAY!=='undefined'?1-DAY.dayK:0;UL.uLit.value=.55+.85*n;if(HI)envTick(n);UL.uSky.value.setRGB(.34*(1-n)+.012,.42*(1-n)+.015,.54*(1-n)+.03);try{TRLIT.value=.62+.6*n}catch(e){}lod();carView()}
  const ID=XT.tr3id=(XT.tr3id||0)+1;if(XT.tr3reset)XT.tr3reset();
  (XT.postDay||(XT.postDay=[])).push(()=>{if(XT.tr3id!==ID)return;try{tick()}catch(e){XERR('trains 3D',e)}});
  function reset(){for(const t of trains)for(const g of t.g3||[]){const K=g.userData.k3;if(!K)continue;for(const m of K.L)g.remove(m);K.b.visible=true;delete g.userData.k3}for(const k in GEO)delete GEO[k];GM.clear()}
  XT.tr3reset=reset;
  return{build,kit,GEO,UL,reset,tick,NEAR,layout,canM,trimM}})();
/* halo des phares : il passe devant la caisse au lieu d'être coupé par elle */
for(const m of[headGlowMat,tailGlowMat])m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <logdepthbuf_vertex>','#include <logdepthbuf_vertex>\n{vec4 q=projectionMatrix*vec4(mvPosition.xy,min(-.2,mvPosition.z+3.2),1.);gl_Position.z=q.z/q.w*gl_Position.w;}')};
/* de jour, les phares brillent moins : on voit les traits dorés de la pointe */
XT.frame.push(()=>{const n=typeof NIGHTU!=='undefined'?NIGHTU.value:1;headGlowMat.opacity=.13+.87*n;tailGlowMat.opacity=.2+.6*n});
