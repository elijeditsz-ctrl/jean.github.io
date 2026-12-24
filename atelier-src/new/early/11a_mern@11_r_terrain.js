/* =====================================================================
   MER 3.4 (1) — texture des vagues fines (pentes, hauteur, dentelle d'écume), sans couture, faite par le
   calcul ; et le fond de l'eau : sable clair, herbiers, le rouge qui disparaît avec la profondeur, lumière
   qui danse, sable mouillé au bord. Utilisé par le relief (11_r_terrain) et par la mer (99c_mer).
   ===================================================================== */
const MERN=(()=>{const T=THREE,LO=(typeof MOBILE!=='undefined'&&MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy,N=LO?128:256,TAU=Math.PI*2;
  const R=mulberry(4242),H=new Float32Array(N*N),X=new Float32Array(N*N),Z=new Float32Array(N*N),W=[];
  /* vaguelettes : somme d'ondes de directions variées, qui se raccordent d'un carreau à l'autre */
  for(let n=0;n<(LO?26:44);n++){const f=2+Math.pow(R(),1.6)*(LO?16:26),a=(R()+R()-1)*1.5;let i=Math.round(Math.cos(a)*f),j=Math.round(Math.sin(a)*f);if(!i&&!j)i=2;const k=Math.hypot(i,j);W.push([i,j,Math.pow(k,-1.18)*(.6+.8*R()),R()*TAU])}
  const cs=new Float32Array(N*2);for(let i=0;i<N*2;i++)cs[i]=0;
  for(const[i,j,A,ph]of W){const cx=new Float32Array(N),sx=new Float32Array(N),cy=new Float32Array(N),sy=new Float32Array(N);for(let q=0;q<N;q++){const a=TAU*i*q/N+ph,b=TAU*j*q/N;cx[q]=Math.cos(a);sx[q]=Math.sin(a);cy[q]=Math.cos(b);sy[q]=Math.sin(b)}for(let y=0;y<N;y++)for(let x=0;x<N;x++){const s=sx[x]*cy[y]+cx[x]*sy[y],c=cx[x]*cy[y]-sx[x]*sy[y],o=y*N+x;H[o]+=A*s;X[o]+=A*i*c;Z[o]+=A*j*c}}
  let hm=0,sm=0;for(let o=0;o<N*N;o++){hm=Math.max(hm,Math.abs(H[o]));sm=Math.max(sm,Math.abs(X[o]),Math.abs(Z[o]))}
  /* écume : cellules (distance aux deux points les plus proches) sur deux échelles → une dentelle blanche */
  const G=[9,21].map(n=>({n,p:Array.from({length:n*n},()=>[R(),R()])})),cel=(g,u,v)=>{const x=u*g.n,y=v*g.n,xi=Math.floor(x),yi=Math.floor(y);let a=9,b=9;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const p=g.p[((yi+j+g.n)%g.n)*g.n+(xi+i+g.n)%g.n],d=Math.hypot(xi+i+p[0]-x,yi+j+p[1]-y);if(d<a){b=a;a=d}else if(d<b)b=d}return b-a};
  const D=new Uint8Array(N*N*4);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=y*N+x,u=x/N,v=y/N,wu=u+H[o]/hm*.035,wv=v+X[o]/sm*.03,c1=Math.min(1,cel(G[0],(wu+1)%1,(wv+1)%1)*1.9),c2=Math.min(1,cel(G[1],(wu+1)%1,(wv+1)%1)*1.9),l=1-Math.min(1,c1*.72+c2*.34);D[o*4]=127.5+127.5*X[o]/sm;D[o*4+1]=127.5+127.5*Z[o]/sm;D[o*4+2]=127.5+127.5*H[o]/hm;D[o*4+3]=255*Math.max(0,Math.min(1,l))}
  const t=new T.DataTexture(D,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=typeof ANI!=='undefined'?ANI:4;t.needsUpdate=true;
  const U={tN:{value:t},uTm:{value:0},uJn:{value:1}};
  /* fond : appelé dans le relief, après la couleur du sol. p = position du monde, col = couleur, sl = pente, rk = roche */
  /* filets de lumière : deux réseaux fins qui se croisent, plus larges et plus flous en profondeur */
  const FILETS=`float filets(vec2 p,float dw){p=mod(p,256.);vec2 q=p*.140625;float a1=texture2D(tN,q+uTm*vec2(.013,.008)).b,a2=texture2D(tN,q.yx*vec2(.87,-.87)+uTm*vec2(-.010,.014)+.37).b,l=1.-min(1.,abs(a1-a2)*6.5);l*=l;l*=l;vec2 r=p*.328125+vec2(a1,a2)*.10;float b1=texture2D(tN,r+uTm*vec2(-.017,.012)).b,b2=texture2D(tN,r.yx*vec2(-.91,.91)+uTm*vec2(.015,.011)+.61).b,m=1.-min(1.,abs(b1-b2)*5.5);m*=m*m;float v=texture2D(tN,p*.03515625+uTm*.004).b,f=1.-.55*smoothstep(4.,26.,dw);return (l*(.25+1.25*v)+m*(.60-.35*v)*.62)*f;}
`;
  const FOND=`uniform sampler2D tN;uniform float uTm,uJn;float xWet=0.;
${FILETS}vec3 fondMer(vec3 p,vec3 col,float rk,float dist,float big){float lv=p.x>59000.?-5.:-4.3,dw=lv-p.y;
  if(dw<-1.4||p.y>40.)return col;float mer=smoothstep(59000.,59600.,p.x);
  // sable mouillé, plus sombre et brillant, au bord de l'eau
  float bo=texture2D(tN,p.xz*.021).b*.7+.2;xWet=(1.-smoothstep(.12,.55+bo,-dw))*step(-1.4,dw)*(1.-rk);col*=mix(1.,.60,xWet*step(dw,0.)+step(0.,dw)*.35*(1.-smoothstep(0.,1.5,dw)));
  if(dw>0.){// sable clair, herbiers et roches
    vec3 sa=vec3(.53,.445,.31)*(.80+.40*texture2D(tN,p.xz*.053).b)*(.86+.28*big);
    float rd=abs(texture2D(tN,p.xz*vec2(.041,.083)).b-.5)*2.;sa*=1.-.10*rd*(1.-smoothstep(20.,120.,dist));
    // rides du sable, dessinées par le courant, grains et débris de coquillages
    float pr=1.-smoothstep(16.,75.,dist);if(pr>.01){float wa=texture2D(tN,p.xz*.017+.13).b,wb=texture2D(tN,p.zx*.043+.4).b,ph=(p.x*.86+p.z*.50)*2.3+wa*17.+wb*8.,am=smoothstep(.30,.62,texture2D(tN,p.xz*.0085+.7).b)*pr;sa*=1.+am*(.20*cos(ph)+.09*cos(ph*2.+1.1)+.05*sin(ph));vec2 pm=mod(p.xz,256.);float gr=texture2D(tN,pm*.6015625).a,g2=texture2D(tN,pm.yx*.33203125+.2).a;sa*=1.+pr*(.16*(gr-.35)+.10*(g2-.35));float dbr=(1.-smoothstep(6.,26.,dist))*smoothstep(.93,.98,texture2D(tN,pm*.26953125+.31).a*gr*1.5);sa=mix(sa,vec3(.92,.84,.74),dbr*.7);}
    float he=smoothstep(.52,.66,texture2D(tN,p.zx*.0031+.2).b*.62+texture2D(tN,p.xz*.013).b*.38)*smoothstep(2.5,6.,dw)*(1.-smoothstep(40.,62.,dw));sa=mix(sa,vec3(.055,.10,.045)*(.6+.9*texture2D(tN,p.xz*.12).a),he*.88);
    float co=smoothstep(.55,.69,texture2D(tN,p.xz*.0047+.61).b)*smoothstep(4.,9.,dw);sa=mix(sa,mix(vec3(.30,.20,.15),vec3(.42,.17,.20),texture2D(tN,p.xz*.09).b),co*.55*(1.-he));
    col=mix(col,sa,mer*smoothstep(-.3,1.2,dw)*(1.-rk*.75));
    // la lumière du soleil se concentre en filets qui bougent
    float ca=1.-smoothstep(12.,46.,dw);if(ca>.01&&dist<420.){float l=filets(p.xz,dw);col*=1.+l*1.75*ca*uJn*smoothstep(.15,1.6,dw)*(1.-smoothstep(150.,420.,dist))-.14*ca;}
    // l'eau absorbe le rouge d'abord, puis le vert
    col*=exp(-vec3(.150,.030,.019)*min(dw,60.)*1.25);}
  return col;}
`;
  return{t,U,FOND,FILETS,N,D}})();
