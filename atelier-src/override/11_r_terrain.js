/* =====================================================================
   RENDU 3D — relief : texture macro du monde, tuiles à niveaux de détail, sol lointain, montagnes à l'horizon
   ===================================================================== */
await PROG(.3,'Peinture du paysage…');
const TEXW=MOBILE&&!XED.heavy?2048:(XED.heavy?6144:4096),TEXH=Math.round(TEXW*(WY1-WY0)/(WX1-WX0)),GSC=TEXW/(WX1-WX0);
const macroCanvas=document.createElement('canvas');macroCanvas.width=TEXW;macroCanvas.height=TEXH;
{const c=macroCanvas.getContext('2d');c.setTransform(GSC,0,0,GSC,-WX0*GSC,-WY0*GSC);
  c.fillStyle='#62803f';c.fillRect(WX0,WY0,WX1-WX0,WY1-WY0);
  for(let i=0;i<13000;i++){const x=WX0+Math.random()*(WX1-WX0),y=WY0+Math.random()*(WY1-WY0),r=300+Math.random()*1700,gr=c.createRadialGradient(x,y,0,x,y,r);const v=Math.random();
    gr.addColorStop(0,v<.4?'rgba(150,165,85,.22)':v<.8?'rgba(55,80,38,.22)':'rgba(170,160,100,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=gr;c.fillRect(x-r,y-r,2*r,2*r)}
  // forêts : densité → sous-bois sombre
  {const F=FOREST,cv=document.createElement('canvas');cv.width=F.w;cv.height=F.h;const g=cv.getContext('2d'),img=g.createImageData(F.w,F.h);
    for(let i=0;i<F.w*F.h;i++){const v=F.a[i],n=hash2(i%F.w,(i/F.w)|0);img.data[i*4]=38+n*14;img.data[i*4+1]=60+n*16;img.data[i*4+2]=30;img.data[i*4+3]=Math.min(255,v*300)}
    g.putImageData(img,0,0);c.imageSmoothingEnabled=true;c.drawImage(cv,WX0-50,WY0-50,F.w*100,F.h*100)}
  // champs, vergers, bananeraies
  const fc={'#c9b65a':'#b9a65e','#a7b862':'#93a35a','#8fa556':'#7e9450','#d6c47a':'#c3ae6e','#b59a5c':'#9c8456','#9cb36b':'#88a060','#8a6a48':'#7a5e44','#d8cf6a':'#c8bc5c'};
  for(const f of FIELDS){c.fillStyle=f.kind==='banana'?'#557a32':f.kind==='orchard'?'#6f8a48':fc[f.c]||f.c;c.fillRect(f.x,f.y,f.w,f.h);c.strokeStyle='rgba(45,70,30,.8)';c.lineWidth=14;c.strokeRect(f.x,f.y,f.w,f.h);
    if(f.kind==='crop'){c.strokeStyle='rgba(60,45,10,.15)';c.lineWidth=8;c.beginPath();if(f.rot)for(let x=f.x+12;x<f.x+f.w;x+=24){c.moveTo(x,f.y);c.lineTo(x,f.y+f.h)}else for(let y=f.y+12;y<f.y+f.h;y+=24){c.moveTo(f.x,y);c.lineTo(f.x+f.w,y)}c.stroke()}}
  // neige : le nord de la carte blanchit progressivement (grandes montagnes froides)
  {const gr=c.createLinearGradient(0,COLD_Y0,0,COLD_Y1);gr.addColorStop(0,'rgba(236,241,247,0)');gr.addColorStop(.45,'rgba(236,241,247,.55)');gr.addColorStop(1,'rgba(236,241,247,.96)');c.fillStyle=gr;c.fillRect(WX0,WY0,WX1-WX0,COLD_Y0-WY0)}XBIO.paint(c);
  // sable / vase des berges, plages
  c.lineCap='round';c.lineJoin='round';
  for(const R of RIVERS){const P=R.path;for(let i=0;i<P.N-8;i+=8){const hw=R.hw(i*STEP);c.strokeStyle='#a99a72';c.lineWidth=hw*2+60+hw*.8;c.beginPath();c.moveTo(P.xs[i],P.ys[i]);c.lineTo(P.xs[i+8],P.ys[i+8]);c.stroke()}}
  for(const R of RAVINES){c.strokeStyle='rgba(70,82,40,.65)';c.lineWidth=R.w*3;c.beginPath();c.moveTo(R.path.xs[0],R.path.ys[0]);for(let i=0;i<R.path.N;i+=6)c.lineTo(R.path.xs[i],R.path.ys[i]);c.stroke()}
  for(const l of LAKES){c.fillStyle=l.ice?'#dfe8f0':'#b5a37a';c.beginPath();c.ellipse(l.x,l.y,l.rx*1.22+20,l.ry*1.22+18,l.r,0,7);c.fill()}
  {c.strokeStyle='#d9c99a';c.lineWidth=520;c.beginPath();c.moveTo(COAST.xs[0],COAST.ys[0]);for(let i=0;i<COAST.N;i+=6)c.lineTo(COAST.xs[i],COAST.ys[i]);c.stroke()}
  // villes et bourgs
  for(const ct of CITIES){const t=ct.town;c.fillStyle='#8f897e';c.fillRect(t.x-t.w/2-80,t.y-t.h/2-80,t.w+160,t.h+160);
    for(const B of ct.grid.blocks){if(B.type==='vide')continue;c.fillStyle=B.type==='parc'||B.type==='parcM'?'#6f8f4a':B.type==='plaza'?'#a49e91':'#9c968a';c.fillRect(B.x0-4,B.y0-4,B.x1-B.x0+8,B.y1-B.y0+8)}}
  for(const t of TOWNS){if(t.type==='city')continue;const gr=c.createRadialGradient(t.x,t.y,0,t.x,t.y,t.r*1.1);gr.addColorStop(0,'rgba(165,158,140,.8)');gr.addColorStop(.75,'rgba(150,150,120,.45)');gr.addColorStop(1,'rgba(150,150,120,0)');c.fillStyle=gr;c.beginPath();c.ellipse(t.x,t.y,t.r*1.1,t.r*.95,0,0,7);c.fill()}
  // aéroports : herbe tondue
  for(const A of AIRPORTS){c.save();c.translate(A.x,A.y);c.rotate(A.a);c.fillStyle='#86a35c';c.fillRect(-A.L/2-600,-1000,A.L+1200,1500);c.restore()}
  // routes et voies (vues de loin)
  c.strokeStyle='rgba(80,78,72,.75)';for(const rd of roadNet){c.lineWidth=rd.hw?44:18;c.beginPath();rd.pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
  c.strokeStyle='rgba(105,92,70,.8)';c.lineWidth=26;for(const p of groundTracks){c.beginPath();for(let i=0;i<p.N;i+=6)i?c.lineTo(p.xs[i],p.ys[i]):c.moveTo(p.xs[i],p.ys[i]);if(!p.open)c.closePath();c.stroke()}}
// source de la mini-carte : paysage réduit + relief ombré
const MMW=528,MMH=Math.round(MMW*(WY1-WY0)/(WX1-WX0)/4)*4;{const mc=document.getElementById('minimap');mc.width=MMW;mc.height=MMH;document.documentElement.style.setProperty('--mmh',(MMH/MMW).toFixed(4))}
const miniSrc=document.createElement('canvas');miniSrc.width=MMW;miniSrc.height=MMH;{const g=miniSrc.getContext('2d');{let c=macroCanvas;while(c.width>MMW*2){const n=document.createElement('canvas');n.width=Math.max(MMW,c.width>>1);n.height=Math.max(MMH,Math.round(n.width*MMH/MMW));n.getContext('2d').drawImage(c,0,0,n.width,n.height);c=n}g.imageSmoothingQuality='high';g.drawImage(c,0,0,MMW,MMH);try{g.filter='blur(2.2px)';g.drawImage(miniSrc,0,0)}catch(e){}g.filter='none'}const S=MMW/(WX1-WX0);
  for(let j=0;j<MMH/4;j++)for(let i=0;i<MMW/4;i++){const x=WX0+(i+.5)*(WX1-WX0)/(MMW/4),y=WY0+(j+.5)*(WY1-WY0)/(MMH/4),m=massifH(x,y);if(m<40)continue;const sl=1000-1050*coldAt(y);g.fillStyle=m>sl?'rgba(244,246,250,.92)':m>450?'rgba(150,140,128,.85)':'rgba(120,125,90,.6)';g.fillRect(i*4,j*4,4,4)}
  {const c=window.__terre=document.createElement('canvas');c.width=MMW;c.height=MMH;const q=c.getContext('2d');q.drawImage(miniSrc,0,0);try{q.filter='blur(1.4px)'}catch(e){}q.drawImage(miniSrc,0,0);q.filter='none';g.drawImage(c,0,0)}
  g.fillStyle='#3d7fa8';g.beginPath();g.moveTo(MMW,0);for(let i=0;i<COAST.N;i+=20)g.lineTo((COAST.xs[i]-WX0)*S,(COAST.ys[i]-WY0)*S);g.lineTo(MMW,MMH);g.fill();
  g.strokeStyle='#3d7fa8';g.lineCap='round';for(const R of RIVERS){g.lineWidth=Math.max(1.5,R.w1*S*2);g.beginPath();for(let i=0;i<R.path.N;i+=20)i?g.lineTo((R.path.xs[i]-WX0)*S,(R.path.ys[i]-WY0)*S):g.moveTo((R.path.xs[i]-WX0)*S,(R.path.ys[i]-WY0)*S);g.stroke()}}
const macroTex=new THREE.CanvasTexture(macroCanvas);macroTex.encoding=THREE.sRGBEncoding;macroTex.anisotropy=ANI;macroTex.onUpdate=()=>{macroCanvas.width=macroCanvas.height=1};
/* ---------- matériau du relief : texture macro + détails + roche triplanaire + neige + fonds immergés ---------- */
/* roche et sol dessinés par le calcul (3.4) : couleur + hauteur (canal alpha) pour un vrai relief de près ; se répètent sans couture */
const TNOISE=(()=>{const P=PERM.p,V=PERM.v;const n=(x,y,p)=>{const xi=Math.floor(x),yi=Math.floor(y);let u=x-xi,v=y-yi;u=u*u*(3-2*u);v=v*v*(3-2*v);const X=((xi%p)+p)%p,Y=((yi%p)+p)%p,X1=(X+1)%p,Y1=(Y+1)%p;
    const a=V[P[P[X]+Y]],b=V[P[P[X1]+Y]],c=V[P[P[X]+Y1]],d=V[P[P[X1]+Y1]];return(a+(b-a)*u)+((c+(d-c)*u)-(a+(b-a)*u))*v};
  const f=(x,y,p,o)=>{let s=0,a=.5,t=0;for(let i=0;i<o;i++){s+=a*n(x,y,p);t+=a;x*=2;y*=2;p*=2;a*=.5}return s/t};return{n,f}})();
function rawTex(N,fn){const D=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++)fn(x/N,y/N,D,(y*N+x)*4);const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=ANI;t.needsUpdate=true;return t}
const TXN=XED.detail?512:256;
const rockLin=rawTex(TXN,(u,v,D,k)=>{const f=TNOISE.f,wx=f(u*4,v*4,4,3)-.5,wy=f(u*4+1.7,v*4+2.3,4,3)-.5,x=u+wx*.16,y=v+wy*.16;
  const big=f(x*3,y*3,3,4),st=1-Math.abs(f(x*2+.3,y*9,3*3,3)*2-1),cr=Math.abs(f(x*5,y*5,5,3)*2-1),c2=Math.abs(f(x*11+.7,y*11,11,2)*2-1),gr=f(u*48,v*48,48,2);
  let h=.32+big*.42+st*.14+gr*.12;const fis=Math.min(1,cr/.05),fi2=Math.min(1,c2/.06),br=clamp(big*2.6-.6,0,1);h*=1-.17*(1-fis)*br;h*=1-.09*(1-fi2)*(1-br);h=clamp(h,0,1);
  const t=clamp((f(u*2+.4,v*2,2,3)-.3)*2,0,1),l=88+h*108;D[k]=clamp(l*(.99+.05*t),0,255);D[k+1]=clamp(l*(.955+.02*t),0,255);D[k+2]=clamp(l*(.90-.07*t),0,255);D[k+3]=h*255});
// sol : rouge = pelouse vue de près (brins dessinés un à un), vert = terre, sable et petits cailloux, bleu = taches larges, alpha = relief de la terre
const gndTex=(()=>{const N=TXN,rg=mulberry(8128),mk=()=>{const c=document.createElement('canvas');c.width=c.height=N;return c.getContext('2d')},k=N/512;
  // pelouse : milliers de brins courts, les derniers dessinés (au-dessus) sont les plus clairs
  const A=mk();A.fillStyle='#202020';A.fillRect(0,0,N,N);A.lineCap='round';const nb=N>=512?30000:9000;for(let i=0;i<nb;i++){const x=rg()*N,y=rg()*N,a=TNOISE.f(x/N*5,y/N*5,5,2)*9.4+(rg()-.5)*2.6,l=(6+rg()*11)*(N>=512?1:.72),b=(rg()-.5)*l*.5,v=Math.round(44+(i/nb)*176*(.6+.4*rg())),X=Math.cos(a),Y=Math.sin(a);A.strokeStyle=`rgb(${v},${v},${v})`;A.lineWidth=(.8+rg()*.9)*(N>=512?1:.8);for(const ox of x<24?[0,N]:x>N-24?[0,-N]:[0])for(const oy of y<24?[0,N]:y>N-24?[0,-N]:[0]){A.beginPath();A.moveTo(x+ox,y+oy);A.quadraticCurveTo(x+ox+X*l*.5-Y*b,y+oy+Y*l*.5+X*b,x+ox+X*l,y+oy+Y*l);A.stroke()}}
  // terre : grain fin et petits cailloux ombrés
  const B=mk();B.fillStyle='#808080';B.fillRect(0,0,N,N);const nc=N>=512?1500:520;for(let i=0;i<nc;i++){const x=rg()*N,y=rg()*N,r=(rg()<.93?.8+rg()*1.7:2.4+rg()*3)*(N>=512?1:.7),e=.6+rg()*.4,a=rg()*3.14,v=120+rg()*90|0;for(const ox of x<10?[0,N]:x>N-10?[0,-N]:[0])for(const oy of y<10?[0,N]:y>N-10?[0,-N]:[0]){B.fillStyle='rgba(30,30,30,.55)';B.beginPath();B.ellipse(x+ox+r*.35,y+oy+r*.4,r*1.08,r*e*1.08,a,0,7);B.fill();B.fillStyle=`rgb(${v},${v},${v})`;B.beginPath();B.ellipse(x+ox,y+oy,r,r*e,a,0,7);B.fill();B.fillStyle='rgba(255,255,255,.28)';B.beginPath();B.ellipse(x+ox-r*.25,y+oy-r*.3,r*.55,r*e*.5,a,0,7);B.fill()}}
  const a=A.getImageData(0,0,N,N).data,b=B.getImageData(0,0,N,N).data;A.canvas.width=B.canvas.width=1;
  return rawTex(N,(u,v,D,q)=>{const n=TNOISE.n,fb=TNOISE.f(u*8,v*8,8,4),gn=n(u*200,v*200,200),g2=n(u*70,v*70,70),st=(b[q]-128)/128;D[q]=a[q];D[q+1]=clamp(.5+(fb-.5)*.55+(gn-.5)*.26+(g2-.5)*.14+st*.42,0,1)*255;D[q+2]=TNOISE.f(u*4+.2,v*4+.6,4,3)*255;D[q+3]=clamp(.42+(fb-.5)*.5+(gn-.5)*.16+Math.max(0,st)*.5,0,1)*255})})();
/* gazon des parcs, de la villa et des stades : brins courts dessinés, bandes de tonte, teinte qui varie ; coordonnées du monde, donc jamais étiré */
const pelTex=ctex(TXN,TXN,(g,N)=>{const r=mulberry(2718),k=N/512;g.fillStyle='#5a6a4a';g.fillRect(0,0,N,N);g.lineCap='round';const nb=N>=512?26000:8000;for(let i=0;i<nb;i++){const x=r()*N,y=r()*N,a=r()*6.283,l=(4+r()*8)*(k<1?.75:1),b=(r()-.5)*l*.6,X=Math.cos(a),Y=Math.sin(a),f=i/nb;g.strokeStyle=`hsl(${78+r()*30},${22+r()*16}%,${34+f*42*(.55+.45*r())}%)`;g.lineWidth=(.8+r()*.8)*(k<1?.8:1);for(const ox of x<16?[0,N]:x>N-16?[0,-N]:[0])for(const oy of y<16?[0,N]:y>N-16?[0,-N]:[0]){g.beginPath();g.moveTo(x+ox,y+oy);g.quadraticCurveTo(x+ox+X*l*.5-Y*b,y+oy+Y*l*.5+X*b,x+ox+X*l,y+oy+Y*l);g.stroke()}}},{rep:true});
function GAZON(m){m.map=pelTex;const p=m.onBeforeCompile,ck=m.customProgramCacheKey?m.customProgramCacheKey():'';m.onBeforeCompile=(sh,r)=>{if(p)p.call(m,sh,r);sh.vertexShader='varying vec2 vGz;\n'+sh.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvGz=(modelMatrix*vec4(position,1.)).xz;');sh.fragmentShader='varying vec2 vGz;\n'+sh.fragmentShader.replace('#include <map_fragment>',`{vec3 g1=mapTexelToLinear(texture2D(map,vGz*.11)).rgb,g2=mapTexelToLinear(texture2D(map,vGz.yx*vec2(.031,-.031)+.4)).rgb,g3=mapTexelToLinear(texture2D(map,vGz*.0043)).rgb;float d=length(vViewPosition),bn=smoothstep(.46,.54,abs(fract(vGz.x*.045)*2.-1.));diffuseColor.rgb*=mix(g1*1.5,g2*1.5,smoothstep(20.,120.,d)*.6+.2)*(.72+g3*1.1)*mix(.90,1.08,bn);}`)};m.customProgramCacheKey=()=>'gz'+ck;return m}
// ouvertures dans le sol pour les deux grottes les plus proches (rempli par 99a_grottes)
const CAVU={p:[new THREE.Vector4(0,0,0,0),new THREE.Vector4(0,0,0,0)],d:[new THREE.Vector2(1,0),new THREE.Vector2(1,0)]};
const ROCF=!(MOBILE&&!XED.heavy)&&XED.k!=='gratuite';
const terrMat=std(null,{map:macroTex,roughness:1});
terrMat.onBeforeCompile=sh=>{Object.assign(sh.uniforms,MERN.U);sh.uniforms.detailMap={value:detailTex};sh.uniforms.rockMap={value:rockLin};sh.uniforms.gndMap={value:gndTex};sh.uniforms.uPool={value:new THREE.Vector4(ESTATE.x,ESTATE.y,ESTATE.c,ESTATE.s)};sh.uniforms.uSnow={value:window.__snowU||(window.__snowU=new THREE.Vector4(0,0,1,0))};sh.uniforms.uCav={value:CAVU.p};sh.uniforms.uCavD={value:CAVU.d};
  sh.vertexShader='varying vec3 vWP;varying vec3 vWN;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=position;vWN=normal;');
  sh.fragmentShader='varying vec3 vWP;varying vec3 vWN;uniform sampler2D detailMap;uniform sampler2D rockMap;uniform sampler2D gndMap;uniform vec4 uPool;uniform vec4 uSnow;uniform vec4 uCav[2];uniform vec2 uCavD[2];\n'+MERN.FOND+sh.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.45,xWet);').replace('#include <map_fragment>',`{vec2 pd=vWP.xz-uPool.xy;float pX=pd.x*uPool.z+pd.y*uPool.w,pZ=-pd.x*uPool.w+pd.y*uPool.z;if(pX>60.1&&pX<115.9&&pZ>-69.9&&pZ<25.9&&abs(vWP.y-${ESTATE.H.toFixed(2)})<6.)discard;}
  for(int ci=0;ci<2;ci++){vec3 cq=vWP-uCav[ci].xyz;float cu=dot(cq.xz,uCavD[ci]),cv=dot(cq.xz,vec2(-uCavD[ci].y,uCavD[ci].x));if(uCav[ci].w>.5&&cu>-40.&&cu<16.&&cq.y>.4&&(cv*cv)/92.+(cq.y*cq.y)/210.<1.)discard;}
  #include <map_fragment>
  float xDist=length(vViewPosition),xNear=1.-smoothstep(110.,620.,xDist);vec4 gA=texture2D(gndMap,vWP.xz*.057),gB=texture2D(gndMap,vWP.xz*.0117+.31);
  vec3 dA=texture2D(detailMap,vWP.xz*.025).rgb;vec3 dB=texture2D(detailMap,vWP.xz*.0031).rgb;
  diffuseColor.rgb*=mix(vec3(1.),dA*2.,.5)*mix(vec3(1.),dB*2.,.32);
  float xAr=clamp((diffuseColor.r-diffuseColor.b)*2.6-(diffuseColor.g-diffuseColor.r)*9.-.25,0.,1.);/* pays sec ? (avant d'ajouter la terre) */
  float sl=1.-clamp(normalize(vWN).y,0.,1.);float nz=texture2D(detailMap,vWP.xz*.0011).r;
  // herbe, terre et sable visibles de près
  float xGr=clamp((diffuseColor.g-max(diffuseColor.r,diffuseColor.b))*9.,0.,1.),xSa=(1.-xGr)*clamp((diffuseColor.r-diffuseColor.b)*5.-.55,0.,1.)*clamp((diffuseColor.r+diffuseColor.g)*1.5-.25,0.,1.),xRi=.5;
  {vec4 gC=texture2D(gndMap,vWP.zx*vec2(.131,-.131)+.17);float xF=1.-smoothstep(18.,85.,xDist);float gl=mix(.5,mix(gA.r,gA.r*.45+gC.r*.62,xF)*1.12,xNear)*.66+gB.b*.42;diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.50,.58,.42),vec3(1.24,1.18,.92),gl),xGr*.92);
    // rides du sable : crêtes sinueuses poussées par le vent
    if(xSa>.02){vec2 rp=vWP.xz*mat2(.86,.51,-.51,.86);float ph=rp.x*6.4+sin(rp.y*.21+texture2D(detailMap,vWP.xz*.0021).g*9.)*2.4+texture2D(detailMap,vWP.xz*.013).r*5.;float ri=sin(ph)*.5+.5;xRi=mix(.5,ri*ri*(3.-2.*ri),(1.-smoothstep(16.,80.,xDist))*smoothstep(.25,.7,texture2D(detailMap,vWP.xz*.0047+.4).r+.18));}
    diffuseColor.rgb*=mix(1.,(.74+.52*mix(.5,gA.g,xNear))*mix(1.,.88+.24*xRi,xSa),1.-xGr);}
  // prairies : plaques plus sèches ou plus grasses, terre visible sur les bosses et les talus
  {float hu=texture2D(detailMap,vWP.xz*.00047+.31).g,hv=texture2D(detailMap,vWP.xz*.0074+.13).b;float gr=clamp((diffuseColor.g-max(diffuseColor.r,diffuseColor.b))*9.,0.,1.);
    diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(1.34,1.1,.8),vec3(.78,.98,.86),smoothstep(.36,.64,hu)),.62*gr);
    float te=smoothstep(.05,.2,sl+(hv-.5)*.16)*(1.-smoothstep(.22,.42,sl));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.205,.15,.092)*mix(.75,1.3,hv),te*mix(.20+.30*smoothstep(.52,.70,hv),.62,xAr)*step(vWP.y,900.));}
  /* domaine de la villa : herbe entretenue, de la même famille que la pelouse, fondue vers la campagne */
  {vec2 ed=vWP.xz-uPool.xy;float eX=ed.x*uPool.z+ed.y*uPool.w,eZ=-ed.x*uPool.w+ed.y*uPool.z,eM=smoothstep(-520.,-250.,eX)*(1.-smoothstep(330.,560.,abs(eZ)))*(1.-smoothstep(1400.,1700.,eX))*(1.-smoothstep(.10,.30,sl));if(eM>.003){float eg=mix(.5,gA.r,xNear)*.75+gB.b*.45,eh=texture2D(detailMap,vWP.xz*.0031+.2).g;vec3 ec=mix(vec3(.105,.205,.030),vec3(.165,.260,.052),smoothstep(.35,.65,eh))*(.42+eg*1.15);diffuseColor.rgb=mix(diffuseColor.rgb,ec,eM*.9*clamp(xGr*1.6,0.,1.));}}
  float rk=clamp(smoothstep(.20,.40,sl+(nz-.5)*.10)+smoothstep(430.,920.,vWP.y+nz*220.)*.85*mix(.10,1.,smoothstep(.055,.20,sl+(nz-.5)*.12+smoothstep(820.,1250.,vWP.y)*.16)),0.,1.);
  // alpage : l'herbe pâlit et jaunit avec l'altitude
  {float al=smoothstep(330.,900.,vWP.y+nz*200.)*xGr;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,.96,.80),al*.7);}
  vec3 bw=abs(normalize(vWN));bw/=(bw.x+bw.y+bw.z);
  vec4 kA=vec4(.5),kB=vec4(.5),kC=vec4(.5);
