/* AI : petites fonctions de mise en scène pour les épisodes */
window.AI=(()=>{const D=ME._d,PL=ME.PL,K=D.K,cos=Math.cos,sin=Math.sin,lp=(a,b,u)=>a+(b-a)*u,dx=u=>u*u*(3-2*u),R={};
  R.lp=lp;R.dx=dx;
  /* décor de base puis petite attente */
  R.pos=(x,y,hd,o)=>REG.decor(Object.assign({p:[x,y],hd},o||{}));
  /* caméra autour du joueur : angles par rapport à son regard (0 = de face) */
  R.per=o=>(u,t)=>{const G=D.ME3,e=o.lin?u:dx(u),a=(o.fix!=null?o.fix:PL.hd)+lp(o.a0,o.a1==null?o.a0:o.a1,e),d=lp(o.d0,o.d1==null?o.d0:o.d1,e),h=lp(o.h0,o.h1==null?o.h0:o.h1,e),b=o.b!=null?o.b:G.position.y,x=G.position.x,y=G.position.z;return[x+cos(a)*d,b+h,y+sin(a)*d,x+cos(PL.hd)*(o.av||0)+cos(PL.hd+1.57)*(o.co||0),b+(o.lh==null?2.7:o.lh),y+sin(PL.hd)*(o.av||0)+sin(PL.hd+1.57)*(o.co||0),o.f||44,o.cs]};
  /* caméra autour d'un objet qui bouge : g() rend {x,y,h,hd} */
  R.obj=(g,o)=>(u,t)=>{const q=g(),e=o.lin?u:dx(u),a=q.hd+lp(o.a0,o.a1==null?o.a0:o.a1,e),d=lp(o.d0,o.d1==null?o.d0:o.d1,e),h=lp(o.h0,o.h1==null?o.h0:o.h1,e);return[q.x+cos(a)*d,q.h+h,q.y+sin(a)*d,q.x+cos(q.hd)*(o.av||0),q.h+(o.lh==null?1.5:o.lh),q.y+sin(q.hd)*(o.av||0),o.f||44,o.cs]};
  /* caméra d'un point à un autre */
  R.va=(a,b,f,cs)=>(u,t)=>{const e=dx(u)*.8+u*.2;return[...a.map((v,i)=>lp(v,b[i],e)),f||46,cs]};
  R.orb=(x,y,h,o)=>(u,t)=>{const e=dx(u)*.7+u*.3,a=lp(o.a0,o.a1,e),d=lp(o.d0,o.d1==null?o.d0:o.d1,e),z=lp(o.h0,o.h1==null?o.h0:o.h1,e);return[x+cos(a)*d,h+z,y+sin(a)*d,x,h+(o.lh||0),y,o.f||46,o.cs]};
  /* marcher ou courir */
  R.marche=(c)=>{K.ArrowUp=1;K.KeyW=1;K.ShiftLeft=c?1:0;PL.vit=PL.vit||{v:100,f:100,e:100};PL.vit.e=100};
  R.stop=()=>{for(const k in K)K[k]=0};
  R.tel=()=>{REG.app('');return 1};
  /* intérieur d'un lieu : caméra dans son repère, d'un point à un autre */
  R.inn=(k,n,lev,A0,B0,A1,B1,o)=>{o=o||{};const r=INN(k,n,lev,A0,B0,o);const S=INTX.S,p=S.cur,y=p.y0+S.B.R.y,P=(A,B)=>{const w=INTX.toW(p,A[0],A[1]),l=INTX.toW(p,B[0],B[1]);return[w[0],y+A[2],w[1],l[0],y+B[2],l[1]]},a=P(A0,B0),b=P(A1||A0,B1||B0);window.__camFn=R.va(a,b,o.fov||62,20);for(let i=0;i<(o.n||24);i++)REG.sim(1,.045);return r};
  /* une rue de la ville c : sur le trottoir du côté dx, de y0 vers y1 */
  R.train=(T,s0,v)=>{T.s=s0;T.dwell=0;T.kmh=v/KMH;T.v=v};
  return R})();
/* films de fond : le personnage au téléphone, à différents endroits */
window.TELF=(x,y,hd,o)=>{o=o||{};AI.pos(x,y,hd,Object.assign({h:10.6,n:26,ch:260},o));AI.tel();REG.sim(16,.05);HUI();const s=o.s==null?1:o.s;window.__camFn=AI.per({a0:.62*s,a1:.38*s,d0:o.d||9.5,d1:(o.d||9.5)*.92,h0:3.6,h1:3.3,lh:2.55,co:-1.9*s,f:o.f||38});return JSON.stringify([PL_mode(),XT.errs.slice(-2).map(e=>e.m)])};
window.PL_mode=()=>ME.PL.mode;1
/* intérieur cadré tout seul : fractions de la pièce (0..1 en largeur, 0 = fond, 1 = porte) */
AI.sal=(k,n,lev,a0,b0,a1,b1,o)=>{o=o||{};INN(typeof k==='function'?k():k,n,lev,[0,5,5],[0,0,2],Object.assign({re:1},o));const R=INTX.S.B.R,F=v=>[R.u0+(R.u1-R.u0)*v[0],R.v1*v[1],v[2]];return AI.inn(INTX.S.cur,0,lev,F(a0),F(b0),F(a1||a0),F(b1||b0),o)};
/* un véhicule du joueur roule tout seul sur une rue, à v km/h */
AI.roule=(c,v)=>{c.v=v*KMH;c.x+=0};
/* point d'une grande ligne */
AI.voie=(T,s)=>{const P=T.path,q=pointAt(P,((s%P.len)+P.len)%P.len);return{x:q.x,y:q.y,a:q.a,h:T.mag||T.lead||P===MAG?MAGY:q.h!=null?q.h:gH(q.x,q.y)}};1
/* la Céleste du joueur sur une route : 'camp' (campagne), 'ville', 'expo' (posée) ; CELV() la fait rouler */
window.CELO=()=>{const c=CELC();return{x:c.x,y:c.y,h:c.g.position.y,hd:c.hd}};
window.CELROUTE=(ou,v,md)=>{const c=CELC(),P=ME.PL;let E=null;
  if(ou==='camp'){const L=TE.filter(e=>!(e.a.city>=0&&e.b.city>=0&&e.a.city===e.b.city)&&e.len>1300&&!e.virt&&!e.hw&&!e.auto&&e.a.y>-40000&&e.b.y<70000&&e.a.x>-60000).sort((a,b)=>b.len-a.len);let b=null,bs=-1;for(const e of L.slice(0,2500)){const p=edgePt(e,e.len*.4,null,[0,0,0,0,0]);if(gH(p[0],p[1])<2)continue;const f=forestAt(p[0],p[1]),d=Math.min(...CITIES.map(c=>Math.hypot(c.cx-p[0],c.cy-p[1])));const s=(f>.1&&f<.6?1:0)+(d>6000&&d<30000?1:0)+Math.min(e.len,2500)/5000;if(s>bs){bs=s;b=e}}E={e:b,s:b.len*.3}}
  else if(ou==='expo')E={L:[970,-1146,Math.PI/2],len:500};
  else E={L:[ou==='ville'?53353:53203,5328,Math.PI/2],len:600};
  const p=E.L?[E.L[0],E.L[1],0,E.L[2]]:edgePt(E.e,E.s,null,[0,0,0,0,0]),a=p[3];window.__cr={L:E.L,e:E.e,s:E.s||0,v:v*KMH,o:ou==='expo'||ou==='camp'?0:3.1};const x=p[0]-Math.sin(a)*window.__cr.o,y=p[1]+Math.cos(a)*window.__cr.o;c.x=x;c.y=y;c.hd=a;c.v=0;c.h=ME._d.carH(c.x,c.y);
  REG.decor({p:[x+8,y+8],h:ou==='camp'?16.4:10.4,n:30,ch:400,hd:a});P.mode='car';P.car=c;P.x=c.x;P.y=c.y;P.carIn=md===2;P.carClose=false;REG.ME3V(false);REG.sim(4,.04);return JSON.stringify([(E.len||E.e.len)|0,x|0,y|0,+a.toFixed(2),P.mode])};
