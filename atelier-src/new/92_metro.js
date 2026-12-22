/* =====================================================================
   MÉTRO 3.3 — nouvelles rames, stations et tunnels
   Rames : caisse galbée d'un seul tenant, vraies vitres et vrai intérieur éclairé (sièges, barres,
   voyageurs), portes qui coulissent à quai, cabine profilée (pare-brise, girouette, feux), bogies avec
   roues, climatisation de toit, soufflets entre voitures (aucune jonction visible).
   Stations : voûte carrelée avec frise à la couleur de la ligne, quais en granit, sièges coques,
   grandes affiches galbées, plan réel du réseau, écrans des prochains trains, distributeurs, escaliers.
   Tunnels : anneaux de béton, câbles, passerelle avec main courante, niches de secours, signaux.
   Éditions fortes (ULTIME, ULTRA, Gamer-Pro, Mac) : tout. Les autres : soufflets et bogies seulement.
   ===================================================================== */
const XMETRO=(()=>{
  const HI=typeof XED!=='undefined'&&!!XED.detail,L2=M_CAR/2,rb=(w,h,d,r,s)=>XSEAT.rbox(w,h,d,r,s||1),bx=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
  const tr=(g,x,y,z)=>{g.translate(x,y,z);return g};
  /* ---------- profil de caisse : largeur z selon la hauteur y (flancs galbés, toit arrondi) ---------- */
  const PY=[[-.12,2.72],[.1,2.9],[.4,3.02],[1,3.1],[2.6,3.1],[5.3,2.98],[5.9,2.86]];
  const zAt=y=>{if(y<=PY[0][0])return PY[0][1];for(let i=1;i<PY.length;i++)if(y<=PY[i][0]){const a=PY[i-1],b=PY[i],f=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*f}return PY[PY.length-1][1]};
  const slope=y=>{const e=.12;return(zAt(y+e)-zAt(y-e))/(2*e)};
  const ROOF=[];for(let k=0;k<=9;k++){const t=k/9*Math.PI/2;ROOF.push([2.86*Math.pow(Math.cos(t),.72),5.9+1.28*Math.pow(Math.sin(t),.9)])}ROOF[9][0]=0;
  /* demi-profil complet (bas -> faîte) puis profil fermé */
  const HALF=[...PY.map(p=>[p[1],p[0]]),...ROOF.slice(1)];
  const LOOP=[...HALF.map(p=>[p[0],p[1]]),...HALF.slice(0,-1).reverse().map(p=>[-p[0],p[1]])];
  /* accumulateur : positions, normales, couleurs, uv */
  const mk=()=>({p:[],n:[],c:[],u:[]});
  const toGeo=a=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(a.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(a.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(a.u,2));return g};
  const quad=(a,A,B,C,D,nA,nB,nC,nD,c,uv)=>{for(const[V,N,i] of [[A,nA,0],[B,nB,1],[C,nC,2],[A,nA,0],[C,nC,2],[D,nD,3]]){a.p.push(V[0],V[1],V[2]);a.n.push(N[0],N[1],N[2]);a.c.push(c.r,c.g,c.b);const t=uv?uv[i]:[0,0];a.u.push(t[0],t[1])}};
  const addG=(a,g,hex,sh)=>{const c=SC(hex);if(g.index)g=g.toNonIndexed();const P=g.attributes.position.array,N=g.attributes.normal.array,U=g.attributes.uv?g.attributes.uv.array:null,n=P.length/3;
    for(let i=0;i<n;i++){const k=sh?sh(N[i*3+1],P[i*3+1]):1;a.p.push(P[i*3],P[i*3+1],P[i*3+2]);a.n.push(N[i*3],N[i*3+1],N[i*3+2]);a.c.push(c.r*k,c.g*k,c.b*k);a.u.push(U?U[i*2]:0,U?U[i*2+1]:0)}};
  /* éclairage intérieur cuit dans les couleurs : lampes au plafond */
  const IN=(ny,y)=>ny>.5?1.02:ny<-.5?.62+.05*y/6:.74+.05*y;
  const DOORS=[-11,0,11],DW=1.55,DY0=1.0,DY1=5.72,WY0=2.78,WY1=5.28;
  const WINS=[[-16.05,-13.45],[-8.75,-5.6],[-5.2,-2.05],[2.05,5.2],[5.6,8.75],[13.45,16.05]],DARK=[[-16.45,-13.05],[-9.05,-1.8],[1.8,9.05],[13.05,16.45]];
  const inR=(L,x)=>L.some(r=>x>r[0]&&x<r[1]);
  /* paroi : grille de cellules classées (peinture, bandeau vitré, frise de ligne, bas de caisse, ouverture) */
  const XS=[-L2,-16.45,-16.05,-13.45,-13.05,-12.55,-9.45,-9.05,-8.75,-5.6,-5.2,-2.05,-1.8,-1.55,1.55,1.8,2.05,5.2,5.6,8.75,9.05,9.45,12.55,13.05,13.45,16.05,16.45,L2].sort((a,b)=>a-b);
  const YS=[-.12,.1,.4,.7,1,1.6,2.05,2.5,2.78,3.6,4.4,5.28,5.5,5.72,5.9];
  function wall(a,cols,off,inner){for(const s of [-1,1])for(let i=0;i<XS.length-1;i++){const x0=XS[i],x1=XS[i+1],xc=(x0+x1)/2;if(x1-x0<.001)continue;const dr=DOORS.some(d=>Math.abs(xc-d)<DW),wn=inR(WINS,xc),dk=inR(DARK,xc);
      for(let j=0;j<YS.length-1;j++){const y0=YS[j],y1=YS[j+1],yc=(y0+y1)/2;if(dr&&yc>DY0&&yc<DY1)continue;if(wn&&yc>WY0&&yc<WY1)continue;if(inner&&(yc<1||yc>5.9))continue;
        const c=inner?cols.lin:yc<.4?cols.skirt:dk&&yc>2.5&&yc<5.5?cols.dark:yc>1.6&&yc<2.05?cols.band:cols.paint;const z0=s*(zAt(y0)+off),z1=s*(zAt(y1)+off),sg=inner?-1:1;
        const n0=[0,-slope(y0)*sg,s*sg],n1=[0,-slope(y1)*sg,s*sg];let k=1;if(inner)k=IN(0,yc);const cc={r:c.r*k,g:c.g*k,b:c.b*k};
        const u0=(x0+L2)/M_CAR,u1=(x1+L2)/M_CAR,v0=y0/7.2,v1=y1/7.2,A=[x0,y0,z0],B=[x1,y0,z0],C=[x1,y1,z1],D=[x0,y1,z1];
        if((s>0)!==!!inner)quad(a,A,B,C,D,n0,n0,n1,n1,cc,[[u0,v0],[u1,v0],[u1,v1],[u0,v1]]);else quad(a,B,A,D,C,n0,n0,n1,n1,cc,[[u1,v0],[u0,v0],[u0,v1],[u1,v1]])}}}
  /* cadre de vitre : rectangle percé d'un rectangle arrondi (coins doux) */
  function rframe(w,h,r,m){const s=new THREE.Shape(),W=w/2+m,H=h/2+m;s.moveTo(-W,-H);s.lineTo(W,-H);s.lineTo(W,H);s.lineTo(-W,H);s.closePath();const a=w/2,b=h/2,p=new THREE.Path();
    p.moveTo(-a+r,-b);p.absarc(-a+r,-b+r,r,-Math.PI/2,-Math.PI,true);p.lineTo(-a,b-r);p.absarc(-a+r,b-r,r,Math.PI,Math.PI/2,true);p.lineTo(a-r,b);p.absarc(a-r,b-r,r,Math.PI/2,0,true);p.lineTo(a,-b+r);p.absarc(a-r,-b+r,r,0,-Math.PI/2,true);p.closePath();s.holes.push(p);return new THREE.ShapeGeometry(s,5)}
  /* pose une forme plane (x,y) sur le flanc galbé s, décalage off vers l'extérieur */
  function onSide(g,xc,yc,s,off){if(g.index)g=g.toNonIndexed();const P=g.attributes.position,N=g.attributes.normal;for(let i=0;i<P.count;i++){const y=P.getY(i)+yc,x=P.getX(i)*s+xc;P.setXYZ(i,x,y,s*(zAt(y)+off));N.setXYZ(i,0,-slope(y),s)}return g}
  const flip=g=>{if(g.index)g=g.toNonIndexed();const P=g.attributes.position.array,N=g.attributes.normal.array;for(let t=0;t<P.length;t+=9)for(let k=0;k<3;k++){const q=P[t+3+k];P[t+3+k]=P[t+6+k];P[t+6+k]=q}for(let i=0;i<N.length;i++)N[i]=-N[i];return g};
  /* ---------- géométries d'une voiture, par ligne (couleurs cuites dans les sommets) ---------- */
  const GEO={};
  function geoFor(L){const key=L.col;if(GEO[key])return GEO[key];
    const lc=SC(L.col),hsl={h:0,s:0,l:0};lc.getHSL(hsl);const cols={paint:SC('#eef1f3'),dark:SC('#14181d'),band:lc,skirt:SC('#343a41'),lin:SC('#ece6d8')};
    const A=mk();wall(A,cols,0,false);
    // toit (extérieur) + gouttière
    for(const s of [-1,1])for(let k=0;k<ROOF.length-1;k++){const a=ROOF[k],b=ROOF[k+1],c=k<2?cols.paint:SC('#aab2b9'),nm=q=>{const i=Math.min(ROOF.length-2,Math.max(0,q)),dz=ROOF[i+1][0]-ROOF[i][0],dy=ROOF[i+1][1]-ROOF[i][1],l=Math.hypot(dz,dy)||1;return[0,-dz/l,s*dy/l]},n0=nm(k),n1=nm(k+1);
      const P0=[-L2,a[1],s*a[0]],P1=[L2,a[1],s*a[0]],P2=[L2,b[1],s*b[0]],P3=[-L2,b[1],s*b[0]];if(s>0)quad(A,P0,P1,P2,P3,n0,n0,n1,n1,c);else quad(A,P1,P0,P3,P2,n0,n0,n1,n1,c)}
    // extrémités de caisse
    const sh=new THREE.Shape();LOOP.forEach((p,i)=>i?sh.lineTo(p[0],p[1]):sh.moveTo(p[0],p[1]));sh.closePath();for(const e of [-1,1]){const g=new THREE.ShapeGeometry(sh).toNonIndexed();g.rotateY(e*Math.PI/2);tr(g,e*(L2-.02),0,0);addG(A,g,'#2b3036')}
    // plancher bas, coffres, bogies et roues
    addG(A,tr(bx(M_CAR-.2,.3,5.4),0,-.2,0),'#22262b');
    for(const[x,w,z]of [[-5.6,4.4,1.5],[-5.8,3.6,-1.5],[0,5.2,1.4],[.4,4.2,-1.5],[5.7,4.2,1.5],[5.4,4.6,-1.5]])addG(A,tr(rb(w,.95,1.9,.12),x,-.62,z),'#3b4148');
    for(const bxx of [-11.6,11.6]){for(const z of [-2.15,2.15]){addG(A,tr(rb(5.2,.5,.42,.14),bxx,.02,z),'#4a5057');for(const wx of [-1.55,1.55]){const w=new THREE.CylinderGeometry(.93,.93,.36,24).rotateX(Math.PI/2);addG(A,tr(w,bxx+wx,.08,z*.76),'#5a5f66');const h=new THREE.CylinderGeometry(.34,.34,.5,14).rotateX(Math.PI/2);addG(A,tr(h,bxx+wx,.08,z*.93),'#23272c');addG(A,tr(rb(.9,.62,.5,.12),bxx+wx,.1,z*1.02),'#2d3238')}addG(A,tr(new THREE.CylinderGeometry(.42,.48,.5,14),bxx,.36,z*.86),'#17191c')}
      addG(A,tr(bx(.7,.5,4.4),bxx,0,0),'#3a4046');addG(A,tr(rb(1.7,.9,1.5,.2),bxx,-.12,.4),'#2a2f35')}
    // toit : climatisations, grilles, antenne
    for(const x of [-7.2,7.2]){addG(A,tr(rb(7.4,.62,3.5,.24,2),x,7.32,0),'#c3c9cf');for(let k=-3;k<=3;k++)addG(A,tr(bx(.62,.05,2.6),x+k*.92,7.65,0),'#545b63')}addG(A,tr(rb(2.4,.34,2,.14),0,7.26,0),'#9aa2aa');
    // cadres noirs des vitres (coins arrondis), jonc
    for(const s of [-1,1])for(const w of WINS)addG(A,onSide(rframe(w[1]-w[0]-.12,WY1-WY0-.12,.32,.12),(w[0]+w[1])/2,(WY0+WY1)/2,s,.008),'#14181d');
    // entourage des portes
    for(const s of [-1,1])for(const d of DOORS){for(const k of [-1,1])addG(A,onSide(tr(new THREE.PlaneGeometry(.16,DY1-DY0),0,0,0),d+k*(DW+.02),(DY0+DY1)/2,s,.02),'#20252b');addG(A,tr(bx(DW*2+.3,.1,.34),d,DY0-.04,s*(zAt(DY0)-.02)),'#d7b52c');addG(A,tr(rb(.34,.16,.1,.04),d,DY1+.16,s*(zAt(DY1)+.02)),'#ff9a2e')}
    /* intérieur : parois, plancher, plafond, sièges, barres */
    const B=mk();wall(B,cols,-.13,true);
    const nF=['#5b626b','#6a727b'];for(let i=0;i<17;i++)addG(B,tr(new THREE.PlaneGeometry(2,5.9).rotateX(-Math.PI/2),-16+i*2,1.0,0),nF[i%2],IN);
    addG(B,tr(new THREE.PlaneGeometry(M_CAR,5.9).rotateX(Math.PI/2),0,6.3,0),'#f6f4ee',()=>.94);
    for(const s of [-1,1]){const g=new THREE.PlaneGeometry(M_CAR,.62);g.rotateX(s>0?Math.PI*.28:-Math.PI*.28);if(s>0)g.rotateY(Math.PI);tr(g,0,6.08,s*2.66);addG(B,g,'#f1ede2',()=>.88)}
    for(const s of [-1,1])addG(B,tr(bx(M_CAR-1.4,.06,.42),0,6.27,s*1.45),'#ffffff',()=>2.4);
    const warm=hsl.h>.06&&hsl.h<.2,seatC=warm?'#2c5078':'#'+new THREE.Color().setHSL(hsl.h,Math.min(.62,hsl.s*.8),Math.min(.34,Math.max(.13,hsl.l*.55))).convertLinearToSRGB().getHexString();
    const seat=(x,z,f)=>{addG(B,tr(rb(1.02,.26,.96,.1,2),x,2.02,z),seatC,IN);const b=rb(.22,1.55,.94,.1,2);b.rotateZ(f*.1);addG(B,tr(b,x-f*.52,2.86,z),seatC,IN);addG(B,tr(bx(.5,.72,.7),x-f*.1,1.52,z),'#7d858e',IN)};
    for(const c of [-5.4,5.4])for(const z of [2.3,1.28,-2.3,-1.28]){seat(c-2.45,z,1);seat(c+2.45,z,-1);seat(c-.62,z,-1);seat(c+.62,z,1)}
    const side=(x,s)=>{addG(B,tr(rb(.96,.24,.9,.1,2),x,2.0,s*2.42),seatC,IN);addG(B,tr(rb(.94,1.3,.18,.08,2),x,2.8,s*2.86),seatC,IN)};for(const s of [-1,1])for(const x of [-15.6,-14.5,14.5,15.6])side(x,s);
    const pole=(x,z)=>addG(B,tr(new THREE.CylinderGeometry(.055,.055,5.3,8),x,3.65,z),'#f2c230',()=>.95);for(const d of DOORS){pole(d,0);pole(d-1.75,1.0);pole(d+1.75,1.0);pole(d-1.75,-1.0);pole(d+1.75,-1.0)}
    for(const s of [-1,1]){addG(B,tr(new THREE.CylinderGeometry(.045,.045,M_CAR-2,8).rotateZ(Math.PI/2),0,5.62,s*.95),'#f2c230',()=>.95);for(let x=-15;x<=15;x+=1.5){if(DOORS.some(d=>Math.abs(x-d)<.4))continue;addG(B,tr(new THREE.TorusGeometry(.13,.032,5,10),x,5.24,s*.95),'#e9e5da',()=>.9)}}
    for(const e of [-1,1]){const g=new THREE.ShapeGeometry(sh).toNonIndexed();g.rotateY(-e*Math.PI/2);tr(g,e*(L2-.16),0,0);addG(B,g,'#d9d3c4',()=>.8);addG(B,tr(bx(.06,4.4,2.2),e*(L2-.22),3.25,0),'#aab2ba',()=>.85);addG(B,tr(bx(.07,1.9,1.3),e*(L2-.25),4.2,0),'#1a2026',()=>1)}
    // écrans et plan de ligne au-dessus des portes
    for(const s of [-1,1])for(const d of DOORS){addG(B,tr(bx(2.5,.42,.06),d,5.98,s*2.62),'#0f2238',()=>1);for(let k=0;k<6;k++)addG(B,tr(bx(.16,.16,.02),d-1+k*.4,5.98,s*2.58),k<3?L.col:'#f4f2ec',()=>1.6)}
    /* vitres */
    const C=mk();for(const s of [-1,1])for(const w of WINS){const g=new THREE.PlaneGeometry(w[1]-w[0],WY1-WY0);addG(C,onSide(g,(w[0]+w[1])/2,(WY0+WY1)/2,s,-.05),'#ffffff')}
    /* vantail de porte : panneau à la couleur de la ligne percé d'une vitre arrondie, joint de caoutchouc */
    const leaf=(s,k)=>{const a=mk(),g=mk(),w=DW-.02,h=DY1-DY0,xc=k*w/2,yc=(DY0+DY1)/2,shp=new THREE.Shape();shp.moveTo(-w/2,-h/2);shp.lineTo(w/2,-h/2);shp.lineTo(w/2,h/2);shp.lineTo(-w/2,h/2);shp.closePath();const ww=w-.52,wh=2.3,wy=3.98-yc,r=.24,p=new THREE.Path(),x0=-ww/2,x1=ww/2,y0=wy-wh/2,y1=wy+wh/2;
      p.moveTo(x0+r,y0);p.absarc(x0+r,y0+r,r,-Math.PI/2,-Math.PI,true);p.lineTo(x0,y1-r);p.absarc(x0+r,y1-r,r,Math.PI,Math.PI/2,true);p.lineTo(x1-r,y1);p.absarc(x1-r,y1-r,r,Math.PI/2,0,true);p.lineTo(x1,y0+r);p.absarc(x1-r,y0+r,r,0,-Math.PI/2,true);p.closePath();shp.holes.push(p);
      const o=onSide(new THREE.ShapeGeometry(shp,4),xc,yc,s,.03);addG(a,o,L.col);const inn=flip(onSide(new THREE.ShapeGeometry(shp,4),xc,yc,s,-.09));addG(a,inn,'#e4dfd2');
      addG(a,tr(bx(.07,h-.02,.22),k*.035,yc,s*(zAt(yc)-.03)),'#0c0e11');addG(a,onSide(rframe(ww-.04,wh-.04,r,.06),xc,3.98,s,.036),'#101317');
      addG(g,onSide(new THREE.PlaneGeometry(ww,wh),xc,3.98,s,-.03),'#ffffff');return{a:toGeo(a),g:toGeo(g)}};
    const dA={};for(const s of [-1,1])for(const k of [-1,1]){const l=leaf(s,k),PA=[],PG=[];for(const d of DOORS){PA.push(l.a.clone().translate(d,0,0));PG.push(l.g.clone().translate(d,0,0))}dA[s+','+k]={a:mergeGeos(PA),g:mergeGeos(PG)}}
    return GEO[key]={shell:toGeo(A),inner:toGeo(B),glass:toGeo(C),doors:dA}}
  /* ---------- cabine : nez profilé ---------- */
  const NZ=2.5,noseG=(()=>{const pos=[],uv=[],idx=[],K=14,P=[...LOOP],cy=2.9;const n=P.length;
    for(let k=0;k<=K;k++){const f=k/K*Math.PI/2,r=Math.pow(Math.max(0,Math.cos(f)),.34),sx=Math.sin(f);for(let i=0;i<=n;i++){const p=P[i%n],z=p[0]*r,y=cy+(p[1]-cy)*r,gy=y<2.3?1:1-.6*Math.pow((y-2.3)/4.9,1.25);pos.push(L2-.02+NZ*sx*gy,y,z);uv.push(.5-z/6.3,(y+.15)/7.45)}}
    for(let k=0;k<K;k++)for(let i=0;i<n;i++){const a=k*(n+1)+i,b=a+1,c=a+n+1,d=c+1;idx.push(a,c,b,b,c,d)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
    // normales : soudure de la couture et orientation vers l'extérieur
    const N=g.attributes.normal,Q=g.attributes.position;let flipN=0;for(let i=0;i<N.count;i++){if(N.getX(i)*(Q.getX(i)-L2)+N.getZ(i)*Q.getZ(i)+N.getY(i)*(Q.getY(i)-cy)<0)flipN++}if(flipN>N.count/2){const I=g.index.array;for(let t=0;t<I.length;t+=3){const q=I[t+1];I[t+1]=I[t+2];I[t+2]=q}g.computeVertexNormals()}
    for(let k=0;k<=K;k++){const a=k*(n+1),b=a+n,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}return g})();
  const noseR=noseG.clone().rotateY(Math.PI);
  const yv=(h,y)=>h*(1-(y+.15)/7.45);
  function noseTex(L,em,front){return ctex(640,756,(g,w,h)=>{const Y=y=>yv(h,y),X=z=>w*(.5-z/6.3),dest=(L.st[front?L.st.length-1:0]||{name:''}).name;
      if(em){g.fillStyle='#000';g.fillRect(0,0,w,h)}
      else{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#f4f6f7');gr.addColorStop(.7,'#dfe4e8');gr.addColorStop(1,'#a9b1b9');g.fillStyle=gr;g.fillRect(0,0,w,h);
        g.fillStyle=L.col;g.fillRect(0,Y(2.05),w,Y(1.6)-Y(2.05));g.fillStyle='#343a41';g.fillRect(0,Y(.42),w,h);
        // masque noir + pare-brise
        g.fillStyle='#0c0f13';g.beginPath();g.moveTo(X(2.72),Y(2.62));g.lineTo(X(-2.72),Y(2.62));g.quadraticCurveTo(X(-2.95),Y(4.6),X(-2.3),Y(6.55));g.quadraticCurveTo(X(0),Y(7.05),X(2.3),Y(6.55));g.quadraticCurveTo(X(2.95),Y(4.6),X(2.72),Y(2.62));g.fill();
        const wg=g.createLinearGradient(0,Y(6),0,Y(2.9));wg.addColorStop(0,'#27333f');wg.addColorStop(.5,'#141c24');wg.addColorStop(1,'#0b1016');g.fillStyle=wg;g.beginPath();g.moveTo(X(2.45),Y(2.9));g.lineTo(X(-2.45),Y(2.9));g.quadraticCurveTo(X(-2.62),Y(4.4),X(-2.18),Y(5.62));g.lineTo(X(2.18),Y(5.62));g.quadraticCurveTo(X(2.62),Y(4.4),X(2.45),Y(2.9));g.fill();
        g.save();g.clip();const rf=g.createLinearGradient(X(2.4),Y(5.6),X(-1),Y(2.9));rf.addColorStop(0,'rgba(255,255,255,.26)');rf.addColorStop(.34,'rgba(255,255,255,.05)');rf.addColorStop(.36,'rgba(255,255,255,0)');rf.addColorStop(.62,'rgba(255,255,255,0)');rf.addColorStop(.64,'rgba(255,255,255,.09)');rf.addColorStop(.72,'rgba(255,255,255,0)');g.fillStyle=rf;g.fillRect(0,0,w,h);
        g.fillStyle='rgba(120,140,160,.22)';g.beginPath();g.ellipse(X(1),Y(4.3),30,36,0,0,7);g.fill();g.fillRect(X(1)-46,Y(3.9),92,80);g.restore();
        g.strokeStyle='#05070a';g.lineWidth=7;g.beginPath();g.moveTo(X(.2),Y(2.86));g.lineTo(X(-1.5),Y(4.7));g.stroke();g.lineWidth=4;g.beginPath();g.moveTo(X(-1.85),Y(4.25));g.lineTo(X(-1.1),Y(5.1));g.stroke();
        // bouclier, attelage, grille
        g.strokeStyle='rgba(60,70,80,.55)';g.lineWidth=2;g.beginPath();g.moveTo(0,Y(1.05));g.lineTo(w,Y(1.05));g.stroke();g.fillStyle='#20252b';rr2(g,X(1.05),Y(.98),X(-1.05)-X(1.05),Y(.05)-Y(.98),14);g.fill();g.fillStyle='#4b535b';g.beginPath();g.arc(w/2,Y(.5),20,0,7);g.fill();g.fillStyle='#0c0e10';g.beginPath();g.arc(w/2,Y(.5),9,0,7);g.fill();
        for(let k=0;k<6;k++){g.fillStyle='rgba(20,24,28,.55)';for(const s of [-1,1])g.fillRect(X(s*2.05)-34,Y(1.42)+k*7-3,68,3)}
        g.fillStyle='#101418';for(const s of [-1,1]){g.beginPath();g.moveTo(X(s*2.62),Y(2.56));g.lineTo(X(s*1.2),Y(2.4));g.lineTo(X(s*1.35),Y(2.14));g.lineTo(X(s*2.7),Y(2.14));g.closePath();g.fill()}}
      // girouette et pastille de ligne
      if(front||!em){g.fillStyle=em?'#000':'#050608';rr2(g,X(1.75),Y(6.42),X(-1.75)-X(1.75),Y(5.76)-Y(6.42),8);g.fill();g.fillStyle=L.col;g.beginPath();g.arc(X(1.36),Y(6.09),29,0,7);g.fill();g.fillStyle=hslL(L.col)>.55?'#14181d':'#ffffff';g.textAlign='center';g.textBaseline='middle';g.font='bold 40px Arial';g.fillText(L.n,X(1.36),Y(6.09)+2);
        g.fillStyle='#ffb43a';let fs=38;g.font=`700 ${fs}px "Barlow Condensed","Arial Narrow",Arial`;while(g.measureText(dest).width>w*.4&&fs>16){fs-=2;g.font=`700 ${fs}px "Barlow Condensed","Arial Narrow",Arial`}g.fillText(dest,X(-.42),Y(6.09)+2)}
      // feux : phares à LED (avant) ou feux rouges (arrière)
      for(const s of [-1,1]){const p=(a,b,c,d,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(X(s*a),Y(b));g.lineTo(X(s*c),Y(b-.06));g.lineTo(X(s*(c+.06)),Y(d));g.lineTo(X(s*(a+.05)),Y(d));g.closePath();g.fill()};
        p(2.45,2.47,1.5,2.24,em?(front?'#fff8e6':'#ff1a14'):(front?'#ffffff':'#c21812'));if(em){const cx=X(s*2),cy=Y(2.35),gr=g.createRadialGradient(cx,cy,4,cx,cy,70);gr.addColorStop(0,front?'rgba(255,240,205,.8)':'rgba(255,30,20,.7)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(cx-70,cy-70,140,140)}}})}
  const hslL=c=>{const o={h:0,s:0,l:0};new THREE.Color(c).getHSL(o);return o.l};
  /* ---------- soufflet : anneaux de caoutchouc, recouvre les deux bouts de caisse ---------- */
  const bellG=(()=>{const LB=M_GAP+1.1,NR=9,pos=[],idx=[],n=LOOP.length,cy=3.1;for(let k=0;k<=NR*2;k++){const x=-LB/2+LB*k/(NR*2),r=k%2?.9:.965;for(let i=0;i<=n;i++){const p=LOOP[i%n];pos.push(x,cy+(p[1]-cy)*r,p[0]*r)}}
    for(let k=0;k<NR*2;k++)for(let i=0;i<n;i++){const a=k*(n+1)+i,b=a+1,c=a+n+1,d=c+1;idx.push(a,b,c,b,d,c)}let g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g=g.toNonIndexed();g.computeVertexNormals();return g})();
  const bellM=std('#2b2f34',{roughness:.92,side:THREE.DoubleSide,emissive:SC('#0c0d0f')});
  /* ---------- matériaux des rames ---------- */
  const dirtT=HI?ctex(1024,256,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);speck(g,w,h,5000,.05,1.5,.7);const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(.55,'rgba(90,80,65,0)');gr.addColorStop(1,'rgba(70,62,50,.34)');g.fillStyle=gr;g.fillRect(0,0,w,h);
      g.strokeStyle='rgba(60,66,74,.35)';g.lineWidth=1.5;for(const x of [.028,.14,.23,.37,.45,.55,.63,.77,.86,.972]){g.beginPath();g.moveTo(x*w,0);g.lineTo(x*w,h);g.stroke()}for(let i=0;i<60;i++){g.fillStyle=`rgba(60,52,40,${Math.random()*.08})`;g.fillRect(Math.random()*w,h*.6,2+Math.random()*10,h*.4)}}):null;
  const shellM=HI?std(null,{vertexColors:true,map:dirtT,roughness:.34,metalness:.22,envMapIntensity:.5,emissive:SC('#0b0c0e')}):null;
  const innerM=HI?new THREE.MeshBasicMaterial({vertexColors:true}):null;
  const glassM=HI?new THREE.MeshStandardMaterial({color:SC('#9fb8c8'),roughness:.06,metalness:0,transparent:true,opacity:.2,depthWrite:false,envMapIntensity:1.1}):null;
  const doorM=HI?std(null,{vertexColors:true,roughness:.36,metalness:.18,envMapIntensity:.5}):null;
  const NOSE={};
  function noseMat(L){if(NOSE[L.id||L.col+L.n+L.city])return NOSE[L.id||L.col+L.n+L.city];const mk2=f=>std(null,{map:noseTex(L,false,f),emissiveMap:noseTex(L,true,f),emissive:SC('#ffffff'),emissiveIntensity:1.6,roughness:.24,metalness:.12,envMapIntensity:.7});
    // girouettes : aux deux sens de marche, la tête affiche le terminus vers lequel elle roule
    return NOSE[L.id||L.col+L.n+L.city]={f:mk2(true),r:mk2(false)}}
  const decalT={};function decal(L){const k=L.col+L.n+L.city;if(decalT[k])return decalT[k];const cn=(CITIES[L.city]||{}).name||'';const t=ctex(768,96,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle=L.col;g.beginPath();g.arc(48,48,34,0,7);g.fill();g.fillStyle=hslL(L.col)>.55?'#14181d':'#ffffff';g.font='bold 44px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(L.n,48,51);
      g.textAlign='left';g.fillStyle='#1b3a6b';g.font='italic 800 46px "Barlow Condensed","Arial Narrow",Arial';g.fillText('MÉTRO '+cn.toUpperCase(),100,50);g.fillStyle='#6b737b';g.font='600 26px "Barlow Condensed","Arial Narrow",Arial';g.textAlign='right';g.fillText('MP 33 · '+(1000+((String(L.n).charCodeAt(0)*37+L.city*113)%800)),w-8,52)});
    return decalT[k]=new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:SC('#ffffff'),emissiveMap:t,emissiveIntensity:.08})}
  const decalG=(()=>{const P=[];for(const s of [-1,1])for(const x of [-5.4,5.4]){const g=new THREE.PlaneGeometry(6.4,.8);const o=onSide(g,x,1.12,s,.012);P.push(o)}return mergeGeos(P)})();
  /* ---------- construction d'une rame ---------- */
  const oldBuild=buildMetroTrain,oldPlace=placeMetro;
  buildMetroTrain=function(m){oldBuild(m);const L=m.line;m.bell=[];for(let k=0;k<M_CARS-1;k++){const b=new THREE.Mesh(bellG,bellM);b.frustumCulled=false;m.g.add(lay1(b));m.bell.push(b)}
    if(!HI)return;const G=geoFor(L);m.hi=[];
    for(let k=0;k<M_CARS;k++){const c=m.cars[k],h=new THREE.Group(),add=(g,mt,ro)=>{const o=new THREE.Mesh(g,mt);if(ro)o.renderOrder=ro;h.add(o);return o};add(G.shell,shellM);add(G.inner,innerM);add(G.glass,glassM,4);add(decalG,decal(L));const D={};
      for(const s of [-1,1])for(const q of [-1,1]){const d=G.doors[s+','+q],o=add(d.a,doorM),gl=add(d.g,glassM,4);D[s+','+q]=[o,gl]}
      const e={g:h,D,lo:c.children.slice(),open:0};if(k===0)e.nose=add(noseR,noseMat(L).r);if(k===M_CARS-1)e.nose=add(noseG,noseMat(L).f);
      h.traverse(o=>{o.frustumCulled=false});lay1(h);c.add(h);m.hi.push(e)}};
  const _pA=new THREE.Vector3(),_pB=new THREE.Vector3();
  const ease=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  placeMetro=function(m){const od=m.cdir;oldPlace(m);const st=m.st,dir=st.dir;
    // soufflets : au milieu de l'intervalle, orientés selon la moyenne des deux voitures
    for(let k=0;k<m.bell.length;k++){const a=m.cars[k],b=m.cars[k+1],ra=a.rotation.y,rb2=b.rotation.y,o=m.bell[k];_pA.set(a.position.x+Math.cos(ra)*L2,a.position.y,a.position.z-Math.sin(ra)*L2);_pB.set(b.position.x-Math.cos(rb2)*L2,b.position.y,b.position.z+Math.sin(rb2)*L2);
      o.position.set((_pA.x+_pB.x)/2,(_pA.y+_pB.y)/2,(_pA.z+_pB.z)/2);o.rotation.y=Math.atan2(-(_pB.z-_pA.z),_pB.x-_pA.x)}
    if(!m.hi)return;const cp=camera.position;let near=false;
    // portes : s'ouvrent côté quai pendant l'arrêt
    let op=0;if(st.at&&st.dwellMax>0){const el=st.dwellMax-st.dwell;op=ease(.7,2.1,el)*ease(.5,1.9,st.dwell)}
    for(let k=0;k<m.hi.length;k++){const e=m.hi[k],c=m.cars[k],d=Math.hypot(c.position.x-cp.x,c.position.z-cp.z),hi=d<330;if(hi)near=true;if(e.on!==hi){e.on=hi;e.g.visible=hi;for(const o of e.lo)o.visible=!hi}if(!hi)continue;
      if(e.op!==op||e.sd!==st.side){e.op=op;e.sd=st.side;for(const s of [-1,1])for(const q of [-1,1]){const x=s===st.side?q*op*(DW-.12):0,z=s===st.side?s*op*.1:0;for(const o of e.D[s+','+q])o.position.set(x,0,z)}}}
    if(m.nd!==dir){m.nd=dir;const N=noseMat(m.line),f=m.hi[M_CARS-1].nose,r=m.hi[0].nose;f.material=dir>0?N.f:N.r;r.material=dir>0?N.r:N.f}m.near=near};
  /* ---------- poste de conduite (vue cabine, en zoomant fort) ---------- */
  const dashC=document.createElement('canvas');dashC.width=1024;dashC.height=256;const dashX=dashC.getContext('2d'),dashT=new THREE.CanvasTexture(dashC);dashT.encoding=THREE.sRGBEncoding;let dashK='';
  function drawDash(m){const v=Math.round(m.kmh||0),k=v+'|'+m.nextName+'|'+(m.st.at?1:0)+m.name;if(k===dashK)return;dashK=k;const g=dashX,w=1024,h=256;g.fillStyle='#0a0d11';g.fillRect(0,0,w,h);const box=(x,ww,c)=>{g.fillStyle=c||'#101820';rr2(g,x+8,10,ww-16,h-20,14);g.fill();g.strokeStyle='#26313c';g.lineWidth=3;rr2(g,x+8,10,ww-16,h-20,14);g.stroke()};
    box(0,340);box(340,344);box(684,340);g.textAlign='center';g.textBaseline='middle';g.lineWidth=16;g.strokeStyle='#1f2a35';g.beginPath();g.arc(512,150,92,Math.PI*.85,Math.PI*2.15);g.stroke();g.strokeStyle=v>75?'#ff8c42':'#4fe3ff';g.beginPath();g.arc(512,150,92,Math.PI*.85,Math.PI*(.85+1.3*Math.min(1,v/100)));g.stroke();g.fillStyle='#fff';g.font='bold 74px Arial';g.fillText(v,512,150);g.font='600 24px Arial';g.fillStyle='#8fa1b2';g.fillText('km/h',512,206);
    g.fillStyle=m.line.col;g.beginPath();g.arc(60,64,32,0,7);g.fill();g.fillStyle='#fff';g.font='bold 38px Arial';g.fillText(m.line.n,60,67);g.textAlign='left';g.font='600 26px "Barlow Condensed","Arial Narrow",Arial';g.fillStyle='#8fa1b2';g.fillText(m.st.at?'À quai':'Prochaine station',106,46);g.fillStyle='#ffb43a';let fs=40;g.font=`700 ${fs}px "Barlow Condensed","Arial Narrow",Arial`;const nm=(m.st.at?m.st.at.name:m.nextName)||'—';while(g.measureText(nm).width>216&&fs>20){fs-=2;g.font=`700 ${fs}px "Barlow Condensed","Arial Narrow",Arial`}g.fillText(nm,106,84);
    const L=m.line,n=L.st.length;g.strokeStyle=L.col;g.lineWidth=8;g.beginPath();g.moveTo(34,170);g.lineTo(306,170);g.stroke();for(let i=0;i<n;i++){g.fillStyle='#fff';g.beginPath();g.arc(34+272*i/(n-1),170,7,0,7);g.fill()}const f=(m.st.s-L.st[0].s)/Math.max(1,L.st[n-1].s-L.st[0].s);g.fillStyle='#7dff9a';g.beginPath();g.arc(34+272*Math.max(0,Math.min(1,f)),170,12,0,7);g.fill();
    g.textAlign='center';['PORTES','FREINS','TRACTION','SIGNAL'].forEach((t,i)=>{const x=770+(i%2)*160,y=72+(i>>1)*104,ok=i===0?!m.st.at:i===1?v>0:i===2?v>2:!m.st.at;g.fillStyle=ok?'#1d6b3c':'#7a4b12';rr2(g,x-66,y-32,132,64,10);g.fill();g.fillStyle='#fff';g.font='700 24px "Barlow Condensed","Arial Narrow",Arial';g.fillText(t,x,y+1)});dashT.needsUpdate=true}
  let cabV=null;function cabGroup(){if(cabV)return cabV;const a=mk(),dk='#48525d';addG(a,tr(rb(1.5,2.4,5.0,.35,2),L2+1.2,2.75,0),dk,(n,y)=>n>.5?.95:.7);const p=rb(1.15,.16,4.7,.07,2);p.rotateZ(.42);addG(a,tr(p,L2+1.12,3.9,0),'#323a43',n=>n>.3?1:.8);const vis=rb(1.3,.55,4.9,.2,2);addG(a,tr(vis,L2+.75,6.6,0),'#3a434d',()=>.75);
    for(const s of [-1,1]){const q=rb(.26,3.2,.4,.12,2);q.rotateZ(.36);q.rotateX(s*-.1);addG(a,tr(q,L2+1.05,5.2,s*2.42),'#414b56',()=>.8);addG(a,tr(rb(2.2,1.3,.5,.16,2),L2-.1,3.3,s*2.6),'#39414a',()=>.8);addG(a,tr(rb(.5,.9,.7,.12,2),L2+.55,4.45,s*2.35),'#2d343c',()=>.85)}
    for(const z of [-1.95,1.95]){addG(a,tr(new THREE.CylinderGeometry(.05,.07,.42,10),L2+.72,4.2,z),'#c9ced4',()=>.9);addG(a,tr(new THREE.SphereGeometry(.12,14,10),L2+.72,4.46,z),z<0?'#d81f1f':'#0f1317',()=>1)}
    for(let i=0;i<9;i++)addG(a,tr(new THREE.CylinderGeometry(.045,.045,.05,10),L2+.72,3.98,-1.45+i*.36),['#2dff7a','#ffb43a','#ff3b2e','#4fe3ff'][i%4],()=>1.3);
    const g=new THREE.Group(),d=new THREE.Mesh(toGeo(a),innerM),sc=new THREE.PlaneGeometry(3.1,.78);sc.rotateY(-Math.PI/2);sc.rotateZ(-.62);const s=new THREE.Mesh(sc,new THREE.MeshBasicMaterial({map:dashT}));s.position.set(L2+1.05,4.2,0);const bk=new THREE.Mesh(toGeo((()=>{const q=mk(),r=rb(.16,.94,3.3,.07,2);r.rotateZ(-.62);addG(q,tr(r,L2+1.14,4.18,0),'#1c2229',()=>1);return q})()),innerM);g.add(d,bk,s);g.traverse(o=>{o.frustumCulled=false});g.visible=false;return cabV=lay1(g)}
  if(HI)for(const m of METRO_TRAINS){const f=m.cdO=m.cdO||m.camDirect;m.camDirect=(dt,yo,po,zm)=>{const r=f(dt,yo,po,zm),cab=30*zm<9&&m.hi;if(!cab){if(cabV&&cabV.userData.m===m&&cabV.visible){cabV.visible=false;for(const e of m.hi||[])e.g.children[1].visible=true}return r}const G=cabGroup(),dir=m.st.dir,hk=dir>0?M_CARS-1:0,c=m.cars[hk],a=c.rotation.y,C=Math.cos(a)*dir,S2=Math.sin(a)*dir,q=L2-1.9;if(G.parent!==c)c.add(G);G.userData.m=m;G.visible=true;G.rotation.y=dir>0?0:Math.PI;m.hi.forEach((e,k)=>{e.g.children[1].visible=k!==hk});drawDash(m);r.x=c.position.x+C*q;r.z=c.position.z-S2*q;r.y=c.position.y+5.25;return r}}
  /* ---------- voyageurs à bord (visibles par les vitres) ---------- */
  const oldPeople=metroPeople;
  function pax(m){if(m.pax)return m.pax;const P=[];for(let k=0;k<M_CARS;k++)for(let i=0;i<9;i++){const d=DOORS[i%3],stand=i<5,p=mNewP(null,'on',stand?d+(Math.random()-.5)*4.6:(Math.random()<.5?-1:1)*(5.4+(Math.random()-.5)*2),(stand?(Math.random()-.5)*2.6:(Math.random()<.5?-1:1)*.35),0,0,1);p.k=k;p.a=Math.random()*6.283;P.push(p)}return m.pax=P}
  metroPeople=function(draw){oldPeople(draw);if(!UNDER||!HI)return;const cp=camera.position;for(const m of METRO_TRAINS){if(!m.g||!m.g.visible||!m.hi)continue;const n=Math.min(M_CARS*9,Math.max(5,Math.round(m.onboard/9)));const P=pax(m);
      for(let i=0;i<n;i++){const p=P[(i*7)%P.length],c=m.cars[p.k];if(!c||Math.abs(c.position.x-cp.x)>130||Math.abs(c.position.z-cp.z)>130)continue;const r=c.rotation.y,cs2=Math.cos(r),sn=Math.sin(r),x=c.position.x+cs2*p.lx+sn*p.lz,z=c.position.z-sn*p.lx+cs2*p.lz;draw(p,x,c.position.y+1.02,z,p.a-r,0,null)}}};
  function reset(){for(const m of METRO_TRAINS){if(m.g){m.g.parent&&m.g.parent.remove(m.g);for(const c of m.cars){const i=pickCars.indexOf(c.children[0]);if(i>=0)pickCars.splice(i,1)}m.g=null;m.cars=[];m.cdir=0;m.nd=0;m.hi=null;m.bell=null}}for(const k in GEO)delete GEO[k]}
  return{HI,reset,geoFor,GEO,zAt,LOOP,noseTex,ease,orig:{b:oldBuild,p:oldPlace,q:oldPeople}}})();