#if __VERSION__ >= 300
  if(rk>.004){vec3 gX=dFdx(vWP),gY=dFdy(vWP);kA=tri3(rockMap,vWP,bw,.0072,gX,gY);if(xNear>.02)kB=tri3(rockMap,vWP+4.1,bw,.041,gX,gY);${ROCF?'kC=tri3(rockMap,vWP.xyz+vec3(37.,211.,-53.),bw,.0019,gX,gY);':''}}
#else
  kA=texture2D(rockMap,vWP.zy*.0072)*bw.x+texture2D(rockMap,vWP.xz*.0072)*bw.y+texture2D(rockMap,vWP.xy*.0072)*bw.z;
#endif
  vec3 rc=kA.rgb*mix(1.,kB.a*1.25+.36,.8*xNear+.12);rc*=rc;{float ar=xAr;rc*=mix(vec3(.285,.285,.292),vec3(.60,.375,.225),ar);}
  // grandes fractures et ombres dans les creux (3.8l) : les falaises gardent du relief de loin
  {float cx=kA.a*.52+kC.a*.48;rc*=mix(.44,1.30,smoothstep(.27,.68,cx))*(.74+.52*kC.a);}
  // strates horizontales des falaises et teinte de la roche selon la région
  {float bd=vWP.y*.019+nz*.5+texture2D(detailMap,vWP.xz*.0043).g*.35;float st=texture2D(detailMap,vec2(bd,.37)).r*.6+texture2D(detailMap,vec2(bd*3.7,.71)).g*.4;rc*=mix(.62,1.42,smoothstep(.3,.7,st));float oc=texture2D(detailMap,vWP.xz*.00009+.2).r;rc*=mix(vec3(1.),vec3(1.16,.98,.80),smoothstep(.42,.62,oc));}
  diffuseColor.rgb=mix(diffuseColor.rgb,rc*vec3(1.05,1.,.95),rk);
  float cold=clamp((vWP.z-(${COLD_Y0.toFixed(1)}))/(${(COLD_Y1-COLD_Y0).toFixed(1)}),0.,1.);cold=cold*cold*(3.-2.*cold);float snl=mix(1000.,-150.,cold);
  float sn=smoothstep(snl,snl+170.,vWP.y+nz*170.)*(1.-smoothstep(mix(.4,.62,cold),mix(.62,.9,cold),sl));{float sd=length(vWP.xz-uSnow.xy),sa=uSnow.w*(1.-smoothstep(uSnow.z*.55,uSnow.z,sd))*(1.-smoothstep(.45,.75,sl))*smoothstep(-2.,1.,vWP.y)*smoothstep(.15,.6,uSnow.w+nz*.5);sn=max(sn,clamp(sa*1.25,0.,1.));}
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.84,.87,.92)*mix(1.,.92+.16*dA.r,cold),sn);
  xBump=mix(mix(mix(gA.a*mix(.75,.42,xSa)+xRi*.05*xSa,gA.r*.34+gB.a*.3,xGr),.4,sn),kA.a*1.5+kB.a*.55,rk*(1.-sn))*mix(.35,1.,rk);xBk=xNear*step(-4.,vWP.y);xBuB=(kA.a*8.+kC.a*${ROCF?'30.':'0.'})*rk*(1.-sn);xBkB=(1.-smoothstep(1600.,6500.,xDist))*step(-4.,vWP.y);
  diffuseColor.rgb=fondMer(vWP,diffuseColor.rgb,rk,xDist,nz);`).replace('void main() {',`float xBump=0.,xBk=0.,xBuB=0.,xBkB=0.;