window.CELV=()=>{const R=window.__cr,c=CELC(),P=ME.PL;if(!R)return;c.v=R.v;for(const k in ME._d.K)ME._d.K[k]=0;const n=R.s+R.v*REG.s,p=R.L?[R.L[0]+Math.cos(R.L[2])*n,R.L[1]+Math.sin(R.L[2])*n,0,R.L[2]]:edgePt(R.e,Math.max(0,Math.min(R.e.len-1,n)),null,[0,0,0,0,0]),a=p[3];c.x=p[0]-Math.sin(a)*R.o;c.y=p[1]+Math.cos(a)*R.o;c.hd=a;c.h=ME._d.carH(c.x,c.y);P.x=c.x;P.y=c.y;P.car=c;P.mode='car'};
/* un train qui passe : i = rang dans la liste, v km/h ; la voie est choisie en rase campagne */
window.TRAINP=(i,v,o)=>{o=o||{};const T=FOLLOW[i],Pp=T.path;let S=o.s;if(S==null){let b=0,bs=-1e9;for(let s=6000;s<Pp.len-6000;s+=700){const q=AI.voie(T,s),q2=AI.voie(T,s+500);let bad=0;for(let d=-700;d<=1500;d+=120){const z=AI.voie(T,s+d);if(gH(z.x,z.y)>z.h-5)bad=1}for(let d=-900;d<=900;d+=150)if(typeof hiddenAt==='function'&&hiddenAt(Pp,((s+d)%Pp.len+Pp.len)%Pp.len)){bad=1;break}if(bad)continue;const g=gH(q.x,q.y),dc=Math.min(...CITIES.map(c=>Math.hypot(c.cx-q.x,c.cy-q.y)));const f=forestAt(q.x+Math.sin(q.a)*90,q.y-Math.cos(q.a)*90);const sc=(dc>7000?3:0)+(f>.1&&f<.5?1:0)-Math.abs(q.a-q2.a)*2+(q.h-g>4&&q.h-g<30?1:0);if(sc>bs){bs=sc;b=s}}S=b}
  const q=AI.voie(T,S);REG.decor({p:[q.x+60,q.y+60],h:o.h||10.4,n:20,ch:300,moi:false});window.__tr={T,S,v:v*KMH,w:o.w==null?.2:o.w,D:o.D||8};return JSON.stringify([T.name,S|0,q.x|0,q.y|0,q.h|0,gH(q.x,q.y)|0])};
window.TRAINV=(u,t)=>{const R=window.__tr,T=R.T;T.dwell=0;T.kmh=R.v/KMH;T.s=R.S+R.v*(t-R.D*R.w)};
window.TRAINC=m=>(u,t)=>{const R=window.__tr,q=AI.voie(R.T,R.S),n=[-Math.sin(q.a),Math.cos(q.a)],d=[Math.cos(q.a),Math.sin(q.a)];const y=Math.max(q.h,gH(q.x,q.y));if(m===0)return[q.x+d[0]*70+n[0]*34,y+7,q.y+d[1]*70+n[1]*34,q.x-d[0]*(60-40*u),y+6,q.y-d[1]*(60-40*u),50,200];const s=AI.voie(R.T,R.T.s-60);return[s.x+d[0]*150+n[0]*120,s.h+58,s.y+d[1]*150+n[1]*120,s.x,s.h+4,s.y,46,300]};
/* le quai d'une grande gare */
window.QUAIP=n=>{const L=STATIONS.filter(s=>s.door&&s.people&&s.people.length>8),st=L[n%L.length];window.__st=st;REG.decor({p:[st.door[0]+4,st.door[1]+4],h:10.6,n:40,ch:300,moi:false});return JSON.stringify([st.name,st.x|0,st.y|0,st.people.length,Object.keys(st).join(' ')])};
window.QUAIC=m=>(u,t)=>{const st=window.__st,p=st.people.find(q=>q.wp&&!q.done)||st.people[0],a=st.a||0,y=platY(st);return[st.x+Math.cos(a)*(60-14*u)+Math.sin(a)*-13,y+6.4,st.y+Math.sin(a)*(60-14*u)+Math.cos(a)*13,st.x-Math.cos(a)*40,y+4,st.y-Math.sin(a)*40,52,120]};1
/* ===== 2e série ===== */
window.SYMX=()=>{if(!window.SY){window.SR=ECO2.newRame('symphor');SR.fin='perle';SR.name=SR.n='SYMPHOR n° 1';window.SY=XFLEET.ensure(SR)}return SY};
/* train lancé : T, v = vitesse affichée (km/h), w = vitesse vraie à l'image (u/s) ; caméra attachée à la rame */
window.TRX=(T,v,w,o)=>{o=o||{};const Pp=T.path;let S=o.s;if(S==null){const C=[];let b=20000,bs=-1e9;for(let s=8000;s<Pp.len-8000;s+=600){let bad=0;for(let d=-900;d<=2600;d+=150)if(typeof hiddenAt==='function'&&hiddenAt(Pp,((s+d)%Pp.len+Pp.len)%Pp.len)){bad=1;break}if(bad)continue;const q=AI.voie(T,s),q2=AI.voie(T,s+w*4),q3=AI.voie(T,s+w*8);{let hb=0;for(let d=-700;d<=w*9+400;d+=120){const z=AI.voie(T,s+d),g=gH(z.x,z.y);if(g>z.h-5||(z.h===MAGY&&g>MAGY-7))hb=1}if(hb)continue}const dc=Math.min(...CITIES.map(c=>Math.hypot(c.cx-q.x,c.cy-q.y))),f=forestAt(q.x,q.y),mr=Math.max(massifH(q.x,q.y),massifH(q3.x,q3.y));const sc=(dc>6000?3:0)+(f>.08&&f<.6?1:0)-Math.abs(Math.atan2(Math.sin(q.a-q3.a),Math.cos(q.a-q3.a)))*3+(o.mt&&mr>20&&mr<260?2:0)+((s*7919)%13)/40;C.push([sc,s]);if(sc>bs){bs=sc;b=s}}if(o.no){/* autre bel endroit, loin des premiers */C.sort((a,b)=>b[0]-a[0]);const R=[];for(const q of C){if(R.every(r=>Math.abs(r-q[1])>40000)){R.push(q[1]);if(R.length>o.no)break}}b=R[Math.min(o.no,R.length-1)]}S=b}
  const q=AI.voie(T,S);REG.decor({p:[q.x+80,q.y+80],h:o.h==null?10.4:o.h,n:16,ch:260,moi:false,nu:o.nu});window.__tr={T,S,v:w,k:v,l:o.l||0,b:o.b||0,D:0,w:0};return JSON.stringify([T.name,S|0,q.x|0,q.y|0,q.h|0,gH(q.x,q.y)|0])};
