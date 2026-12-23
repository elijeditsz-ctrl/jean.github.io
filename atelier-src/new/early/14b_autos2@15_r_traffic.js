/* =====================================================================
   VÉHICULES 3.4 — plus de modèles dans la rue : berline chic, break, petite rétro, citadine électrique,
   SUV coupé, 4×4 carré, monospace, fourgon ; bus, camion et moto redessinés.
   VEHG : fabrique commune (de loin : une seule pièce légère ; de près : voir 93i_vehicules).
   ===================================================================== */
let XCARN=null;
Object.assign(XAUTO.TRAF,{
  sedan1:{L:9.3,W:3.9,sill:.46,ovh:.2,tyre:.7,tyreW:.6,rimK:.7,ax:[3.05,-2.75],flF:.02,flR:.03,sh:.58,nT:4,nB:4.8,tipF:.26,tipR:.2,
    top:[[-4.65,1.6],[-4.2,1.78],[-2,1.8],[0,1.78],[1.9,1.76],[3.3,1.66],[4.3,1.5],[4.65,1.38]],wid:[[-4.65,.86],[-3.8,.97],[0,1],[3.4,.97],[4.65,.84]],
    roof:[[-4.15,1.62],[-3.1,2.3],[-2.1,2.58],[.2,2.64],[.9,2.46],[2.05,1.74]],rw:[[-4.1,.78],[0,.84],[2,.8]],nG:5,tb:.14,rf0:.4,rf1:-2.3,bp:[-.7],seams:[1.95,-.7,-2.5],hdl:[.5,-1.6],int:[1.6,.1],rear:-1.75,seatZ:.85,exh:2,exZ:1.1,
    grille:'chrome',gw:.95,gh:.52,gy:1.02,lights:'led',hw2:.78,hl:[1.24,.17],tl:[1.42,.18],tbar:1,rimS:'m6',lip:0},
  sedan2:{L:9.0,W:3.8,sill:.5,ovh:.2,tyre:.68,tyreW:.56,rimK:.66,ax:[2.85,-2.75],flF:.02,flR:.02,sh:.6,nT:4,nB:4.6,tipF:.25,tipR:.12,
    top:[[-4.5,1.74],[-4.1,1.8],[0,1.78],[1.9,1.76],[3.1,1.66],[4.1,1.5],[4.5,1.38]],wid:[[-4.5,.93],[-3.7,.98],[0,1],[3.2,.97],[4.5,.85]],
    roof:[[-4.35,1.8],[-4.1,2.5],[-3.6,2.68],[.5,2.74],[1.05,2.52],[2.05,1.74]],rw:[[-4.3,.84],[0,.86],[2,.8]],nG:5.4,tb:.12,rf0:.55,rf1:-3.6,bp:[-.7,-2.75],seams:[1.95,-.7,-2.6],hdl:[.5,-1.6],int:[1.6,.1],rear:-1.75,seatZ:.85,exh:1,
    grille:'mesh',gw:.95,gh:.32,lights:'led',hw2:.7,hl:[1.24,.19],tl:[1.55,.34],rails:1,rimS:'d10'},
  hatch1:{L:6.9,W:3.6,sill:.5,ovh:.12,tyre:.64,tyreW:.55,rimK:.66,ax:[2.35,-2.3],flF:.05,flR:.05,sh:.6,nT:3.6,nB:4.6,tipF:.22,tipR:.14,
    top:[[-3.45,1.66],[-3.2,1.8],[0,1.8],[1.5,1.79],[2.5,1.72],[3.2,1.6],[3.45,1.5]],wid:[[-3.45,.9],[-2.9,.97],[0,1],[2.7,.96],[3.45,.86]],
    roof:[[-3.3,1.8],[-3.0,2.52],[-2.55,2.72],[.6,2.76],[1.1,2.56],[1.75,1.78]],rw:[[-3.2,.84],[0,.87],[1.7,.82]],nG:6,tb:.1,rf0:.6,rf1:-2.5,bp:[-.6],seams:[1.65,-1.05],hdl:[-.5],int:[1.35,.05],rear:-1.55,seatZ:.8,exh:2,exZ:.35,
    grille:'chrome',gw:.72,gh:.36,gy:1.02,lights:'round',hz:1.18,hl:[1.36,.26],tl:[1.42,.3],roofCol:1,vcR:'#f4f4f0',rimS:'y5',stripe:0},
  hatch2:{L:7.3,W:3.7,sill:.52,ovh:.14,tyre:.68,tyreW:.55,rimK:.72,ax:[2.55,-2.5],flF:.03,flR:.03,sh:.6,nT:4,nB:5,tipF:.24,tipR:.12,
    top:[[-3.65,1.8],[-3.4,1.86],[0,1.82],[1.6,1.8],[2.7,1.72],[3.4,1.58],[3.65,1.46]],wid:[[-3.65,.94],[-3.1,.98],[0,1],[2.8,.96],[3.65,.86]],
    roof:[[-3.5,1.86],[-3.3,2.6],[-2.9,2.78],[.5,2.86],[1.1,2.62],[2.1,1.78]],rw:[[-3.4,.84],[0,.87],[2,.8]],nG:6,tb:.13,rf0:.5,rf1:-2.8,bp:[-.65],seams:[1.85,-.65,-2.3],hdl:[.5,-1.5],int:[1.5,.05],rear:-1.6,seatZ:.82,exh:0,
    grille:'none',lights:'bar',hl:[1.38,.16],tl:[1.66,.18],tbar:1,rimS:'aero',roofCol:1,vcR:'#15161a'},
  suv1:{L:9.2,W:4.0,sill:.72,ovh:.28,tyre:.82,tyreW:.7,rimK:.7,ax:[2.95,-2.8],flF:.04,flR:.05,sh:.6,nT:4.4,nB:5,tipF:.26,tipR:.16,
    top:[[-4.6,2.05],[-4.2,2.2],[0,2.18],[1.9,2.16],[3.1,2.08],[4.2,1.92],[4.6,1.78]],wid:[[-4.6,.92],[-3.8,.98],[0,1],[3.4,.97],[4.6,.86]],
    roof:[[-4.35,2.2],[-3.6,2.74],[-2.5,3.02],[.4,3.08],[1.0,2.86],[2.2,2.14]],rw:[[-4.2,.8],[0,.86],[2.2,.82]],nG:5.4,tb:.14,rf0:.55,rf1:-2.7,bp:[-.7],seams:[2.0,-.7,-2.6],hdl:[.5,-1.7],int:[1.7,.1],rear:-1.8,intY:.5,seatZ:.88,exh:2,exZ:1.2,
    grille:'mesh',gw:1.15,gh:.44,gy:1.25,lights:'led',hw2:.85,hl:[1.66,.16],tl:[1.88,.18],tbar:1,rimS:'turb'},
  suv2:{L:8.7,W:4.05,sill:.95,ovh:.35,tyre:.92,tyreW:.75,rimK:.56,ax:[2.75,-2.75],flF:.05,flR:.05,sh:.66,nT:8,nB:7,tipF:.12,tipR:.08,
    top:[[-4.35,2.36],[-4.1,2.42],[0,2.42],[2.0,2.4],[3.2,2.34],[4.35,2.24]],wid:[[-4.35,.95],[-4,.97],[0,.97],[3.8,.96],[4.35,.92]],
    roof:[[-4.25,2.42],[-4.18,3.5],[-3.95,3.62],[1.1,3.62],[1.35,3.5],[1.85,2.4]],rw:[[-4.2,.92],[0,.92],[1.8,.88]],nG:10,tb:.05,rf0:1.1,rf1:-3.95,bp:[-.55,-2.5],seams:[1.8,-.55,-2.45],hdl:[.6,-1.4],int:[1.5,.1],rear:-1.7,intY:.85,seatZ:.88,exh:1,
    grille:'tall',gw:1.05,gh:.56,gy:1.8,lights:'round',hz:1.42,hl:[1.9,.3],tl:[1.8,.4],spare:1,sideStep:1,rails:1,rimS:'beadlock'},
  van1:{L:9.2,W:4.05,sill:.6,ovh:.2,tyre:.76,tyreW:.62,rimK:.64,ax:[3.05,-2.85],flF:.02,flR:.02,sh:.6,nT:5,nB:5,tipF:.24,tipR:.1,
    top:[[-4.6,2.02],[-4.3,2.1],[0,2.1],[2.3,2.06],[3.3,1.84],[4.6,1.52]],wid:[[-4.6,.95],[-4.2,.98],[0,1],[3.6,.97],[4.6,.86]],
    roof:[[-4.45,2.1],[-4.3,3.2],[-3.9,3.36],[1.5,3.38],[2.1,3.1],[3.2,1.94]],rw:[[-4.4,.88],[0,.9],[3.1,.82]],nG:7,tb:.08,rf0:1.5,rf1:-3.9,bp:[-.2,-2.5],seams:[2.5,-.2,-2.4],hdl:[1.0,-.6],int:[2.4,.8],rear:-1.4,intY:.55,seatZ:.9,exh:1,
    grille:'mesh',gw:1.05,gh:.36,lights:'led',hw2:.8,hl:[1.52,.2],tl:[2.0,.6],rimS:'d10'},
  van2:{L:9.8,W:4.1,sill:.66,ovh:.2,tyre:.78,tyreW:.6,rimK:.56,ax:[3.25,-3.0],flF:.02,flR:.02,sh:.6,nT:7,nB:5,tipF:.18,tipR:.05,
    top:[[-4.9,2.36],[-4.75,2.42],[0,2.44],[2.7,2.4],[3.6,2.2],[4.9,1.86]],wid:[[-4.9,.98],[-4.6,.99],[0,1],[3.9,.97],[4.9,.87]],
    roof:[[-4.85,2.42],[-4.8,4.3],[-4.55,4.46],[1.9,4.46],[2.5,4.1],[3.5,2.3]],rw:[[-4.8,.94],[0,.94],[3.4,.86]],nG:10,tb:.04,rf0:1.9,rf1:-4.6,cargo:[.95,-4.85],bp:[.95],seams:[2.7,.95],hdl:[1.5],int:[2.5,1.1],intY:.75,seatZ:.95,exh:0,
    grille:'mesh',gw:1.05,gh:.42,gy:1.42,lights:'led',hw2:.72,hl:[1.9,.26],tl:[2.5,.7],rimS:'classic'}});