#if __VERSION__ >= 300
vec4 tri3(sampler2D m,vec3 p,vec3 b,float s,vec3 gx,vec3 gy){gx*=s;gy*=s;p*=s;vec4 c=vec4(0.);if(b.x>.02)c+=textureGrad(m,p.zy,gx.zy,gy.zy)*b.x;if(b.y>.02)c+=textureGrad(m,p.xz,gx.xz,gy.xz)*b.y;if(b.z>.02)c+=textureGrad(m,p.xy,gx.xy,gy.xy)*b.z;return c;}
#endif
void main() {`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
  vec2 dHa=vec2(dFdx(xBump),dFdy(xBump)),dHb=vec2(dFdx(xBuB),dFdy(xBuB));if(xBk>.01||xBkB>.01){vec3 pS=-vViewPosition,sx=dFdx(pS),sy=dFdy(pS),R1=cross(sy,normal),R2=cross(normal,sx);float fd=dot(sx,R1);vec2 dH=dHa*2.6*xBk+dHb*xBkB;vec3 vg=sign(fd)*(dH.x*R1+dH.y*R2);normal=normalize(abs(fd)*normal-vg);}`)};
/* grand monde (3.5) : hors du cœur, la même matière prend sa couleur dans les sommets (XGM.col) au lieu de la grande peinture */
const GOUT=XGM.ON?(x,y)=>XGM.hors(x,y):()=>false;
const matG=XGM.ON?(()=>{const m=std(null,{vertexColors:true,roughness:1});m.onBeforeCompile=(sh,r)=>{terrMat.onBeforeCompile(sh,r);sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n  diffuseColor.rgb*=vColor;').replace('#include <color_fragment>','')};m.customProgramCacheKey=()=>'terrG';return m})():null;
const LIN=new Float32Array(256);for(let i=0;i<256;i++){const c=i/255;LIN[i]=c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4)}
function gCol(g,x0,y0,size,n){const d=size/n,q=d<40?Math.max(2,Math.round(size/40)):n,Q1=q+1,L=new Float32Array(Q1*Q1*3),c=[0,0,0],N1=n+1,C=new Float32Array(g.attributes.position.count*3),lin=v=>{v=v<0?0:v>254.9?254.9:v;const i=v|0;return LIN[i]+(LIN[i+1]-LIN[i])*(v-i)};
  for(let j=0;j<Q1;j++)for(let i=0;i<Q1;i++){XGM.col(x0+i*size/q,y0+j*size/q,c);const k=(j*Q1+i)*3;L[k]=lin(c[0]);L[k+1]=lin(c[1]);L[k+2]=lin(c[2])}
  if(q===n)C.set(L);else for(let j=0;j<N1;j++)for(let i=0;i<N1;i++){const fx=Math.min(q-1e-4,i*q/n),fy=Math.min(q-1e-4,j*q/n),a=fx|0,b=fy|0,u=fx-a,v=fy-b,o=(b*Q1+a)*3,k=(j*N1+i)*3;for(let e=0;e<3;e++)C[k+e]=(L[o+e]*(1-u)+L[o+3+e]*u)*(1-v)+(L[o+Q1*3+e]*(1-u)+L[o+Q1*3+3+e]*u)*v}
  const ring=[];for(let i=0;i<n;i++)ring.push(i);for(let j=0;j<n;j++)ring.push(j*N1+n);for(let i=n;i>0;i--)ring.push(n*N1+i);for(let j=n;j>0;j--)ring.push(j*N1);ring.forEach((v,r)=>{const k=(N1*N1+r)*3;C[k]=C[v*3];C[k+1]=C[v*3+1];C[k+2]=C[v*3+2]});
  g.setAttribute('color',new THREE.BufferAttribute(C,3));g.deleteAttribute('uv');return g}
/* ---------- tuiles : LOD0 (près) 2400u@40u, LOD1 2400u@120u, LOD2 super-tuile 9600u@240u ---------- */
const TCH=2400,TSUP=4,TX0=WX0-9600,TY0G=WY0-9600,NSX=Math.ceil((WX1+9600-TX0)/(TCH*TSUP)),NSY=Math.ceil((WY1+9600-TY0G)/(TCH*TSUP));
const edgeFade=(x,y)=>{if(XGM.ON)return 1;const e=Math.max(WX0-x,x-WX1,WY0-y,y-WY1,0);return 1-sstep(0,4000,e)};
function terrH(x,y){return epad(carveH(hillsH(x,y)*flatW(x,y)*edgeFade(x,y)+massifH(x,y),x,y),x,y)}
// hauteur du sol telle qu'elle est DESSINÉE (triangles du maillage proche) : le personnage ne s'enfonce plus et ne flotte plus
// maille fine autour du joueur : 6 u (éditions fortes), 8 u, ou 12 u (téléphones, gratuite)
const FCELL=XED.detail?6:(MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy?12:8,FNT=TCH/FCELL,FSUB=TCH/4,FNS=FSUB/FCELL,FRAD=FCELL===6?920:FCELL===8?640:360;
const GHM=new Map();
function gHm(x,y){if(XREL.on&&XREL.pres(x,y,FCELL))return terrH(x,y);const I=Math.floor((x-TX0)/TCH),J=Math.floor((y-TY0G)/TCH),x0=TX0+I*TCH,y0=TY0G+J*TCH,n=FNT,d=TCH/n;
  let i=Math.floor((x-x0)/d),j=Math.floor((y-y0)/d);if(i>=n)i=n-1;if(j>=n)j=n-1;if(i<0)i=0;if(j<0)j=0;const fx=(x-x0)/d-i,fy=(y-y0)/d-j;
  const v=(a,b)=>{const k=((((n*1024+I+300)*1024+J+300)*512+a)*512+b);let h=GHM.get(k);if(h===undefined){if(GHM.size>60000)GHM.clear();h=terrH(x0+a*d,y0+b*d);GHM.set(k,h)}return h};
  const ha=v(i,j),hb=v(i+1,j),hc=v(i,j+1),he=v(i+1,j+1);if(Math.abs(ha-he)<Math.abs(hb-hc))return fy>fx?ha+fy*(hc-ha)+fx*(he-hc):ha+fx*(hb-ha)+fy*(he-hb);
  if(fx+fy<=1)return ha+fx*(hb-ha)+fy*(hc-ha);return he+(1-fx)*(hc-he)+(1-fy)*(hb-he)}
function terrGeo(x0,y0,size,n,skirt,blocks,H0){const d=size/n,B=n+3,H=H0||new Float32Array(B*B);if(!H0)for(let j=0;j<B;j++)for(let i=0;i<B;i++)H[j*B+i]=terrH(x0+(i-1)*d,y0+(j-1)*d);
  const N1=n+1,nv=N1*N1+4*n,pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),uv=new Float32Array(nv*2),idx=[];
  for(let j=0;j<N1;j++)for(let i=0;i<N1;i++){const k=j*N1+i,h=H[(j+1)*B+i+1],x=x0+i*d,y=y0+j*d;pos[k*3]=x;pos[k*3+1]=h;pos[k*3+2]=y;
    let nx=H[(j+1)*B+i]-H[(j+1)*B+i+2],nz=H[j*B+i+1]-H[(j+2)*B+i+1],ny=2*d;const l=Math.hypot(nx,ny,nz);nor[k*3]=nx/l;nor[k*3+1]=ny/l;nor[k*3+2]=nz/l;
    uv[k*2]=(x-WX0)/(WX1-WX0);uv[k*2+1]=1-(y-WY0)/(WY1-WY0)}
  // falaises des cascades et des grottes : les sommets proches sont ramenés sur l'arête (3.8l), plus de pointes en haut des falaises
  if(d<150&&XREL.on){const L=XREL.sites(x0-d,y0-d,x0+size+d,y0+size+d);if(L.length){const o=[0,0];for(let k=0;k<N1*N1;k++)if(XREL.net(L,pos[k*3],pos[k*3+2],d,o)){pos[k*3]=o[0];pos[k*3+2]=o[1];pos[k*3+1]=terrH(o[0],o[1])}}}
  // la diagonale de chaque carré suit la pente la plus douce : arêtes de falaise nettes, sans dents de scie
  const quad=(i,j)=>{const a=j*N1+i,b=a+1,c=a+N1,e=c+1,h=q=>pos[q*3+1];if(Math.abs(h(a)-h(e))<Math.abs(h(b)-h(c)))idx.push(a,c,e,a,e,b);else idx.push(a,c,b,b,c,e)};
  if(blocks){const q=n/blocks;for(let J=0;J<blocks;J++)for(let I=0;I<blocks;I++)for(let j=J*q;j<(J+1)*q;j++)for(let i=I*q;i<(I+1)*q;i++)quad(i,j)}
  else for(let j=0;j<n;j++)for(let i=0;i<n;i++)quad(i,j);
  // jupe : bord abaissé (masque les fissures entre niveaux de détail)
  const ring=[];for(let i=0;i<n;i++)ring.push(i);for(let j=0;j<n;j++)ring.push(j*N1+n);for(let i=n;i>0;i--)ring.push(n*N1+i);for(let j=n;j>0;j--)ring.push(j*N1);
  ring.forEach((v,q)=>{const k=N1*N1+q;pos[k*3]=pos[v*3];pos[k*3+1]=pos[v*3+1]-(skirt||30);pos[k*3+2]=pos[v*3+2];nor[k*3]=nor[v*3];nor[k*3+1]=nor[v*3+1];nor[k*3+2]=nor[v*3+2];uv[k*2]=uv[v*2];uv[k*2+1]=uv[v*2+1]});
  for(let q=0;q<ring.length;q++){const a=ring[q],b=ring[(q+1)%ring.length],a2=N1*N1+q,b2=N1*N1+(q+1)%ring.length;idx.push(a,a2,b,b,a2,b2,a,b,a2,b,b2,a2)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));
  g.setIndex(nv>65000?new THREE.Uint32BufferAttribute(idx,1):new THREE.Uint16BufferAttribute(idx,1));g.computeBoundingSphere();if(blocks)g.userData.q=6*(n/blocks)*(n/blocks);return g}
const TSUPS=[];
const mkSup=(I,J,x0,y0)=>{const out=GOUT(x0+TCH*TSUP/2,y0+TCH*TSUP/2),S={I,J,x0,y0,cx:x0+TCH*TSUP/2,cy:y0+TCH*TSUP/2,lod2:null,ch:[],open:false,out};
  for(let j=0;j<TSUP;j++)for(let i=0;i<TSUP;i++){const cx0=x0+i*TCH,cy0=y0+j*TCH;S.ch.push({x0:cx0,y0:cy0,cx:cx0+TCH/2,cy:cy0+TCH/2,l0:null,l1:null,cur:null,out})}return S};
for(let J=0;J<NSY;J++)for(let I=0;I<NSX;I++)TSUPS.push(mkSup(I,J,TX0+I*TCH*TSUP,TY0G+J*TCH*TSUP));
const terrMesh=(g,cast,out)=>{const m=new THREE.Mesh(g,out?matG:terrMat);m.receiveShadow=true;m.castShadow=!!cast;m.matrixAutoUpdate=false;m.visible=false;scene.add(m);return XMEM.reg(m)};
const N2S=MOBILE?24:32;for(const S of TSUPS){const g=terrGeo(S.x0,S.y0,TCH*TSUP,N2S,60);S.lod2=terrMesh(S.out?gCol(g,S.x0,S.y0,TCH*TSUP,N2S):g,false,S.out)}
await PROG(.42,'Relief des montagnes…');
let terrBudget=0;
// ton domaine : maillage 4× plus fin (routes, terrasse et piste nivelées nettes)
const hiRes=c=>(c.x0<EBB[2]&&c.x0+TCH>EBB[0]&&c.y0<EBB[3]&&c.y0+TCH>EBB[1])||XDUNE.hit(c.x0,c.y0,TCH);
const hideMat=new THREE.MeshBasicMaterial({visible:false});
function chunkLod(c,want){if(want===0&&!c.l0){if(terrBudget<=0)want=1;else{terrBudget--;const n=(MOBILE?44:60)*(hiRes(c)?4:1),g=terrGeo(c.x0,c.y0,TCH,n,25,4);c.l0=terrMesh(c.out?gCol(g,c.x0,c.y0,TCH,n):g,true,c.out)}}
  if(want===1&&!c.l1){const n=(MOBILE?16:20)*(hiRes(c)?3:1),g=terrGeo(c.x0,c.y0,TCH,n,40);c.l1=terrMesh(c.out?gCol(g,c.x0,c.y0,TCH,n):g,true,c.out)}const m=want===0?c.l0:c.l1;if(c.cur!==m){if(c.cur)c.cur.visible=false;if(c.cur===c.l0&&c.fin)fineOff(c);m.visible=true;c.cur=m}}
/* ---------- tuiles fines (3.4) : 600 u de côté, fabriquées un peu à chaque image, à la place du quart de tuile grossier ---------- */
const FQ=[];let fineN=0;const fineSt={n:0,q:0,ms:0};
function fineOff(c){for(const t of c.fin)if(t.m)t.m.visible=false;if(Array.isArray(c.l0.material)){c.l0.material=c.out?matG:terrMat;c.l0.geometry.clearGroups()}c.fk=''}
function fineFree(t){if(t.m){scene.remove(t.m);t.m.geometry.dispose();t.m=null;fineN--}t.H=null;t.row=0;t.st=0}
function fineInit(c){c.fin=[];for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x0=c.x0+i*FSUB,y0=c.y0+j*FSUB;let site=false;if(typeof XREL!=='undefined')for(const px of [x0,x0+FSUB/2,x0+FSUB])for(const py of [y0,y0+FSUB/2,y0+FSUB]){const a=XREL.SH.at(px,py);if(a&&a.some(S=>Math.hypot(S.x-(x0+FSUB/2),S.y-(y0+FSUB/2))<S.R*.8+FSUB*.6))site=true}
    c.fin.push({x0,y0,cx:x0+FSUB/2,cy:y0+FSUB/2,m:null,H:null,row:0,st:0,site,d:0,c})}}