window.TRV=(u,t)=>{const R=window.__tr,T=R.T;T.dwell=0;T.kmh=R.k;T.s=R.S+R.v*t;if(T===window.SY){T.vmax=950;T.ems={l:R.l,b:R.b};SR.emt=SR.emt||{b:0,l:0,bc:0,lc:0};SR.emt.b=R.b?600:0;SR.emt.l=R.l?600:0}const q=AI.voie(T,T.s-60);ME.PL.x=q.x+60*Math.sin(q.a);ME.PL.y=q.y-60*Math.cos(q.a);ME.PL.h=null};
/* caméra de rame : {fw avant, sd côté, h, la recul visé, lh, f} de A à B */
window.TRC=(A,B)=>(u,t)=>{const R=window.__tr,e=u*u*(3-2*u)*.6+u*.4,g=k=>A[k]+(((B||A)[k]==null?A[k]:(B||A)[k])-A[k])*e,q=AI.voie(R.T,R.T.s+(g('fw')>0?0:0)),d=[Math.cos(q.a),Math.sin(q.a)],n=[-d[1],d[0]],m=AI.voie(R.T,R.T.s-g('la'));return[q.x+d[0]*g('fw')+n[0]*g('sd'),q.h+g('h'),q.y+d[1]*g('fw')+n[1]*g('sd'),m.x,m.h+g('lh'),m.y,A.f||46,A.cs||160]};
/* dans une rame : voiture ci, d'un point à un autre (x, z), regard hd */
window.DANS=(T,ci,A,B,o)=>{o=o||{};const PL=ME.PL,b=T.path;REG.raz();const s=o.s==null?(window.__sd||(window.__sd=20000)):o.s;T.s=s;T.dwell=0;REG.decor({mode:'walk',p:[AI.voie(T,s).x+40,AI.voie(T,s).y+40],h:o.h==null?11:o.h,n:4,ch:60});window.boardSY&&0;PL.trip=null;const st=T.stops;PL.trip={t:T,from:st[0].st,to:st[st.length-1].st,suite:o.suite?1:0};ME._d.boardTrain(T);if(o.suite)TWALK.startSuite();else TWALK.start();const S=TWALK.S;S.suite=!!o.suite;TWALK.enter(ci,A[0],A[1],o.d||0);window.__dn={T,ci,A,B,d:o.d||0,v:o.v==null?300:o.v,k:o.k||320,s,l:o.l||0,b:o.b||0,p:o.p||0,dr:o.dr};PL.fp=true;PL.ctrl=true;DAY.t=o.h==null?11:o.h;for(let i=0;i<10;i++){DANV(0,0);REG.sim(1,.04)}return JSON.stringify([PL.mode,S.on,S.ci,TWALK.carType(T,ci),S.C&&S.C.decks,T.g3&&T.g3.length,XT.errs.slice(-2).map(e=>e.m)])};
window.DANV=(u,t)=>{const R=window.__dn,S=TWALK.S,T=R.T,e=u*u*(3-2*u);T.dwell=0;T.kmh=R.k;T.s=R.s+R.v*t;if(T===window.SY){T.ems={l:R.l,b:R.b};SR.emt=SR.emt||{b:0,l:0,bc:0,lc:0};SR.emt.b=R.b?600:0;SR.emt.l=R.l?600:0}S.lx=R.A[0]+(R.B[0]-R.A[0])*e;S.lz=R.A[1]+(R.B[1]-R.A[1])*e;S.deck=R.d;S.ly=S.C.decks[R.d];S.hd=R.A[2]+(R.B[2]-R.A[2])*e;S.sit=null;ME.PL.fp=true;yawOff=0;pitchOff=R.p;zoomMul=1};
/* villa : caméra dans son repère */
AI.vil=(A,B,A1,B1,f)=>{const H=ESTATE.H,P=(a,b)=>{const p=EWP(a[0],a[1]),q=EWP(b[0],b[1]);return[p[0],H+a[2],p[1],q[0],H+b[2],q[1]]};return AI.va(P(A,B),P(A1||A,B1||B),f||56,80)};
AI.vpos=(X,Z,h,o)=>{const a=EWP(X,Z);return AI.pos(a[0],a[1],0,Object.assign({h:h||15.5,n:24,ch:300,moi:false},o||{}))};
/* animaux devant la caméra */
AI.coin=(cx,cy,R0,o)=>{o=o||{};let sd=o.g||11;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};let b=null,bs=-1;for(let i=0;i<14000;i++){const a=R()*6.283,r=(o.r0||0)+Math.sqrt(R())*(R0-(o.r0||0)),x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(isWater(x,y)||nearRoad(x,y,90)||inObst(x,y,24))continue;if(XREL.slope(x,y,14)>.09)continue;const f=forestAt(x,y);if(f<(o.f0==null?.04:o.f0)||f>(o.f1||.4))continue;const s=(o.mt?Math.min(1,massifH(x+300,y)/200):0)+R()*.2+f*.3;if(s>bs){bs=s;b=[x,y]}if(i>5000&&b)break}return b};
AI.betes=(L,o)=>{o=o||{};const c=o.c==null?null:CITIES[o.c],b=c?AI.coin(c.cx,c.cy,o.R||9000,{r0:o.r0||4600,f0:o.f0,f1:o.f1,g:o.g,mt:o.mt}):null;REG.decor({h:o.t||16,n:2,ch:20,p:b,moi:false});if(b){o.x=b[0];o.y=b[1]}o.r=90;const r=BES(L,Object.assign({},o,{x:o.x,y:o.y}));window.__camOv=null;const B=window.__bes,A=window.__bl||[],cap=o.hd==null?.5:o.hd;A.forEach((w,i)=>{w.t=99;w.__p=[w.x,w.y,cap+((i*37%10)/10-.5)*.7]});ME.PL.x=B[0]+Math.cos(o.pa||1.2)*150;ME.PL.y=B[1]+Math.sin(o.pa||1.2)*150;ME.PL.h=null;window.__bt={A,m:o.m||0,st:o.st||'idle'};REG.av0=1;const h=gHm(B[0],B[1]);window.__camFn=(u,t)=>{const e=AI.dx(u)*.6+u*.4,a=(o.a0==null?1.2:o.a0)+((o.a1==null?1.75:o.a1)-(o.a0==null?1.2:o.a0))*e,d=o.d||15,k=(o.m||0)*t,x=B[0]+Math.cos(cap)*k,y=B[1]+Math.sin(cap)*k;return[x+Math.cos(a)*d,Math.max(h+(o.h||3.6),gHm(x+Math.cos(a)*d,y+Math.sin(a)*d)+1.6),y+Math.sin(a)*d,x,gHm(x,y)+(o.lh||2),y,o.f||46,60]};for(let i=0;i<30;i++){BETV(0,0);REG.sim(1,.045)}return r};
window.BETV=(u,t)=>{const Q=window.__bt;if(!Q)return;for(const w of Q.A){w.dead=false;w.flee=0;w.fl=0;w.st=Q.m?'walk':Q.st;w.t=9;if(Q.m){w.x=w.__p[0]+Math.cos(w.__p[2])*0+Math.cos(.5)*0;const k=Q.m*t;w.hd=w.__p[2];w.x=w.__p[0]+Math.cos(w.hd)*k;w.y=w.__p[1]+Math.sin(w.hd)*k;w.v=Q.m;w.sp=Q.m}else{w.x=w.__p[0];w.y=w.__p[1];w.hd=w.__p[2]}}};1
/* ===== 3e série ===== */
/* dormir dans la villa */
window.DORT=(o)=>{const D=ME._d,PL=ME.PL;REG.decor({h:o&&o.h||7.2,n:2,ch:10,p:EWP(-20,-10)});VIN();REG.sim(6,.04);try{D.goLv&&D.goLv(2)}catch(e){}REG.sim(4,.04);const V=typeof LVY!=='undefined'?LVY:D.LVY;D.lieAt(-69.7,-47.5,V[2]+2.5,-60,-53);REG.sim(50,.04);const L=AI.vil([-58.6,-53.5,V[2]+7.6],[-68.4,-47.6,V[2]+2.4],[-61.5,-53,V[2]+6.6],[-69,-47.5,V[2]+2.6],52);window.__camFn=L;return JSON.stringify([PL.mode,PL.lv,V,ME._d.actions().map(a=>a.t).slice(0,6)])};
/* nager dans la piscine de la villa ou dans la mer */
window.NAG=(x,y,hd,o)=>{o=o||{};AI.pos(x,y,hd,Object.assign({h:15.5,n:20,ch:200},o));NAGE(o.v==null?5:o.v,{x,y,hd});REG.sim(o.k||60,.05);window.__camFn=AI.per({a0:o.a0==null?.9:o.a0,a1:o.a1==null?.4:o.a1,d0:o.d||11,d1:(o.d||11)*.85,h0:o.h0||4.2,h1:o.h1||3.2,lh:o.lh==null?1.6:o.lh,f:44});return JSON.stringify([ME.PL.mode,XBAI.S.nage,+XBAI.S.k.toFixed(2),ME._d.waterAt(ME.PL.x,ME.PL.y)])};
/* boire un verre */
window.BOIT=(k,x,y,hd,o)=>{o=o||{};AI.pos(x,y,hd,Object.assign({h:16.8,n:20,ch:260},o));const r=VER(k,{x,y,hd,ph:'tient',t:o.h||16.8});window.__camFn=AI.per({a0:.55,a1:.25,d0:6.4,d1:5.4,h0:3.6,h1:3.4,lh:3,f:38});return JSON.stringify(r)};
window.BOITV=(u,t)=>{const p=t%4;if(p>1.2&&p<3){VER.ph=1;const E=window.__ver;if(E){window.__verFr=()=>{const u2=E.H.userData;E.ph='boit';u2.bras.w=1;E.pt=1.75*Math.min(1,(p-1.2)/.9);E.n0=1}}}else{const E=window.__ver;if(E)window.__verFr=()=>{E.ph='tient';E.H.userData.bras.w=1;E.pt=0}}};
/* bivouac au coucher du soleil */
window.CAMP=()=>{let b=null;let sd=3;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};for(let i=0;i<9000;i++){const x=20000+R()*26000,y=-9000+R()*26000;if(isWater(x,y)||nearRoad(x,y,120)||inObst(x,y,30))continue;const h=gH(x,y),s=Math.hypot(gH(x+14,y)-h,gH(x,y+14)-h)/14,f=forestAt(x,y);if(s>.05||h<4||f<.2||f>.55)continue;b=[x,y];break}
  REG.decor({p:[b[0]+7,b[1]+4],hd:2.6,h:18.9,n:10,ch:300});try{LIFE2.ST&&0}catch(e){}XCAMP.place(b[0],b[1],.6);XCAMP.S.wood=4;try{XCAMP.fire()}catch(e){}REG.sim(40,.05);const h=gH(b[0],b[1]);window.__camFn=AI.orb(b[0]+2,b[1]+2,h,{a0:.2,a1:1.1,d0:26,d1:20,h0:7,h1:5,lh:2.6,f:46,cs:60});return JSON.stringify([b,h|0,!!XCAMP.S.camp,!!XCAMP.S.fire])};
