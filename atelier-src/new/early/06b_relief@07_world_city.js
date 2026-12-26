/* =====================================================================
   RELIEF 3.4 — un pays qui n'est plus plat.
   1) relief continu : grandes collines, croupes, bosses, falaises en gradins, ravins ; plus ou moins
      accidenté selon la région (plaine, savane, désert, jungle, montagne, nord) ;
   2) formes isolées, une par carré d'environ 700 m : creux, trous, fosses, buttes, cratères, crevasses,
      chaos rocheux, pitons, mesas ; monts isolés plus rares et plus grands ;
   3) lieux remarquables : cascades (falaise en fer à cheval, bassin, torrent, étang) et grottes.
   Les villes, routes, voies, aéroports, villages, ton domaine et les îles privées gardent un sol stable.
   ===================================================================== */
const XREL=(()=>{
  const TAU=Math.PI*2;
  /* ---------- caractère des régions (grille de 1000 u, précalculée) ---------- */
  const RS=1000,RW=Math.ceil((WX1-WX0)/RS)+2,RHH=Math.ceil((WY1-WY0)/RS)+2,GR=new Uint8Array(RW*RHH*6);
  {const wk=(k,x,y)=>{let m=0;for(const b of XBIO.B)if(b.k===k){const q=XBIO.w(b,x,y);if(q>m)m=q}return m};
    for(let j=0;j<RHH;j++)for(let i=0;i<RW;i++){const x=WX0+i*RS,y=WY0+j*RS,k=(j*RW+i)*6;
      GR[k]=255*clamp((fbm(x*.00009+31,y*.00009-17,2)-.3)/.4,0,1);GR[k+1]=255*wk('desert',x,y);GR[k+2]=255*wk('savane',x,y);GR[k+3]=255*wk('jungle',x,y);GR[k+4]=255*coldAt(y);GR[k+5]=255*Math.max(wk('prairie',x,y),wk('lagon',x,y))}}
  let r0=0,rD=0,rS=0,rJ=0,rC=0,rP=0;
  function smp(x,y){if(XGM.ON&&(x<WX0||x>WX1||y<WY0||y>WY1)){const g=XGM.reg(x,y);r0=g[0];rD=g[1];rS=g[2];rJ=g[3];rC=g[4];rP=g[5];return}let u=(x-WX0)/RS,v=(y-WY0)/RS;u=u<0?0:u>RW-1.001?RW-1.001:u;v=v<0?0:v>RHH-1.001?RHH-1.001:v;const i=u|0,j=v|0,fu=u-i,fv=v-j,k=(j*RW+i)*6,q=k+RW*6,a=(1-fu)*(1-fv)/255,b=fu*(1-fv)/255,c=(1-fu)*fv/255,d=fu*fv/255;
    r0=GR[k]*a+GR[k+6]*b+GR[q]*c+GR[q+6]*d;rD=GR[k+1]*a+GR[k+7]*b+GR[q+1]*c+GR[q+7]*d;rS=GR[k+2]*a+GR[k+8]*b+GR[q+2]*c+GR[q+8]*d;rJ=GR[k+3]*a+GR[k+9]*b+GR[q+3]*c+GR[q+9]*d;rC=GR[k+4]*a+GR[k+10]*b+GR[q+4]*c+GR[q+10]*d;rP=GR[k+5]*a+GR[k+11]*b+GR[q+5]*c+GR[q+11]*d}
  /* ---------- zones gardées comme avant ---------- */
  function mask(x,y){let k=1;const ex=x-ESTATE.x,ey=y-ESTATE.y;if(ex<4400&&ex>-4400&&ey<4400&&ey>-4400)k=sstep(2300,4200,Math.hypot(ex,ey));
    const dx=x-RESERVOIR.x,dy=y-RESERVOIR.y-1800;if(dx<5400&&dx>-5400&&dy<5400&&dy>-5400)k=Math.min(k,sstep(3200,5200,Math.hypot(dx,dy)));
    if(x>74000)for(const I of XMAP.ISLES){const d=Math.hypot(x-I.x,y-I.y);if(d<I.r*1.7)k=Math.min(k,.1+.9*sstep(I.r*1.1,I.r*1.7,d))}
    if(x<-115000&&x>-135500&&y>-6000&&y<12000){const du=XDUNE.m(x,y);if(du>0)k*=1-du}
    return k}
  /* ---------- 1) relief continu ---------- */
  function base(x,y){smp(x,y);const R=r0,calm=1-.5*rS-.42*rP;
    const qx=vnoise(x*.00042+3.7,y*.00042-1.3)-.5,qy=vnoise(x*.00042-8.1,y*.00042+5.9)-.5,X=x+qx*1100,Y=y+qy*1100;
    const a=fbm(X*.00031,Y*.00031,2),b=1-Math.abs(vnoise(X*.00118+9,Y*.00118-4)*2-1),c=vnoise(X*.0049,Y*.0049)*.62+vnoise(X*.0113+5,Y*.0113)*.26+vnoise(x*.027-3,y*.027+8)*.12;
    let h=13+Math.max(0,a-.27)*(130+460*R*R+130*rJ+150*rC)*calm+b*b*(18+70*R)*calm*(.35+a)+(c-.36)*(12+22*R);
    // falaises : le terrain monte par marches de 14 à 28 m dans certaines régions
    const tz=clamp(sstep(.55,.66,vnoise(x*.00023-50,y*.00023+21))*(.3+.7*R)+rD*.55,0,1)*(1-rP*.7);
    if(tz>.02){const H=32+30*R,t=(h+c*12)/H,f=Math.floor(t),s=sstep(.38,.62,t-f);h=lerp(h,(f+s)*H+(c-.4)*7,tz)}
    // ravins : sillons sinueux, profonds de 10 à 40 m, avec un fond plat de cailloux
    const vz=sstep(.4,.56,vnoise(x*.00019+77,y*.00019-31))*(1-rP*.6);
    if(vz>.02){const rv=Math.abs(vnoise(X*.00058+40,Y*.00058-13)-.5),w=.022+.03*c;if(rv<w)h-=(24+66*R)*vz*sstep(0,.62,1-rv/w)}
    return h}
  /* ---------- 2) formes isolées ---------- */
  const FC=1500,FM=new Map(),MC=6400,MM=new Map();
  function feat(ci,cj){const key=ci*70001+cj;let f=FM.get(key);if(f!==undefined)return f;f=null;
    if(ihash(ci,cj,601)<.84){const x=(ci+.24+ihash(ci,cj,602)*.52)*FC,y=(cj+.24+ihash(ci,cj,603)*.52)*FC,t=ihash(ci,cj,604),a=ihash(ci,cj,605)*TAU,s=ihash(ci,cj,606);smp(x,y);
      const k=rC>.45?(t<.42?'crevasse':t<.58?'butte':t<.72?'fosse':t<.86?'chaos':'creux'):rD>.4?(t<.36?'mesa':t<.52?'cratere':t<.68?'crevasse':t<.84?'chaos':'fosse'):rJ>.45?(t<.36?'pitons':t<.52?'trou':t<.68?'fosse':t<.84?'creux':'butte'):rS>.4?(t<.34?'chaos':t<.54?'butte':t<.72?'creux':t<.86?'mesa':'crevasse'):
        (t<.17?'creux':t<.33?'trou':t<.47?'fosse':t<.62?'butte':t<.76?'crevasse':t<.86?'cratere':'chaos');
      f={x,y,k,a,s,c:Math.cos(a),d:Math.sin(a),i:ci*13.7+cj*5.3};
      f.R=k==='creux'?90+s*180:k==='trou'?(24+s*34)*3.6:k==='fosse'?230+s*70:k==='butte'?(70+s*170):k==='crevasse'?300:k==='cratere'?(80+s*100)*1.5:k==='chaos'?110+s*140:k==='mesa'?160+s*140:290}
    FM.set(key,f);return f}
  function shape(f,x,y,h){const dx=x-f.x,dy=y-f.y,d=Math.hypot(dx,dy);if(d>f.R)return h;const s=f.s,q=d/f.R;
    if(f.k==='creux'){const p=1-q*q;return h-(14+s*30)*p*p}
    if(f.k==='butte'){const n=vnoise(x*.02+f.i,y*.02),p=1-q*q;return h+(18+s*46)*p*p*(.75+.5*n)}
    if(f.k==='trou'){// aven aux parois raides, avec un éboulis d'un côté pour remonter
      const r=24+s*34,da=Math.atan2(-dx*f.d+dy*f.c,dx*f.c+dy*f.d),n=1+(vnoise(x*.05+f.i,y*.05)-.5)*.35,rr=r*(1+2.3*Math.exp(-(da/.5)*(da/.5)))*n;return h-(34+s*50)*(1-sstep(r*.7,Math.max(rr,r*1.05),d))}
    const u=dx*f.c+dy*f.d,v=-dx*f.d+dy*f.c;
    if(f.k==='fosse'){const L=90+s*80,W=22+s*20,n=(vnoise(u*.03+f.i,v*.03)-.5)*12,dd=Math.hypot(Math.max(0,Math.abs(u)-L),v+n);const ramp=1-clamp((u-L*.1)/(L*1.0),0,1);return h-(28+s*34)*(1-sstep(W*.5,W*1.25,dd))*ramp}
    if(f.k==='crevasse'){// faille étroite et profonde ; on en sort par le bout qui remonte
      const L=150+s*110,m=(vnoise(u*.018+f.i,3.3)-.5)*46+(vnoise(u*.07+f.i,9.1)-.5)*9,W=(9+s*8)*(1-.55*Math.pow(Math.abs(u)/L,2)),dd=Math.abs(v-m);if(Math.abs(u)>=L)return h;
      const ramp=1-clamp((u-L*.35)/(L*.62),0,1);return h-(44+s*52)*(1-sstep(W*.45,W*1.35,dd))*ramp*sstep(-L,-L*.9,u)}
    if(f.k==='cratere'){const r=80+s*100,e=(d-r)/(r*.2),n=vnoise(x*.03+f.i,y*.03);return h+(9+s*15)*Math.exp(-e*e)*(.7+.6*n)-(d<r?(14+s*26)*(1-(d/r)*(d/r)):0)}
    if(f.k==='chaos'){const p=sstep(1,.45,q),n=vnoise(x*.055+f.i,y*.055),m=vnoise(x*.021,y*.021+f.i);return h+p*(4+Math.pow(n,2.2)*(22+s*20)+m*9)}
    if(f.k==='mesa'){const n=(vnoise(x*.012+f.i,y*.012)-.5)*.34+(vnoise(x*.05,y*.05+f.i)-.5)*.08;return h+(52+s*96)*(.82*sstep(.86,.72,q+n)+.18*sstep(1,.7,q))}
    // pitons : quatre tours de calcaire couvertes de jungle
    let m=0;for(let k=0;k<4;k++){const a=k*1.7+f.a,rr=k?70+ihash(k,f.i|0,71)*110:0,px=f.x+Math.cos(a)*rr,py=f.y+Math.sin(a)*rr,r=42+ihash(k,f.i|0,72)*34,H=60+ihash(k,f.i|0,73)*95,e=Math.hypot(x-px,y-py)/r+(vnoise(x*.03+k,y*.03)-.5)*.3;if(e<1){const w=H*sstep(1,.55,e)*(1-.18*e*e);if(w>m)m=w}}
    return h+m}
  function mont(ci,cj){const key=ci*70001+cj;let f=MM.get(key);if(f!==undefined)return f;f=null;
    if(ihash(ci,cj,641)<.46){const x=(ci+.28+ihash(ci,cj,642)*.44)*MC,y=(cj+.28+ihash(ci,cj,643)*.44)*MC,s=ihash(ci,cj,644);f={x,y,s,a:ihash(ci,cj,645)*TAU,r:480+s*760,H:170+ihash(ci,cj,646)*330,e:.62+ihash(ci,cj,647)*.38,i:ci*3.1+cj*7.7};f.c=Math.cos(f.a);f.d=Math.sin(f.a)}
    MM.set(key,f);return f}
  function montH(f,x,y){const dx=x-f.x,dy=y-f.y;if(dx>f.r||dx<-f.r||dy>f.r||dy<-f.r)return 0;const u=(dx*f.c+dy*f.d)/f.r,v=(-dx*f.d+dy*f.c)/(f.r*f.e),q=Math.hypot(u,v);if(q>=1)return 0;
    const rg=ridged(x*.0021+f.i,y*.0021-f.i,3),p=1-q;return f.H*(p*p*(3-2*p))*(.5+.62*rg)}
  /* villages de campagne (89_pays) : même calcul de position, sol presque plat sous les maisons */
  const VC=2600,VH=new Map();
  function village(x,y){const ci=Math.floor(x/VC),cj=Math.floor(y/VC),key=ci*70001+cj;let v=VH.get(key);if(v===undefined){v=null;if(ihash(ci,cj,901)<.58){const cx=(ci+.18+ihash(ci,cj,902)*.64)*VC,cy=(cj+.18+ihash(ci,cj,903)*.64)*VC;v={x:cx,y:cy,h:base(cx,cy)}}VH.set(key,v)}return v}
  const ON=typeof XED==='undefined'||!XED.noRelief;
  function rel(x,y){if(!ON)return 0;const k=mask(x,y);if(k<=.002)return 0;const vi=village(x,y);let vw=0;if(vi){const d=Math.hypot(x-vi.x,y-vi.y);if(d<430)vw=1-sstep(210,430,d)}
    let h=base(x,y);if(vw<1){const f=feat(Math.floor(x/FC),Math.floor(y/FC));if(f)h=shape(f,x,y,h);const m=mont(Math.floor(x/MC),Math.floor(y/MC));if(m)h+=montH(m,x,y)}
    if(vw>0)h=lerp(h,vi.h+(h-vi.h)*.1,vw);
    // jamais sous le niveau de l'eau : le fond des trous reste sec
    if(h<9)h=2.4+6.6*Math.exp((h-9)/6.6);
    return h*k}
  XRELF=rel;
  /* ---------- 3) lieux remarquables ---------- */
  const FALLS=[],CAVES=[];
  // grille des lieux : chaque lieu est rangé dans toutes les cases qu'il touche
  const SH=(()=>{const C=600,M=new Map(),K=(i,j)=>i*70001+j;return{add(x,y,S){const R=S.R+120;for(let i=Math.floor((x-R)/C);i<=Math.floor((x+R)/C);i++)for(let j=Math.floor((y-R)/C);j<=Math.floor((y+R)/C);j++){const k=K(i,j);let a=M.get(k);if(!a)M.set(k,a=[]);a.push(S)}},
    each(x,y,r,f){const a=M.get(K(Math.floor(x/C),Math.floor(y/C)));if(!a)return;for(const S of a){const v=f(S);if(v!==undefined)return v}},at:(x,y)=>M.get(K(Math.floor(x/C),Math.floor(y/C)))}})();
  const rot=(S,x,y)=>{const dx=x-S.x,dy=y-S.y;return[dx*S.c+dy*S.s,-dx*S.s+dy*S.c]},abs=(S,u,v)=>[S.x+u*S.c-v*S.s,S.y+u*S.s+v*S.c];
  /* cascade : u vers l'aval, v en travers ; falaise vers u=0, bassin, torrent, petit saut, étang */
  const edge=(S,v)=>-S.W*1.15*Math.exp(-(v/(S.W*1.05))*(v/(S.W*1.05)))+(vnoise(v*.03+S.i,2.1)-.5)*22+(vnoise(v*.08+S.i,7.7)-.5)*3;
  const strm=(S,u)=>Math.sin((u-40)/95+S.i)*Math.min(34,Math.max(0,u-40)*.3);       // axe du torrent en aval
  const strmU=(S,u)=>Math.sin(-u/120+S.i*2)*Math.min(26,Math.max(0,-u-S.W*1.4)*.25);  // axe du ruisseau en amont
  function fallH(S,x,y,h){const[u,v]=rot(S,x,y),r=Math.hypot(u,v);if(r>S.R)return h;const w=1-sstep(S.R*.66,S.R,r+(vnoise(x*.01,y*.01)-.5)*60);if(w<=0)return h;
    const e=edge(S,v),P=sstep(12,-7,u-e),n=vnoise(x*.045,y*.045),n2=vnoise(x*.013+S.i,y*.013);
    const T=S.H*(1-sstep(.5,1,Math.abs(v)/(S.R*.72)))*(1-sstep(.45,1,-u/(S.R*.86)));
    let q=S.hb+n2*7*(1-P)+T*P+(n-.5)*26*P*(1-P)+n*3*P*P;
    // éboulis au pied de la falaise, hors du bassin
    if(u>e-4&&u<e+46){const k=1-(u-e)/46;q+=k*k*Math.min(26,T*.22)*(.35+n)*sstep(S.W*.55,S.W*1.05,Math.abs(v))}
    // berges relevées autour de l'eau
    const px=(u-S.pu)/S.pr,py=v/(S.pr*1.12),pd=Math.hypot(px,py)+(n-.5)*.14;
    if(pd<1.35)q=lerp(q,pd<1?S.L1-1.2-S.dp*(1-pd*pd):S.L1+.9+n*2,1-sstep(1.05,1.35,pd));
    if(u>S.pu+S.pr*.6&&u<S.u3){const dv=Math.abs(v-strm(S,u)),hw=S.sw*(1+.35*(n-.5)),lv=u<S.u2?S.L1:S.L2;const k=1-sstep(hw,hw*2.6,dv);if(k>0)q=lerp(q,lv-1.1-2.2*(1-Math.min(1,dv/hw)),k)}
    if(u>S.u2-2){const k=sstep(S.u2-6,S.u2+10,u);q=lerp(q,Math.min(q,S.L2+3.4+n2*7),k*(1-sstep(90,190,Math.abs(v-strm(S,u)))))}
    const ed=Math.hypot(u-S.u3-S.er*.7,v-strm(S,S.u3))/S.er+(n2-.5)*.3;if(ed<1.4)q=lerp(q,ed<1?S.L2-1.2-9*(1-ed*ed):S.L2+.8+n*1.6,1-sstep(1.05,1.4,ed));
    // ruisseau du haut
    {const sd=Math.hypot(u+S.R*.36,v-strmU(S,-S.R*.36))/(S.sw*1.5+9)+(n-.5)*.2;if(sd<1.35)q=lerp(q,sd<1?S.L0-1.4-3*(1-sd*sd):S.L0+.7+n*1.5,1-sstep(1,1.35,sd))}
    if(P>.5&&u>-S.R*.36){const uw=u>-S.W*2.2?lerp(S.W*.5,S.sw*.8,sstep(S.W*1.1,S.W*2.2,-u)):S.sw*.8,dv=Math.abs(v-strmU(S,u)),k=1-sstep(uw,uw*1.9,dv);if(k>0)q=lerp(q,S.L0-1.3-1.2*(1-Math.min(1,dv/uw)),k)}
    return lerp(h,q,w)}
  function fallW(S,x,y){const[u,v]=rot(S,x,y);if(Math.hypot(u,v)>S.R*.98)return null;
    if(Math.hypot((u-S.pu)/S.pr,v/(S.pr*1.12))<1.1)return{surf:S.L1,S,k:'bassin'};
    if(Math.hypot(u-S.u3-S.er*.7,v-strm(S,S.u3))<S.er*1.1)return{surf:S.L2,S,k:'etang'};
    if(u>S.pu&&u<S.u3+S.er*.4&&Math.abs(v-strm(S,u))<S.sw*1.5)return{surf:u<S.u2?S.L1:S.L2,S,k:'torrent',fx:S.c,fy:S.s};
    if(Math.hypot(u+S.R*.36,v-strmU(S,-S.R*.36))<S.sw*1.5+10)return{surf:S.L0,S,k:'source'};
    if(u<edge(S,v)-2&&u>-S.R*.36&&Math.abs(v-strmU(S,u))<S.W*.62)return{surf:S.L0,S,k:'ruisseau',fx:S.c,fy:S.s};return null}
  /* grotte : u vers l'extérieur ; paroi rocheuse à u=0, colline derrière, entrée au centre */
  function caveH(S,x,y,h){const[u,v]=rot(S,x,y),r=Math.hypot(u+60,v);if(r>S.R)return h;const w=1-sstep(S.R*.68,S.R,r+(vnoise(x*.01,y*.01)-.5)*40);if(w<=0)return h;
    const e=(vnoise(v*.04+S.i,1.7)-.5)*30*sstep(10,34,Math.abs(v)),P=sstep(6,-6,u-e),n=vnoise(x*.045,y*.045),n2=vnoise(x*.014+S.i,y*.014);
    const T=S.H*(1-sstep(.42,1,Math.abs(v)/(S.R*.66)))*(1-sstep(.4,1,-u/(S.R*.95)))*(.86+.3*n2);let q=S.hb+T*P+(1-P)*n2*8*sstep(14,60,Math.abs(v)+Math.max(0,u-120))+(n-.5)*36*P*(1-P)*sstep(9,20,Math.abs(v))+n*2.6*P*P;
    // chemin d'accès dégagé devant l'entrée
    if(u>-14){const k=1-sstep(9,26,Math.abs(v));q=lerp(q,S.hb+(u>10?n*.5:0),k*(1-sstep(150,240,u))*sstep(8,2,-u-6))}
    return lerp(h,q,w)}
  /* plates-formes nivelées ajoutées en cours de jeu (pas de tir, villages cachés, terrains achetés) */
  const PC=600,PM=new Map();let nPad=0;
  function pad(x,y,R,ramp,h){if(!ON)return null;const P={x,y,R,r:ramp||R*.8,h:h==null?groundH(x,y):h};const T=P.R+P.r;for(let i=Math.floor((x-T)/PC);i<=Math.floor((x+T)/PC);i++)for(let j=Math.floor((y-T)/PC);j<=Math.floor((y+T)/PC);j++){const k=i*70001+j;let a=PM.get(k);if(!a)PM.set(k,a=[]);a.push(P)}nPad++;try{if(typeof terrDirty==='function')terrDirty(x,y,T)}catch(e){}return P}
  function padH(h,x,y){const a=PM.get(Math.floor(x/PC)*70001+Math.floor(y/PC));if(a)for(const P of a){const d=Math.hypot(x-P.x,y-P.y);if(d<P.R+P.r)h=lerp(P.h,h,sstep(P.R,P.R+P.r,d))}return h}
  // calcul fait avec le sol d'avant (pour retrouver les mêmes emplacements que dans les anciennes parties)
  function flatWorld(f){const a=XRELF,b=XRELZ;XRELF=null;XRELZ=null;try{return f()}finally{XRELF=a;XRELZ=b}}
  function zfin(h,x,y){return SH.each(x,y,20,S=>{if(Math.abs(x-S.x)<S.R+80&&Math.abs(y-S.y)<S.R+80){const q=S.fall?fallH(S,x,y,h):caveH(S,x,y,h);if(q!==h)return q}})}
  /* choix des lieux : un site dégagé, loin des routes, des voies, des villages et de l'eau */
  function free(x,y,R){if(x<WX0+4000||x>WX1-4000||y<WY0+4000||y>WY1-4000)return false;if(mask(x,y)<.99)return false;for(let k=0;k<20;k++){const a=k*2.4,r=R*Math.sqrt((k+.5)/20)*1.12,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(flatW(px,py)<.985||voidUnder(px,py)<-.5)return false;const vi=village(px,py);if(vi&&Math.hypot(vi.x-px,vi.y-py)<330)return false}
    if(x>50000&&seaD(x,y)>-R*2.4)return false;for(const S of FALLS.concat(CAVES))if(Math.hypot(S.x-x,S.y-y)<S.R+R+200)return false;return true}
  function find(cx,cy,r0,r1,R,rnd,mx){for(let t=0;t<420;t++){const a=rnd()*TAU,d=r0+(r1-r0)*Math.sqrt(rnd()),x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d;if(!free(x,y,R))continue;if(massifH(x,y)>(mx||90))continue;return[x,y]}return null}
  const hAt=(x,y)=>carveH(hillsH(x,y)*flatW(x,y)+massifH(x,y),x,y);
  function mkFall(o){const rnd=mulberry(o.seed);const p=find(o.x,o.y,o.r0,o.r1,o.R||620,rnd,o.mx);if(!p)return null;const a=rnd()*TAU,W=o.W||34+rnd()*26,H=o.H||90+rnd()*70,S={fall:1,n:o.n,ci:o.ci,x:p[0],y:p[1],a,c:Math.cos(a),s:Math.sin(a),R:o.R||620,W,H,i:rnd()*50,big:o.big||0};
    S.hb=Math.max(24,Math.round(hAt(...abs(S,S.R*.55,0))));S.pr=W*1.15+14;S.pu=-W*.95+S.pr*.78;S.dp=11+W*.12;S.sw=8+W*.16;S.u2=S.pu+S.pr+70+rnd()*40;S.er=48+W*.55;S.u3=Math.min(S.R*.62,S.u2+150+rnd()*50)-S.er*.2;S.L1=S.hb-1.6;S.L2=S.hb-11;S.L0=S.hb+S.H-1.2;FALLS.push(S);SH.add(S.x,S.y,S);return S}
  function mkCave(o){const rnd=mulberry(o.seed),R=o.R||400,p=find(o.x,o.y,o.r0,o.r1,R,rnd,o.mx);if(!p)return null;const a=rnd()*TAU,S={cave:1,n:o.n,ci:o.ci,k:o.k,x:p[0],y:p[1],a,c:Math.cos(a),s:Math.sin(a),R,H:62+rnd()*34,i:rnd()*50,seed:o.seed};
    S.hb=Math.max(20,Math.round(hAt(...abs(S,60,0))));CAVES.push(S);SH.add(S.x,S.y,S);return S}
  if(ON){const FN={M:'Cascade du Sanglier',P:'Chute de l’Alizé',V:'Voile de la Mariée',B:'Saut du Moulin',H:'Cascade des Brumes',N:'Chute de Cristal',D:'Cascade de l’Oasis',S:'Saut du Lion',T:'Chutes de Tropica',L:'Cascade du Lagon',G:'Chute Gelée',A:'Cascade des Alizés',O:'Saut du Couchant',R:'Chute de la Prairie',Q:'Cascade des Palétuviers',K:'Saut des Aigles',E:'Grandes Chutes d’Équatoria'},
      CN={M:['Grotte des Chauves-Souris','grotte'],P:['Grotte du Corsaire','tresor'],V:['Mine du Val-d’Argent','mine'],B:['Grotte de la Source','lac'],H:['Grotte aux Cristaux','cristal'],N:['Grotte de Glace','glace'],D:['Tombeau des Sables','tresor'],S:['Grotte aux Lions','grotte'],T:['Grotte du Volcan','lave'],L:['Grotte Bleue','lac'],G:['Palais de Givre','glace'],A:['Trou du Pirate','tresor'],O:['Mine du Couchant','mine'],R:['Grotte des Bisons','grotte'],Q:['Grotte des Racines','lac'],K:['Gouffre d’Altavie','cristal'],E:['Grotte des Orchidées','lac']};
    CITIES.forEach((c,q)=>{const t=c.town,m=Math.max(t.w,t.h)/2,big=c.id==='E'||c.id==='T';
      const F=mkFall({n:FN[c.id]||'Cascade de '+c.name,ci:q,x:t.x,y:t.y,r0:m+1500,r1:m+9000,seed:7100+q*31,W:c.id==='E'?150:c.id==='T'?104:0,H:big?230:0,R:big?860:620,big:big?1:0});
      const k=CN[c.id]||['Grotte de '+c.name,'grotte'];mkCave({n:k[0],k:k[1],ci:q,x:t.x,y:t.y,r0:m+1200,r1:m+8000,seed:8200+q*37})});
    // quelques sites de plus, loin des villes
    [['Chutes du Géant',-150000,-60000,1,150,300],['Saut de la Sierra',-205000,95000,0,60,190],['Cascade du Bout du Monde',30000,150000,0,70,210],['Chute des Prairies',-185000,30000,0,44,120],['Saut du Sud',-90000,125000,0,56,160],['Cascade du Grand Nord',-55000,-112000,0,52,170]].forEach((q,i)=>mkFall({n:q[0],x:q[1],y:q[2],r0:0,r1:22000,seed:9300+i*41,W:q[4],H:q[5],R:q[3]?1050:680,big:q[3],mx:400}));
    [['Grotte Perdue','cristal',-140000,30000],['Mine Abandonnée','mine',-60000,60000],['Grotte du Dragon','lave',-30000,115000],['Caverne du Grand Lac','lac',-170000,-30000]].forEach((q,i)=>mkCave({n:q[0],k:q[1],x:q[2],y:q[3],r0:0,r1:20000,seed:9700+i*43,mx:400}));
    if(FALLS.length+CAVES.length)XRELZ=(h,x,y)=>{const q=zfin(h,x,y);if(q!==undefined)h=q;return nPad?padH(h,x,y):h};
    XWETF=(x,y)=>!!SH.each(x,y,20,S=>S.fall&&fallW(S,x,y)?true:undefined)}
  const water=(x,y)=>SH.each(x,y,20,S=>S.fall?fallW(S,x,y)||undefined:undefined);
  // un lieu remarquable tout près (végétation, arbres : garder dégagés l'eau, la falaise et l'entrée)
  const clearAt=(x,y,m)=>SH.each(x,y,m,S=>{const[u,v]=rot(S,x,y);if(S.cave)return u>-26&&u<130&&Math.abs(v)<22+m?true:undefined;if(Math.hypot(u,v)>S.R)return;return fallW(S,x,y)||Math.abs(u-edge(S,v))<16+m||Math.hypot(u-S.pu,v)<S.pr*1.35+m?true:undefined});
  const slope=(x,y,e)=>{e=e||9;const a=groundH(x+e,y)-groundH(x-e,y),b=groundH(x,y+e)-groundH(x,y-e);return Math.hypot(a,b)/(2*e)};
  /* arêtes nettes (3.8l) : un sommet du maillage tout proche d'une falaise est ramené pile sur l'arête du haut ou du pied, quelle que soit la taille des mailles */
  const vif=(S,u,v)=>S.fall?S.H*(1-sstep(.5,1,Math.abs(v)/(S.R*.72)))*(1-sstep(.45,1,-u/(S.R*.86)))>7:S.H*(1-sstep(.42,1,Math.abs(v)/(S.R*.66)))*(1-sstep(.4,1,-u/(S.R*.95)))>7;
  const bord=(S,v)=>S.fall?edge(S,v):(vnoise(v*.04+S.i,1.7)-.5)*30*sstep(10,34,Math.abs(v));
  const sites=(x0,y0,x1,y1)=>{const L=[];if(!ON)return L;for(let i=Math.floor(x0/600);i<=Math.floor(x1/600);i++)for(let j=Math.floor(y0/600);j<=Math.floor(y1/600);j++){const a=SH.at(i*600+1,j*600+1);if(a)for(const S of a)if(!L.includes(S))L.push(S)}return L};
  const net=(L,x,y,d,o)=>{const h1=Math.max(d*.5,d*1.1-8.5);for(const S of L){const[u,v]=rot(S,x,y);if(Math.hypot(S.fall?u:u+60,v)>S.R*.97||!vif(S,u,v))continue;const du=u-bord(S,v),kp=S.fall?0:1-sstep(9,26,Math.abs(v)),a=S.fall?-7.6:lerp(-6.5,-14.6,kp),b=S.fall?12.6:lerp(6.5,-7.4,kp);/* devant l'entrée d'une grotte, la paroi est en retrait */if(du<a-h1||du>b+h1)continue;const t=du<(a+b)/2-1?a:b;o[0]=x+(t-du)*S.c;o[1]=y+(t-du)*S.s;return true}return false};
  const pres=(x,y,d)=>{const a=ON&&SH.at(x,y);if(!a)return false;for(const S of a){const[u,v]=rot(S,x,y);if(Math.hypot(S.fall?u:u+60,v)>S.R*.97)continue;const du=u-bord(S,v);if(du>(S.fall?-8:-15)-d*2&&du<13+d*2&&vif(S,u,v))return true}return false};
  return{on:ON,sites,net,pres,village,pad,flatWorld,rel,base,feat,mont,mask,FALLS,CAVES,SH,rot,abs,edge,strm,strmU,water,fallW,clearAt,slope,FC,MC,smp:(x,y)=>{smp(x,y);return{r:r0,desert:rD,savane:rS,jungle:rJ,froid:rC,doux:rP}}}})();