function fineStep(ms){const t0=performance.now(),n=FNS,B=n+3;FQ.sort((a,b)=>b.d-a.d);while(FQ.length){const t=FQ[FQ.length-1];if(t.st!==1){FQ.pop();continue}if(!t.H)t.H=new Float32Array(B*B);
    while(t.row<B){const y=t.y0+(t.row-1)*FCELL,o=t.row*B;for(let i=0;i<B;i++)t.H[o+i]=terrH(t.x0+(i-1)*FCELL,y);t.row++;if(ms&&performance.now()-t0>ms){fineSt.ms=performance.now()-t0;return}}
    const g=terrGeo(t.x0,t.y0,FSUB,n,9,0,t.H);t.H=null;t.row=0;if(t.c.out)gCol(g,t.x0,t.y0,FSUB,n);const m=new THREE.Mesh(g,t.c.out?matG:terrMat);m.receiveShadow=m.castShadow=true;m.matrixAutoUpdate=false;m.visible=false;scene.add(m);for(const k in g.attributes)g.attributes[k].onUpload(fineArr);g.index.onUpload(fineArr);t.m=m;t.st=2;fineN++;FQ.pop();if(ms&&performance.now()-t0>ms)return}}
const fineArr=function(){this.array=null};
function fineUpd(c,px,pz,py,force){if(!c.fin)fineInit(c);let k='';for(const t of c.fin){const d=t.d=Math.hypot(Math.max(0,Math.abs(px-t.cx)-FSUB/2),Math.max(0,Math.abs(pz-t.cy)-FSUB/2),py),R=t.site?Math.max(FRAD,FCELL===12?700:1700):FRAD;
      if(d<R){if(!t.st){t.st=1;FQ.push(t)}}else if(d>R*1.7&&t.st)fineFree(t);
      const on=t.st===2&&d<R*1.25;k+=on?1:0;if(t.m)t.m.visible=on}
  if(k!==c.fk){c.fk=k;const l=c.l0,g=l.geometry,q=g.userData.q,tot=g.index.count;g.clearGroups();if(k.indexOf('1')<0)l.material=c.out?matG:terrMat;else{if(!Array.isArray(l.material))l.material=[c.out?matG:terrMat,hideMat];for(let i=0;i<16;i++)g.addGroup(i*q,q,k[i]==='1'?1:0);g.addGroup(16*q,tot-16*q,0)}}}
