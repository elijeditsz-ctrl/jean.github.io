/* =====================================================================
   LAMPADAIRES 3.8l — près de toi, chaque lampadaire de rue devient un vrai objet : pied mouluré, mât conique,
   crosse courbe, tête LED profilée (villes modernes) ou lanterne ancienne à volutes (villes de charme).
   De loin, le modèle simple (mât, bras, tête fine) reste affiché : il est caché dans le modèle détaillé.
   ===================================================================== */
const XLAMP=(()=>{if(typeof LAMPS==='undefined'||!LAMPS.length)return{on:false};const T=THREE,PI=Math.PI,LOW=MOBILE&&!XED.heavy||XED.k==='gratuite',HV=!!XED.detail,RN=LOW?70:HV?300:170,CAP=LOW?24:HV?170:80,ANC=new Set([1,2,3,5,8,9,11,14,17,19]),V=(x,y,z)=>new T.Vector3(x,y,z);
  const tube=(o,P,r,c,n)=>o.g(new T.TubeGeometry(new T.CatmullRomCurve3(P),n||10,r,LOW?5:7),c);
  const M=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.5}),L=lumi(new T.MeshStandardMaterial({color:'#fff3d6',roughness:.25}),.30,2.3);
  function moderne(){const o=KB(),l=KB(),c='#39434b',d='#2a3238',s='#8f9aa1';
    o.l([[.62,0],[.62,.62],[.62,.66],[.50,.78],[.46,1.45],[.38,1.6],[.33,1.8],[.30,5],[.245,9.6],[.24,10.2]],0,0,0,c,14);o.c(.385,.385,.12,0,2.4,0,s,14);o.c(.345,.345,.09,0,2.62,0,s,14);o.b(.30,.75,.06,0,3.2,.33,d);
    tube(o,[V(0,10,0),V(-.10,10.9,0),V(-.75,11.32,0),V(-1.7,11.30,0),V(-2.4,11.12,0)],.165,c,14);o.s(.26,0,10.25,0,c,null,10);
    // tête profilée : coque sombre, dessous en verre
    const g=new T.SphereGeometry(1,18,10,0,PI*2,0,PI*.5);g.scale(1.18,.34,.56);o.g(g,c,-3.05,10.92,0);o.b(2.1,.10,1.0,-3.05,10.93,0,d);for(let i=-2;i<=2;i++)o.b(.05,.12,.66,-3.0+i*.26,11.24-Math.abs(i)*.028,0,s);l.b(1.55,.07,.72,-3.12,10.855,0,'#ffffff');for(let i=0;i<4;i++)l.s(.10,-3.62+i*.33,10.83,.18,'#ffffff',null,6).s(.10,-3.62+i*.33,10.83,-.18,'#ffffff',null,6);
    return[o.geo(),l.geo()]}
  function ancien(){const o=KB(),l=KB(),c='#20463a',d='#173328',g='#c79a3c';
    o.l([[.78,0],[.78,.62],[.64,.80],[.60,1.4],[.70,1.52],[.58,1.7],[.44,2.1],[.38,2.6],[.46,2.74],[.36,2.9],[.31,5.2],[.38,5.32],[.29,5.46],[.25,9.7],[.34,9.85],[.24,10.05],[.22,11.6],[.30,11.72],[.14,11.95],[.05,12.35]],0,0,0,c,14);for(let i=0;i<8;i++){const a=i/8*PI*2;o.b(.10,1.0,.10,Math.cos(a)*.50,2.15,Math.sin(a)*.50,d,0,-a,0)}for(const y of[2.76,5.33,9.86])o.t(.37,.055,0,y,0,g,PI/2);o.s(.13,0,12.35,0,g,null,10);
    tube(o,[V(0,10.95,0),V(-1.0,11.5,0),V(-2.1,11.42,0),V(-2.75,11.08,0),V(-3.05,11.0,0)],.105,c,16);
    /* volute sous la crosse */const P=[];for(let i=0;i<=26;i++){const t=i/26,a=-.2+t*PI*3.1,r=.78*(1-t*.78);P.push(V(-1.18+Math.cos(a)*r,10.55+Math.sin(a)*r*.95,0))}tube(o,P,.062,c,LOW?18:34);tube(o,[V(-.15,9.9,0),V(-.35,10.2,0),V(-.42,10.52,0)],.07,c,8);o.s(.10,-1.18,10.55,0,g,null,8);
    // lanterne suspendue
    o.c(.05,.05,.32,-3.05,10.92,0,g,6);o.l([[.06,.62],[.16,.56],[.30,.40],[.72,.20],[.80,.10],[.80,.02],[.66,.0]],-3.05,10.42,0,c,12);o.l([[.62,.04],[.46,-1.02],[.40,-1.10],[.14,-1.20],[.03,-1.36]],-3.05,10.40,0,d,6);for(let i=0;i<6;i++){const a=i/6*PI*2;tube(o,[V(-3.05+Math.cos(a)*.66,10.42,Math.sin(a)*.66),V(-3.05+Math.cos(a)*.49,9.38,Math.sin(a)*.49)],.035,c,2)}
    l.l([[.63,0],[.475,-1.0]],-3.05,10.41,0,'#ffffff',6);return[o.geo(),l.geo()]}
  const H=new SHash(160);for(const l of LAMPS)H.add(l[0],l[1],l);
  const mk=(f)=>{const[a,b]=f(),q=[[a,M],[b,L]].map(([g,m])=>{const i=new T.InstancedMesh(g,m,CAP);i.count=0;i.frustumCulled=false;i.castShadow=m===M&&!LOW;i.receiveShadow=false;scene.add(i);return i});return q},A=[mk(moderne),mk(ancien)],st={n:0,on:true};
  const MM=new T.Matrix4(),Q=new T.Quaternion(),UP=V(0,1,0),P=V(0,0,0),S=V(1,1,1);let tk=0,kx=1e9,ky=1e9;
  function maj(x,y){const N=[];H.each(x,y,RN,l=>{const d=(l[0]-x)**2+(l[1]-y)**2;if(d<RN*RN)N.push([d,l])});N.sort((a,b)=>a[0]-b[0]);const n=[0,0];for(const[,l]of N){const k=ANC.has(l[3])?1:0;if(n[k]>=CAP)continue;Q.setFromAxisAngle(UP,l[2]?-PI/2:0);MM.compose(P.set(l[0],0,l[1]),Q,S);for(const q of A[k])q.setMatrixAt(n[k],MM);n[k]++}
    for(const k of[0,1])for(const q of A[k]){q.count=n[k];q.instanceMatrix.needsUpdate=true}st.n=n[0]+n[1]}
  XT.frame.push(dt=>{tk-=dt;if(tk>0)return;tk=.3;const x=camera.position.x,y=camera.position.z,h=camera.position.y>RN+40||typeof UNDER!=='undefined'&&UNDER;for(const k of[0,1])for(const q of A[k])q.visible=!h&&q.count>0;if(h){kx=1e9;return}if(Math.hypot(x-kx,y-ky)<(LOW?14:22))return;kx=x;ky=y;maj(x,y);for(const k of[0,1])for(const q of A[k])q.visible=q.count>0});
  return Object.assign(st,{A,maj})})();
