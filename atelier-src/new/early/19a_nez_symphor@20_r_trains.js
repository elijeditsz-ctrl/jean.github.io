/* =====================================================================
   NEZ DE LA SYMPHOR (3.5) — elle seule ; les autres trains gardent leur nez d'origine.
   - même profil qu'avant, mais lisse : plus d'arêtes sur les ailes ;
   - une seule grande vitre, d'une pièce, qui descend presque jusqu'à la pointe ; filet doré sur son vrai bord ;
   - pointe et menton entièrement blancs, sans aucun point ;
   - trait de lumière turquoise : une vraie rampe de LED dans une gorge noire, qui court sous tout le train,
     remonte sur le nez et fait le tour de la pointe bien à l'horizontale.
   q = avance sur le nez (0 = début, 1 = pointe) ; f = hauteur (0 = bas, 1 = haut).
   ===================================================================== */
const XNEZ=(()=>{const T=THREE,Q0=.163,Q1=.958;
  const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},est=t=>/^symphor/.test(t&&t.edition||'');
  /* bandes de couleur : bas de la bande dorée et épaisseur, en fonction de q (négatif = avant le nez) */
  const K=()=>PROF['TGV M maglev'].nl/CAR,fin=q=>1-Math.pow(sm(.66,.985,q),1.15);
  const bas=q=>{const k=K();return .115+.47*Math.pow(sm(0,1,(q*k+.22)/(.22+.62*k)),1.25)+.050*(1-fin(q))},ep=q=>{const k=K();return(.06+.05*sm(0,1,(q*k+.1)/(.1+.5*k)))*fin(q)};
  /* bord de la vitre */
  function bord(q){const k=K(),b=q<.6?.115+.47*Math.pow(sm(0,1,(q*k+.22)/(.22+.62*k)),1.25)+.06+.05*sm(0,1,(q*k+.1)/(.1+.5*k))+.05:.7445+.078*sm(.6,.93,q),x=Math.max(0,Math.min(1,(q-.64)/(Q1-.64)));return Math.min(1,b+(1-b)*(1-Math.pow(1-Math.pow(x,2.35),1/2.35)))}
  /* trait de lumière : hauteur du centre (0 à 1) ; à partir de QT il suit une courbe douce en hauteur réelle, bien horizontale à la pointe */
  const trait0=q=>.030+.205*sm(.46,.96,q)+.055*sm(.90,1,q),sombre=q=>.055*(1-sm(.40,.74,q)),QT=.66,FT=.300,NT=80;let TT=null;
  const D0=()=>({len:CAR,w:8.6,h:MH,y0:0,sc:1,lis:1,box:PROF['TGV M maglev'].box||0,front:PROF['TGV M maglev'],rear:null}),yq=(o,q,f)=>surfPt(o,Xq(o,q),vAt(f,1)).y;
  function hauteur(q){if(!TT){const o=D0(),y0=yq(o,QT,trait0(QT)),d0=(y0-yq(o,QT-.01,trait0(QT-.01)))/.01,y1=yq(o,.9999,FT);TT={y0,y1,d0,f:[]};const H=x=>{const t=(x-QT)/(1-QT),L=1-QT,a=t*t*(3-2*t);return y0*(1-a)+y1*a+d0*L*(t*t*t-2*t*t+t)};TT.H=H;for(let i=0;i<=NT;i++){const x=Math.min(.9999,QT+(1-QT)*i/NT),yy=H(x);let lo=0,hi=.6;for(let k=0;k<22;k++){const m=(lo+hi)/2;if(yq(o,x,m)<yy)lo=m;else hi=m}TT.f.push((lo+hi)/2)}}return TT.H(q)}
  const trait=q=>{if(q<=QT)return trait0(q);hauteur(1);const x=Math.min(NT-.0001,(Math.min(1,q)-QT)/(1-QT)*NT),i=x|0;return TT.f[i]+(TT.f[i+1]-TT.f[i])*(x-i)};
  /* ---------- peinture de la motrice ---------- */
  function peint(o){const{g,w,h,X,Y,rect,rr,txt,glassFill,C,RM,E,B,pick,WH,DK,SK,MG,GL,lw,uNF,uOf,FIN,TRC,PINK,t,red}=o,N=150,qi=(a,b,p)=>{const L=[];for(let i=0;i<=N;i++)L.push(a+(b-a)*(1-Math.pow(1-i/N,p||1)));return L};
    const uq=u=>(u-uNF)/(1-uNF),q0=-uNF/(1-uNF),poly=(s,L,f0,f1)=>{g.beginPath();L.forEach((q,i)=>g[i?'lineTo':'moveTo'](X(uOf(q)),Y(vAt(f1(q),s))));for(let i=L.length-1;i>=0;i--)g.lineTo(X(uOf(L[i])),Y(vAt(f0(L[i]),s)));g.closePath();g.fill()};
    // caisse blanche jusqu'à la pointe (toit et dessous compris)
    g.fillStyle=WH;g.fillRect(X(uOf(.02)),0,X(1)-X(uOf(.02))+2,h);
    for(const s of[1,-1]){const L=qi(0,1,1.4);if(!E){if(C){const gr=g.createLinearGradient(X(uOf(.30)),0,X(uOf(.74)),0);gr.addColorStop(0,'#2c2f35');gr.addColorStop(1,'#9b9d9f');g.fillStyle=gr}else g.fillStyle=SK;poly(s,L,()=>0,sombre);
        }
      // gorge noire et trait turquoise (vus de loin ; de près, ce sont de vraies LED)
      const T0=qi(q0,.992,1.6),e=q=>.0165+.006*sm(.5,.95,q);if(!E){g.fillStyle=pick('#06090d','rgb(0,60,60)','#000','#606060');poly(s,T0,q=>trait(q)-e(q)*1.75,q=>trait(q)+e(q)*1.75)}g.fillStyle=pick('#19e3ee','rgb(0,40,40)','#27e9ff','#9a9a9a');poly(s,T0,q=>trait(q)-e(q),q=>trait(q)+e(q))}
    if(E){}else for(const s of[1,-1]){
      // vitre : fond noir d'une seule pièce
      const V=qi(Q0,Q1,1.9);g.fillStyle=pick('#05070b',GL,'#000','#505050');poly(s,V,bord,()=>1);
      // bande dorée, filets turquoise et rose : ils s'affinent ensemble et finissent en pointe
      const A=qi(q0,.985,1.3);g.fillStyle=MG;poly(s,A,bas,q=>bas(q)+ep(q));if(TRC)for(const[a0,a1,cc] of TRC){g.fillStyle=pick(cc,'rgb(0,60,40)','#000','#808080');const w0=q=>.25+.75*sm(0,.5,uOf(q));if(a0<0)poly(s,A,q=>bas(q)+(a1+(a0-a1)*w0(q))*fin(q),q=>bas(q)+a1*fin(q));else poly(s,A,q=>bas(q)+ep(q)+a0*w0(q)*fin(q),q=>bas(q)+ep(q)+(a1*w0(q)+a0-a0*w0(q))*fin(q))}
      if(C){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=lw*1.4;g.beginPath();A.forEach((q,i)=>g[i?'lineTo':'moveTo'](X(uOf(q)),Y(vAt(bas(q)-.006,s))));g.stroke()}
      // grilles de ventilation, porte de service, textes
      for(const[u0,u1] of[[.05,.17],[.2,.32]]){if(C){rect(u0,u1,.66,.81,s,'#2a2d33');for(let f=.67;f<.805;f+=.012)rect(u0+.003,u1-.003,f,f+.004,s,'#4c5058')}else if(B){rect(u0,u1,.66,.81,s,'#4a4a4a');for(let f=.67;f<.805;f+=.012)rect(u0,u1,f,f+.004,s,'#9a9a9a')}else if(RM)rect(u0,u1,.66,.81,s,'rgb(0,150,140)')}
      {const d0=uNF-.075,d1=uNF-.03;if(C||B){const a=Y(vAt(.075,s)),b=Y(vAt(.72,s));g.strokeStyle=C?'rgba(0,0,0,.45)':'#383838';g.lineWidth=Math.max(1.2,w/1000);g.strokeRect(X(d0),Math.min(a,b),X(d1-d0),Math.abs(b-a))}if(C)glassFill(d0+.006,d1-.006,.47,.65,s,w*.002);else if(RM)rect(d0+.006,d1-.006,.47,.65,s,GL);else if(B)rect(d0+.006,d1-.006,.47,.65,s,'#4c4c4c');if(C)rect(d1-.009,d1-.005,.36,.4,s,'#9aa0a8')}
      if(o.texte)o.texte(s);if(B||C)for(const u of[0,.36])rect(u-.0006,u+.0006,.075,.95,s,B?'#5a5a5a':'rgba(0,0,0,.10)')}
    // la rampe éclaire doucement le menton et le bas du nez
    if(E){const N2=46;for(const s of[1,-1])for(let i=0;i<N2;i++){const q=.42+.58*i/N2,q2=.42+.58*(i+1.04)/N2,k=sm(.42,.72,q),tr=trait(Math.min(1,q)),gr=g.createLinearGradient(0,Y(vAt(0,s)),0,Y(vAt(Math.min(.98,tr+.20),s)));const m=Math.max(.01,Math.min(.97,tr/(tr+.20)));gr.addColorStop(0,`rgba(112,108,120,${.92*k})`);gr.addColorStop(m*.72,`rgba(104,112,122,${.90*k})`);gr.addColorStop(m,`rgba(70,150,158,${.85*k})`);gr.addColorStop(m+(1-m)*.35,`rgba(28,70,76,${.60*k})`);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;const x0=X(uOf(q)),x1=X(uOf(Math.min(1.02,q2))),y0=Y(vAt(0,s)),y1=Y(vAt(Math.min(.98,tr+.20),s));g.fillRect(Math.min(x0,x1),Math.min(y0,y1),Math.abs(x1-x0)+.6,Math.abs(y1-y0))}}}
  /* ---------- volumes : vitre et filet doré ---------- */
  const haut=n=>{if(n.y<0)n.negate();return n},Xq=(o,q)=>o.len/2-o.front.nl+q*o.front.nl;
  function pose(o,q,v,h,up){const a=surfPt(o,Xq(o,q),v),b=surfN(o,Xq(o,q),v);if(up)haut(b);return new T.Vector3(a.x+b.x*h,a.y+b.y*h,a.z+b.z*h)}
  function vitre(o,HI){const nx=HI?110:70,nv=HI?64:46,p=[],n=[],idx=[];for(let i=0;i<=nx;i++){const e=1-Math.pow(1-i/nx,1.8),q=Q0+.004+(Q1-Q0-.005)*e,f=Math.min(.9996,bord(q)+.004),va=vAt(f,1),vb=vAt(f,-1);for(let j=0;j<=nv;j++){const v=va+(vb-va)*j/nv,a=surfPt(o,Xq(o,q),v),b=haut(surfN(o,Xq(o,q),v)),ed=Math.min(1,Math.min(e,1-e)*12)*Math.min(1,Math.min(j/nv,1-j/nv)*12),h=.04+.055*ed;p.push(a.x+b.x*h,a.y+b.y*h,a.z+b.z*h);n.push(b.x,b.y,b.z)}}
    for(let i=0;i<nx;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+1,c=a+nv+1,d=c+1;idx.push(a,c,b,b,c,d)}const can=new T.BufferGeometry();can.setAttribute('position',new T.Float32BufferAttribute(p,3));can.setAttribute('normal',new T.Float32BufferAttribute(n,3));can.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));can.setIndex(idx);
    const P=[],N=HI?72:44;for(const sd of[1,-1])for(let i=sd>0?0:1;i<=N;i++){const e=sd>0?i/N:1-i/N,q=Q0+.004+(Q1-Q0-.0045)*(1-Math.pow(1-e,2.2));P.push(pose(o,q,vAt(bord(q),sd),.045,1))}{const f=bord(Q0+.004),va=vAt(f,-1),vb=vAt(f,1);for(let j=1;j<22;j++)P.push(pose(o,Q0+.004,va+(vb-va)*j/22,.045,1))}
    return{can,jonc:new T.TubeGeometry(new T.CatmullRomCurve3(P,true,'centripetal'),HI?340:220,.072,HI?8:6,true)}}
  /* ---------- rampe de LED : ligne qui suit le flanc puis fait le tour de la pointe à hauteur constante ; normales exactes ---------- */
  function ligne(o,sd){const L=[],h2=o.len/2,nl=o.front.nl,V3=(x,y,z)=>new T.Vector3(x,y,z),dv=.0015*sd;
    const pt=(x,f)=>{const v=vAt(f,sd),a=surfPt(o,x,v),x0=Math.min(h2-1e-4,x),b=surfPt(o,x0-.06,v),c=surfPt(o,Math.min(h2-1e-4,x0+.06),v),d=surfPt(o,x,Math.max(0,Math.min(1,v-dv*2))),e=surfPt(o,x,v+dv*2),n=c.sub(b).cross(e.sub(d)).normalize();if(n.z*sd<0)n.negate();L.push({p:a,n})};
    for(let i=0;i<=10;i++)pt(-h2-1+(h2*2-nl+1)*i/10+(i===0?1.02:0),trait(-1));const n=64;for(let i=1;i<=n;i++){const q=Math.min(.9998,1-Math.pow(1-i/n,1.35));pt(h2-nl+nl*q,trait(q))}
    // calotte : le trait garde sa hauteur et rejoint l'autre côté
    const S=noseF(o.front,1),mid=(S.bot+S.top)/2,rc=Math.min(S.wf*o.w*.5,(S.top-S.bot)*o.h*.5)*(o.front.tipR||.75),yl=L[L.length-1].p.y,q=[0,0],m=30,bt=ph=>o.y0+XTIP(S,ph,1,rc,o.front).bot*o.h;let p0=0,p1=Math.PI/2-.03;for(let k=0;k<26;k++){const w=(p0+p1)/2;if(bt(w)<yl)p0=w;else p1=w}const pm=(p0+p1)/2;
    const P=(ph,v)=>{ringPos(o,XTIP(S,ph,1,rc,o.front),v,q);return V3(h2+rc*Math.sin(ph),q[1],q[0])},vy=ph=>{let lo=sd>0?0:1,hi=.5;for(let k=0;k<26;k++){const w=(lo+hi)/2;if(P(ph,w).y<yl)lo=w;else hi=w}return(lo+hi)/2};
    for(let i=1;i<=m;i++){const ph=pm*Math.sin(i/m*Math.PI/2),fin=i===m,v=fin?(sd>0?0:1):vy(ph),a=P(ph,v),b=P(ph-.02,v),c=P(ph+.02,v),v0=sd>0?Math.max(0,v-.004):Math.min(1,v+.004),v1=sd>0?v+.004:v-.004,n=c.sub(b).cross(P(ph,v1).sub(P(ph,v0))).normalize();if(n.x<0)n.negate();if(fin){a.z=0;n.z=0;n.normalize()}else if(n.z*sd<0)n.z=0;L.push({p:a,n})}
    // lissage léger des normales à la jonction
    for(let k=0;k<3;k++){const N=L.map(l=>l.n.clone());for(let i=62;i<L.length-1;i++)L[i].n.copy(N[i]).multiplyScalar(2).add(N[i-1]).add(N[i+1]).normalize()}
    return L}
  function rubans(L,HI){const res=(w,off,ns)=>{const P=[],N=[],U=[],I=[];let s=0;for(let i=0;i<L.length;i++){const a=L[Math.max(0,i-1)].p,b=L[Math.min(L.length-1,i+1)].p,d=new T.Vector3().subVectors(b,a).normalize(),n=L[i].n.clone().addScaledVector(d,-L[i].n.dot(d)).normalize(),t=new T.Vector3().crossVectors(d,n).normalize();if(i)s+=L[i].p.distanceTo(L[i-1].p);
        for(let k=0;k<=ns;k++){const e=k/ns*2-1,z=ns>2?Math.sqrt(Math.max(0,1-e*e)):0;P.push(L[i].p.x+n.x*(off+z*w*.75)+t.x*e*w,L[i].p.y+n.y*(off+z*w*.75)+t.y*e*w,L[i].p.z+n.z*(off+z*w*.75)+t.z*e*w);const nn=n.clone().multiplyScalar(.4+z).addScaledVector(t,e*(ns>2?1:0)).normalize();N.push(nn.x,nn.y,nn.z);U.push(L[i].p.x,k/ns)}
        if(i<L.length-1)for(let k=0;k<ns;k++){const a0=i*(ns+1)+k,b0=a0+1,c=a0+ns+1,e0=c+1;I.push(a0,b0,c,b0,e0,c)}}
      const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);return g};
    return{gorge:res(.30,.02,2),led:res(.135,.035,HI?7:5),halo:res(1.05,.11,2)}}
  const GL={};
  function ledGeo(kind,o,HI){const k=kind+(HI?'h':'l');if(GL[k])return GL[k];const R={gorge:[],led:[],halo:[]},D=o||D0();
    for(const sd of[1,-1]){let L;if(kind==='front')L=ligne(D,sd);else{L=[];const v=vAt(trait(-1),sd);for(let i=0;i<=4;i++){const x=-(CAR+GAP)/2+(CAR+GAP)*i/4,a=surfPt(Object.assign({},D,{front:null,rear:null}),Math.max(-CAR/2+.8,Math.min(CAR/2-.8,x)),v);L.push({p:new T.Vector3(x,a.y,a.z),n:new T.Vector3(0,-.12,sd).normalize()})}}
      const r=rubans(L,HI);for(const q in R)R[q].push(r[q])}
    const m=l=>mergeGeos(l.map(g=>g.toNonIndexed()));return GL[k]={gorge:m(R.gorge),led:m(R.led),halo:m(R.halo)}}
  return{Q0,Q1,est,bord,bas,ep,trait,sombre,peint,vitre,ligne,ledGeo,sm}})();