// le sol a changé (terrain nivelé) : on refait les tuiles touchées
function terrDirty(x,y,r){GHM.clear();try{gOkC.clear();treeCache.clear();treeKey=''}catch(e){}for(const S of TSUPS)for(const c of S.ch){if(c.cx+TCH/2<x-r||c.cx-TCH/2>x+r||c.cy+TCH/2<y-r||c.cy-TCH/2>y+r)continue;if(c.fin){if(c.l0)fineOff(c);for(const t of c.fin)if(t.st)fineFree(t);c.fin=null}for(const k of ['l0','l1'])if(c[k]){scene.remove(c[k]);c[k].geometry.dispose();c[k]=null}c.cur=null}}
let upN=0;const LIBRE=900;function libere(S){for(const c of S.ch)for(const k of['l0','l1'])if(c[k]){scene.remove(c[k]);c[k].geometry.dispose();c[k]=null;libN++}S.tf=0}let libN=0;
function updateTerrain(force){upN++;terrBudget=force?999:1;const px=camera.position.x,pz=camera.position.z,cy=camera.position.y,py=Math.max(0,Math.min(cy-80,cy>140?cy-gH(px,pz)-80:0));
  for(const S of TSUPS){const d=Math.hypot(Math.max(0,Math.abs(px-S.cx)-TCH*2),Math.max(0,Math.abs(pz-S.cy)-TCH*2),py);const open=S.open?d<10500:d<9000;
    if(S.tf&&!S.open&&upN-S.tf>LIBRE)libere(S);if(open!==S.open){S.open=open;S.tf=open?0:upN;S.lod2.visible=!open;if(!open)for(const c of S.ch){if(c.cur)c.cur.visible=false;if(c.cur===c.l0&&c.fin)fineOff(c);c.cur=null;if(c.fin){for(const t of c.fin)if(t.st)fineFree(t);c.fin=null}}}
    if(!S.open){S.lod2.visible=d<125000;continue}
    for(const c of S.ch){const dc=Math.hypot(Math.max(0,Math.abs(px-c.cx)-TCH/2),Math.max(0,Math.abs(pz-c.cy)-TCH/2),py);const cur0=c.cur&&c.cur===c.l0;chunkLod(c,(cur0?dc<3600:dc<3000)?0:1);
      if(c.cur===c.l0&&c.l0){if(dc<1800||c.fin)fineUpd(c,px,pz,py,force);if(c.fin&&dc>3200){fineOff(c);for(const t of c.fin)if(t.st)fineFree(t);c.fin=null}}}}
  if(FQ.length)fineStep(force?0:XED.detail?5:3.2);fineSt.n=fineN;fineSt.q=FQ.length;if(force)for(const S of TSUPS)if(S.open)for(const c of S.ch)if(c.cur===c.l0&&c.fin)fineUpd(c,px,pz,py);if(GTER)GTER.tick(px,pz,py,force)}
