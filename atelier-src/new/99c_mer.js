/* =====================================================================
   MER 3.4 (2) — la mer refaite : turquoise et transparente près du bord, bleu profond au large, houle de
   l'alizé, rouleaux qui se dressent puis se cassent sur les plages, écume en dentelle, reflet du vrai ciel
   (jour, coucher de soleil, lune), soleil qui scintille. Un seul maillage rond suit la caméra : fin tout
   près, large au loin. La même formule donne la hauteur de l'eau aux bateaux et aux nageurs (XMER.h).
   Les lacs utilisent la même eau, sans houle ni marée.
   ===================================================================== */
const XMER=(()=>{const T=THREE,PL=ME.PL,W=WEATHER,SL=SEA_LEVEL,HI=!!XED.detail,LO=(MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy,TAU=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)},fr=x=>x-Math.floor(x);
  /* houle : [longueur, hauteur, pointu, angle] ; l'alizé vient de l'est, les vagues vont vers la côte */
  const WV=[[150,.44,.30,.12],[84,.36,.42,-.26],[47,.23,.52,.46],[27,.135,.58,-.62],[15.5,.078,.62,.22],[8.7,.044,.58,-.95]].map(([L,A,Q,o])=>{const a=Math.PI+o,k=TAU/L;return{dx:Math.cos(a),dz:Math.sin(a),k,A,Q,w:Math.sqrt(21.8*k)}});
  const KR=4.5,WR=.84,CR=.34;/* rouleaux : rythme et place de la crête */
  const n2=v=>v<0?'('+v.toFixed(5)+')':v.toFixed(5);
  /* fenêtres de profondeur : hauteur du sol autour de la caméra, fine puis large, complétées petit à petit */
  const half=T.DataUtils&&T.DataUtils.toHalfFloat?v=>T.DataUtils.toHalfFloat(v):null;
  function fen(n,c){const D=new Uint16Array(n*n*4),t=new T.DataTexture(D,n,n,T.RGBAFormat,T.HalfFloatType);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=t.magFilter=T.LinearFilter;t.generateMipmaps=false;const V=new Float32Array(n*n).fill(SL-60);for(let i=0;i<n*n;i++){D[i*4]=half?half(SL-60):0;D[i*4+3]=half?half(1):0}t.needsUpdate=true;return{n,c,D,V,R:new Uint8Array(n*n),t,I:new Int32Array(n*n).fill(1e9),J:new Int32Array(n*n).fill(1e9),ci:1e9,cj:1e9,k:0,ok:0,Q:0}}
  const FF=fen(LO?96:128,LO?5:4),FM=fen(LO?96:128,64);
  function remplir(F,x,y,ms){const n=F.n,c=F.c,h=n>>1,ci=Math.floor(x/c),cj=Math.floor(y/c);if(ci!==F.ci||cj!==F.cj){if(Math.abs(ci-F.ci)+Math.abs(cj-F.cj)>h)F.saut=14;F.ci=ci;F.cj=cj;F.k=0}if(F.k>=n*n)return false;if(F.saut>0){F.saut--;ms*=5}const t0=performance.now();let ch=false,m=0;
    /* de près en loin : anneaux carrés */while(F.k<n*n){const q=F.k++,o=spir(n)[q],i=ci+o[0],j=cj+o[1],a=((i%n)+n)%n,b=((j%n)+n)%n,p=b*n+a;if(F.I[p]!==i||F.J[p]!==j){F.I[p]=i;F.J[p]=j;const v=(c<10?gHm:gH)((i+.5)*c,(j+.5)*c);F.V[p]=v;F.D[p*4]=half(cl(v,-300,2000));F.D[p*4+1]=(F.R[p]=v<SL+1&&fleuve((i+.5)*c,(j+.5)*c)?1:0)?UN:0;ch=true;if((++m&15)===0&&performance.now()-t0>ms)break}}
    if(F.k>=n*n)F.ok=1;if(ch)F.t.needsUpdate=true;return true}
  /* les fleuves de la côte ont déjà leur eau : la nappe de la mer s'arrête à l'embouchure (sinon les deux se mélangent en taches) */
  const UN=half?half(1):0;function fleuve(x,y){if(seaD(x,y)>-75)return false;const r=RIVH.dist(x,y,700);return r.d<r.w*1.5+40}
  const SP={};function spir(n){if(SP[n])return SP[n];const L=[],h=n>>1;for(let j=-h;j<h;j++)for(let i=-h;i<h;i++)L.push([i,j,Math.max(Math.abs(i+.5),Math.abs(j+.5))]);L.sort((a,b)=>a[2]-b[2]);return SP[n]=L}
  const sol=(x,y)=>{const F=FF,a=Math.floor(x/F.c),b=Math.floor(y/F.c),p=(((b%F.n)+F.n)%F.n)*F.n+((a%F.n)+F.n)%F.n;return F.I[p]===a&&F.J[p]===b?F.V[p]:gH(x,y)};
  /* ---------- le programme ---------- */
  const CU=XCIEL&&XCIEL.U||{uDay:{value:1},uDusk:{value:0},uRn:{value:0},uCl:{value:.2},uSun:{value:new T.Vector3(.4,.7,.4)},uF:{value:new T.Color(.7,.8,.9)},uN:{value:null}};
  const U={tF:{value:FF.t},tM:{value:FM.t},tN:MERN.U.tN,uCF:{value:new T.Vector4(0,0,0,0)},uCM:{value:new T.Vector4(0,0,0,0)},uT:{value:0},uA:{value:.9},uLv:{value:SL},uDA:{value:.05},uO:{value:[0,1,2,3].map(()=>new T.Vector2())},uJ:{value:new T.Color(1,1,1)},uFc:{value:new T.Color()},uFd:{value:1e-4},uDay:CU.uDay,uDusk:CU.uDusk,uRn:CU.uRn,uCl:CU.uCl,uSun:CU.uSun,uSc:{value:new T.Color(1,1,1)},uN:CU.uN,uKa:{value:.105},uEc:{value:1},uMg:{value:0},
    uBo:{value:[0,1,2].map(()=>new T.Vector4(0,0,1,0))},uBp:{value:[0,1,2].map(()=>new T.Vector4(0,0,0,0))}};
  /* couches de vaguelettes : taille, angle, vitesse, force */
  const CO=[[23,.35,[.020,.006],.50],[9.3,-.62,[-.016,.030],.36],[71,1.15,[.0045,.0060],.55],[3.9,.9,[.05,-.03],.22]].map(q=>({s:q[0],c:Math.cos(q[1]),d:Math.sin(q[1]),v:q[2],f:q[3]}));
  const uvc=(i,P)=>{const q=CO[i];return`(vec2(${n2(q.c/q.s)}*${P}.x+${n2(q.d/q.s)}*${P}.y,${n2(-q.d/q.s)}*${P}.x+${n2(q.c/q.s)}*${P}.y)+uO[${i}])`};
  const COM=`precision highp float;uniform sampler2D tF,tM,tN,uN;uniform vec4 uCF,uCM,uBo[3],uBp[3];uniform vec2 uO[4];uniform float uT,uA,uLv,uDA,uFd,uDay,uDusk,uRn,uCl,uKa,uEc,uMg;uniform vec3 uJ,uFc,uSun,uSc;
float sol(vec2 r){vec2 q=abs(r+uCM.xy)/${n2(FM.n*FM.c)};float g=mix(${n2(SL-60)},texture2D(tM,r/${n2(FM.n*FM.c)}+uCM.zw).r,1.-smoothstep(.42,.485,max(q.x,q.y)));q=abs(r+uCF.xy)/${n2(FF.n*FF.c)};float w=1.-smoothstep(.40,.475,max(q.x,q.y));return w>0.?mix(g,texture2D(tF,r/${n2(FF.n*FF.c)}+uCF.zw).r,w):g;}
float riv(vec2 r){vec2 q=abs(r+uCM.xy)/${n2(FM.n*FM.c)};float g=texture2D(tM,r/${n2(FM.n*FM.c)}+uCM.zw).g*(1.-smoothstep(.42,.485,max(q.x,q.y)));q=abs(r+uCF.xy)/${n2(FF.n*FF.c)};float w=1.-smoothstep(.40,.475,max(q.x,q.y));return w>0.?mix(g,texture2D(tF,r/${n2(FF.n*FF.c)}+uCF.zw).g,w):g;}
float h1(float n){return fract(sin(n*12.9898)*43758.5453);}
/* rouleau : x = place dans la vague (0 à 1, crête à ${CR}), y = force de cette vague */
vec2 roul(vec2 p,float d){float al=p.y*.0102+p.x*.0031,n=sin(al*2.1+1.3)+.6*sin(al*5.3+p.x*.004)+.25*sin(al*13.7+.6);float th=(${n2(KR)}*sqrt(max(d,0.)+.04)+uT*${n2(WR)})/6.28318+n*.16,i=floor(th);float e=mix(.42,1.,h1(i))*(.72+.28*sin(al*7.+i*1.9+sin(al*3.)*2.));return vec2(th-i,clamp(e,0.,1.));}
float bosse(float u,float d){float g=u<${CR}?.5*u/${CR}:.5+.5*(u-${CR})/${n2(1-CR)};return pow(max(sin(3.14159*g),0.),mix(1.5,4.6,smoothstep(9.,2.,d)));}
float hrou(vec2 p,float d){if(d>15.||d<-.6)return 0.;vec2 r=roul(p,d);return bosse(r.x,d)*r.y*2.15*sqrt(uA)*smoothstep(15.,5.,d)*smoothstep(-.5,2.3,d);}
`;
  const VS=lac=>COM+`varying vec3 vW,vNv;varying vec2 vR;varying float vD,vCr;
void main(){vec4 wp=modelMatrix*vec4(position,1.);vec2 q=wp.xz;vR=q-cameraPosition.xz;vec2 R=vR;float r=length(R),cell=max(r*uDA,.5);vec3 D=vec3(0.),N=vec3(0.,1.,0.);vCr=0.;float d=uLv-sol(R);
${lac?'':`float am=uA*smoothstep(.5,12.,d)*(1.-smoothstep(1500.,2600.,r));
if(am>.002){float f,a,c,s;
${WV.map(w=>`a=${n2(w.A)}*am*(1.-smoothstep(.15,.34,cell*${n2(w.k/TAU)}));if(a>.0005){f=${n2(w.k)}*(${n2(w.dx)}*q.x+${n2(w.dz)}*q.y)-${n2(w.w)}*uT;c=cos(f);s=sin(f);D+=vec3(${n2(w.Q*w.dx)}*a*c,a*s,${n2(w.Q*w.dz)}*a*c);N-=vec3(${n2(w.dx*w.k)}*a*c,${n2(w.Q*w.k)}*a*s,${n2(w.dz*w.k)}*a*c);}`).join('\n')}
vCr=D.y/(uA*1.15+.001);}
if(d<16.&&d>-1.2&&cell<6.){float k=1.-smoothstep(2.6,6.,cell),e=2.5;vec2 gd=vec2(sol(R+vec2(e,0.))-sol(R-vec2(e,0.)),sol(R+vec2(0.,e))-sol(R-vec2(0.,e)))/(-2.*e);float gl=length(gd)+1e-4,h=hrou(q,d);float sR=(hrou(q,d+gl*1.2)-hrou(q,d-gl*1.2))/2.4;
D.y+=h*k;D.xz-=gd/gl*h*h*.55*k*smoothstep(5.,2.,d);N.xz-=gd/gl*sR*k;
/* va-et-vient de l'eau sur le sable */D.y+=(.17*sin(uT*${n2(WR)}+sin(q.y*.021)*1.4)+.05*sin(uT*2.1+q.y*.05))*sqrt(uA)*(1.-smoothstep(.2,3.,d));}
/* vagues d'étrave et sillage en V des bateaux proches */
for(int i=0;i<3;i++){vec4 P=uBp[i];if(P.x>0.&&P.z>.5){vec2 b=q-uBo[i].xy;float lx=dot(b,uBo[i].zw),lz=dot(b,vec2(-uBo[i].w,uBo[i].z)),s=P.x-lx,az=abs(lz);if(s>-P.y&&s<P.x*9.&&az<P.x*4.){float v=min(1.6,P.z/26.),ar=P.y*.55+max(s,0.)*.36,w=P.y*.55+max(s,0.)*.055,lam=6.+P.z*P.z*.045,k=smoothstep(-P.y,P.y*.5,s)*exp(-max(s,0.)/(P.x*3.2));float x=(az-ar)/w;D.y+=v*(.10*P.y+.35)*k*(exp(-x*x)*.9+step(az,ar)*.35*sin(s*6.283/lam)*smoothstep(0.,P.x*.6,s)*exp(-s/(P.x*2.4)))*(1.-smoothstep(3.,8.,cell));}}}`}
vNv=normalize(N);vD=d;wp.xyz+=D;vW=wp.xyz;vR=wp.xz-cameraPosition.xz;${lac?'':'/* au loin, la nappe descend un peu : elle ne se mélange plus avec les terres basses */wp.y-=max(0.,length(vR)-4500.)*.0024;'}gl_Position=projectionMatrix*viewMatrix*wp;}`;
  const FS=lac=>COM+`varying vec3 vW,vNv;varying vec2 vR;varying float vD,vCr;
/* le même ciel que celui de la voûte, en plus simple */
vec3 ciel(vec3 d,float fl){vec3 s=normalize(uSun);float y=max(d.y,0.);vec3 zen=mix(vec3(.016,.026,.066),vec3(.13,.37,.76),uDay),mid=mix(vec3(.028,.045,.10),vec3(.36,.62,.90),uDay);zen=mix(zen,vec3(.17,.20,.44),uDusk*.75);mid=mix(mid,vec3(.72,.47,.52),uDusk*.7);vec3 c=mix(mid,zen,pow(smoothstep(0.,.75,y),.72));float az=pow(max(dot(normalize(d.xz+1e-5),normalize(s.xz+1e-5))*.5+.5,0.),3.);c=mix(c,vec3(.88,.44,.50),uDusk*(1.-az)*exp(-y*5.)*.42);c=mix(c,vec3(1.,.46,.20),uDusk*az*exp(-y*4.4)*.95);c=mix(c,vec3(1.,.72,.32),uDusk*az*az*exp(-y*12.)*.86);
${LO?'':`if(d.y>.02){vec2 p=d.xz/(d.y+.11)*.115+vec2(uT*.0011,uT*.0004);float n=texture2D(uN,p).r*.55+texture2D(uN,p*2.1+.3).g*.30+texture2D(uN,p*4.3+.7).b*.15;float cv=mix(.60,.33,clamp(uCl*1.05+uRn*.25,0.,1.));c=mix(c,mix(vec3(.10,.12,.18),mix(vec3(.94,.96,.99),vec3(1.,.70,.50),uDusk*.85),uDay),smoothstep(cv,cv+.24,n)*.72*fl*smoothstep(.02,.25,d.y));}`}
float gr=uRn*.8+uCl*.25;c=mix(c,mix(vec3(.02,.025,.035),vec3(.50,.55,.61),uDay),clamp(gr,0.,.85)*(1.-.35*y));return mix(c,mix(uFc,vec3(1.,.60,.29),uDusk*az*.66*(1.-uRn)),exp(-y*20.)*.8);}
void main(){vec3 Vv=cameraPosition-vW;float di=length(Vv);vec3 V=Vv/di;vec2 P=vR;${lac?'':XGM.ON?'if(vW.x<24000.&&vW.x>'+n2(WX0)+'&&vW.z>'+n2(WY0)+'&&vW.z<'+n2(WY1)+')discard;':'if(vW.x<24000.)discard;'}
${lac?'/* loin de la caméra, les hauteurs sont trop larges pour un fleuve : on garde une vraie profondeur (la rive, plus haute, cache le reste) */float d=max(uLv-sol(P),7.*smoothstep('+n2(FF.n*FF.c*.30)+','+n2(FF.n*FF.c*.44)+',max(abs(P.x),abs(P.y))));':'float d=vD;if(di<700.)d=uLv-sol(P);d+=vW.y-uLv;'}${lac?'':'if(riv(P)>.5)discard;'}
/* le bateau pousse l'eau : pas d'eau dans les coques ouvertes */
float eb=0.,lu=0.;for(int i=0;i<3;i++){vec4 B=uBp[i];if(B.x>0.){vec2 b=vW.xz-uBo[i].xy;float lx=dot(b,uBo[i].zw),lz=abs(dot(b,vec2(-uBo[i].w,uBo[i].z))),u=lx/B.x;if(abs(u)<1.){float w=B.y*(u>-.1?pow(max(0.,1.-pow((u+.1)/1.1,1.9)),.9):1.);if(B.w>.5&&lz<w*.80)discard;if(B.w<.5)lu+=exp(-max(lz-w,0.)/(B.y*.8+3.))*smoothstep(1.,.72,abs(u));eb=max(eb,(1.-smoothstep(0.,1.0+B.z*.045,abs(lz-w*.92)))*(.30+min(1.,B.z*.05))*smoothstep(-1.,-.8,u)*(1.-smoothstep(.93,1.,u)*.5));}
 float s=-(lx+B.x);if(s>0.&&B.z>.5){float w=B.y*.75+s*.05;eb=max(eb,min(1.,B.z*.055)*exp(-s/(B.x*2.6))*smoothstep(w,w*.35,lz));}
 float sb=B.x-lx;if(sb>-1.&&B.z>.5){float ar=B.y*.55+max(sb,0.)*.36,w=1.2+sb*.05;float x=(lz-ar)/w;eb=max(eb,min(1.,B.z*.04)*exp(-x*x)*exp(-max(sb,0.)/(B.x*1.5)));}}}
/* vaguelettes : quatre couches tournées, aucune répétition visible */
vec4 a0=texture2D(tN,${uvc(0,'P')}),a1=texture2D(tN,${uvc(1,'P')}),a2=texture2D(tN,${uvc(2,'P')});vec2 s0=a0.rg*2.-1.,s1=a1.rg*2.-1.,s2=a2.rg*2.-1.;
float bri=texture2D(tN,P*.0007+uO[2]*.1).b*.6+texture2D(tN,P.yx*.0019+uO[2]*.2).b*.4,vent=mix(.55,1.35,smoothstep(.36,.64,bri));
float ca=${lac?'.34':'mix(.45,1.,smoothstep(1.,14.,d))'}*vent;
vec2 sl=(vec2(${n2(CO[0].c)}*s0.x-${n2(CO[0].d)}*s0.y,${n2(CO[0].d)}*s0.x+${n2(CO[0].c)}*s0.y)*${n2(CO[0].f)}+vec2(${n2(CO[1].c)}*s1.x-${n2(CO[1].d)}*s1.y,${n2(CO[1].d)}*s1.x+${n2(CO[1].c)}*s1.y)*${n2(CO[1].f)}+vec2(${n2(CO[2].c)}*s2.x-${n2(CO[2].d)}*s2.y,${n2(CO[2].d)}*s2.x+${n2(CO[2].c)}*s2.y)*${n2(CO[2].f)})*.40*ca*(.55+.45*uA);
${LO?'':`if(di<120.){vec2 s3=texture2D(tN,${uvc(3,'P')}).rg*2.-1.;sl+=vec2(${n2(CO[3].c)}*s3.x-${n2(CO[3].d)}*s3.y,${n2(CO[3].d)}*s3.x+${n2(CO[3].c)}*s3.y)*${n2(CO[3].f*.4)}*ca*(1.-smoothstep(40.,120.,di));}`}
if(uRn>.05&&di<160.)sl+=(texture2D(tN,P*.41+uT*.9).rg-.5)*uRn*.5*(1.-smoothstep(60.,160.,di));
vec3 N=normalize(vec3(vNv.x-sl.x,max(vNv.y,.35),vNv.z-sl.y));bool des=V.y<0.&&cameraPosition.y<vW.y;if(des)N=-N;
float nv=max(dot(N,V),.0),loin=smoothstep(60.,1800.,di);
/* reflet : au loin les vagues renvoient un ciel plus haut, l'horizon reste net */
vec3 R=reflect(-V,N);R.y=abs(R.y)+.035+.17*loin;R=normalize(R);float F=.02+.98*pow(1.-nv,5.);F=min(F,mix(.92,.62,loin));vec3 re=ciel(R,1.-loin*.7);
/* corps de l'eau : turquoise au bord, bleu profond au large */
float dp=max(d,0.),Lp=dp/max(.34,V.y+.10);float mg=uMg*smoothstep(7.,1.5,dp)*smoothstep(1300.,500.,di);float al=1.-exp(-Lp*mix(uKa,1.9,mg));vec3 alb=${lac===2?'mix(vec3(.050,.34,.29),vec3(.008,.080,.098),1.-exp(-dp*.10))':lac?'mix(vec3(.060,.20,.16),vec3(.010,.045,.055),1.-exp(-dp*.12))':'mix(vec3(.040,.50,.47),vec3(.0036,.052,.142),1.-exp(-dp*.046))'};alb=mix(alb,vec3(.052,.066,.026),mg*.94);/* 3.8i : eau verte et brune des mangroves */alb*=.90+.22*bri;
vec3 co=alb*uJ;
vec3 L=normalize(uSun);float tr=pow(max(dot(normalize(-V.xz+1e-4),normalize(L.xz+1e-4)),0.),2.)*max(0.,vCr)*(1.-nv);co+=${lac?'0.*tr':'vec3(.03,.42,.36)*tr*.55'}*uJ;
vec3 c=mix(co,re,F);
/* soleil et lune qui scintillent */
{vec3 Rs=reflect(-V,normalize(vec3(N.x,N.y+.0,N.z)));float sd=max(dot(Rs,L),0.),n=mix(520.,70.,smoothstep(15.,900.,di));c+=uSc*(pow(sd,n)*mix(2.6,.75,smoothstep(15.,900.,di))+pow(sd,12.)*.05);}
/* la nuit, les fenêtres des bateaux dorent l'eau */if(lu>.01)c+=vec3(1.,.60,.27)*min(lu,1.2)*(1.-uDay)*(.05+.62*smoothstep(.05,.42,abs(sl.x+sl.y*.6)));
/* écume */
float fo=0.;${lac?'':`{float lace=a1.a*.55+texture2D(tN,P*.17+uO[0]*2.).a*.45,gros=texture2D(tN,P*.031+uO[2]).b;
float f=smoothstep(.70,1.05,vCr+(uA-1.)*.16)*smoothstep(.45,.70,gros)*.62*smoothstep(6.,14.,d);
if(d<15.&&d>-1.2){vec2 r=roul(vW.xz-vec2(0.),d-(vW.y-uLv)*.0);float u=r.x,br=smoothstep(4.6,2.1,d)*smoothstep(-.7,.25,d),b1=smoothstep(${n2(CR-.13)},${n2(CR-.02)},u)*smoothstep(${n2(CR+.12)},${n2(CR+.03)},u),tr2=u>${CR}?exp(-(u-${CR})*3.4):0.;f=max(f,r.y*(br*(b1*1.15+tr2*.86)+b1*.42*smoothstep(7.5,4.2,d)*smoothstep(-.5,.2,d)));f=max(f,(1.-smoothstep(.05,.62,abs(d-.10)))*.62*(.6+.4*gros));}
f=max(f*uEc*(1.-mg),eb);float la=clamp(lace*1.25+.22*(gros-.5),0.,1.);fo=smoothstep(1.-f*.98,1.32-f*.95,la+.10*f)*step(.02,f);fo=clamp(fo*(.72+.42*la),0.,1.);}`}
vec3 blanc=vec3(.90,.945,.955)*(uJ*(.80+.34*max(dot(N,L),0.))+uFc*.18);c=mix(c,blanc,fo);
al=max(max(al,F*smoothstep(0.,.5,dp)),fo);al*=smoothstep(-.12,.10,d)+fo*step(d,-.02);
if(des){/* vu de dessous : fenêtre claire au-dessus de soi, miroir turquoise autour */float w=smoothstep(.62,.74,-V.y);c=mix(vec3(.02,.24,.30)*uJ,ciel(normalize(vec3(-V.x*1.2+sl.x,max(-V.y,.05),-V.z*1.2+sl.y)),1.)*vec3(.75,.95,1.),w)+uSc*pow(max(dot(-V,L),0.),60.)*.8;al=1.;}
float ff=1.-exp(-uFd*uFd*di*di);bool sous=cameraPosition.y<uLv-.15;if(!sous){float zz=pow(max(dot(normalize(-V.xz+1e-5),normalize(uSun.xz+1e-5))*.5+.5,0.),3.);c=mix(c,mix(uFc,vec3(1.,.60,.29),uDusk*zz*.5*(1.-uRn)),ff);}al=mix(al,1.,ff);
gl_FragColor=vec4(c,clamp(al,0.,1.));
#include <tonemapping_fragment>
#include <encodings_fragment>
/* sous l'eau : la brume bleue se pose après, comme sur le reste du décor */if(sous)gl_FragColor.rgb=mix(gl_FragColor.rgb,uFc,ff);
}`;
  const mat=lac=>{const m=new T.ShaderMaterial({uniforms:U,vertexShader:VS(lac),fragmentShader:FS(lac),transparent:true,depthWrite:true,side:T.DoubleSide,fog:false,extensions:{derivatives:true}});if(lac)m.uniforms=Object.assign({},U,lac===2?{uKa:{value:.17}}:{uLv:{value:LAKE_LEVEL},uKa:{value:.16}});if(lac===2){m.polygonOffset=true;m.polygonOffsetFactor=1;m.polygonOffsetUnits=6}return m};
  /* ---------- maillage rond : fin sous la caméra, de plus en plus large vers l'horizon ---------- */
  const NA=HI?224:LO?96:144,DA=TAU/NA;U.uDA.value=DA;const g=(()=>{const R=[0];let r=.8;while(r<2700){R.push(r);r*=1+DA*(LO?1.15:1)}for(const q of[3400,4600,7000,12000,24000,60000,170000])R.push(q);const P=new Float32Array((1+(R.length-1)*NA)*3),I=[];for(let j=1;j<R.length;j++)for(let i=0;i<NA;i++){const a=(i+(j%2)*.5)*DA,k=(1+(j-1)*NA+i)*3;P[k]=Math.cos(a)*R[j];P[k+2]=Math.sin(a)*R[j]}
    for(let i=0;i<NA;i++)I.push(0,1+(i+1)%NA,1+i);for(let j=1;j<R.length-1;j++)for(let i=0;i<NA;i++){const o=j%2,a=1+(j-1)*NA+i,b=1+(j-1)*NA+(i+1)%NA,c=a+NA,d=1+j*NA+(i+1)%NA;if(o)I.push(a,b,d,a,d,c);else I.push(a,b,c,b,d,c)}
    const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(P,3));q.setIndex(new T.BufferAttribute(new Uint32Array(I),1));q.boundingSphere=new T.Sphere(new T.Vector3(),2e5);return q})();
  const mM=mat(0),mL=mat(1),mer=new T.Mesh(g,mM);mer.frustumCulled=false;mer.renderOrder=-1;mer.raycast=()=>{};mer.position.y=SL;mer.visible=false;scene.add(mer);
  /* l'ancienne mer plate et l'ancienne houle sont remplacées ; les lacs prennent la nouvelle eau */
  const plate=[];for(const o of scene.children)if(o.isMesh&&o.material===waterMat){if(o.geometry.parameters&&o.geometry.parameters.width===240000)plate.push(o);else if(o.position.y<0){o.material=mL;o.renderOrder=-1;o.receiveShadow=false;plate.lac=(plate.lac||0)+1}}
  /* fleuves : la même eau, calme et un peu plus verte (avant : de grosses taches blanches, comme du métal) */{const mR=mat(2);for(const o of scene.children)if(o.isMesh&&o.material===riverMat){o.material=mR;o.renderOrder=-1;o.receiveShadow=false}}
  if(typeof XSEA!=='undefined'){XSEA.mesh.visible=false;XSEA.S.muet=1;scene.remove(XSEA.mesh)}
  /* ---------- hauteur de l'eau, pour les bateaux et les nageurs ---------- */
  const enFleuve=(x,y)=>{const F=FF,a=Math.floor(x/F.c),b=Math.floor(y/F.c),p=(((b%F.n)+F.n)%F.n)*F.n+((a%F.n)+F.n)%F.n;return F.I[p]===a&&F.J[p]===b?F.R[p]===1:sol(x,y)<SL+1&&fleuve(x,y)};
  function h(x,y,dep){if(enFleuve(x,y))return SL;const t=U.uT.value,d=dep==null?SL-sol(x,y):dep,am=U.uA.value*ss(.5,12,d);let z=SL;if(am>.002)for(const w of WV)z+=w.A*am*Math.sin(w.k*(w.dx*x+w.dz*y)-w.w*t);if(d<15&&d>-.6)z+=hrou(x,y,d);return z}
  function hrou(x,y,d){const al=y*.0102+x*.0031,n=Math.sin(al*2.1+1.3)+.6*Math.sin(al*5.3+x*.004)+.25*Math.sin(al*13.7+.6),th=(KR*Math.sqrt(Math.max(d,0)+.04)+U.uT.value*WR)/6.28318+n*.16,i=Math.floor(th),u=th-i,h1=fr(Math.sin(i*12.9898)*43758.5453),e=cl((.42+.58*h1)*(.72+.28*Math.sin(al*7+i*1.9+Math.sin(al*3)*2)),0,1),g=u<CR?.5*u/CR:.5+.5*(u-CR)/(1-CR);return Math.pow(Math.max(Math.sin(Math.PI*g),0),1.5+3.1*ss(9,2,d))*e*2.15*Math.sqrt(U.uA.value)*ss(15,5,d)*ss(-.5,2.3,d)}
  /* bateau posé sur l'eau : hauteur, tangage et roulis mesurés sous la coque */
  function porte(x,y,hd,L,B,dep){const c=Math.cos(hd),s=Math.sin(hd),a=L*.36,b=B*.42,av=h(x+c*a,y+s*a,dep),ar=h(x-c*a,y-s*a,dep),mi=h(x,y,dep),dr=h(x-s*b,y+c*b,dep),ga=h(x+s*b,y-c*b,dep);return{h:(av+ar+mi+dr+ga)/5,p:Math.atan2(av-ar,2*a),r:Math.atan2(dr-ga,2*b)}}
  /* ---------- chaque image ---------- */
  const S={on:false,pres:0,ms:0},C1=new T.Color();let t0=performance.now();
  /* bateaux proches : rempli par les autres modules ; [x, y, cap, demi-longueur, demi-largeur, vitesse] */
  const BAT=[];
  function tick(){const now=performance.now(),dt=Math.min(.1,(now-t0)/1000);t0=now;U.uT.value+=dt;MERN.U.uTm.value=U.uT.value;const st=W.storm?1:0,cible=.86+(W.rain||0)*.7+st*1.3;U.uA.value+=(cible-U.uA.value)*Math.min(1,dt*.15);MERN.U.uJn.value=CU.uDay.value*(1-(W.rain||0)*.7);
    const cx=camera.position.x,cz=camera.position.z,cy=camera.position.y,ms=LO?1.2:HI?2.4:1.7;
    /* utile seulement s'il y a de la mer autour */remplir(FM,cx,cz,S.pres<2?ms*1.6:ms*.5);let mn=1e9;if((S.k=(S.k||0)+1)%20===1||S.mn==null||S.mn>SL+1&&S.k%4===0){for(let i=0;i<FM.V.length;i+=3)if(FM.I[i]<1e9)mn=Math.min(mn,FM.V[i]);S.mn=mn}const eau=(cx>20000||XGM.ON&&XGM.hors(cx+Math.sign(cx-WCX)*9000,cz+Math.sign(cz-WCY)*9000))&&(S.mn<SL+1||cy>300),lac=S.mn<LAKE_LEVEL+1;S.on=eau;mer.visible=eau;for(const p of plate)p.visible=false;
    if((eau||lac)&&cy<700)remplir(FF,cx,cz,ms);S.pres++;
    mer.position.set(cx,SL,cz);const wF=FF.n*FF.c,wM=FM.n*FM.c;U.uCF.value.set(cx-(FF.ci+.5)*FF.c,cz-(FF.cj+.5)*FF.c,fr(cx/wF),fr(cz/wF));U.uCM.value.set(cx-(FM.ci+.5)*FM.c,cz-(FM.cj+.5)*FM.c,fr(cx/wM),fr(cz/wM));
    CO.forEach((q,i)=>{const a=(q.c*cx+q.d*cz)/q.s,b=(-q.d*cx+q.c*cz)/q.s;U.uO.value[i].set(fr(a+q.v[0]*U.uT.value),fr(b+q.v[1]*U.uT.value))});
    /* lumière reçue par l'eau, couleur du soleil dans les reflets, brume */const sy=Math.max(0,CU.uSun.value.y),dk=CU.uDay.value,du=CU.uDusk.value;U.uJ.value.copy(sun.color).multiplyScalar(sun.intensity*(.10+.55*Math.min(1,sy*1.3)));C1.copy(hemi.color).multiplyScalar(hemi.intensity*.85+.10*dk);U.uJ.value.add(C1);
    U.uSc.value.setRGB(1,.94-.36*du,.84-.56*du).multiplyScalar(dk>.02?(1-(W.rain||0)*.92)*(1-.55*W.clouds*W.clouds)*2.4*ss(-.04,.10,CU.uSun.value.y):0);if(dk<=.25){C1.setRGB(.42,.50,.66).multiplyScalar(.34*(1-dk*4)*(1-W.clouds*.7));U.uSc.value.add(C1)}
    if(scene.fog){U.uFc.value.copy(scene.fog.color);U.uFd.value=scene.fog.density}
    /* les trois bateaux les plus proches creusent l'eau */BAT.sort((a,b)=>((a[0]-cx)**2+(a[1]-cz)**2)-((b[0]-cx)**2+(b[1]-cz)**2));for(let i=0;i<3;i++){const b=BAT[i];if(b&&Math.hypot(b[0]-cx,b[1]-cz)<2200){U.uBo.value[i].set(b[0],b[1],Math.cos(b[2]),Math.sin(b[2]));U.uBp.value[i].set(b[3],b[4],Math.abs(b[5]||0),b[6]||0)}else U.uBp.value[i].set(0,0,0,0)}BAT.length=0;S.ms=performance.now()-now}
  XT.postDay=XT.postDay||[];XT.postDay.push(()=>{try{tick()}catch(e){XERR('mer',e)}});
  return{U,S,h,porte,BAT,mer,mM,mL,FF,FM,sol,WV,tick,remplir}})();