/* piloter : l'avion du joueur en vol libre */
window.VOLP=()=>{const A=AIRPORTS[0];REG.decor({p:[A.x,A.y-300],h:16.8,n:4,ch:200});MAP2.takeOff({x:A.x,y:A.y,hd:A.hd||0,n:A.name});const F=MAP2.FL;return JSON.stringify([ME.PL.mode,F.on,F.x|0,F.y|0,+F.hd.toFixed(2),Object.keys(F).join(' ')])};
window.VOLV=(u,t)=>{const F=MAP2.FL;F.ground=false;F.th=1;F.v=Math.max(F.v||0,110);window.__h0=window.__h0||gH(F.x,F.y);F.h=window.__h0+(t<1?3+t*4:7+Math.pow(t-1,1.7)*16);F.pitch=.16};
/* îles */
window.ILV=(n,o)=>{o=o||{};const I=XMAP.ISLES[n];ME.PL.money=5e9;MAP2.ST.isles[I.id]=1;const S=XILE.get(I);if(o.st)S.s=o.st;S.ex=Object.assign({piscine:1,palmiers:1,ponton:1},o.ex||{});REG.decor({p:[I.x+120,I.y-160],h:o.h||10.5,n:16,ch:260,moi:false});try{XILE.villa(I)}catch(e){}REG.sim(6,.04);window.__I=I;return JSON.stringify([I.n,I.x|0,I.y|0,I.r|0,gH(I.x,I.y)|0,JSON.stringify(S).slice(0,120)])};1
/* ===== 4e série : gens, chantier, plongée, tour ===== */
/* accéléré d'une journée dans une rue */
window.JOUR=()=>{AI.pos(6,-34,1.2,{h:7,n:30,ch:500,moi:false});return 1};
window.JOURV=(u,t)=>{DAY.t=6.2+u*15.6;for(let i=0;i<2;i++)REG.sim(1,.045)};
/* un ami en portrait, qui parle */
window.AMI=(id,o)=>{o=o||{};const n=ME.NPCS.find(q=>q.id===id);if(!n)return 'absent '+ME.NPCS.map(q=>q.id+':'+q.name).join(', ');REG.decor({p:[o.x||10,(o.y||-40)+30],h:o.h||16.4,n:14,ch:300,moi:false});const r=POR(id,o.d||3.4,{t:o.h||16.4,i:o.i||0,r:o.r||0});return r};
/* le joueur et un ami, face à face */
window.DUO=(id,x,y,o)=>{o=o||{};const n=ME.NPCS.find(q=>q.id===id);AI.pos(x,y,0,Object.assign({h:16,n:16,ch:300},o));window.__rang=[[n,x+3.1,y,Math.PI]];REG.sim(8,.04);const h=ME._d.floorH(x,y,0);window.__camFn=AI.orb(x+1.5,y,h,{a0:1.95,a1:1.2,d0:8.4,d1:7.2,h0:3.7,h1:3.4,lh:2.9,f:42,cs:40});return n?n.name:'absent'};
/* une bande d'amis qui marchent vers la caméra */
window.BANDE=(ids,x,y,o)=>{o=o||{};const L=ids.map(i=>ME.NPCS.find(q=>q.id===i)).filter(Boolean);AI.pos(x,y,-1.57,Object.assign({h:15.8,n:14,ch:300},o));window.__bd={L,x,y};window.__rang=L.map((n,i)=>[n,x+(i-(L.length-1)/2)*3.4+(i>=(L.length>>1)?1.7:-1.7)*0,y+(i%2?1.4:0),-Math.PI/2]);REG.sim(6,.04);const h=ME._d.floorH(x,y,0);window.__camFn=(u,t)=>[x+1-6*u,h+4.1,y-13.4+2.4*u,x,h+2.7,y,42,40];return L.map(n=>n.name).join()};
/* plongée : devant les coraux, une tortue… */
window.PLONGE=(q,o)=>{o=o||{};const D=ME._d,PL=ME.PL;REG.decor({p:[o.x||60470,o.y||4950],h:o.t||12.5,n:4,ch:20});if(!(PLUS.DV&&PL.mode==='dive')){try{D.diveTo?0:0}catch(e){}try{PLUS.dive?PLUS.dive():0}catch(e){}}return JSON.stringify([PL.mode,Object.keys(PLUS).join(' ').slice(0,300)])};
/* chantier d'une maison devant le joueur */
window.CHANT=(k,x,y,av,o)=>{o=o||{};AI.pos(x,y,o.hd||0,Object.assign({h:10.2,n:12,ch:260},o));const h={id:'film_'+k,k,x:x+Math.cos(o.hd||0)*(o.r||22),y:y+Math.sin(o.hd||0)*(o.r||22),a:(o.hd||0)+Math.PI,t0:Date.now()-(av||0)*1e3,done:o.fini?1:0,name:'Ma maison'};window.__ch=h;try{for(const q of ECO2.ST.houses.filter(q=>String(q.id).startsWith('film_'))){if(q.g)scene.remove(q.g)}ECO2.ST.houses=ECO2.ST.houses.filter(q=>!String(q.id).startsWith('film_'));ECO2.ST.houses.push(h);ECO2.houseBuild(h)}catch(e){return 'ERR '+e.message}REG.sim(6,.04);const g=gH(h.x,h.y);window.__camFn=AI.orb(h.x,h.y,g,{a0:h.a+(o.a0==null?.75:o.a0),a1:h.a+(o.a1==null?.25:o.a1),d0:o.d||46,d1:(o.d||46)*.82,h0:o.h0||13,h1:o.h1||9,lh:4.6,f:46,cs:90});return JSON.stringify([ME.PL.mode,Object.keys(h).join(' ')])};1
/* rassemble des passants de la ville autour d'un point, sur le même trottoir */
AI.foule=(ci,x,y,n,o)=>{o=o||{};const L=walkers.filter(w=>w.city===ci&&w.st==='walk'&&w.a&&w.b),D=w=>{const mx=(w.a.x+w.b.x)/2,my=(w.a.y+w.b.y)/2,al=o.ax==='x'?Math.abs(w.a.y-w.b.y):Math.abs(w.a.x-w.b.x);return Math.hypot(mx-x,my-y)+al*9};let w=null,bd=1e9;for(const q of L){const d=D(q);if(d<bd){bd=d;w=q}}if(!w)return'personne';if(o.L){const k=CITIES[ci].grid.sideLink[o.L];if(!k)return'trottoir absent';w={a:k.a,b:k.b,L:k}}const A=w.a,B=w.b,K=w.L,R=L.filter(q=>q!==w).slice(o.i0||0,(o.i0||0)+n);R.forEach((q,i)=>{const s=i%5<2;q.a=s?B:A;q.b=s?A:B;q.L=K;q.f=Math.max(.02,Math.min(.98,.05+((i*.618)%1)*.9));q.off=((i*7)%5-2)*.75;q.st='walk';q.wait=0});return JSON.stringify([bd|0,A.x|0,A.y|0,B.x|0,B.y|0,R.length])};1
/* ===== 5e série ===== */
;(()=>{let b=null,bd=1e9;for(const e of METRO_ENTR){const d=Math.hypot(e.x-53278,e.y-5572);if(d<bd){bd=d;b=e}}window.METE=b;window.METR=[b.x+Math.cos(b.ang||0)*0+9,b.y+9]})();
window.GARES=()=>STATIONS.filter(s=>s.door&&!s.mag&&!s.priv&&s.city===1&&s.trains).sort((a,b)=>b.trains.length-a.trains.length).slice(0,1);
window.GARE=()=>{const L=GARES();let b=L[0],bd=1e9;for(const s of L){const d=Math.hypot(s.door[0]-53278,s.door[1]-5572);if(d<bd){bd=d;b=s}}window.__gar=b;return[b.door[0],b.door[1]]};
window.faire=q=>{const a=ME._d.actions().find(a=>a.t.includes(q));if(a){a.fn();return a.t}return'absent: '+ME._d.actions().map(a=>a.t).join(' | ')};
window.openMetroF=()=>{ME.PL.x=METR[0];ME.PL.y=METR[1];return faire('Métro')};
window.openBillets=()=>{const g=GARE();ME.PL.x=g[0];ME.PL.y=g[1];return faire('Billets de train')};
/* bouche de métro : le joueur s'en approche */
window.BOUCHE=o=>{o=o||{};const e=METE,a=o.a==null?.9:o.a,x=e.x+Math.cos(a)*30,y=e.y+Math.sin(a)*30;AI.pos(x,y,a+Math.PI,{h:12.6,n:26,ch:400});const g=gH(e.x,e.y);window.__camFn=(u,t)=>{const P=ME.PL,k=AI.dx(u);return[e.x+Math.cos(a+.55-.2*k)*(38-9*k),g+8-1.6*k,e.y+Math.sin(a+.55-.2*k)*(38-9*k),e.x+Math.cos(a)*8,g+3.6,e.y+Math.sin(a)*8,50,60]};return JSON.stringify([e.x|0,e.y|0,+(e.ang||0).toFixed(2),e.st&&e.st.name])};
window.BOUCHV=(u,t)=>{const P=ME.PL,e=METE;if(Math.hypot(P.x-e.x,P.y-e.y)>11.5){P.hd=Math.atan2(e.y-P.y,e.x-P.x);AI.marche(0)}else AI.stop()};
/* quai de métro : la rame arrive */
window.QUAIM=(ci)=>{const S=METRO_STATIONS.filter(s=>s.city===(ci||0)&&s.g||s.city===(ci||0))[3],T=METRO_TRAINS.filter(t=>t.line===S.line);REG.decor({p:[S.x,S.y],h:12,n:4,ch:20,moi:false});const c=Math.cos(S.a),s=Math.sin(S.a),P=(x,y,z)=>[S.x+c*x-s*z,S.fy+y,S.y+s*x+c*z];window.__mst=[S,T];window.__und=S.city;const f=AI.va([...P(-58,8.2,18.5),...P(20,4.6,6)],[...P(-40,7.4,18.5),...P(30,4.6,6)],56,60);window.__camFn=f;REG.sim(20,.045);const Q=T[0],o={};if(Q){let hit=null,vu=0;for(let d=0;d<S.line.C*1.2;d+=.4){mState(S.line,mT+Q.ph+d,o);if(o.at!==S)vu=1;else if(vu){hit=d;break}}if(hit!=null)Q.ph+=hit-4.4}REG.sim(2,.03);return JSON.stringify([S.name,S.fy|0,T.length])};
/* dans la rame de métro */
window.METIN=()=>{const S=METRO_STATIONS.filter(s=>s.city===1)[1],L=S.line,D2=L.st[Math.min(L.st.length-1,L.st.indexOf(S)+3)]||L.st[0];REG.decor({p:[S.x,S.y],h:12,n:3,ch:10});ME._d.startMetro(L,S,D2);const T=ME.PL.mt;T.t=T.dur;REG.sim(30,.045);return JSON.stringify([ME.PL.mode,T.ph,ME.PL.view,S.name,D2.name])};
/* la façade d'une grande gare */
window.GAREX=(o)=>{o=o||{};const p=INTX.byKind('gare').filter(q=>q.city===(o.c==null?1:o.c))[o.n||0]||INTX.byKind('gare')[0],D=INTX.toW(p,0,-4),A=INTX.toW(p,-52,-30),B=INTX.toW(p,-26,-26);AI.pos(D[0],D[1],0,{h:o.h||10.4,n:26,ch:500,moi:false});const g=p.y0;window.__camFn=AI.va([A[0],g+5,A[1],D[0],g+12,D[1]],[B[0],g+5,B[1],D[0],g+10,D[1]],62,120);return JSON.stringify([p.name,D[0]|0,D[1]|0,p.W|0,p.H|0])};
/* entrer dans un magasin : on marche vers la porte */
window.ENTREE=(k,n)=>{const L=INTX.byKind(k).filter(p=>p.city===1).sort((a,b)=>{const A=INTX.toW(a,0,-3),B=INTX.toW(b,0,-3);return Math.hypot(A[0]-53278,A[1]-5572)-Math.hypot(B[0]-53278,B[1]-5572)}),p=L[n||0],A=INTX.toW(p,5.5,-15),D=INTX.toW(p,0,1),g=p.y0;AI.pos(A[0],A[1],Math.atan2(D[1]-A[1],D[0]-A[0]),{h:13,n:20,ch:400});window.__dr=D;const C0=INTX.toW(p,11,-20),C1=INTX.toW(p,6.5,-15.5);window.__camFn=AI.va([C0[0],g+7,C0[1],D[0],g+4,D[1]],[C1[0],g+5.4,C1[1],D[0],g+3.6,D[1]],52,60);return p.name};
window.ENTREV=(u,t)=>{const P=ME.PL,D=window.__dr;P.hd=Math.atan2(D[1]-P.y,D[0]-P.x);if(Math.hypot(D[0]-P.x,D[1]-P.y)>3)AI.marche(0);else AI.stop()};
/* suivre les flèches du guide */
window.FLECH=()=>{window.__fi=0;AI.pos(53290,5556,0,{h:14.6,n:20,ch:400,z:.4});const l=XLIEU.annuaire?XLIEU.cherche('café',0).find(l=>l.d>70&&l.d<520):null;if(!l)return'aucun lieu';XLIEU.guide(l);REG.sim(8,.04);const G=XLIEU.GO;return JSON.stringify([l.n,l.d|0,G.P&&G.P.length,G.P&&G.P.slice(0,3).map(q=>q.map?q.map(v=>v|0):q)])};
window.FLECV=(u,t)=>{const G=XLIEU.GO,P=ME.PL;if(!G||!G.P||!G.P.length)return;const Q=G.P;let i=window.__fi||0;let q=Q[Math.min(Q.length-1,i)];const X=v=>v.x!=null?[v.x,v.y]:v;while(i<Q.length-1&&Math.hypot(X(Q[i])[0]-P.x,X(Q[i])[1]-P.y)<7)i++;q=X(Q[Math.min(Q.length-1,i)]);window.__fi=i;const a=Math.atan2(q[1]-P.y,q[0]-P.x),d=Math.atan2(Math.sin(a-P.hd),Math.cos(a-P.hd));P.hd+=Math.max(-.16,Math.min(.16,d));AI.marche(0)};
/* monter en voiture */
window.MONTE=()=>{const c=CELC();CELROUTE('ville',0,1);window.__cr.v=0;const P=ME.PL;P.mode='walk';P.car=null;const a=c.hd,L=[c.x+Math.sin(a)*7+Math.cos(a)*-9,c.y-Math.cos(a)*7+Math.sin(a)*-9];P.x=L[0];P.y=L[1];P.h=null;REG.ME3V(true);window.__mo={c,k:0};window.__camFn=AI.obj(()=>CELO(),{a0:-.82,a1:-.55,d0:16,d1:14,h0:4.8,h1:4,lh:1.8,f:46});return JSON.stringify([P.mode,c.x|0,c.y|0])};
window.MONTV=(u,t)=>{const M=window.__mo,c=M.c,P=ME.PL,a=c.hd;if(t<2.6){const X=c.x+Math.sin(a)*3.4+Math.cos(a)*.4,Y=c.y-Math.cos(a)*3.4+Math.sin(a)*.4;P.mode='walk';P.hd=Math.atan2(Y-P.y,X-P.x);if(Math.hypot(X-P.x,Y-P.y)>1.2)AI.marche(0);else AI.stop();M.s=0}else{AI.stop();P.mode='car';P.car=c;P.carIn=false;const v=Math.max(0,t-3.6);M.s=Math.min(1,v/2)*v*22;c.x=window.__cr.L[0]-Math.sin(a)*3.1*1;c.y=window.__cr.L[1]+window.__cr.s+M.s;c.v=v>0?20:0;P.x=c.x;P.y=c.y}};
/* changer d'apparence plusieurs fois */
window.LOOKV=(u,t)=>{const k=Math.floor(t/1.35);if(window.__lk!==k){window.__lk=k;const L=[null,{hair:'afro',hairCol:'#3a2414',top:'#d4237a',bottom:'#1f2a44',shoes:'#ffffff'},{hair:'locs',beard:1,top:'#2f9e44',bottom:'#c9a27a'},{hair:'braids',female:1,build:'slim',top:'#f2b33d',bottom:'#2b3a55',earrings:1},{hair:'short',glasses:1,build:'strong',top:'#2c6fd6',bottom:'#222831'},{hair:'bun',female:1,top:'#8e5bd4',bottom:'#1d1f24',glasses:1}];const o=L[k%L.length];LOOKSET(o&&Object.assign({tee:null,teeBg:o.top},o))}};
window.LOOKSET=o=>{if(!window.__lkOn){window.__lkOn=1;window.__lk0=[AVATAR.C.on,ME.PL.look2]}AVATAR.C.on=!o;ME.PL.look2=o||null;LIFE2.relook?LIFE2.relook():window.RELOOK&&RELOOK()};
if(!REG.__rz){REG.__rz=REG.raz;REG.raz=()=>{/* on se lève (lit, chaise) avant de changer de lieu */if(ME.PL.sit||ME.PL.sitI){try{faire('Se lever');REG.sim(4,.05)}catch(e){}ME.PL.sit=null;ME.PL.sitI=null}const r=REG.__rz();if(window.__lkOn){window.__lkOn=0;AVATAR.C.on=true;ME.PL.look2=null;LIFE2.relook?LIFE2.relook():window.RELOOK&&RELOOK()}return r}}1