/* ---------- grand monde : autour du cœur, des tuiles de 38 400 u (une hauteur tous les 1 200 u) fabriquées petit à petit, de la plus proche à la plus
   lointaine ; à moins de 30 000 u, chacune laisse la place à 16 grandes tuiles normales (détail comme dans le cœur), rendues à la mémoire quand on s'éloigne ---------- */
const GTER=XGM.ON?(()=>{const SZ=TCH*TSUP,X1=TX0+NSX*SZ,Y1=TY0G+NSY*SZ,L=[],n4=MOBILE&&!XED.heavy?24:32,st={far:0,sea:0,near:0,ms:0,q:0},NEAR=MOBILE&&!XED.heavy?22000:30000,VUE=MOBILE&&!XED.heavy?110000:170000;
  const bande=(x0,y0,x1,y1)=>{for(let y=y0;y<y1-1;){const hy=y1-y>=SZ*4-1?4:2;for(let x=x0;x<x1-1;){const K=Math.min(hy,x1-x>=SZ*4-1?4:2);for(let q=0;q<hy/K;q++)L.push({x0:x,y0:y+q*K*SZ,K,FS:K*SZ,cx:x+K*SZ/2,cy:y+q*K*SZ+K*SZ/2,m:null,st:0,row:0,H:null,mx:-1e9,S:null,k:0,on:false,d:0});x+=K*SZ}y+=hy*SZ}};
  const rnd=(v,o)=>o+Math.ceil(v/(SZ*4))*SZ*4,W0=TX0-Math.ceil((TX0-GX0+9000)/(SZ*4))*SZ*4,E1=X1+Math.ceil((GX1+9000-X1)/(SZ*4))*SZ*4,N0=TY0G-Math.ceil((TY0G-GY0+9000)/(SZ*4))*SZ*4,S1=Y1+Math.ceil((GY1+9000-Y1)/(SZ*4))*SZ*4;
  bande(W0,N0,TX0,S1);bande(X1,N0,E1,S1);bande(TX0,N0,X1,TY0G);bande(TX0,Y1,X1,S1);
  /* une tuile se calcule rangée par rangée ; renvoie vrai quand elle est prête */
  function monter(t,FS,n,jupe,t0,ms){const B=n+3,d=FS/n;if(!t.H){t.H=new Float32Array(B*B);t.row=0;t.mx=-1e9}while(t.row<B){const y=t.y0+(t.row-1)*d,o=t.row*B;for(let i=0;i<B;i++){const h=t.H[o+i]=terrH(t.x0+(i-1)*d,y);if(h>t.mx)t.mx=h}t.row++;if(performance.now()-t0>ms)return null}
    const H=t.H;t.H=null;if(t.mx<SEA_LEVEL-46)return false;/* de loin, le fond de la mer est abaissé : il ne se mélange plus avec la surface */const zf=FS>SZ*1.5?320:95;for(let i=0;i<H.length;i++)if(H[i]<SEA_LEVEL-1.6)H[i]-=zf;return terrMesh(gCol(terrGeo(t.x0,t.y0,FS,n,jupe,0,H),t.x0,t.y0,FS,n),false,true)}
  const vide=m=>{if(m&&m.geometry){scene.remove(m);m.geometry.dispose()}};
  function fermer(t){for(const S of t.S){const i=TSUPS.indexOf(S);if(i>=0)TSUPS.splice(i,1);vide(S.lod2);for(const c of S.ch){if(c.fin){for(const f of c.fin)if(f.st)fineFree(f);c.fin=null}vide(c.l0);vide(c.l1)}}t.S=null;t.on=false;t.k=0;st.near--}
  function tick(px,pz,py,force){const t0=performance.now(),ms=force?400:XED.detail?4:2.6;let best=null,bs=1e18;for(const t of L){const h=t.FS/2,d=t.d=Math.hypot(Math.max(0,Math.abs(px-t.cx)-h),Math.max(0,Math.abs(pz-t.cy)-h),py);
      if(t.S&&d>NEAR*1.45)fermer(t);if(t.m)t.m.visible=!t.on&&d<VUE;
      if(d<NEAR&&t.st!==3&&!t.on){if(d-1e6<bs){bs=d-1e6;best=t}}else if(!t.st&&d<VUE+30000&&d<bs){bs=d;best=t}}
    let w=0;while(best&&w++<64){const t=best;if(t.d<NEAR&&t.st!==3&&!t.on){/* les 16 grandes tuiles détaillées */if(!t.S){t.S=[];for(let j=0;j<t.K;j++)for(let i=0;i<t.K;i++)t.S.push(mkSup(-1,-1,t.x0+i*SZ,t.y0+j*SZ));t.k=0;st.near++}
        while(t.k<t.S.length){const S=t.S[t.k],m=monter(S,SZ,N2S,60,t0,ms);if(m===null)break;if(m)S.lod2=m;else S.lod2=new THREE.Object3D();t.k++}
        if(t.k>=t.S.length){t.on=true;for(const S of t.S){S.H=null;if(S.lod2.isMesh)TSUPS.push(S)}if(t.m)t.m.visible=false;best=null;if(force)for(const u of L)if(u.d<NEAR&&u.st!==3&&!u.on){best=u;break}}}
      else{const m=monter(t,t.FS,t.K===4?n4:n4/2,260,t0,ms);if(m===null)break;if(m){t.m=m;t.st=2;st.far++;t.m.visible=t.d<VUE}else{t.st=3;st.sea++}best=null}
      if(performance.now()-t0>ms)break}
    st.ms=performance.now()-t0}
  return{L,st,tick,n:()=>L.length,NEAR,VUE}})():null;
