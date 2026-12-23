/* =====================================================================
   FAÇADES 3.4 — murs et fenêtres qu'on peut regarder de près :
   - fenêtres en retrait dans l'épaisseur du mur (embrasures), avec de vraies pièces derrière la vitre :
     murs, sol, plafond, meubles, rideaux, étagères de magasin, bureaux, silhouettes ; éclairées pièce par pièce la nuit ;
   - murs usés : grain, joints, coulures sous les fenêtres, mousse en bas, fissures, peinture écaillée ;
   - quatre familles de plus : pierre de pays, hôtel de bord de mer, loft en brique, résidence en bois.
   ===================================================================== */
const FACU={uLitK:{value:.5},uTm:{value:0}};
const wallTex=rawTex(XED.detail?512:256,(u,v,D,k)=>{const f=TNOISE.f,n=TNOISE.n;const g=f(u*24,v*24,24,4),s=n(u*40,v*3,120)*.6+n(u*90,v*5,450)*.4,c1=Math.abs(f(u*4+.3,v*4+.7,4,4)*2-1),b=f(u*5+.1,v*5+.9,5,4);D[k]=g*255;D[k+1]=s*255;D[k+2]=255*Math.min(1,c1/.03);D[k+3]=b*255});
function FACNEW(){const wood=(g,L,y0,y1,c)=>{for(let y=y0;y<y1;y+=17)for(let x=-40+(y*7%60);x<256;x+=96){const v=Math.random()*26-13;rectP(g,x,y,94,15,F(L,`rgb(${c[0]+v|0},${c[1]+v|0},${c[2]+v|0})`,'rgb(30,185,0)','#a4a4a4'))}};
  return[
  // 10 pierre de pays : moellons, linteau en bois, volets pleins ; RDC : porte en bois et petite fenêtre
  facadeSet((g,L)=>{const W=256,st=(y0,y1)=>{for(let y=y0,r=0;y<y1;r++){const h=17+((r*37)%5)*3;let x=-((r*53)%40);while(x<W){const w=24+Math.random()*38,v=Math.random()*46-23;rectP(g,x+1.5,y+1.5,w-3,Math.min(h,y1-y)-3,F(L,`rgb(${158+v|0},${146+v|0},${126+v*.9|0})`,WALL_RM(228),`rgb(${150+v*1.6|0},${150+v*1.6|0},${150+v*1.6|0})`));x+=w}y+=h}};
    rectP(g,0,0,W,512,F(L,'#8d8473',WALL_RM(238),'#4c4c4c'));st(0,256);st(256,512);
    rectP(g,82,36,92,14,F(L,'#5b4029','rgb(0,200,0)','#d8d8d8'));rectP(g,88,50,80,128,F(L,'#efe6d4',FRAME_RM,'#a8a8a8'));glassP(g,L,95,56,66,116,0);if(L==='col'){rectP(g,126,56,4,116,'#efe6d4');rectP(g,95,96,66,3,'#efe6d4');rectP(g,95,134,66,3,'#efe6d4')}rectP(g,78,178,100,9,F(L,'#c9bfa9',WALL_RM(200),'#dedede'));
    rectP(g,30,284,88,14,F(L,'#5b4029','rgb(0,200,0)','#d8d8d8'));rectP(g,36,298,76,206,F(L,'#4f6b52',FRAME_RM,'#9a9a9a'));if(L!=='rm')for(let x=36;x<112;x+=15)rectP(g,x,298,2,206,F(L,'rgba(0,0,0,.35)','','#606060'));rectP(g,148,296,82,12,F(L,'#5b4029','rgb(0,200,0)','#d8d8d8'));rectP(g,152,308,74,100,F(L,'#efe6d4',FRAME_RM,'#a8a8a8'));glassP(g,L,158,314,62,88,0);if(L==='col')rectP(g,187,314,4,88,'#efe6d4')}),
  // 11 hôtel de bord de mer : enduit blanc, bandeaux pastel, baies larges et balcons arrondis ; RDC : hall et terrasse
  facadeSet((g,L)=>{const W=256;rectP(g,0,0,W,512,F(L,'#f7f4ec',WALL_RM(215),'#909090'));if(L==='col')speck(g,W,512,1400,.04,3);for(const y of[12,20,28])rectP(g,0,y,W,3,F(L,'#5fb8c8',FRAME_RM,'#c8c8c8'));
    rectP(g,34,44,188,150,F(L,'#ffffff',FRAME_RM,'#b8b8b8'));glassP(g,L,40,50,176,140,0);if(L==='col')for(const x of[98,156])rectP(g,x,50,4,140,'#ffffff');rectP(g,16,196,224,16,F(L,'#ffffff',WALL_RM(200),'#ececec'));if(L!=='rm'){for(let x=20;x<238;x+=9)rectP(g,x,212,3,30,F(L,'#e8f4f6','','#d0d0d0'));rectP(g,16,240,224,5,F(L,'#5fb8c8','','#e0e0e0'))}
    rectP(g,0,256,W,256,F(L,'#f2eee4',WALL_RM(210),'#8c8c8c'));rectP(g,12,288,232,218,F(L,'#c9a46a',FRAME_RM,'#b0b0b0'));glassP(g,L,20,296,216,206,1);if(L==='col')for(const x of[90,162])rectP(g,x,296,5,206,'#c9a46a')}),
  // 12 loft : brique sombre, grandes baies à petits carreaux d'acier ; RDC : verrière et porte métallique
  facadeSet((g,L)=>{const W=256;rectP(g,0,0,W,512,F(L,'#6e3a2c',WALL_RM(232),'#7a7a7a'));if(L!=='rm')for(let r=0;r<64;r++)for(let k=-1;k<9;k++){const x=k*32+(r%2)*16,y=r*8,v=Math.random()*34;rectP(g,x+1,y+1,30,6,F(L,`rgb(${104+v|0},${54+v*.5|0},${40+v*.4|0})`,'','#9c9c9c'))}
    const win=(x,y,w,h,nx,ny)=>{rectP(g,x-6,y-6,w+12,h+12,F(L,'#1d2023',FRAME_RM,'#a8a8a8'));glassP(g,L,x,y,w,h,1);if(L==='col'){for(let i=1;i<nx;i++)rectP(g,x+w*i/nx-1.5,y,3,h,'#1d2023');for(let i=1;i<ny;i++)rectP(g,x,y+h*i/ny-1.5,w,3,'#1d2023')}};
    rectP(g,20,22,216,12,F(L,'#4a4f55',FRAME_RM,'#d8d8d8'));win(28,42,200,164,5,5);rectP(g,18,214,220,10,F(L,'#b9ad9a',WALL_RM(190),'#d8d8d8'));rectP(g,10,276,236,14,F(L,'#4a4f55',FRAME_RM,'#d8d8d8'));win(22,304,212,196,5,4)}),
  // 13 résidence contemporaine : bardage bois et enduit blanc, baies toute hauteur ; RDC : local à vélos, hall
  facadeSet((g,L)=>{const W=256;rectP(g,0,0,W,512,F(L,'#f1efe9',WALL_RM(210),'#8c8c8c'));wood(g,L,0,256,[168,118,74]);rectP(g,40,14,176,236,F(L,'#2f3338',FRAME_RM,'#a8a8a8'));glassP(g,L,46,20,164,212,0);if(L==='col'){rectP(g,126,20,5,212,'#2f3338')}
    rectP(g,0,248,W,8,F(L,'#f8f7f3',WALL_RM(200),'#e8e8e8'));rectP(g,0,256,W,256,F(L,'#e9e6de',WALL_RM(205),'#8c8c8c'));if(L==='col')speck(g,W,512,900,.04,2);rectP(g,18,288,220,218,F(L,'#2f3338',FRAME_RM,'#a8a8a8'));glassP(g,L,26,296,204,206,1);if(L==='col')rectP(g,126,296,5,206,'#2f3338')})]}