/* ===== 6e série ===== */
;window.LOGIS=(n,o)=>{o=o||{};const L=BUILDINGS.filter(b=>b.city===1&&!b.village&&!b.tower&&b.door&&(b.front==='N'||b.front==='S'?b.w:b.h)>=20&&b.fl>=4);let p=null;for(let i=(n||0)*5;i<L.length;i++){p=INTX.PLACES.find(q=>q.b===L[i])||INTX.mkPlace(L[i]);if(p&&p.kind==='immeuble'&&p.W>=19)break}return AI.sal(()=>p,0,o.lev||2,o.a||[.14,.14,5.2],o.b||[.7,.7,2],o.c||[.36,.2,4.6],o.d||[.62,.7,2],{fov:66,t:o.t||16})};
/* ton commerce, tout neuf */
window.FAUXBIZ=()=>{const PL=ME.PL;PL.biz=PL.biz||[];let b=PL.biz.find(q=>q.sec==='cafe');if(!b)b=ME._d.newBiz({sec:'cafe',city:1,size:0,brand:'Café Traveler',rep:64});b.brand='Café Traveler';b.state='ouvert';b.bt=0;b.lvl=Math.max(2,b.lvl||0);b.staff=5;b.cash=18400;b.rep=Math.max(64,b.rep||0);b.t0=0;PL.biz.splice(PL.biz.indexOf(b),1);PL.biz.unshift(b);return PL.biz.length};
window.FAUXRAIL=()=>{const PL=ME.PL,S=ME._d.SECT.find(s=>/ferroviaire/.test(s.n));if(!(PL.biz||[]).some(b=>b.sec===S.id)){const b=ME._d.newBiz({sec:S.id,city:1,size:0,brand:'Traveler Rail',rep:60});b.state='ouvert';b.bt=0;b.staff=20}return 1};
window.FAUXRAME=()=>{FAUXRAIL();if(!(ECO2.ST.rames||[]).some(r=>r.m!=='symphor')){const r=ECO2.newRame('tramt')||ECO2.newRame('ter');if(r)r.name=r.n='Alizé 1'}return JSON.stringify((ECO2.ST.rames||[]).map(r=>[r.m,r.name]))};
window.AERO=()=>{const A=AIRPORTS[0];return[A.x+20,A.y-300]};
window.BESTIF=()=>{const S=DANGER.S;for(const k of['biche','sanglier','mangouste','iguane','lapin','renard','zebre','girafe','singe','flamant'])S.disc[k]=1;S.rew=9;return 1};window.CARRF=()=>{XCAR.C.slice(0,4).forEach(c=>XCAR.H.done[c.k]=1);return 1};
window.CHT=t=>{const i=document.querySelector('#chatB input,#chatB textarea');if(i){i.value=t;i.dispatchEvent(new Event('input',{bubbles:true}));i.blur()}return!!i};
window.CHS=t=>{try{ME._d.sendChat(t);const i=document.querySelector('#chatB input,#chatB textarea');if(i)i.value=''}catch(e){return e.message}return 1};
window.XNETF=()=>{ME._d.closeDlgIf();const b=document.querySelector('[data-go="enligne"]');if(b)b.click();const o=[...document.querySelectorAll('#phone button,#dlg button')].find(q=>q.textContent.trim()==='Ouvrir'&&q.offsetParent);if(o)o.click();try{LIFE.toggle(false)}catch(e){}return document.querySelector('#dlg.on h3')?document.querySelector('#dlg h3').textContent:'rien'};
window.XNETC=t=>{const i=[...document.querySelectorAll('#dlg input')].find(q=>q.offsetParent&&/6 lettres/i.test(q.placeholder||''));if(i){i.scrollIntoView({block:'center'});i.value=t;i.dispatchEvent(new Event('input',{bubbles:true}));i.blur()}return!!i};
window.TOURACH=()=>{const L=INTX.byKind('tour').filter(q=>!q.emb&&q.b).sort((a,b)=>(b.b.topH||b.b.H)-(a.b.topH||a.b.H)),p=L[0];INTX.buyTower(p);return p.name};
/* l'équipe devant le comptoir */
window.EQUIPE=()=>AI.sal('cafe',3,0,[.62,.30,4.6],[.55,.85,2.9],[.48,.26,4.3],[.6,.85,2.9],{fov:52});
/* Tour Céleste */
window.TOURC=()=>{const b=XEMB.b,x=b.cx,y=b.cy;AI.pos(x+60,y+200,0,{h:16.6,n:20,ch:600,moi:false,zone:'grande'});window.__camFn=AI.orb(x,y,0,{a0:.9,a1:1.45,d0:1250,d1:980,h0:900,h1:720,lh:640,f:48,cs:900});return JSON.stringify([x|0,y|0,b.H||XEMB.H])};
window.CIEL=()=>{const p=INTX.byKind('tour').find(q=>q.emb)||INTX.byKind('tour')[0];const L=(typeof towerLevels==='function')?0:0;if(!p.floorsY)INTX.buildInterior(p,0,true);return AI.sal(()=>p,0,p.restoL||p.floors-2,[.82,.88,4.9],[.1,.05,1.5],[.62,.8,4.7],[.2,.0,1.7],{fov:60,t:18.0})+' '+p.floors};
/* en haut d'une tour, face au soleil couchant */
window.HAUT=()=>{AI.pos(38160,9896,-2.02,{h:19.35,n:20,ch:300});return 1};
/* deux voitures qui font la course */
window.COURSE2=()=>{const r=CELROUTE('ville',46,1);window.__cr.s=112;{const q=window.__cr,x=q.L[0]-3.1,y=q.L[1]+q.s;REG.decor({p:[x+8,y+8],h:10.4,n:20,ch:0,hd:Math.PI/2,moi:false});{const F=TE.find(e=>Math.hypot(e.a.x-x,e.a.y-y)>20000&&e.len>900);for(const v of vehicles)if(Math.hypot((v.wx||0)-x,(v.wz||0)-y)<900){v.e=F;v.s=20+Math.random()*800;v.tr=null}}const P=ME.PL;P.mode='car';P.car=CELC();}const c=ME._d.CARS.find(q=>q!==CELC());window.__c2=c;return r+' '+(c?c.name:'')};
window.COURS2V=(u,t)=>{CELV();const c=window.__c2,R=window.__cr;if(!c)return;const n=R.s+R.v*REG.s-14+Math.sin(t*.8)*9;c.x=R.L[0]+3.1;c.y=R.L[1]+n;c.hd=R.L[2];c.v=R.v;c.h=ME._d.carH(c.x,c.y)};
/* fond de la mer */
window.PLON=(q,o)=>{o=o||{};const D=ME._d,PL=ME.PL;REG.decor({p:[o.x||60470,o.y||4950],h:12.5,n:3,ch:10,moi:false});if(PL.mode!=='dive'){PL.money=5e6;const w=faire('Plonger avec bouteille');REG.sim(20,.05)}REG.sim(50,.05);const r=typeof q==='string'?FOND(q,o):FOND(o);const c=window.__camOv;if(c){const a=c.slice(),dx0=a[0]-a[3],dz0=a[2]-a[5],k=o.tour==null?.35:o.tour;window.__camOv=null;window.__camFn=(u,t)=>{const e=(u-.5)*k,cs=Math.cos(e),sn=Math.sin(e);return[a[3]+dx0*cs-dz0*sn,a[1],a[5]+dx0*sn+dz0*cs,a[3],a[4],a[5],o.f||54,30]}}return JSON.stringify([PL.mode,r])};
/* la fusée : pas de tir, puis lancement vu du sol */
window.FUSEE=(l)=>{const s=XSPACE.S.site;if(!s)return'pas de site';REG.decor({p:[s.x+90,s.y-240],h:l?17.8:10,n:20,ch:200,moi:false});const g=gH(s.x,s.y);if(l){try{XSPACE.launch(false)}catch(e){return e.message}XSPACE.S.fly.t=-1.2;window.__camAll=1;window.__camFn=(u,t)=>{const F=XSPACE.S.fly,y=F?F.y:0;return[s.x+230,g+14,s.y+250,s.x,g+40+y*.86,s.y,54,300]}}else window.__camFn=AI.orb(s.x,s.y,g,{a0:.4,a1:.95,d0:250,d1:200,h0:60,h1:34,lh:46,f:50,cs:260});return JSON.stringify([s.x|0,s.y|0,g|0])};1