/* ---------- sol au-delà (ouest, nord, sud) et mer à l'est ---------- */
if(!XGM.ON){const m=std('#5f7c3d',{roughness:1}),ms=std('#dfe6ee',{roughness:1}),X1=TX0+NSX*TCH*TSUP,Y1=TY0G+NSY*TCH*TSUP,F=581378,YC=(COLD_Y0+COLD_Y1)/2,rect=(x0,y0,x1,y1,mat)=>{const g=new THREE.PlaneGeometry(x1-x0,y1-y0).rotateX(-Math.PI/2);const o=new THREE.Mesh(g,mat||m);o.position.set((x0+x1)/2,-1,(y0+y1)/2);o.receiveShadow=true;scene.add(o)};
  rect(-F,YC,TX0,F);rect(-F,-F,TX0,YC,ms);rect(TX0,-F,81616,TY0G,ms);rect(TX0,Y1,73790,F)}
/* ---------- montagnes lointaines (pas du côté de la mer) ---------- */
if(!XGM.ON){const A=MOBILE?180:320,Rr=[190400,217600,248200,285600,329800,380800],env=[0,.45,.9,1,.8,.3],pos=[],col=[],idx=[],c=new THREE.Color(),lo=SC('#566d42'),mid=SC('#6f7f6a'),hi=SC('#8b9296'),sn=SC('#eef2f5');
  for(let k=0;k<Rr.length;k++)for(let j=0;j<A;j++){const a=j/A*Math.PI*2,r=Rr[k],x=WCX+Math.cos(a)*r*1.2,z=WCY+Math.sin(a)*r,sea=1-sstep(.35,.62,Math.cos(a)),n=fbm(Math.cos(a)*3.2+k*.35+10,Math.sin(a)*3.2+k*.22,5),m=Math.pow(Math.max(0,n-.22),1.25)*2.4,nor=Math.max(0,-Math.sin(a)),h=env[k]*(380+5200*m)*(1+.8*nor)*sea-(1-sea)*30;
    pos.push(x,h,z);const t=Math.min(1,Math.max(0,h)/3000),sl=2300-2500*sstep(.25,.7,nor);c.copy(lo).lerp(mid,Math.min(1,t*2)).lerp(hi,Math.max(0,t*2-1));if(h>sl)c.lerp(sn,Math.min(1,(h-sl)/600));col.push(c.r,c.g,c.b)}
  for(let k=0;k<Rr.length-1;k++)for(let j=0;j<A;j++){const a=k*A+j,b=k*A+(j+1)%A,cc=(k+1)*A+j,d=(k+1)*A+(j+1)%A;idx.push(a,b,cc,b,d,cc)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();
  const hm=new THREE.Mesh(g,std(null,{vertexColors:true,roughness:1}));hm.frustumCulled=false;scene.add(hm)}
// relief utilisable partout (caméra, arbres, objets)
const gH=terrH;