/* baies vitrées de chaque famille, en pixels du dessin : étage puis rez-de-chaussée ; dernier nombre : type de pièce (0 logement, 1 bureau, 2 commerce) */
const WINR=[[[76,46,180,200],[36,330,220,500],0],[[80,50,176,198],[18,322,168,502],0],[[84,46,172,196],[24,312,154,498],0],[[58,38,198,172],[20,290,236,500],0],[[6,6,250,202],[8,270,248,504],1],[[0,60,256,180],[0,300,256,500],1],[[4,4,252,244],[8,272,248,508],1],[[90,54,166,166],[148,318,222,412],0],[[30,20,226,60],[0,0,0,0],1],[[88,50,168,150],[0,0,0,0],0],
  [[95,56,161,172],[158,314,220,402],0],[[40,50,216,190],[20,296,236,502],0],[[28,42,228,206],[22,304,234,500],1],[[46,20,210,232],[26,296,230,502],0]];
function facadeMat2(st){const TF=FACADES[st],glassy=st===4||st===6,B=BAYW[st],WR=WINR[st]||WINR[3],fx=v=>v.toFixed(3),rc=(r,g)=>`vec4(${fx(r[0]/256*B)},${fx(g?(1-(r[3]-256)/256)*GF:(1-r[3]/256)*FLOOR)},${fx(r[2]/256*B)},${fx(g?(1-(r[1]-256)/256)*GF:(1-r[1]/256)*FLOOR)})`,noG=WR[1][2]===0;
  const m=new THREE.MeshStandardMaterial({map:TF.col,roughnessMap:TF.rm,metalnessMap:TF.rm,bumpMap:TF.bp,bumpScale:.06,roughness:1,metalness:1,envMapIntensity:glassy?1.3:1});
  const LITE=(MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy,ND=LITE?120:XED.detail?460:260;
  m.onBeforeCompile=sh=>{sh.uniforms.uNight=NIGHTU;Object.assign(sh.uniforms,FACU);sh.uniforms.uWall={value:wallTex};holeUni(sh);
    sh.vertexShader='varying vec3 vFac;varying vec2 vSeed;varying vec3 vHW;varying vec3 vRay;varying vec3 vDim;\n'+sh.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
${HOLE_GLSL_V}#ifdef USE_INSTANCING
vec3 scl=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vSeed=instanceMatrix[3].xz;vec3 cpw=cameraPosition-instanceMatrix[3].xyz;vec3 cl=vec3(dot(instanceMatrix[0].xyz,cpw)/scl.x,dot(instanceMatrix[1].xyz,cpw)/scl.y,dot(instanceMatrix[2].xyz,cpw)/scl.z);
#else
vec3 scl=vec3(1.);vSeed=vec2(0.);vec3 cl=cameraPosition;
#endif
vec3 lp=position*scl;bool sx=abs(normal.x)>.5;vFac=vec3((sx?lp.z:lp.x)+(sx?scl.z:scl.x)*.5,lp.y,abs(normal.y)>.5?1.:0.);vUv=vec2(vFac.x/${B.toFixed(2)},vFac.y);
vec3 vl=lp-cl;vRay=vec3(sx?vl.z:vl.x,vl.y,-dot(vl,normal)>0.?-dot(vl,normal):.001);vDim=vec3(sx?scl.z:scl.x,scl.y,sx?1.:0.);`);
    const FR=`uniform float uNight,uLitK,uTm;uniform sampler2D uWall;varying vec3 vFac;varying vec2 vSeed;varying vec3 vRay;varying vec3 vDim;vec2 gF,gC;vec3 emR;float wBm;
#if __VERSION__>=300
#define FB(u) textureGrad(bumpMap,u,dFdx(gC),dFdy(gC))
#else
#define FB(u) texture2D(bumpMap,u)
#endif
float h1(float n){return fract(sin(n)*43758.5453);}
vec3 roomC(vec2 p,vec3 rd,vec2 sz,vec4 wr,float s,float kind,float lit){float s1=h1(s*91.7),s2=h1(s*17.3+3.),s3=h1(s*53.1+7.);float W=sz.x,H=sz.y-.7,D=kind>1.5?9.:5.+s1*3.;vec3 o=vec3(p.x,max(.02,p.y-.25),0.);
  float tx=rd.x>0.?(W-o.x)/max(rd.x,1e-4):-o.x/min(rd.x,-1e-4),ty=rd.y>0.?(H-o.y)/max(rd.y,1e-4):-o.y/min(rd.y,-1e-4),tz=D/rd.z,t=min(tx,min(ty,tz));vec3 q=o+rd*t;
  vec3 wc=kind>.5&&kind<1.5?vec3(.62,.64,.66):kind>1.5?mix(vec3(.72,.68,.60),vec3(.58,.64,.70),s1):mix(mix(vec3(.80,.74,.62),vec3(.66,.74,.76),step(.33,s1)),vec3(.78,.62,.54),step(.72,s1));vec3 c;
  if(t==tz){c=wc;if(kind<.5){vec2 a=abs(q.xy-vec2(W*(.25+.5*s2),2.9));if(a.x<.75&&a.y<.55)c=a.x>.66||a.y>.46?vec3(.24,.16,.10):mix(vec3(.25,.45,.62),vec3(.80,.52,.30),h1(floor(q.x*4.+s*9.)+floor(q.y*5.)));if(abs(q.x-W*(.86-.72*step(.5,s3)))<.72&&q.y<3.9)c=vec3(.42,.30,.20);}
    else if(kind>1.5){vec2 g=vec2(q.x*1.9,q.y*1.35),f=fract(g);float n=h1(floor(g.x)+floor(g.y)*17.+s*31.);if(q.y<4.6)c=f.y<.10?vec3(.34,.26,.19):f.x<.86&&f.y<.30+.62*h1(n*9.)?mix(vec3(h1(n*3.),h1(n*5.),h1(n*7.)),vec3(.8),.25):vec3(.20,.18,.17);}else{if(fract(q.x*.5)<.04)c*=.7;}}
  else if(t==ty){c=rd.y>0.?vec3(.84,.84,.82):mix(vec3(.40,.27,.17),vec3(.50,.50,.50),step(.5,kind))*(.84+.16*step(.08,fract(q.x*1.6)));if(rd.y>0.&&kind>.5){float l=step(.34,abs(fract(q.z*.34)-.5))*step(.18,abs(fract(q.x*.30)-.5));c+=l*lit*1.6;}}else c=wc*.80;
  float zf=D*(kind>1.5?.42:.58),tf=zf/rd.z;if(tf<t){vec3 f=o+rd*tf;float w=kind>.5&&kind<1.5?W*.42:1.5+s2*.7,h=kind>1.5?1.9:kind>.5?1.75:1.5+.5*step(.6,s3);float xo=W*(.32+.36*s2);if(abs(f.x-xo)<w&&f.y<h){c=mix(vec3(.45,.24,.20),mix(vec3(.24,.32,.44),vec3(.34,.36,.28),step(.6,s3)),step(.35,s3))*(.75+.25*step(.12,h-f.y));if(kind>.5)c=vec3(.52,.42,.32)*(.7+.3*step(h-.14,f.y));if(kind>.5&&kind<1.5&&abs(f.x-xo)<.5)c=vec3(.10,.12,.14);}
    float px=W*(.2+.6*h1(s*7.7+floor(uTm*.03+s*10.)));vec2 hd=f.xy-vec2(px,3.72);if(step(.68,h1(s*29.+floor(uTm*.03+s*10.)))>.5&&(dot(hd,hd)<.075||(abs(f.x-px)<.42-.05*abs(f.y-2.4)&&f.y<3.4)))c=vec3(.07,.06,.06);}
  c*=mix(.46+.54*exp(-q.z*.16),1.-.05*length(q-vec3(W*.5,H,D*.5)),lit);
  if(kind<.5){float tc=.22/rd.z;vec3 k=o+rd*tc;float cw=(wr.z-wr.x)*(.13+.24*s3*step(.25,s2));float ed=min(k.x-wr.x,wr.z-k.x);if(ed<cw){float fo=.72+.28*sin(k.x*15.+s*30.);c=mix(mix(vec3(.86,.82,.74),vec3(.62,.26,.24),step(.62,s1)),vec3(.42,.52,.56),step(.8,s2))*fo*mix(.62,1.,lit);}else if(s2>.84&&k.y>wr.y+(wr.w-wr.y)*s3)c=vec3(.78,.77,.73)*(.8+.2*step(.3,fract(k.y*4.)))*mix(.7,1.,lit);}
  return c;}
`;
    const nearC=`if(nd<${ND.toFixed(1)}&&vFac.z<.5&&vUv.x<floor(vDim.x/${B.toFixed(2)}+.02)+(vDim.x<${B.toFixed(2)}?1.:0.)){vec4 wr=gr?${rc(WR[1],1)}:${rc(WR[0],0)};vec2 pb=vec2(fract(vUv.x)*${B.toFixed(2)},gr?vFac.y:fract((vFac.y-${GF.toFixed(2)})/${FLOOR.toFixed(2)})*${FLOOR.toFixed(2)});
  if(${noG?'!gr&&':''}pb.x>wr.x&&pb.x<wr.z&&pb.y>wr.y&&pb.y<wr.w){vec3 rd=normalize(vRay);rd.z=max(rd.z,.06);float dr=${glassy?'.10':st===5||st===12?'.30':'.46'};vec2 p2=pb+rd.xy*(dr/rd.z);
    if(p2.x<wr.x||p2.x>wr.z||p2.y<wr.y||p2.y>wr.w){vec2 tt=vec2(rd.x>0.?(wr.z-pb.x)/rd.x:(wr.x-pb.x)/min(rd.x,-1e-4),rd.y>0.?(wr.w-pb.y)/rd.y:(wr.y-pb.y)/min(rd.y,-1e-4));revS=tt.x<tt.y?.62:(rd.y>0.?.34:.92);}
    else{fuv=vec2(p2.x/${B.toFixed(2)},gr?p2.y/${GF.toFixed(2)}*.5:.5+p2.y/${FLOOR.toFixed(2)}*.5);pW=p2;wR=wr;rD=rd;inW=1.;}}}`;
    sh.fragmentShader=HOLE_DECL+FR+sh.fragmentShader
      .replace('#include <map_fragment>',`emR=vec3(0.);float nd=length(vViewPosition);bool gr=vFac.y<${GF.toFixed(2)};float revS=0.,inW=0.;vec2 pW=vec2(0.);vec4 wR=vec4(0.);vec3 rD=vec3(0.,0.,1.);
vec2 cuv=vec2(vUv.x,vUv.y/${FLOOR.toFixed(2)}*.5);vec2 fuv=vec2(fract(vUv.x),gr?vFac.y/${GF.toFixed(2)}*.5:.5+fract((vFac.y-${GF.toFixed(2)})/${FLOOR.toFixed(2)})*.5);
#if __VERSION__>=300
#define FTX(t) textureGrad(t,fuv,dFdx(cuv),dFdy(cuv))
#else
#define FTX(t) texture2D(t,fuv)
#endif
${HOLE_GLSL_F}${nearC}
gF=fuv;gC=cuv;vec4 texelColor=FTX(map);texelColor=mapTexelToLinear(texelColor);vec4 rmT=FTX(roughnessMap);
if(vFac.z>.5){texelColor=vec4(vec3(.36,.36,.37),1.);rmT=vec4(1.,.9,0.,1.);}
if(revS>0.){texelColor=vec4(vec3(.72,.69,.63)*revS,1.);rmT=vec4(.6,.92,0.,1.);}
diffuseColor*=texelColor;
vec2 cell=floor(vec2(vUv.x,(vFac.y-${GF.toFixed(2)})/${FLOOR.toFixed(2)}));float rnd=fract(sin(dot(cell+vSeed*.0137+vDim.z*3.1,vec2(12.9898,78.233)))*43758.5453);float wmk=step(.55,rmT.b)*(vFac.z<.5?1.:0.);
float shop=gr?1.:0.;float lit=step(1.-(gr?min(1.,uLitK*1.5+.2):uLitK),rnd)*uNight;vec3 lc=mix(vec3(1.,.76,.46),vec3(.80,.90,1.),step(.80,fract(rnd*13.7)));if(fract(rnd*31.1)>.94)lc=vec3(.35,.55,1.)*(.7+.3*sin(uTm*9.+rnd*50.)*sin(uTm*5.3));
if(wmk>.5&&inW>.5){vec3 rm=roomC(pW,rD,vec2(${B.toFixed(2)},gr?${GF.toFixed(2)}:${FLOOR.toFixed(2)}),wR,rnd,gr?${st===7||st===10?'0.':'2.'}:${WR[2].toFixed(1)},lit);float fr=1.-.9*pow(1.-clamp(rD.z,0.,1.),3.);emR=rm*(lc*lit*1.25+vec3(.92,.96,1.)*.27*(1.-uNight)+vec3(.012,.014,.022))*fr;diffuseColor.rgb=vec3(.10,.115,.13);rmT.g=.10;rmT.b=.95;}
else{emR=uNight*wmk*lit*lc*(.45+.45*fract(rnd*7.3));if(wmk>.5&&!gr){diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(2.4,2.1,1.6)+vec3(.05,.04,.02),step(.86,rnd)*.7);diffuseColor.rgb*=mix(1.,.6,step(rnd,.16));}}
// usure des murs
wBm=0.;{float wm=rmT.r*(vFac.z<.5?1.:0.)*(1.-step(.001,revS)),nk=1.-smoothstep(70.,${LITE?'150.':'420.'},nd),age=fract(vSeed.x*.0137+vSeed.y*.0071);vec2 wp=vec2(vFac.x+vDim.z*37.,vFac.y);
  if(wm>.05){vec4 w1=texture2D(uWall,wp*.034+vSeed.yx*.0031),w2=texture2D(uWall,wp*.19+.37),w3=texture2D(uWall,vec2(wp.x*.05,wp.y*.011)+vSeed*.0017);wBm=(w2.r*.7+w1.a*.3)*wm*nk;
    diffuseColor.rgb*=mix(1.,.74+.52*w2.r,wm*nk*.8)*mix(1.,.86+.28*w1.a,wm);
    float co=smoothstep(.50,.78,w3.g)*(.35+.65*smoothstep(.25,.7,w1.a))*(.25+.75*age);if(!gr){vec4 f=${rc(WR[0],0)};float px=fract(vUv.x)*${B.toFixed(2)},py=fract((vFac.y-${GF.toFixed(2)})/${FLOOR.toFixed(2)})*${FLOOR.toFixed(2)};co+=smoothstep(f.y,f.y-.2,py)*smoothstep(-1.2,f.y,py)*max(smoothstep(.5,.0,abs(px-f.x)),smoothstep(.5,.0,abs(px-f.z)))*.8*w3.g;}
    diffuseColor.rgb*=1.-wm*co*${st===4||st===6?'.08':'.34'};
    float ba=exp(-vFac.y*.62)*(.4+1.1*w1.a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.105,.045)*(.6+w2.r),clamp(wm*ba*(.35+.75*age),0.,.78));
    float cr=(1.-w1.b)*step(.52,age)*smoothstep(.45,.7,w1.a);diffuseColor.rgb*=1.-wm*cr*.62*nk;
    ${st===2||st===3||st===7||st===11?'float pe=smoothstep(.60,.66,w1.a*.62+w2.r*.38+age*.13-.10)*step(.45,age);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.33,.27)*(.5+w2.r*.8),wm*pe*.8);wBm-=pe*.35*nk;':''}}
  diffuseColor.rgb*=mix(.80,1.,smoothstep(0.,1.6,vFac.y));}`)
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=emR;')
      .replace('#include <color_fragment>','#if defined(USE_COLOR)||defined(USE_INSTANCING_COLOR)\ndiffuseColor.rgb*=mix(vec3(1.),vColor,rmT.r);\n#endif')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness*rmT.g;')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=metalness*rmT.b;')
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(wBm>.001&&nd<${LITE?'90.':'260.'}){vec3 pS=-vViewPosition,qx=dFdx(pS),qy=dFdy(pS),R1=cross(qy,normal),R2=cross(normal,qx);float fd=dot(qx,R1);vec3 vg=sign(fd)*(dFdx(wBm)*R1+dFdy(wBm)*R2)*.16;if(abs(fd)>1e-9)normal=normalize(abs(fd)*normal-vg);}`)
      .replace('#include <bumpmap_pars_fragment>',BUMP_FAC)};
  m.customProgramCacheKey=()=>'fac2'+st;return m}