/* véhicule suivi : le joueur (caché) reste à côté, pour que le véhicule garde tous ses détails */
window.SUIV=()=>{const v=window.__suiv&&window.__suiv[0];if(!v)return;REG.ME3V(false);const P=ME.PL;P.x=v.wx+14;P.y=v.wz+14;P.h=null;P.mode='walk'};1
if(!window.__merF){window.__merF=1;XT.frame.push(()=>{if(window.__suivM&&window.__camOv)try{window.__suivM()}catch(e){}})}1
/* un requin-marteau traverse le récif devant la caméra */
window.REQ=()=>{const r=PLON(null,{n:5,d:22,h:8,a:.6,f:60,lh:3,tour:.12}),c=window.__camFn(.5,4);let s=NAT2.sea.find(a=>a.k==='requinmarteau');if(!s)s=NAT2.spawnSea('requinmarteau',c[3],c[5]);window.__rq=s;window.__rq0=c.slice(0,6);REQV(0,0);return r+JSON.stringify([!!s])};
window.REQV=(u,t)=>{const s=window.__rq,q=window.__rq0;if(!s||!q)return;const dx=q[3]-q[0],dz=q[5]-q[2],L=Math.hypot(dx,dz)||1,nx=-dz/L,nz=dx/L,k=-15+27*u;s.x=q[0]+dx*.66+nx*k;s.y=q[2]+dz*.66+nz*k;s.hd=Math.atan2(nz,nx)+.10*Math.sin(t*1.3);s.dp=SEA_LEVEL-(q[1]-2.2);s.bk=-1};1
/* ===== 3.8 : villes agrandies et pleines de monde ===== */
try{XALENT.q[0]=90;XALENT.q[1]=48}catch(e){}
window.VILC=(ci,q)=>{const C=CITIES[ci],T=C.town,X=T.x,Y=T.y,g=gH(X,Y),D=Math.min(3800,T.w*.36);let h,a,b,t,u,f=40,nu=.24,p=[X+24,Y+24];
  if(q==='jour'){h=10.4;a=[X-D*.86,g+620,Y-D*.80];b=[X-D*.66,g+520,Y-D*.74];t=[X,g+150,Y];u=[X+80,g+140,Y];f=38}
  else if(q==='soir'){h=19.15;a=[X+D*.74,g+380,Y+D*.90];b=[X+D*.60,g+340,Y+D*.96];t=[X-100,g+170,Y-260];u=[X-160,g+170,Y-260];nu=.35}
  else if(q==='nuit'){h=21.6;a=[X+D*.62,g+760,Y-T.h*.72-500];b=[X+D*.48,g+690,Y-T.h*.72-420];t=[X,g+190,Y];u=[X,g+190,Y];f=40;nu=.1}
  else if(q==='vue'){h=16.6;a=[X-D*.55,g+980,Y+T.h*.62];b=[X-D*.40,g+900,Y+T.h*.60];t=[X+D*.05,g+150,Y-T.h*.1];u=[X+D*.08,g+150,Y-T.h*.1];f=44}
  else if(q==='gare'){const L=STATIONS.filter(s=>s.city===ci&&!s.mag&&!s.priv),s=L.find(s=>/Centrale/.test(s.name))||L[0],A=axeGare(s,-150,-250),B=axeGare(s,-120,-190),M=axeGare(s,10,40),z=gH(s.x,s.y);h=ci===5?16.2:9.6;a=[A[0],z+96,A[1]];b=[B[0],z+78,B[1]];t=[M[0],z+10,M[1]];u=t;f=46;p=[M[0],M[1]]}
  else if(q==='mairie'||q==='mairieN'){const m=INTX.byKind('mairie').find(k=>k.city===ci),A=INTX.toW(m,15,-48),B=INTX.toW(m,27,-44),M=INTX.toW(m,-3,4),N=INTX.toW(m,2,4),z=m.y0;h=q==='mairieN'?21.4:12.4;a=[A[0],z+7.6,A[1]];b=[B[0],z+7.2,B[1]];t=[M[0],z+9,M[1]];u=[N[0],z+9,N[1]];f=50;nu=q==='mairieN'?.1:.24;p=INTX.toW(m,0,-20)}
  else if(q==='rue'){const pr=(V,v)=>{let b=0;for(let i=1;i<V.length;i++)if(Math.abs(V[i]-v)<Math.abs(V[b]-v))b=i;return b},k=pr(G.VX,X),j=pr(G.HY,Y);let kk=k,jj=j-2;for(const[m,n]of[[1,-2],[-1,-2],[2,-3],[-2,-3],[1,1],[-1,1],[3,-1],[-3,-1],[2,2],[-2,2]])if(G.hasV[k+m]&&G.hasV[k+m][j+n]&&G.hasV[k+m][j+n+1]){kk=k+m;jj=j+n;break}
    const x=G.VX[kk],y=G.HY[jj];h=ci===5||CITIES[ci].cold?11:15.6;a=[x+7.6,5.6,y+16];b=[x+7.2,5.2,y+44];t=[x-4,7.5,y+150];u=[x-4,8,y+178];f=54;p=[x+9,y+34]}
  REG.decor({p,h,n:q==='gare'||q==='mairie'||q==='mairieN'||q==='rue'?40:14,ch:300,moi:false,nu,zone:'immense'});window.__camFn=AI.va([...a,...t],[...b,...u],f,q==='gare'?400:q[0]==='m'||q==='rue'?70:1500);return JSON.stringify([C.name,X|0,Y|0,D|0])};1
