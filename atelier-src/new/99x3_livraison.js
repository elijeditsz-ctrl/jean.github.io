/* ==== 99x3_livraison.js ==== */
/* =====================================================================
   LIVRAISON PAR CAMION — tu achètes une voiture ou un objet depuis le téléphone, un camion-plateau arrive par la route,
   descend la voiture (ou pose les cartons) et repart. On peut aussi lui demander d'amener une voiture qu'on a déjà.
   Chemin : recherche au plus court à partir de toi, la route est préférée, les murs et les arbres sont évités.
   Si aucun camion ne peut passer, la voiture est déposée directement à côté de toi : rien n'est jamais perdu.
   ===================================================================== */
const XLIV=(()=>{const T=THREE,D=ME._d,PL=ME.PL,CAT=XAUTO.CAT,LOW=(MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy;
  const K=1.5,PAS=7,RAY=44,Y0=1.84*K,XB=-2.45*K,ARR=-8.1*K,RAMP=11;/* K : le camion est à l'échelle des voitures du joueur */
  const Q=[];let C=null,M=null;const fmt=v=>D.fmtE(Math.round(v)),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
  const ici=()=>PL.mode==='car'&&PL.car?[PL.car.x,PL.car.y]:[PL.x,PL.y];
  const dehors=()=>PL.mode==='walk'||PL.mode==='car';
  /* ---------- le camion : la cabine de la circulation, un plateau à la place de la remorque ---------- */
  function modele(){if(M)return M;const b=VEHG.truck(LOW?1:2),P=[],bb=new T.Box3();
    for(const e of b.P){const g=e[0];g.computeBoundingBox();bb.copy(g.boundingBox);if(bb.min.x>2.2||bb.max.y<1.72)P.push(e)}
    const add=(g,m,c)=>P.push([g,m,c]),{box,rb}=VEHG;
    add(box(11.4,.2,4.5,-2.4,1.74,0),'tole');for(let i=0;i<11;i++)add(box(.08,.03,4.2,-7.6+i*1.04,1.85,0),'gris');
    for(const s of[-1,1]){add(box(11.4,.34,.14,-2.4,1.86,s*2.24),'stripe','#e07a1c');for(let i=0;i<6;i++)add(box(.3,.1,.04,-7.4+i*2,1.86,s*2.33),'clG','#ff9a2a')}
    add(rb(.18,2.1,4.4,.06,3.2,2.9,0),'stripe','#e07a1c');add(rb(.9,.2,3.2,.06,6.6,6.42,0),'dark');for(const s of[-1,1])add(rb(.5,.24,.7,.08,6.6,6.6,s*1.1),'clG','#ffab2e');
    const g=new T.Group(),k=VEHG.pack(P);g.scale.setScalar(K);
    const me=(q,m)=>{const o=new T.Mesh(q,m);o.castShadow=m.transparent!==true;o.receiveShadow=true;o.frustumCulled=false;g.add(o);return o};
    /* sans objets répétés, la matière commune n'a pas besoin de couleur par exemplaire */
    me(k.body,VEHG.corps());if(k.glass)me(k.glass,new T.MeshStandardMaterial({color:SC('#0f1a22'),roughness:.08,metalness:.4}));
    const wg=VEHG.pack(VEHG.roue(b.R,b.tw,'',!LOW)).body,R=[];for(const x of b.ax)for(const s of[-1,1]){const w=me(wg,VEHG.corps());w.position.set(x,b.R,s*b.track);w.rotation.order='YZX';w.userData.s=s;R.push(w)}
    /* rampe : deux longerons qui descendent au sol */
    const rp=new T.Group(),rm=std('#8f959b',{metalness:.7,roughness:.45});for(const s of[-1,1]){const o=new T.Mesh(new T.BoxGeometry(RAMP/K,.12,.9).translate(-RAMP/K/2,0,0),rm);o.position.z=s*1.35;o.castShadow=true;rp.add(o)}rp.position.set(-8.1,1.78,0);g.add(rp);
    /* cartons */
    const ct=ctex(128,128,(q,w,h)=>{q.fillStyle='#b98a56';q.fillRect(0,0,w,h);speck(q,w,h,900,.08,2);q.fillStyle='#d9c08e';q.fillRect(0,54,w,20);q.fillStyle='#6b4a2a';q.font='bold 17px Arial';q.textAlign='center';q.fillText('TGV M',w/2,108)}),cm=std(null,{map:ct,roughness:.9}),cg=new T.Group();
    [[0,0,0,3.2],[3,0,1.2,2.4],[.3,3.2,.2,2]].forEach(([x,y,z,s],i)=>{const o=new T.Mesh(new T.BoxGeometry(s,s,s),cm);o.position.set(x,y+s/2,z);o.rotation.y=i*.3;o.castShadow=o.receiveShadow=true;cg.add(o)});
    g.rotation.order='YZX';g.visible=false;cg.visible=false;scene.add(g);scene.add(cg);return M={g,R,rp,cg,rad:b.R*K}}
  /* ---------- chemin ---------- */
  const PRV=[ESTATE.road,ESTATE.road2].filter(Boolean),route=(x,y)=>nearRoad(x,y,1)||PRV.some(R=>x>R.bb[0]&&x<R.bb[2]&&y>R.bb[1]&&y<R.bb[3]&&eNear(R,x,y).d<5);
  const jardin=(x,y)=>{const[X,Z]=ELOC(x,y);return Math.abs(X)<290&&Math.abs(Z)<290};
  function plan(x0,y0){const GAR=D.CARS.filter(c=>!c.__liv&&!(PL.mode==='car'&&PL.car===c)&&Math.abs(c.x-x0)<330&&Math.abs(c.y-y0)<330).map(c=>[c.x,c.y]);const N=RAY*2+1,n2=N*N,et=new Int8Array(n2),hh=new Float32Array(n2),co=new Float32Array(n2).fill(1e9),pa=new Int32Array(n2).fill(-1),fa=new Uint8Array(n2);
    const X=i=>x0+((i%N)-RAY)*PAS,Y=i=>y0+(((i/N)|0)-RAY)*PAS;
    const ok=i=>{if(et[i])return et[i]>0;const x=X(i),y=Y(i);let v=D.carOk(x,y);if(v){const h=hh[i]=D.carH(x,y),q=COL.push(x,y,4.2,h,0);v=Math.hypot(q[0]-x,q[1]-y)<.06&&!waterAt_(x,y)&&!GAR.some(c=>Math.hypot(c[0]-x,c[1]-y)<10.5)}et[i]=v?1:-1;return v};
    /* départ : la case libre la plus proche de toi */
    let s=-1,bd=1e9;for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){let d=i*i+j*j;if(d<6||d>=bd)continue;const k=(RAY+j)*N+RAY+i;if(!route(X(k),Y(k)))d+=45;if(d<bd&&ok(k)){bd=d;s=k}}
    if(s<0)return null;const tas=[[0,s]];co[s]=0;const pousse=(c,k)=>{let i=tas.length;tas.push([c,k]);while(i){const p=(i-1)>>1;if(tas[p][0]<=c)break;tas[i]=tas[p];i=p}tas[i]=[c,k]},tire=()=>{const r=tas[0],e=tas.pop();if(tas.length){let i=0;for(;;){let c=i*2+1;if(c>=tas.length)break;if(c+1<tas.length&&tas[c+1][0]<tas[c][0])c++;if(tas[c][0]>=e[0])break;tas[i]=tas[c];i=c}tas[i]=e}return r};
    while(tas.length){const[c,k]=tire();if(fa[k])continue;fa[k]=1;const cx=k%N,cy=(k/N)|0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){if(!i&&!j)continue;const a=cx+i,b=cy+j;if(a<1||b<1||a>=N-1||b>=N-1)continue;const q=b*N+a;if(fa[q]||!ok(q))continue;if(i&&j&&(!ok(cy*N+a)||!ok(b*N+cx)))continue;const dl=i&&j?1.414:1,dh=Math.abs(hh[q]-hh[k]);if(dh>2.9*dl)continue;const w=(route(X(q),Y(q))?1:2.6)+dh*.6+(HG.near(X(q),Y(q),7)?5:0),z=c+w*dl;if(z<co[q]){co[q]=z;pa[q]=k;pousse(z,q)}}}
    const lie=(a,b)=>{const ax=a%N,ay=(a/N)|0,bx=b%N,by=(b/N)|0,m=Math.max(Math.abs(bx-ax),Math.abs(by-ay))*2;for(let i=1;i<m;i++){const f=i/m,k=Math.round(ay+(by-ay)*f)*N+Math.round(ax+(bx-ax)*f);if(!fa[k])return false}return true};
    /* du bout jusqu'à toi, coins arrondis, un point tous les 2 */
    const trace=e=>{const L=[];for(let k=e;k>=0;k=pa[k])L.push(k);const R=[L[0]];let i=0;while(i<L.length-1){let j=Math.min(L.length-1,i+9);while(j>i+1&&!lie(L[i],L[j]))j--;R.push(L[j]);i=j}let P=R.map(k=>[X(k),Y(k)]);for(let t=0;t<4;t++){const q=[P[0]];for(let a=0;a<P.length-1;a++){const[u,v]=P[a],[m,n]=P[a+1];q.push([u*.75+m*.25,v*.75+n*.25],[u*.25+m*.75,v*.25+n*.75])}q.push(P[P.length-1]);P=q}
      const o=[P[0]];let r=2;for(let a=0;a<P.length-1;a++){let[u,v]=P[a];const[m,n]=P[a+1];let d=Math.hypot(m-u,n-v);while(d>=r&&d>1e-6){u+=(m-u)*r/d;v+=(n-v)*r/d;o.push([u,v]);d-=r;r=2}r-=d}return o};
    return{N,s,fa,co,X,Y,trace}}
  const waterAt_=(x,y)=>{const w=D.waterAt&&D.waterAt(x,y);return!!w&&D.deckAt(x,y)==null&&!w.ice};
  /* bout du chemin : loin de toi, de préférence sur une route et hors de ta vue */
  function bout(G,dir){const v=new T.Vector3();camera.getWorldDirection(v);const sx=G.X(G.s),sy=G.Y(G.s);let b=-1,bs=-1e9;for(let k=0;k<G.fa.length;k++){if(!G.fa[k]||k===G.s)continue;const x=G.X(k)-sx,y=G.Y(k)-sy,d=Math.hypot(x,y);if(d<60||G.co[k]*PAS>d*3+90)continue;let s=Math.min(d,240)-G.co[k]*.5+Math.random()*14;if(route(G.X(k),G.Y(k)))s+=130;else if(jardin(G.X(k),G.Y(k)))s-=200;if(dir==null)s-=(x*v.x+y*v.z)/d*50;else s+=(x*Math.cos(dir)+y*Math.sin(dir))/d*40;if(s>bs){bs=s;b=k}}return b}
  /* ---------- commandes ---------- */
  function lance(o){Q.push(o);if(Q.length>1||C)D.toast('🚚 C’est noté : le camion passera juste après')}
  function pret(){if(dehors())return true;D.toast('🚚 Sors d’abord dehors : le camion ne peut pas entrer ici');return false}
  function fini(o){setTimeout(()=>re(),60);if(o.o){const c=o.c||XGAR.carOf(o.o);if(c){c.__liv=0;c.v=0}D.toast('🏎 '+CAT[o.o.id].n+' livrée ! Monte dedans, ou change sa couleur dans « Mon garage »');if(o.neuve)try{DLG.event('voiture')}catch(e){}}
    else{for(const id in o.sac)D.addInv(id,o.sac[id]);D.toast('📦 Livré : '+o.nom+' (dans ton sac)')}try{XSND.ok()}catch(e){}try{D.refreshPanel&&D.refreshPanel()}catch(e){}}
  /* sans camion : dépôt direct */
  function direct(o){if(o.o){const[x,y]=ici(),s=XGAR.spotNear(x,y,PL.hd||0)||XGAR.spotNear(x,y,(PL.hd||0)+1.57);let c=o.c||XGAR.carOf(o.o);if(!c){const z=s||[D.CARS[0].x+9,D.CARS[0].y];c=XGAR.spawn(o.o,z[0],z[1],PL.hd||0)}else if(s){c.x=s[0];c.y=s[1];c.hd=PL.hd||0;c.h=D.carH(c.x,c.y)}o.c=c}fini(o)}
  const neuve=o=>{lance({o,neuve:1,nom:CAT[o.id].n});D.closeDlgIf&&D.closeDlgIf()};
  function amener(o){const c=XGAR.carOf(o);if(!c)return;if(PL.mode==='car'&&PL.car===c){D.toast('Tu es déjà dedans 😄');return}if(c.__liv||Q.some(q=>q.o===o)){D.toast('🚚 Elle est déjà en route');return}if(!pret())return;
    const[x,y]=ici();if(!(XT.freeDelivery&&XT.freeDelivery())&&!D.pay(prix(c,x,y),'Livraison · '+CAT[o.id].n))return;lance({o,nom:CAT[o.id].n});D.closeDlgIf&&D.closeDlgIf()}
  const prix=(c,x,y)=>Math.min(500,40+Math.round(Math.hypot(c.x-x,c.y-y)/48));
  function objet(id){const it=D.SHOP.find(q=>q.id===id);if(!it||!pret()||!D.pay(it.p,it.n+' · livraison'))return;const w=Q.find(q=>q.sac);if(w){w.sac[id]=(w.sac[id]||0)+1;w.nom+=', '+it.n}else lance({sac:{[id]:1},nom:it.n})}
  /* ---------- le trajet ---------- */
  function part(o){const[x,y]=ici();let G=null,e=-1;try{G=plan(x,y);if(G)e=bout(G)}catch(er){XERR('livraison',er)}if(e<0){direct(o);return}
    const P=G.trace(e);if(P.length<26){direct(o);return}const m=modele();C={o,G,P,s:0,v:16,ph:'va',t:0,att:0,hd:Math.atan2(P[8][1]-P[0][1],P[8][0]-P[0][0]),x:P[0][0],y:P[0][1],h:D.carH(P[0][0],P[0][1]),pit:0,rot:0};
    if(o.o){let c=XGAR.carOf(o.o);if(!c)c=XGAR.spawn(o.o,C.x,C.y,C.hd);o.c=c;c.__liv=1;c.v=0}m.g.visible=true;m.rp.rotation.z=-1.45;m.cg.visible=!!o.sac;D.toast('🚚 Le camion arrive : '+o.nom+' ('+Math.max(5,Math.round(P.length*2/20))+' s)')}
  function bouge(dt,vm){const P=C.P,L=(P.length-1)*2,[px,py]=ici(),dx=px-C.x,dy=py-C.y,sr=C.rev?-1:1,av=(dx*Math.cos(C.hd)+dy*Math.sin(C.hd))*sr,la=Math.abs(-dx*Math.sin(C.hd)+dy*Math.cos(C.hd)),gene=av>0&&av<26+C.v*.5&&la<6.5;
    const i=Math.min(P.length-1,(C.s/2)|0),a=P[Math.min(P.length-1,i+5)],b=P[Math.min(P.length-1,i+12)],tour=Math.abs(wrap(Math.atan2(b[1]-a[1]||1e-6,b[0]-a[0]||1e-6)-C.hd-(C.rev?Math.PI:0)));
    let vc=gene?0:Math.min(vm,vm*(1-Math.min(.62,tour*.7)),C.ph==='va'?Math.sqrt(Math.max(0,L-C.s)*14)+1.2:99);if(i>=P.length-14&&C.ph==='va')vc=gene?0:Math.min(vm,Math.sqrt(Math.max(0,L-C.s)*14)+1.2);C.v+=Math.max(-26*dt,Math.min(9*dt,vc-C.v));C.att=gene?C.att+dt:0;const ds=Math.max(0,C.v*dt);C.s=Math.min(L,C.s+ds);
    const f=C.s/2,k=Math.min(P.length-2,f|0),u=f-k;C.x=P[k][0]+(P[k+1][0]-P[k][0])*u;C.y=P[k][1]+(P[k+1][1]-P[k][1])*u;const z=P[Math.min(P.length-1,k+5)],y0=P[Math.max(0,k-4)],hd=Math.atan2(z[1]-y0[1],z[0]-y0[0])+(C.rev?Math.PI:0);const dh=wrap(hd-C.hd)*Math.min(1,dt*5);C.hd+=dh;C.br=(C.br||0)+((ds>.01?Math.max(-.5,Math.min(.5,dh/ds*9)):0)-(C.br||0))*Math.min(1,dt*6);C.rot+=ds/M.rad*sr;return C.s>=L-.4||C.att>9}
  function pose(dt){const c=Math.cos(C.hd),s=Math.sin(C.hd),a=D.carH(C.x+c*9,C.y+s*9,C.h),b=D.carH(C.x-c*9,C.y-s*9,C.h),h=(a+b)/2,k=Math.min(1,dt*8);C.h+=(h-C.h)*k;C.pit+=(Math.atan2(a-b,18)-C.pit)*k;const g=M.g;g.position.set(C.x,C.h-.3,C.y);g.rotation.set(0,-C.hd,C.pit);
    for(const w of M.R){const r=w.userData.s<0?C.rot:-C.rot;w.rotation.set(0,(w.position.x>6?-C.br:0)+(w.userData.s<0?Math.PI:0),r)}
    if(PL.mode==='walk'){const dx=PL.x-C.x,dy=PL.y-C.y,u=dx*c+dy*s,v=-dx*s+dy*c;if(Math.abs(u)<13.4&&Math.abs(v)<4.3&&Math.abs((PL.h||0)-C.h)<6){const e=(v<0?-4.3:4.3)-v;PL.x-=s*e;PL.y+=c*e}}}
  /* la voiture sur le plateau (q=0) → au sol derrière la rampe (q=1) */
  function charge(q,dt){const c=C.o.c;if(!c)return;const fin=ARR-RAMP-9,u=XB+(fin-XB)*q,cs=Math.cos(C.hd),sn=Math.sin(C.hd),x=C.x+cs*u,y=C.y+sn*u,sol=D.carH(x,y,C.h),pl=C.h-.3+Y0+u*Math.sin(C.pit),e=Math.max(0,Math.min(1,(ARR-u)/RAMP)),h=e<=0?pl:pl+(sol-pl)*e;c.x=x;c.y=y;c.hd=C.hd;c.v=0;c.h=h;c.g.position.set(x,h,y);
    const p=e>0&&e<1?Math.atan2(Y0,RAMP)*Math.min(1,e*4,(1-e)*4):0;c.g.rotation.set(0,-c.hd,C.pit*(1-e)+p)}
  /* une place libre à côté de la route du camion : [recul, côté] */
  function place(c){const cs=Math.cos(C.hd),sn=Math.sin(C.hd),[jx,jy]=ici();let b=null,bs=1e9;for(const u of[-12,-5,-19])for(const v of[8.5,-8.5,11,-11]){const x=c.x+cs*u-sn*v,y=c.y+sn*u+cs*v;if(!D.carOk(x,y)||waterAt_(x,y)||HG.near(x,y,8))continue;const h=D.carH(x,y,c.h);if(Math.abs(h-c.h)>2.2)continue;let ok=1;for(const w of[-5,0,5]){const q=COL.push(x+cs*w,y+sn*w,3.1,h,0);if(Math.hypot(q[0]-x-cs*w,q[1]-y-sn*w)>.06)ok=0}if(!ok||D.CARS.some(k=>k!==c&&Math.hypot(k.x-x,k.y-y)<9))continue;const s=Math.hypot(x-jx,y-jy)+(route(x,y)?25:0);if(Math.hypot(x-jx,y-jy)<6)continue;if(s<bs){bs=s;b=[u,v]}}return b}
  function carton(q){const g=M.cg,u=q<.5?-12+q*2*0:ARR-5,v=0,c=Math.cos(C.hd),s=Math.sin(C.hd);g.rotation.y=-C.hd;const w=q<=0?[-3,0,Y0]:[-3+(ARR-3)*Math.min(1,q),0,0],x=C.x+c*w[0],y=C.y+s*w[0];const pl=C.h-.3+Y0;g.position.set(x,q<=0?pl:pl+(D.carH(x,y,C.h)-.3-pl)*Math.min(1,q*q)+Math.sin(Math.min(1,q)*Math.PI)*1.5,y)}
  function pas(dt){if(!C){if(Q.length&&dehors())part(Q.shift());else return;if(!C)return}dt=Math.min(dt,.1);C.t+=dt;const[x,y]=ici(),loin=Math.hypot(x-C.x,y-C.y);
    if(C.ph==='va'){const f=bouge(dt,24);pose(dt);if(C.o.c)charge(0,dt);else carton(0);if(f){C.ph='pose';C.t=0;C.v=0}else if(loin>620||C.t>80){const o=C.o;stop();if(o.c)o.c.__liv=0;direct(o)}return}
    if(C.ph==='pose'){C.br*=.9;pose(dt);const r=Math.min(1,C.t/1.5),a0=-1.45,a1=Math.asin(Math.min(.9,(Y0-.1)/RAMP));M.rp.rotation.z=a0+(a1-a0)*r;
      const q=Math.max(0,Math.min(1,(C.t-1.7)/(C.o.c?4.2:1.2))),k=q*q*(3-2*q);if(C.o.c)charge(k,dt);else carton(k);
      if(q>=1&&!C.ok&&C.o.c&&!C.gar){const c=C.o.c;C.gar={x:c.x,y:c.y,h:c.h,t:0,to:place(c)}}
      if(C.gar&&!C.ok&&q>=1){const g=C.gar,c=C.o.c;g.t=Math.min(1,g.t+dt/2.4);if(!g.to)g.t=1;else{const e=g.t*g.t*(3-2*g.t),e2=Math.pow(g.t,1.6),cs=Math.cos(C.hd),sn=Math.sin(C.hd),u=g.to[0]*e,v=g.to[1]*(e2*e2*(3-2*e2)),px=c.x,py=c.y;c.x=g.x+cs*u-sn*v;c.y=g.y+sn*u+cs*v;const b=Math.sin(Math.PI*g.t)*.5*Math.sign(g.to[1])*Math.sign(-g.to[0]);c.hd=C.hd-b;c.h=D.carH(c.x,c.y,c.h);c.g.position.set(c.x,c.h,c.y);c.g.rotation.set(0,-c.hd,0)}if(g.t<1)return}
      if(q>=1&&!C.ok){C.ok=1;const c=C.o.c;if(c){c.h=D.carH(c.x,c.y,C.h);const w=COL.push(c.x,c.y,2.6,c.h,0);if(!D.carOk(c.x,c.y)||Math.hypot(w[0]-c.x,w[1]-c.y)>.5){const s=XGAR.spotNear(c.x,c.y,c.hd);if(s){c.x=s[0];c.y=s[1];c.h=D.carH(c.x,c.y)}}}fini(C.o);C.o={}}
      if(C.ok){const w=Math.min(1,Math.max(0,C.t-(C.fin||(C.fin=C.t)))/1.2);M.rp.rotation.z=a1+(a0-a1)*w;if(w>=1){let e=-1,G=null;try{G=plan(C.x,C.y);if(G)e=bout(G,C.hd)}catch(er){}if(e<0){if(C.t<40&&loin<130)return;stop();return}const P=G.trace(e).reverse();P[0]=[C.x,C.y];C.rev=((P[8]||P[P.length-1])[0]-C.x)*Math.cos(C.hd)+((P[8]||P[P.length-1])[1]-C.y)*Math.sin(C.hd)<0;C.P=P;C.s=0;C.v=0;C.ph='part';C.t=0}}return}
    if(C.ph==='part'){const f=bouge(dt,C.rev?13:24);pose(dt);if(C.t>7)M.cg.visible=false;if(f||loin>420||C.t>60)stop()}}
  function stop(){C=null;if(M){M.g.visible=false;M.cg.visible=false}}
  let tp=0;XT.frame.push(dt=>{try{/* au temps réel, même quand l'image est lente */const n=performance.now(),r=Math.min(2.5,(n-tp)/1000);tp=n;if(dt>0&&(C||Q.length)){let q=Math.max(dt,r);for(let i=0;i<30&&q>1e-4;i++){const d=Math.min(.09,q);pas(d);q-=d}}}catch(e){XERR('livraison',e);const o=C&&C.o;stop();if(o&&(o.o||o.sac))direct(o)}});
  /* une livraison en cours n'est jamais perdue : les objets payés sont remis au chargement */
  XT.saveF.livr=()=>{const s={};for(const o of Q.concat(C&&C.o?[C.o]:[]))if(o.sac)for(const k in o.sac)s[k]=(s[k]||0)+o.sac[k];return s};
  XT.ready.push(()=>{const s=XT.get('livr');if(s)for(const k in s)if(s[k]>0&&D.SHOP.some(q=>q.id===k))D.addInv(k,s[k])});
  /* ---------- l'appli du téléphone ---------- */
  let sur=null;const re=()=>{try{const b=document.querySelector('#phone .scr'),y=b?b.scrollTop:0;const h=document.querySelector('#phone');if(!h)return;const z=h.querySelector('[data-livr]');if(z){z.innerHTML=corps();lie(z);b.scrollTop=y}}catch(e){}};
  const it=(ic,n,d,b)=>`<div class="it"><span style="font-size:22px">${ic}</span><span class="g"><b>${n}</b><small>${d}</small></span>${b}</div>`;
  const nd=t=>`<p style="margin:12px 0 2px"><b>${t}</b></p>`;
  function corps(){const[x,y]=ici(),g=XT.freeDelivery&&XT.freeDelivery();let h=C&&C.o&&C.o.nom||Q.length?`<div class="wall" style="font-size:17px;background:linear-gradient(135deg,#e07a1c,#c8102e)">🚚 En route<small>${XESC([C&&C.o&&C.o.nom].concat(Q.map(q=>q.nom)).filter(Boolean).join(' · '))}</small></div>`:'';
    h+=nd('Acheter une voiture')+Object.keys(CAT).filter(k=>CAT[k].px).sort((a,b)=>CAT[a].px-CAT[b].px).map(k=>{const p=CAT[k],a=sur===k;return it(p.ic,p.n,fmt(p.px)+' · '+p.vmax+' km/h',`<button class="b${a?' m':''}" data-ach="${k}">${a?'✅ Confirmer':'Acheter'}</button>`)}).join('');
    h+=nd('Faire venir une de mes voitures')+XGAR.ST.own.map((o,i)=>{const p=CAT[o.id]||CAT.gt,c=XGAR.carOf(o);if(!c)return'';const d=Math.hypot(c.x-x,c.y-y)/2.2;return it(p.ic,p.n+' '+XGAR.colName(o.col),'à '+(d<1000?Math.round(d)+' m':(d/1000).toFixed(1).replace('.',',')+' km')+' · '+(g?'gratuit':fmt(prix(c,x,y))),`<button class="b" data-ven="${i}">🚚 Amener</button>`)}).join('');
    h+=nd('Me faire livrer un objet')+D.SHOP.filter(s=>s.id!=='bague'&&!(s.id==='moto'&&D.has('moto'))).map(s=>{const a=sur==='o_'+s.id;return it(s.ic,s.n,fmt(s.p)+(PL.inv[s.id]?' · tu en as '+PL.inv[s.id]:''),`<button class="b${a?' m':''}" data-obj="${s.id}">${a?'✅ Confirmer':'Livrer'}</button>`)}).join('');return h}
  function lie(z){z.querySelectorAll('[data-ach]').forEach(b=>b.onclick=()=>{const k=b.dataset.ach;if(sur!==k){sur=k;re();return}sur=null;if(!pret()){re();return}try{LIFE.toggle(false)}catch(e){}XGAR.buy(k)});
    z.querySelectorAll('[data-ven]').forEach(b=>b.onclick=()=>{const o=XGAR.ST.own[+b.dataset.ven],n=Q.length+(C?1:0);amener(o);if(Q.length+(C?1:0)>n)try{LIFE.toggle(false)}catch(e){}});
    z.querySelectorAll('[data-obj]').forEach(b=>b.onclick=()=>{const k=b.dataset.obj,s=D.SHOP.find(q=>q.id===k);if(s.p>=100&&sur!=='o_'+k){sur='o_'+k;re();return}sur=null;objet(k);re()})}
  XT.phoneExtra=[['🚚','Livraison','livr']].concat(XT.phoneExtra||[]);XT.phoneViews=XT.phoneViews||{};XT.phoneViews.livr={t:'🚚 Livraison',html:()=>{sur=null;return'<div data-livr>'+corps()+'</div>'},bind:r=>{const z=r.querySelector('[data-livr]');if(z)lie(z)}};
  return{neuve,amener,objet,plan,bout,Q,get C(){return C},pas,modele}})();