/* quartiers : le rôle de chaque coin de ville décide de l'allure des immeubles (chantiers 2 et 4) */
const QRT={affaires:'🏢 Quartier d’affaires',centre:'🛍 Centre commerçant',ancien:'🏛 Vieille ville',residence:'🏡 Quartier résidentiel',etudiant:'🎓 Quartier étudiant',bord:'🏖 Front de mer',industrie:'🏭 Zone industrielle',popu:'🏘 Faubourg'};
function quartierAt(ci,x,y){const c=CITIES[ci];if(!c||!c.grid)return null;const G=c.grid,{VX,HY,NK,NJ}=G,gx=(VX[0]+VX[NK])/2,gy=(HY[0]+HY[NJ])/2,u=(x-gx)/(VX[NK]-VX[0]),v=(y-gy)/(HY[NJ]-HY[0]),d=Math.hypot(u,v);
  if(!c.__sea){const R=Math.max(VX[NK]-VX[0],HY[NJ]-HY[0])*.62;let sx=0,sy=0,n=0;for(let k=0;k<48;k++){const a=k/48*6.2832;for(const f of[.8,1.1,1.5])if(isWater(gx+Math.cos(a)*R*f,gy+Math.sin(a)*R*f)){sx+=Math.cos(a);sy+=Math.sin(a);n++;break}}c.__sea=n>3?Math.atan2(sy,sx):9;const r=mulberry(4200+ci*7);c.__ind=(c.__sea<9?c.__sea+Math.PI*(.75+r()*.5):r()*6.2832);c.__etu=c.__ind+Math.PI*(.5+.25*r())*(r()<.5?-1:1)}
  if(d<(c.id==='M'?.2:.13))return'affaires';const a=Math.atan2(v,u),da=b=>{let q=Math.abs(a-b)%6.2832;return q>3.1416?6.2832-q:q};
  if(d>.33&&c.__sea<9&&da(c.__sea)<.75)return'bord';if(d>.36&&da(c.__ind)<.52)return'industrie';if(d<.30)return da(c.__etu+2.2)<1.1?'ancien':'centre';if(d>.24&&d<.46&&da(c.__etu)<.6)return'etudiant';return d>.5?'residence':((x*.013+y*.007)|0)%2?'residence':'popu'}
{const PL={ancien:[0,0,10,1,0,2],centre:[0,1,3,5,13,2],residence:[13,3,2,7,13,3],etudiant:[1,12,3,13,1,5],bord:[11,11,2,11,3,13],industrie:[8,12,12,1,8,5],popu:[1,3,2,1,5,3]};
 for(const b of BUILDINGS){if(b.city==null||b.city<0||b.village||b.tower)continue;const q=b.q=quartierAt(b.city,b.cx,b.cy);if(!q||q==='affaires')continue;const id=CITIES[b.city].id,L=PL[q],h=hash2(b.i*.731,b.city+3.7);if(b.st===9&&h<.75)continue;/* villes de montagne : les chalets restent */let s=L[(h*L.length)|0];const p=BUILDINGS[b.i-1];if(p&&p.st===s&&Math.hypot(p.cx-b.cx,p.cy-b.cy)<60)s=L[((h*L.length|0)+1+(b.i%2))%L.length];
   if((id==='D'||id==='S')&&(s===0||s===1))s=[3,11,10][b.i%3];b.st=s;b.roof=s===0?'mansard':s===9||s===7||s===10?'gable':s===2?'hip':s===8&&b.w*b.h>380?'gable':'flat';if(s===8){b.fl=Math.min(b.fl||3,3);b.H=GF+(b.fl-1)*FLOOR}if(s===10||s===7){b.fl=Math.min(b.fl||3,4);b.H=GF+(b.fl-1)*FLOOR}if(s===11&&b.fl){b.fl=Math.min(9,b.fl+2);b.H=GF+(b.fl-1)*FLOOR}}}