/* modèles d'origine : capot un peu plus haut, lunette qui se termine sous la malle */
{const T0=XAUTO.TRAF;T0.sedan.top=[[-4.3,1.6],[-3.9,1.76],[0,1.77],[1.9,1.75],[3.0,1.65],[3.95,1.5],[4.3,1.38]];T0.sedan.roof[0][1]=1.62;T0.hatch.top=[[-3.75,1.74],[-3.5,1.8],[0,1.79],[1.6,1.76],[2.6,1.66],[3.4,1.52],[3.75,1.4]];T0.suv.top=[[-4.4,2.12],[-4.0,2.22],[0,2.24],[1.9,2.22],[3,2.14],[4.05,1.98],[4.4,1.86]]}
/* occupants et montants des modèles d'origine (visibles de près) */
for(const[k,o]of Object.entries({sedan:{bp:[-.65],seams:[1.9,-.65,-2.4],hdl:[.5,-1.5],int:[1.55,.1],rear:-1.65,seatZ:.82,exh:1,rimS:'y5'},hatch:{bp:[-.6],seams:[1.8,-.6,-2.2],hdl:[.5,-1.4],int:[1.5,.1],rear:-1.6,seatZ:.82,exh:1,rimS:'d10'},suv:{bp:[-.6,-2.5],seams:[2.1,-.6,-2.5],hdl:[.6,-1.6],int:[1.75,.2],rear:-1.6,intY:.55,seatZ:.86,exh:2,exZ:1.1,rimS:'m6'},van:{bp:[.9],seams:[2.6,.9],hdl:[1.4],int:[2.5,1.1],intY:.75,seatZ:.92,cargo:[.9,-4.7],rimS:'classic'},sport:{bp:[],seams:[1.8,-1.0],hdl:[-.6],int:[1.45,-.15],seatZ:.82,exh:4,exZ:.7,exY:.5,diff:1,lip:1,wing:'duck',tbar:1,rimS:'turb'},pickup:{bp:[],seams:[2.0,-.9],hdl:[-.1],int:[1.55,.15],intY:.7,seatZ:.9,exh:1,rimS:'beadlock'}}))for(const q in o)if(XAUTO.TRAF[k][q]===undefined)XAUTO.TRAF[k][q]=o[q];
/* variantes : la même proportion partout, choisie une fois pour toutes par véhicule */
const VARI={sedan:['sedan','sedan1','sedan2','sedan'],hatch:['hatch','hatch1','hatch2','hatch2'],suv:['suv','suv1','suv2','suv1'],van:['van','van1','van2','van2']};
const VKV=v=>v.type==='bus'?'bus'+(v.ci||0):VARI[v.type]?VARI[v.type][(Math.random()*4)|0]:v.type;
/* ---------- fabrique : pièces nommées par matière ---------- */
const VEHG=(()=>{const T=THREE,PI=Math.PI;
  // matière : [couleur, métal, rugosité, lumière (1 phare 2 jour 3 feu arrière 4/5 clignotants 6 plafonnier 7 gyrophare 8 enseigne), peinture]
  const MT={paint:['#ffffff',.34,.27,0,1],roofc:['#141518',.3,.3,0,0],stripe:['#f2f2f2',.2,.35,0,0],dark:['#121316',.05,.6,0,0],seam:['#060607',0,.9,0,0],well:['#070708',0,1,0,0],chrome:['#d9dee3',1,.14,0,0],mirror:['#cdd6df',1,.05,0,0],tyre:['#141517',0,.9,0,0],tyreW:['#141517',0,.9,0,0],white:['#efefe9',0,.6,0,0],rim:['#b4bac1',.92,.26,0,0],rimIn:['#7f858c',.8,.42,0,0],hub:['#202226',.5,.4,0,0],disc:['#8d9096',.9,.45,0,0],cal:['#b8232a',.1,.4,0,0],lamp:['#aab4bf',.9,.1,0,0],phare:['#0d1116',.55,.06,0,0],recul:['#e8eaec',.2,.2,0,0],head:['#fff6e4',0,.3,1,0],drl:['#eaf5ff',0,.3,2,0],tail:['#a30d16',.1,.25,3,0],clG:['#c96a10',.1,.3,4,0],clD:['#c96a10',.1,.3,5,0],carbon:['#15161b',.3,.35,0,0],grille:['#0c0d10',.35,.55,0,0],int:['#1d1f24',0,.75,0,0],seat:['#2c2a2c',0,.7,0,0],plaf:['#f4f1e6',0,.5,6,0],gyroB:['#1f5fff',.1,.25,7,0],gyroR:['#ff2030',.1,.25,7,0],ens:['#fff4c8',0,.4,8,0],gris:['#8d9399',.4,.45,0,0],inox:['#c4c9cf',.85,.3,0,0],jaune:['#f2c230',0,.45,0,0],blanc:['#f4f4f2',.12,.35,0,0],tole:['#e9ebec',.25,.42,0,0],alu:['#aeb4ba',.8,.38,0,0]};
  const lin=h=>{const c=SC(h);return[c.r,c.g,c.b]};
  /* regroupe : opaque (couleurs + matière par sommet), vitres, enseignes */
  function pack(P){const O=[],G=[],S=[];let no=0,ng=0,ns=0;for(const[g0,m,c,x]of P){const g=g0.index?g0.toNonIndexed():g0;if(!g.attributes.normal)g.computeVertexNormals();const n=g.attributes.position.count;if(m==='glass'){G.push([g,c]);ng+=n}else if(m==='sign'){S.push([g,x]);ns+=n}else{O.push([g,m,c]);no+=n}}
    const mk=(L,n,f)=>{if(!n)return null;const p=new Float32Array(n*3),N=new Int8Array(n*3),C=new Uint8Array(n*3),A=new Uint8Array(n*4);let o=0;for(const[g,m,c]of L){const q=g.attributes.position,r=g.attributes.normal,k=q.count;const R=f(m,c);for(let i=0;i<k;i++){const e=o+i;p[e*3]=q.getX(i);p[e*3+1]=q.getY(i);p[e*3+2]=q.getZ(i);N[e*3]=r.getX(i)*127;N[e*3+1]=r.getY(i)*127;N[e*3+2]=r.getZ(i)*127;C.set(R[0],e*3);A.set(R[1],e*4)}o+=k}const B=new T.BufferGeometry();B.setAttribute('position',new T.BufferAttribute(p,3));B.setAttribute('normal',new T.BufferAttribute(N,3,true));B.setAttribute('color',new T.BufferAttribute(C,3,true));B.setAttribute('aS',new T.BufferAttribute(A,4,true));B.computeBoundingSphere();return B};
    const by=v=>Math.max(0,Math.min(255,Math.round(v*255))),sq=v=>by(Math.sqrt(v));
    // couleur gardée en racine carrée (précision dans les noirs)
    const body=mk(O,no,(m,c)=>{const M=MT[m]||MT.dark,L=lin(c||M[0]);return[L.map(sq),[by(M[1]),by(M[2]),M[3]*25,M[4]*255]]});
    const glass=mk(G,ng,(o,c)=>{const L=lin((o&&o.c)||'#0f1a22');return[L.map(sq),[by((o&&o.o)==null?.5:o.o),0,0,0]]});
    let signs=null;if(ns){const p=new Float32Array(ns*3),N=new Float32Array(ns*3),U=new Float32Array(ns*2),K=new Float32Array(ns*2);let o=0;for(const[g,x]of S){const k=g.attributes.position.count;p.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);U.set(g.attributes.uv.array,o*2);for(let i=0;i<k;i++){K[(o+i)*2]=x[0];K[(o+i)*2+1]=x[1]||0}o+=k}signs=new T.BufferGeometry();signs.setAttribute('position',new T.BufferAttribute(p,3));signs.setAttribute('normal',new T.BufferAttribute(N,3));signs.setAttribute('uv',new T.BufferAttribute(U,2));signs.setAttribute('aG',new T.BufferAttribute(K,2));signs.computeBoundingSphere()}
    return{body,glass,signs}}
  /* ---------- outils ---------- */
  const box=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
  // pavé aux arêtes et aux coins arrondis, dimensions exactes
  const rb=(w,h,d,r,x,y,z,sg)=>{r=Math.max(.004,Math.min(r,w*.49,h*.49,d*.49));const a=w/2-r,b=h/2-r,c=Math.min(r*.8,a*.95,b*.95),s=new T.Shape();s.moveTo(-a+c,-b);s.lineTo(a-c,-b);s.quadraticCurveTo(a,-b,a,-b+c);s.lineTo(a,b-c);s.quadraticCurveTo(a,b,a-c,b);s.lineTo(-a+c,b);s.quadraticCurveTo(-a,b,-a,b-c);s.lineTo(-a,-b+c);s.quadraticCurveTo(-a,-b,-a+c,-b);const g=new T.ExtrudeGeometry(s,{depth:Math.max(.001,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:sg||2,curveSegments:sg||2});return g.translate(x,y,z-Math.max(.001,d-2*r)/2)};
  const cy=(r0,r1,h,x,y,z,ax,n)=>{const g=new T.CylinderGeometry(r0,r1,h,n||14);if(ax==='x')g.rotateZ(PI/2);else if(ax==='z')g.rotateX(PI/2);return g.translate(x,y,z)};
  // panneau vertical : face vers ±z ou ±x
  const quad=(w,h,x,y,z,ry)=>new T.PlaneGeometry(w,h).rotateY(ry||0).translate(x,y,z);
  // flanc découpé (passages de roue ronds), épaisseur en z
  function flanc(L,y0,y1,W,ax,R,yc,r,seg){const s=new T.Shape(),x0=-L/2,x1=L/2;s.moveTo(x0+r,y0);const A=ax.slice().sort((a,b)=>a-b);for(const a of A){const d=Math.max(0,yc-y0),f=Math.asin(Math.min(.98,Math.max(-.98,-d/R)));s.lineTo(a-R*Math.cos(f),y0);s.absarc(a,yc,R,PI-f,f,true);s.lineTo(a+R*Math.cos(f),y0)}s.lineTo(x1-r,y0);s.quadraticCurveTo(x1,y0,x1,y0+r);s.lineTo(x1,y1);s.lineTo(x0,y1);s.lineTo(x0,y0+r);s.quadraticCurveTo(x0,y0,x0+r,y0);const g=new T.ExtrudeGeometry(s,{depth:W-.16,bevelEnabled:true,bevelThickness:.08,bevelSize:.06,bevelSegments:seg?2:1,curveSegments:seg||6});g.translate(0,0,-(W-.16)/2);return g}
  // toit : section arrondie, extrudée le long de la caisse
  function toit(L,W,y0,y1,r,seg){const s=new T.Shape(),w=W/2;s.moveTo(-w,y0);s.lineTo(w,y0);s.lineTo(w,y1-r);s.quadraticCurveTo(w,y1,w-r,y1);s.lineTo(-w+r,y1);s.quadraticCurveTo(-w,y1,-w,y1-r);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:L-.3,bevelEnabled:true,bevelThickness:.15,bevelSize:.12,bevelSegments:seg?3:1,curveSegments:seg||4});g.translate(0,0,-(L-.3)/2);g.rotateY(PI/2);return g}
  /* =============== autobus urbain : q 2 = de près (intérieur, sièges, barres), 0 = de loin =============== */
  function bus(q,o){o=o||{};const P=[],PLC=[],L=22.4,W=4.7,A=[7.0,-6.2],R=.92,y1=2.35,yT=5.0,H=5.72,hi=q>1,add=(g,m,c,x)=>P.push([g,m,c,x]),Z=W/2;
    add(flanc(L,.52,y1,W,A,R*1.24,.92,.3,hi?12:5),'paint');add(toit(L,W,yT,H,.55,hi?8:3),'blanc');add(box(L-.5,.22,W-.1,0,y1+.02,0),'dark');
    for(const a of A)add(new T.CylinderGeometry(R*1.2,R*1.2,W-.3,hi?18:8,1,true,-PI/2,PI).rotateX(PI/2).rotateZ(0).translate(a,.92,0),'well');
    // montants entre les vitres, côté rue et côté trottoir (portes)
    const D=hi||q?[[9.15,1.9],[.6,2.7],[-8.3,2.0]]:[[9.15,1.9],[.6,2.7]],pil=[];for(let x=-L/2+.12;x<=L/2-.2;x+=2.72)pil.push(x);
    for(const s of[-1,1])for(const x of pil){if(s>0&&D.some(d=>Math.abs(x-d[0])<d[1]/2+.1))continue;add(box(.2,yT-y1+.1,.16,x,(y1+yT)/2,s*(Z-.1)),'dark')}
    if(hi){for(const s of[-1,1])add(box(L-.4,yT-y1,.05,0,(y1+yT)/2,s*(Z-.13)),'glass',{o:.34,c:'#14232c'})}else for(const s of[-1,1])add(box(L-.3,yT-y1,.06,0,(y1+yT)/2,s*(Z-.12)),'dark','#1a2831');
    // portes vitrées à deux battants
    for(const[x,w]of D){if(hi){add(box(w+.1,yT-.62,.02,x,(yT+.62)/2,Z+.055),'glass',{o:.30,c:'#16262f'});for(const e of[-w/2,0,w/2])add(box(.12,yT-.6,.12,x+e,(yT+.6)/2,Z+.04),'dark');add(box(w,.14,.12,x,.68,Z+.04),'dark');add(box(w,.14,.12,x,yT-.06,Z+.04),'dark');for(const e of[-.28,.28])add(cy(.035,.035,1.5,x+e,2.6,Z+.13,'y',6),'jaune')}else add(box(w,yT-.6,.1,x,(yT+.6)/2,Z+.02),'dark','#1a2831')}
    // face avant : grand pare-brise, girouette, phares ; arrière : lunette, moteur
    add(rb(.34,yT-y1+.5,W-.5,.12,L/2-.02,(y1+yT)/2-.1,0),hi?'glass':'dark',hi?{o:.36,c:'#12202a'}:'#1a2831');add(rb(.4,.62,W-.35,.14,L/2+.02,yT+.22,0),'dark');add(quad(3.5,.44,L/2+.235,yT+.22,0,PI/2),'sign',null,[0,0]);
    add(rb(.46,1.75,W-.16,.18,L/2-.06,1.42,0),'paint');add(rb(.2,.62,W-.5,.09,L/2+.12,2.02,0),'dark');add(rb(.24,.26,W-.7,.1,L/2+.12,.68,0),'dark');add(cy(.2,.2,.04,L/2+.235,2.02,0,'x',18),'chrome');
    for(const s of[-1,1]){add(rb(.14,.42,1.15,.07,L/2+.14,1.3,s*(Z-.74)),'phare');for(const e of[-.3,.05])add(cy(.14,.14,.05,L/2+.22,1.3,s*(Z-.74+e),'x',hi?16:7),'head');add(box(.04,.05,1.05,L/2+.215,1.47,s*(Z-.74)),'drl');add(box(.05,.3,.14,L/2+.21,1.3,s*(Z-.27)),s<0?'clG':'clD');
      add(rb(.18,.95,.34,.06,-L/2-.06,2.3,s*(Z-.3)),'tail');add(box(.12,.26,.3,-L/2-.1,1.62,s*(Z-.3)),s<0?'clG':'clD');add(quad(1.05,.24,s>0?L/2+.30:-L/2-.10,.98,0,s*PI/2),'sign',null,[1,0]);
      if(hi){add(XAUTO.tube([[L/2-.1,yT+.25,s*(Z-.2)],[L/2+.65,yT+.15,s*(Z+.08)],[L/2+.7,yT-.35,s*(Z+.1)]],.05,10,6),'dark');add(rb(.16,.95,.44,.07,L/2+.68,yT-.95,s*(Z+.08)),'dark');add(quad(.36,.8,L/2+.595,yT-.95,s*(Z+.08),-PI/2),'mirror')}}
    add(rb(.2,1.35,W-1.1,.1,-L/2+.02,(y1+yT)/2+.2,0),hi?'glass':'dark',hi?{o:.55,c:'#0f1a22'}:'#1a2831');add(rb(.16,.9,W-1.3,.06,-L/2-.08,1.25,0),'grille');add(quad(1.9,.4,-L/2-.17,yT+.2,0,-PI/2),'sign',null,[0,0]);
    // toit : climatisation, batteries
    add(rb(4.4,.55,2.9,.18,4.2,H+.2,0),'tole');add(rb(7.4,.46,3.1,.18,-4.2,H+.16,0),'tole');if(hi)for(let i=0;i<9;i++)add(box(.08,.06,2.3,2.6+i*.36,H+.49,0),'gris');
    // livrée : bande de couleur, publicité, logo
    for(const s of[-1,1]){add(box(L-.6,.16,.03,0,y1-.12,s*(Z+.015)),'blanc');add(quad(5.2,1.3,s>0?-3.6:-2.2,1.42,s*(Z+.035),s>0?0:PI),'sign',null,[2,0]);if(hi)add(quad(3.0,.38,s>0?5.0:2.6,yT+.32,s*(Z+.03),s>0?0:PI),'sign',null,[0,0])}
    if(hi){// intérieur : plancher, sièges, barres jaunes, poste du chauffeur, plafonniers
      add(box(L-.5,.08,W-.3,0,.98,0),'int','#4a4f57');add(box(L-.6,.06,W-.4,0,yT+.02,0),'blanc');for(const s of[-1,1])add(box(L-2.6,.05,.3,-.6,yT-.02,s*1.0),'plaf');
      const st='#2a5fa8';for(let i=0;i<7;i++)for(const s of[-1,1]){const x=-9.2+i*2.35;if(s>0&&D.some(d=>Math.abs(x-d[0])<d[1]/2+.95))continue;for(const e of[0,1]){const z=s*(e?Z-.66:Z-1.5);PLC.push([x+.06,1.84,z]);add(rb(.62,.14,.68,.06,x,1.75,z),'seat',st);add(rb(.14,.98,.66,.06,x-.32,2.28,z),'seat',st);add(box(.1,.72,.1,x,1.38,z),'gris')}add(cy(.03,.03,.5,x-.32,2.95,s*(Z-1.5),'z',6),'jaune')}
      for(const x of[-7.6,-3.1,-1.2,2.2,5.6])for(const s of[-1,1])add(cy(.045,.045,yT-1.02,x,(yT+1)/2,s*.42,'y',7),'jaune');for(const s of[-1,1])add(cy(.04,.04,15,-1.2,yT-.42,s*.42,'x',6),'jaune');
      add(rb(.5,.75,2.2,.1,L/2-1.1,2.2,-Z+1.4),'int');add(new T.TorusGeometry(.4,.05,7,20).rotateY(PI/2).rotateZ(-.7).translate(L/2-1.65,2.65,-Z+1.4),'dark');add(rb(.7,.18,.8,.08,L/2-2.7,1.85,-Z+1.4),'seat');add(rb(.18,1.3,.78,.08,L/2-3.1,2.5,-Z+1.4),'seat');add(box(.08,2.3,1.9,L/2-3.5,2.2,-Z+1.15),'glass',{o:.2,c:'#cfe4ee'});add(rb(.3,.55,.36,.05,L/2-2.0,2.4,-.2),'jaune')}
    return{P,ax:A,R,W,track:Z-.42,tw:.62,driver:[L/2-2.6,1.95,-Z+1.4],places:PLC,L}}
  /* =============== camion : tracteur et semi-remorque =============== */
  function truck(q,o){const P=[],hi=q>1,add=(g,m,c,x)=>P.push([g,m,c,x]),W=4.5,Z=W/2,X=8.35,R=.86;
    // cabine : profil galbé
    const s=new T.Shape();s.moveTo(X-4.1,.75);s.lineTo(X-.1,.75);s.quadraticCurveTo(X+.06,1.6,X,2.5);s.lineTo(X-.32,4.7);s.quadraticCurveTo(X-.6,5.7,X-1.5,6.05);s.lineTo(X-3.6,6.15);s.quadraticCurveTo(X-4.1,6.1,X-4.1,5.7);s.closePath();const cab=new T.ExtrudeGeometry(s,{depth:W-.5,bevelEnabled:true,bevelThickness:.25,bevelSize:.12,bevelSegments:hi?4:1,curveSegments:hi?10:4});cab.translate(0,0,-(W-.5)/2);add(cab,'paint');
    const ws=new T.Shape();ws.moveTo(-1.95,0);ws.lineTo(1.95,0);ws.lineTo(1.82,1.62);ws.quadraticCurveTo(0,1.78,-1.82,1.62);ws.closePath();const wg=new T.ShapeGeometry(ws,8).rotateY(PI/2).rotateZ(.145).translate(X+.135,2.98,0);add(wg,'phare');
    for(const e of[-1,1]){const w=new T.Shape();w.moveTo(X-2.6,2.9);w.lineTo(X-.38,2.9);w.lineTo(X-.62,4.45);w.lineTo(X-2.6,4.45);w.closePath();const g=new T.ShapeGeometry(w);if(e<0){const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setZ(i,-1)}g.translate(0,0,e*(Z+.012));add(g,'phare');
      add(rb(.2,.36,.85,.06,X+.02,1.55,e*(Z-.75)),'lamp');add(cy(.12,.12,.06,X+.13,1.55,e*(Z-.62),'x',hi?14:7),'head');add(cy(.12,.12,.06,X+.13,1.55,e*(Z-.95),'x',hi?14:7),'head');add(box(.05,.05,.8,X+.13,1.77,e*(Z-.75)),'drl');add(box(.1,.2,.18,X+.05,1.55,e*(Z-.2)),e<0?'clG':'clD');
      if(hi){add(XAUTO.tube([[X-.5,4.9,e*(Z-.05)],[X+.2,4.95,e*(Z+.3)],[X+.2,4.3,e*(Z+.34)]],.05,8,6),'dark');add(rb(.18,1.15,.46,.06,X+.18,3.9,e*(Z+.32)),'dark');add(quad(.36,.95,X+.08,3.9,e*(Z+.32),-PI/2),'mirror');for(let i=0;i<3;i++)add(rb(.7,.1,.4,.03,X-2.4,.75+i*.55,e*(Z+.06)),'inox');add(box(.03,2.9,.03,X-2.75,2.5,e*(Z+.01)),'seam');add(rb(.4,.08,.08,.03,X-2.4,2.6,e*(Z+.05)),'chrome');add(cy(.36,.36,3.3,X-4.6,3.4,e*1.7,'y',12),'chrome');add(cy(.5,.5,1.9,2.6,1.15,e*1.72,'x',16),'inox')}}
    add(rb(.24,1.2,3.1,.08,X+.04,2.12,0),'grille');if(hi)for(let i=0;i<4;i++)add(rb(.08,.08,3.0,.03,X+.17,1.72+i*.27,0),'chrome');add(rb(.4,.55,W-.1,.12,X-.02,.95,0),'dark');add(quad(1.05,.24,X+.2,.92,0,PI/2),'sign',null,[1,0]);add(rb(1.2,.35,3.6,.12,X-1.1,6.1,0),'paint');for(let i=-2;i<=2;i++)add(box(.08,.08,.22,X-.6,6.12,i*.72),'clG','#ffb04a');add(quad(2.4,.5,X-.18,5.35,0,PI/2).rotateZ(0),'sign',null,[2,0]);
    // châssis et remorque
    add(box(15.2,.42,1.7,-.4,1.05,0),'dark');const bx=-1.95,bl=12.2;add(rb(bl,4.6,W,.1,bx,3.85,0),'blanc');for(const e of[-1,1]){add(quad(9.2,3.1,bx,4.0,e*(Z+.02),e>0?0:PI),'sign',null,[2,0]);add(box(bl-.1,.1,.06,bx,1.62,e*(Z+.01)),'alu');add(box(bl-.1,.1,.06,bx,6.1,e*(Z+.01)),'alu');add(rb(5.4,.75,.1,.04,.55,1.12,e*(Z-.1)),'tole');for(let i=0;i<5;i++)add(box(.24,.08,.04,bx-5+i*2.5,1.62,e*(Z+.05)),'clG','#ff9a2a');
      add(rb(.14,.36,.9,.05,-8.2,1.28,e*(Z-.6)),'tail');add(box(.1,.2,.22,-8.2,1.28,e*(Z-.16)),e<0?'clG':'clD')}
    add(box(.12,4.4,.05,-8.08,3.85,0),'seam');if(hi)for(const e of[-1.4,-.55,.55,1.4])add(cy(.035,.035,4.4,-8.12,3.85,e,'y',6),'inox');add(quad(1.05,.24,-8.28,1.0,0,-PI/2),'sign',null,[1,0]);add(box(.14,.3,W-.2,-8.15,.95,0),'dark');
    return{P,ax:[6.75,3.3,-4.2,-5.95,-7.55+.0],R,W,track:Z-.42,tw:.6,driver:[X-1.9,2.55,-1.15],L:16.6}}
  /* =============== moto et son pilote =============== */
  function moto(q){const P=[],hi=q>1,add=(g,m,c)=>P.push([g,m,c]),n=hi?1:0,tb=(p,r,m,c)=>add(XAUTO.tube(p,r,hi?10:4,hi?7:4),m,c),ell=(x,y,z,a,b,c,m,rz)=>{const g=new T.SphereGeometry(1,hi?16:8,hi?12:6);g.scale(a,b,c);if(rz)g.rotateZ(rz);add(g.translate(x,y,z),m)};
    ell(.28,1.52,0,.62,.34,.34,'paint',-.18);ell(-.62,1.5,0,.62,.13,.26,'dark',.06);ell(-1.12,1.66,0,.42,.13,.2,'paint',.35);ell(.95,1.55,0,.38,.36,.3,'paint',-.5);ell(.15,.9,0,.44,.38,.27,'gris');add(rb(.6,.42,.62,.08,.2,.62,0),'dark');
    for(const s of[-1,1]){tb([[.72,1.75,s*.2],[1.0,1.15,s*.21],[1.18,.62,s*.21]],.05,'inox');tb([[-.35,.75,s*.2],[-.8,.68,s*.22],[-1.15,.62,s*.22]],.06,'dark');tb([[.68,1.82,s*.1],[.66,1.92,s*.42],[.52,1.9,s*.56]],.035,'dark');if(hi){tb([[.68,1.95,s*.35],[.72,2.15,s*.52]],.018,'dark');ell(.72,2.2,s*.56,.04,.09,.13,'mirror')}}
    tb([[.3,.5,.3],[-.4,.46,.36],[-.95,.62,.38]],.075,'chrome');tb([[-.95,.62,.38],[-1.5,.8,.40]],.11,'inox');add(new T.SphereGeometry(.15,hi?14:7,hi?10:5).translate(1.24,1.62,0),'head');add(box(.08,.1,.3,-1.5,1.72,0),'tail');for(const s of[-1,1]){add(box(.07,.07,.07,1.0,1.55,s*.36),s<0?'clG':'clD');add(box(.07,.07,.07,-1.42,1.6,s*.24),s<0?'clG':'clD')}{const g=new T.SphereGeometry(.42,hi?14:7,hi?8:5,-.9,1.8,.35,1.05);g.rotateZ(-.5);add(g.translate(.88,1.78,0),'glass',{o:.35,c:'#1a2a34'})}
    return{P,ax:[1.18,-1.15],R:.62,W:.6,track:0,tw:.26,moto:1,L:3.2}}
  /* ---------- roue de bus, camion, moto ---------- */
  function roue(R,W,k,hi){const P=[],n=hi?26:10,rr=R*.6,pr=[[rr*.98,-W*.42],[rr*1.03,-W*.5],[R*.92,-W*.5],[R,-W*.34],[R,W*.34],[R*.92,W*.5],[rr*1.03,W*.5],[rr*.98,W*.42]].map(a=>new T.Vector2(a[0],a[1]));P.push([new T.LatheGeometry(pr,n).rotateX(PI/2),'tyre']);
    if(k==='moto'){for(const s of[-1,1]){P.push([new T.RingGeometry(rr*.9,rr*1.02,n).translate(0,0,W*.3).rotateY(s>0?0:PI),'rim']);if(hi)P.push([new T.RingGeometry(rr*.34,rr*.62,n).translate(0,0,W*.42).rotateY(s>0?0:PI),'disc'])}P.push([new T.CylinderGeometry(rr*.2,rr*.2,W*.9,8).rotateX(PI/2),'dark']);for(let i=0;i<5;i++){const g=new T.BoxGeometry(rr*.9,rr*.14,W*.25).translate(rr*.5,0,0);g.rotateZ(i*1.2566);P.push([g,'rim'])}return P}
    const zf=W*.18;P.push([new T.CylinderGeometry(rr,rr,W*.8,n,1,true).rotateX(PI/2),'rimIn']);P.push([new T.CircleGeometry(rr*.99,n).translate(0,0,zf),'inox']);P.push([new T.TorusGeometry(rr*.95,R*.045,5,n).translate(0,0,W*.42),'inox']);P.push([new T.CylinderGeometry(rr*.34,rr*.4,W*.36,hi?14:7).rotateX(PI/2).translate(0,0,zf+W*.14),'gris']);if(hi){for(let i=0;i<8;i++){const a=i*.7854;P.push([new T.CircleGeometry(rr*.11,8).translate(Math.cos(a)*rr*.72,Math.sin(a)*rr*.72,zf+.012),'well']);P.push([new T.CylinderGeometry(.035,.035,.08,6).rotateX(PI/2).translate(Math.cos(a+.39)*rr*.52,Math.sin(a+.39)*rr*.52,zf+.04),'chrome'])}}
    return P}
  /* version légère d'une seule pièce (couleurs par sommet) pour la circulation lointaine */
  function loin(V){const L=[];for(const[g0,m,c]of V.P){if(m==='sign')continue;const g=g0.index?g0.toNonIndexed():g0;if(!g.attributes.normal)g.computeVertexNormals();const M=MT[m]||MT.dark;L.push(tint(g,typeof c==='string'?c:m==='glass'?'#15202a':M[0]))}
    for(const x of V.ax)for(const s of V.moto?[1]:[-1,1])for(const[g0,m]of roue(V.R,V.tw,V.moto?'moto':'',false)){const g=g0.index?g0.toNonIndexed():g0;if(s<0)g.rotateY(PI);g.translate(x,V.R,s*V.track);L.push(tint(g,MT[m][0]))}
    return mergeGeos(L.map(g=>{if(g.attributes.uv)return g;g.setAttribute('uv',new T.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));return g}))}
  /* ---------- matière commune des carrosseries (de près et de loin) ---------- */
  const HI=!!XED.detail,UB={value:0};let CORPS=null;
  const AT='attribute vec4 aS;\n#ifdef USE_INSTANCING\nattribute vec4 iL;\n#endif\nvarying vec4 vS,vL;varying float vHy;\n';
  function corps(){if(CORPS)return CORPS;const m=CORPS=HI?new T.MeshPhysicalMaterial({vertexColors:true,roughness:.4,metalness:.3,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.25}):new T.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.3,envMapIntensity:1.2});
    m.onBeforeCompile=sh=>{sh.uniforms.uNightC=NIGHTU;sh.uniforms.uTc=UB;sh.vertexShader=AT+sh.vertexShader.replace('#include <color_vertex>',`vColor=color*color;vS=aS;vHy=position.y;vL=vec4(0.);
#ifdef USE_INSTANCING
vL=iL;
#endif
#ifdef USE_INSTANCING_COLOR
if(aS.w>.5)vColor*=instanceColor;
#endif`);
      sh.fragmentShader='varying vec4 vS,vL;varying float vHy;uniform float uNightC,uTc;\n'+sh.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor=vS.y;').replace('#include <metalnessmap_fragment>','float metalnessFactor=vS.x;')
        .replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\n#ifdef CLEARCOAT\nmaterial.clearcoat*=step(.5,vS.w);\n#endif')
        .replace('#include <aomap_fragment>',`{float ac=mix(.34,1.,smoothstep(.15,1.7,vHy));reflectedLight.indirectDiffuse*=ac;reflectedLight.indirectSpecular*=mix(ac,1.,.35);}`)
        .replace('#include <emissivemap_fragment>',`{float e=floor(vS.z*255./25.+.5),bl=step(.5,fract(uTc*1.35));vec3 c=diffuseColor.rgb;totalEmissiveRadiance+=c*vec3(1.,.80,.56)*.085*uNightC*(1.-metalnessFactor*.5);
if(e>.5){if(e<1.5)totalEmissiveRadiance+=vec3(1.,.95,.84)*(.35+2.6*uNightC);else if(e<2.5)totalEmissiveRadiance+=vec3(.92,.97,1.)*1.15;else if(e<3.5)totalEmissiveRadiance+=vec3(1.,.05,.06)*(.10+.55*uNightC+vL.x*1.5);
else if(e<4.5)totalEmissiveRadiance+=vec3(1.,.48,.04)*(.05+bl*vL.y*1.7);else if(e<5.5)totalEmissiveRadiance+=vec3(1.,.48,.04)*(.05+bl*vL.z*1.7);else if(e<6.5)totalEmissiveRadiance+=vec3(1.,.95,.84)*(.18+1.25*uNightC);
else if(e<7.5){float f=step(.5,fract(uTc*2.6+(c.b>c.r?0.:.5)));totalEmissiveRadiance+=c*(.25+f*3.2*step(.5,vL.w));}else totalEmissiveRadiance+=c*(.45+1.1*uNightC);}}`)};m.customProgramCacheKey=()=>'carB'+(HI?1:0);return m}
  /* roues posées dans la caisse (version lointaine) */
  function roues(P,ax,R,tr,tw,k){for(const x of ax)for(const s of k==='moto'?[1]:[-1,1])for(const[g0,m]of roue(R,tw,k,false)){const g=g0.index?g0.toNonIndexed():g0;if(s<0)g.rotateY(PI);g.translate(x,R,s*tr);P.push([g,m])}return P}
  const opaque=P=>P.filter(e=>e[1]!=='sign').map(e=>e[1]==='glass'?[e[0],'vitre']:e);MT.vitre=['#101820',.5,.06,0,0];
  /* modèle léger d'un genre : une seule pièce */
  function leger(k){if(k.startsWith('bus')){const b=bus(0);return pack(opaque(roues(b.P,b.ax,b.R,b.track,b.tw,''))).body}if(k==='truck'){const b=truck(0);return pack(opaque(roues(b.P,b.ax,b.R,b.track,b.tw,''))).body}if(k==='moto'){const b=moto(0);return pack(opaque(roues(b.P,b.ax,b.R,0,b.tw,'moto'))).body}
    const p=XAUTO.TRAF[k==='taxi'?'sedan2':k==='police'?'sedan':k],q=XAUTO.QL,R=XAUTO.parts(p,{q:LITE_(q),noInt:true}),P=[];for(const[g,m]of R.P){if(/^(plateF|plateR|white)$/.test(m))continue;P.push([g,m==='glass'?'vitre':m,m==='roofc'?p.vcR:null])}
    for(const w of R.wheels)for(const[g0,m]of XAUTO.wheel(p,q,w.s))P.push([(g0.index?g0.toNonIndexed():g0).translate(w.x,p.tyre,w.z),m==='well'?'dark':m]);
    const F=R.F;if(k==='taxi'){const y=F.R(-.8)+.02;P.push([box(.55,.42,1.7,-.6,y+.24,0),'ens','#fff2b8']);for(const s of[-1,1])for(let i=0;i<10;i++)for(let j=0;j<2;j++)if((i+j)%2)P.push([box(.42,.14,.02,2.0-i*.42,1.30-j*.14,s*(F.hw(2.0-i*.42)+.02)),'dark'])}
    if(k==='police'){const y=F.R(-.7)+.02;for(const s of[-1,1]){P.push([box(.46,.22,1.05,-.6,y+.15,s*.6),s<0?'gyroB':'gyroR']);for(let i=0;i<5;i++)P.push([box(1.26,.4,.02,2.3-i*1.24,1.16,s*(F.hw(2.3-i*1.24)+.02)),'stripe','#1f3f9a'])}}
    return pack(P).body}
  const LITE_=q=>MOBILE&&!XED.heavy?q:Object.assign({},q,{NS:20,NR:14,tipM:2,RS:8,RR:8});
  /* toutes les séries de la circulation */
  function flotte(vc,velo){const V={},n=t=>Math.max(1,vc(t)),mk=(k,g,m,c)=>{const q=inst(g,m,c,true);q.instanceMatrix.setUsage(T.DynamicDrawUsage);q.instanceColor=new T.InstancedBufferAttribute(new Float32Array(c*3).fill(1),3);q.instanceColor.setUsage(T.DynamicDrawUsage);q.count=0;q.raycast=()=>{};V[k]=q;return q};
    const C={police:n('police'),pickup:n('pickup'),sport:n('sport'),moto:n('moto'),taxi:n('taxi'),truck:n('truck')};for(const t in VARI)for(const k of new Set(VARI[t]))C[k]=Math.max(8,Math.ceil(n(t)*(VARI[t].filter(q=>q===k).length/4+.14)));for(let i=0;i<3;i++)C['bus'+i]=Math.max(4,Math.ceil(n('bus')*.6));let gb=null;
    for(const k in C){let g;if(k.startsWith('bus')){if(!gb)gb=leger('bus');g=k==='bus0'?gb:gb.clone()}else g=leger(k);const L=new T.InstancedBufferAttribute(new Float32Array(C[k]*4),4);L.setUsage(T.DynamicDrawUsage);g.setAttribute('iL',L);mk(k,g,corps(),C[k]).userData.iL=L}
    mk('bike',velo,std(null,{vertexColors:true,roughness:.45,metalness:.5}),n('bike'));return V}
  return{MT,pack,bus,truck,moto,roue,loin,box,rb,cy,quad,flanc,toit,corps,UB,leger,flotte}})();
