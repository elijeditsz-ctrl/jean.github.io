/* =====================================================================
   DU MONDE AUTOUR DE TOI (3.8) : les villes ont grandi, pas le nombre d'habitants ni de voitures. Ceux qui sont très loin
   (donc invisibles) reviennent vivre dans les rues autour de toi : un passant sort d'une porte ou arrive au coin de la rue,
   une voiture arrive de la rue d'à côté. Le total ne change pas : la ville est pleine là où tu es, sans calcul en plus.
   ===================================================================== */
const XALENT=(()=>{
  const Q={gratuite:[14,10],mobile:[24,16],chromebook:[52,34],base:[56,36],mac:[66,40],ultra:[76,44],gamer:[92,52],ultime:[116,64]},q=Q[XED.k]||Q.base;
  const RW=210,RP=95,RV=360,CW=110,CE=200,S={on:true,n:0,p:0,v:0,mis:0};const IW=[],IE=[];let ci=-1,GW,GE,GD,PW,PV,ta=0,tb=0,lx=1e9,lz=1e9;const VQ4=[0,0,0,0,0],DIR=new THREE.Vector3();
  const add=(G,x,y,s,o)=>{const k=Math.floor(x/s)*65536+Math.floor(y/s);let a=G.get(k);if(!a)G.set(k,a=[]);a.push(o)},cel=(G,x,y,s)=>G.get(Math.floor(x/s)*65536+Math.floor(y/s));
  const pool=()=>{PV=vehicles.filter(v=>v.e.street&&v.e.a.city===ci);tb=0};
  function ville(c){ci=c;GW=new Map();GE=new Map();GD=new Map();
    for(const n of IW[c]||[])if(n.nb.some(b=>b.L.kind!=='cross'))add(GW,n.x,n.y,CW,n);
    for(const e of IE[c]||[])add(GE,(e.a.x+e.b.x)/2,(e.a.y+e.b.y)/2,CE,e);
    for(const d of doorsBy.get(c)||[])add(GD,d.x,d.y,CW,d);
    PW=walkers.filter(w=>w.city===c);pool()}
  const quitte=()=>{ci=-1;GW=GE=GD=PW=PV=null};
  /* visible ? devant la caméra et assez près pour qu'on le voie apparaître */
  const vu=(x,z,c,d)=>{const dx=x-c.x,dz=z-c.z,l=Math.hypot(dx,dz)||1;return l<d&&(dx*DIR.x+dz*DIR.z)/l>.25};
  const au=(c,r0,r1)=>{const a=Math.random()*6.2832,r=Math.sqrt(r0*r0+Math.random()*(r1*r1-r0*r0));return[c.x+Math.cos(a)*r,c.z+Math.sin(a)*r]};
  function passant(w,c,tout,pres){const R=pres?RP:RW;for(let k=0;k<9;k++){
      if(!tout&&k<5&&GD.size){const p=au(c,24,R*.9),L=cel(GD,p[0],p[1],CW);if(L){const D=L[(Math.random()*L.length)|0];if(D.L&&Math.hypot(D.x-c.x,D.y-c.z)>20){w.D=D;w.st='out';w.wait=0;w.idle=false;w.x=D.x;w.y=D.y;w.hd=Math.atan2(D.ly-D.y,D.lx-D.x);w.pr=true;return true}}continue}
      const p=au(c,tout||pres?8:90,R),L=cel(GW,p[0],p[1],CW);if(!L)continue;const n=L[(Math.random()*L.length)|0],b=n.nb[(Math.random()*n.nb.length)|0];if(b.L.kind==='cross')continue;
      const f=.04+Math.random()*.9,x=n.x+(b.c.x-n.x)*f,y=n.y+(b.c.y-n.y)*f;if(!tout&&vu(x,y,c,170))continue;
      w.a=n;w.b=b.c;w.L=b.L;w.f=f;w.st='walk';w.wait=0;w.idle=false;w.dg=0;w.x=x;w.y=y;w.hd=Math.atan2(b.c.y-n.y,b.c.x-n.x);w.pr=true;return true}return false}
  function voiture(v,c,tout){for(let k=0;k<9;k++){const p=au(c,tout?30:170,RV),L=cel(GE,p[0],p[1],CE);if(!L)continue;const e=L[(Math.random()*L.length)|0];if(e.len<v.len+12||!e.outs&&!e.b.outs.length)continue;
      const s=v.len/2+3+Math.random()*(e.len-v.len-6),P=edgePt(e,s,null,VQ4),x=P[0],z=P[1];if(!tout&&vu(x,z,c,300))continue;const J=ME.PL;if(Math.hypot(x-J.x,z-J.y)<26)continue;
      const velo=v.type==='bike',A=velo?(e.bikes||(e.bikes=[])):e.cars;if(!velo&&(A.length>3||A.some(o=>Math.abs(o.s-s)<(o.len+v.len)/2+8)))continue;
      const O=velo?v.e.bikes:v.e.cars,i=O?O.indexOf(v):-1;if(i>=0)O.splice(i,1);v.e=e;v.s=s;v.tr=null;v.k=0;v.v=v.vmax*.5;v.pv=v.v;v.nx=pickNext(e);if(velo)A.push(v);else{let j=0;while(j<A.length&&A[j].s>s)j++;A.splice(j,0,v)}
      v.wx=x;v.wz=z;v.wy=P[2];v.wa=P[3];v.pr=true;return true}return false}
  function tour(dt){ta-=dt;tb+=dt;if(ta>0||!S.on)return;ta=.3;const c=camera.position,J=ME.PL;if(c.y>190||J.mode==='dive'||J.mode==='space'){lx=1e9;return}
    let k=-1;for(let i=0;i<CITIES.length;i++){const T=CITIES[i].town;if(T&&Math.abs(c.x-T.x)<T.w/2+120&&Math.abs(c.z-T.y)<T.h/2+120){k=i;break}}
    if(k<0){if(ci>=0)quitte();lx=1e9;return}if(k!==ci)ville(k);else if(tb>15)pool();
    camera.getWorldDirection(DIR);const saut=Math.hypot(c.x-lx,c.z-lz)>260;lx=c.x;lz=c.z;const h=DAY.t,f=h<5?.22:h<6.5?.5:h<8?.85:h<21?1:h<23?.7:.4,fv=h<5?.25:h<6.5?.6:h<21?1:h<23?.7:.45;
    let n=0,np=0,L=[];for(const w of PW){const d=(w.x-c.x)**2+(w.y-c.z)**2;if(w.st!=='inside'&&d<RW*RW){n++;if(d<RP*RP)np++}else if(d>640000||w.st==='inside'&&d>90000&&!w._h)L.push(w)}S.n=n;S.p=np;
    let mp=Math.round(q[0]*f*.36)-np,m=Math.max(mp,Math.round(q[0]*f)-n),M=saut?999:5;while(m-->0&&M-->0&&L.length){const i=(Math.random()*L.length)|0,w=L[i];L[i]=L[L.length-1];L.pop();if(!w._h&&passant(w,c,saut,mp-->0))S.mis++}
    n=0;L=[];for(const v of PV){if(v.wx==null)continue;const d=(v.wx-c.x)**2+(v.wz-c.z)**2;if(d<RV*RV)n++;else if(d>1210000&&v.s>=0&&v!==window.__rideHide&&v.e.street)L.push(v)}S.v=n;
    m=Math.round(q[1]*fv)-n;M=saut?999:3;while(m-->0&&M-->0&&L.length){const i=(Math.random()*L.length)|0,v=L[i];L[i]=L[L.length-1];L.pop();if(voiture(v,c,saut))S.mis++}}
  XT.ready.push(()=>{for(const n of SWN)if(n.nb.length)(IW[n.city]||(IW[n.city]=[])).push(n);for(const e of cityE)(IE[e.a.city]||(IE[e.a.city]=[])).push(e);XT.frame.push(tour)});
  return{S,q,tour,refait:()=>{lx=1e9;ta=0}}})();
