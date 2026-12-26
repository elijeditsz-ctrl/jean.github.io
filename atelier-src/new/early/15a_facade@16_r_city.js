/* =====================================================================
   FAÇADES 3.4 — murs et fenêtres qu'on peut regarder de près :
   - fenêtres en retrait dans l'épaisseur du mur (embrasures), avec de vraies pièces derrière la vitre :
     murs, sol, plafond, meubles, rideaux, étagères de magasin, bureaux, silhouettes ; éclairées pièce par pièce la nuit ;
   - murs usés : grain, joints, coulures sous les fenêtres, mousse en bas, fissures, peinture écaillée ;
   - quatre familles de plus : pierre de pays, hôtel de bord de mer, loft en brique, résidence en bois.
   ===================================================================== */
const FACU={uLitK:{value:.5},uTm:{value:0},uNA:{value:null},uNB:{value:null},uNF:{value:0}};/* uN… : carte des nuages (98c_ciel), pour les reflets dans les tours de verre */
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
  facadeSet((g,L)=>{const W=256;rectP(g,0,0,W,512,F(L,'#f1efe9',WALL_RM(210),'#8c8c8c'));rectP(g,0,0,W,256,F(L,'#4a2f1a','rgb(0,215,0)','#4a4a4a'));wood(g,L,0,256,[168,118,74]);rectP(g,40,14,176,236,F(L,'#2f3338',FRAME_RM,'#a8a8a8'));glassP(g,L,46,20,164,212,0);if(L==='col'){rectP(g,126,20,5,212,'#2f3338')}
    rectP(g,0,248,W,8,F(L,'#f8f7f3',WALL_RM(200),'#e8e8e8'));rectP(g,0,256,W,256,F(L,'#e9e6de',WALL_RM(205),'#8c8c8c'));if(L==='col')speck(g,W,512,900,.04,2);rectP(g,18,288,220,218,F(L,'#2f3338',FRAME_RM,'#a8a8a8'));glassP(g,L,26,296,204,206,1);if(L==='col')rectP(g,126,296,5,206,'#2f3338')}),
  // 14 édifice public : pierre de taille, hautes fenêtres à fronton ; RDC : grandes arcades vitrées
  facadeSet((g,L)=>{const W=256,st=(y0,y1,h,w)=>{for(let y=y0,r=0;y<y1;y+=h,r++)for(let x=-(r%2)*w/2;x<W;x+=w){const v=Math.random()*16-8;rectP(g,x+1,y+1,w-2,Math.min(h,y1-y)-2,F(L,`rgb(${226+v|0},${216+v|0},${194+v|0})`,WALL_RM(205),'#a0a0a0'))}};rectP(g,0,0,W,512,F(L,'#bfb49a',WALL_RM(230),'#6a6a6a'));st(0,256,32,64);st(256,512,32,128);
    for(const x of[0,238])rectP(g,x,0,18,256,F(L,'#efe6d0',WALL_RM(200),'#d4d4d4'));rectP(g,0,0,W,12,F(L,'#f2ead6',WALL_RM(200),'#ececec'));rectP(g,64,34,128,14,F(L,'#f2ead6',WALL_RM(200),'#e8e8e8'));rectP(g,74,48,108,168,F(L,'#f2ead6',WALL_RM(200),'#dadada'));rectP(g,82,56,92,152,F(L,'#f8f6ee',FRAME_RM,'#a0a0a0'));glassP(g,L,88,62,80,140,1);if(L==='col'){rectP(g,126,62,4,140,'#f8f6ee');rectP(g,88,104,80,3,'#f8f6ee')}rectP(g,66,216,124,12,F(L,'#f2ead6',WALL_RM(200),'#e8e8e8'));
    rectP(g,0,256,W,14,F(L,'#f2ead6',WALL_RM(200),'#ececec'));rectP(g,34,288,188,220,F(L,'#f2ead6',WALL_RM(200),'#dcdcdc'));rectP(g,46,300,164,208,F(L,'#3a2f24',FRAME_RM,'#a0a0a0'));glassP(g,L,54,308,148,196,1);if(L==='col'){for(const x of[101,151])rectP(g,x,308,5,196,'#3a2f24');rectP(g,54,356,148,5,'#3a2f24')}}),
  // 15 clinique : panneaux blancs, bandes bleues, larges fenêtres
  facadeSet((g,L)=>{const W=256;rectP(g,0,0,W,512,F(L,'#f4f7f8',WALL_RM(160),'#9a9a9a'));if(L!=='rm')for(let x=0;x<W;x+=64)rectP(g,x,0,2,512,F(L,'#c6ced2','','#606060'));for(const y of[0,128,256,384])rectP(g,0,y,W,2,F(L,'#c6ced2',WALL_RM(170),'#606060'));rectP(g,0,214,W,20,F(L,'#2f8fc4',WALL_RM(150),'#a8a8a8'));
    rectP(g,24,46,208,150,F(L,'#dfe6ea',FRAME_RM,'#b8b8b8'));glassP(g,L,30,52,196,138,1);if(L==='col')for(const x of[94,160])rectP(g,x,52,4,138,'#dfe6ea');rectP(g,0,256,W,14,F(L,'#2f8fc4',WALL_RM(150),'#b0b0b0'));rectP(g,12,292,232,214,F(L,'#dfe6ea',FRAME_RM,'#b0b0b0'));glassP(g,L,18,298,220,204,1);if(L==='col')for(const x of[88,164])rectP(g,x,298,5,204,'#dfe6ea')}),
  // 16 école : enduit clair, allèges de couleur, grandes fenêtres de classe
  facadeSet((g,L)=>{const W=256;rectP(g,0,0,W,512,F(L,'#f6f1e4',WALL_RM(215),'#909090'));if(L==='col')speck(g,W,512,1200,.04,2);for(const[y,c1,c2] of[[178,'#f2a51e','#2f8fd0'],[436,'#4fae4a','#e2453a']]){rectP(g,26,y,100,44,F(L,c1,WALL_RM(150),'#a8a8a8'));rectP(g,130,y,100,44,F(L,c2,WALL_RM(150),'#a8a8a8'))}
    rectP(g,20,36,216,142,F(L,'#ffffff',FRAME_RM,'#b8b8b8'));glassP(g,L,26,42,204,130,1);if(L==='col'){for(const x of[92,160])rectP(g,x,42,4,130,'#ffffff');rectP(g,26,78,204,3,'#ffffff')}rectP(g,0,248,W,8,F(L,'#ffffff',WALL_RM(200),'#e0e0e0'));rectP(g,20,290,216,146,F(L,'#ffffff',FRAME_RM,'#b8b8b8'));glassP(g,L,26,296,204,134,1);if(L==='col'){for(const x of[92,160])rectP(g,x,296,4,134,'#ffffff');rectP(g,26,336,204,3,'#ffffff')}})]}
/* baies vitrées de chaque famille, en pixels du dessin : étage puis rez-de-chaussée ; dernier nombre : type de pièce (0 logement, 1 bureau, 2 commerce) */
const WINR=[[[76,46,180,200],[36,330,220,500],0],[[80,50,176,198],[18,322,168,502],0],[[84,46,172,196],[24,312,154,498],0],[[58,38,198,172],[20,290,236,500],0],[[6,6,250,202],[8,270,248,504],1],[[0,60,256,180],[0,300,256,500],1],[[4,4,252,244],[8,272,248,508],1],[[90,54,166,166],[148,318,222,412],0],[[30,20,226,60],[0,0,0,0],1],[[88,50,168,150],[0,0,0,0],0],
  [[95,56,161,172],[158,314,220,402],0],[[40,50,216,190],[20,296,236,502],0],[[28,42,228,206],[22,304,234,500],1],[[46,20,210,232],[26,296,230,502],0],[[88,62,168,202],[54,308,202,504],1,1],[[30,52,226,190],[18,298,238,502],1,1],[[26,42,230,172],[26,296,230,430],1,1]];
const ROOMS_GLSL=`float h1(float n){return fract(sin(n)*43758.5453);}
/* reflet des immeubles d'en face dans les vitres : couleur, présence */
vec4 opp(float al,float y,vec3 rd){float t=OPD/max(rd.z,.07);vec2 q=vec2(al+rd.x*t,y+rd.y*t);float px=nd*.0016*t/OPD+.02;if(q.y<0.){float dg=-y*rd.z/min(rd.y,-1e-3);return vec4(mix(vec3(.15,.15,.16),vec3(.38,.37,.35),1.-step(6.,dg)*(1.-step(19.,dg))),1.);}/* 3.8r : reflet du trottoir et de la chaussée, parallèles à la façade */
  float i=floor(q.x/17.),a=h1(i*.371+7.),b=h1(i*.713+3.),h=OPH0+a*OPH1;float A=1.-smoothstep(h-px,h+px,q.y);if(A<=0.)return vec4(0.);
  vec3 c=mix(mix(vec3(.72,.64,.52),vec3(.50,.28,.22),step(.45,b)),vec3(.60,.62,.64),step(.78,b));vec2 g=vec2(q.x/5.667,(q.y-8.4)/6.6),w=fract(g);vec2 e=vec2(px)/vec2(5.667,6.6)+.01;float win=smoothstep(.27-e.x,.27+e.x,w.x)*smoothstep(.73+e.x,.73-e.x,w.x)*smoothstep(.2-e.y,.2+e.y,w.y)*smoothstep(.78+e.y,.78-e.y,w.y)*step(8.4,q.y);
  if(q.y<8.4)win=smoothstep(.1-e.x,.1+e.x,w.x)*step(q.y,6.6);float on=step(.62,h1(floor(g.x)*.37+floor(g.y)*.91+i));
  c=mix(c,vec3(.10,.13,.17),win)*(1.-.93*uNight)+win*on*uNight*vec3(.85,.62,.34);return vec4(c,A);}
vec3 roomC(vec2 p,vec3 rd,vec2 sz,vec4 wr,float s,float kind,float lit){float s1=h1(s*91.7),s2=h1(s*17.3+3.),s3=h1(s*53.1+7.);float W=sz.x,H=kind>1.5?6.3:sz.y-.7,D=kind>1.5?10.:5.+s1*3.;vec3 o=vec3(p.x,max(.02,p.y-.25),0.);if(o.y>H-.05)return mix(vec3(.34,.33,.32),vec3(.52,.40,.24),step(.5,s2))*(.8+.2*step(.06,fract(o.y*1.4)));
  float tx=rd.x>0.?(W-o.x)/max(rd.x,1e-4):-o.x/min(rd.x,-1e-4),ty=rd.y>0.?(H-o.y)/max(rd.y,1e-4):-o.y/min(rd.y,-1e-4),tz=D/rd.z,t=min(tx,min(ty,tz));vec3 q=o+rd*t;
  vec3 wc=kind>.5&&kind<1.5?vec3(.62,.64,.66):kind>1.5?mix(vec3(.72,.68,.60),vec3(.58,.64,.70),s1):mix(mix(vec3(.80,.74,.62),vec3(.66,.74,.76),step(.33,s1)),vec3(.78,.62,.54),step(.72,s1));vec3 c;
  if(t==tz){c=wc;if(kind<.5){vec2 a=abs(q.xy-vec2(W*(.25+.5*s2),2.9));if(a.x<.75&&a.y<.55)c=a.x>.66||a.y>.46?vec3(.24,.16,.10):mix(vec3(.25,.45,.62),vec3(.80,.52,.30),h1(floor(q.x*4.+s*9.)+floor(q.y*5.)));if(abs(q.x-W*(.86-.72*step(.5,s3)))<.72&&q.y<3.9)c=vec3(.42,.30,.20);}
    else if(kind>1.5){vec2 g=vec2(q.x*1.9,q.y*1.35),f=fract(g);float n=h1(floor(g.x)+floor(g.y)*17.+s*31.);if(q.y<4.6)c=f.y<.10?vec3(.34,.26,.19):f.x<.86&&f.y<.30+.62*h1(n*9.)?mix(vec3(h1(n*3.),h1(n*5.),h1(n*7.)),vec3(.8),.25):vec3(.20,.18,.17);}else{c=mix(mix(vec3(.70,.26,.20),vec3(.16,.40,.42),step(.4,s2)),vec3(.86,.62,.22),step(.75,s2));if(abs(q.y-5.4)<.05)c=vec3(1.5,1.3,1.);}}
  else if(t==ty){c=rd.y>0.?vec3(.84,.84,.82):mix(vec3(.40,.27,.17),vec3(.50,.50,.50),step(.5,kind))*(.84+.16*step(.08,fract(q.x*1.6)));if(rd.y>0.&&kind>.5){float l=step(.34,abs(fract(q.z*.34)-.5))*step(.18,abs(fract(q.x*.30)-.5));c+=l*lit*1.6;}}else{c=wc*.80;if(kind>1.5&&q.y<4.6){vec2 g=vec2(q.z*1.9,q.y*1.35),f=fract(g);float n=h1(floor(g.x)+floor(g.y)*17.+s*47.);c=(f.y<.10?vec3(.34,.26,.19):f.x<.86&&f.y<.30+.62*h1(n*9.)?mix(vec3(h1(n*3.),h1(n*5.),h1(n*7.)),vec3(.8),.25):vec3(.22,.20,.18))*.86;}}
  float zf=D*(kind>1.5?.42:.58),tf=zf/rd.z;if(tf<t){vec3 f=o+rd*tf;float w=kind>.5&&kind<1.5?W*.42:1.5+s2*.7,h=kind>1.5?1.9:kind>.5?1.75:1.5+.5*step(.6,s3);float xo=W*(.32+.36*s2);if(abs(f.x-xo)<w&&f.y<h){c=mix(vec3(.45,.24,.20),mix(vec3(.24,.32,.44),vec3(.34,.36,.28),step(.6,s3)),step(.35,s3))*(.75+.25*step(.12,h-f.y));if(kind>.5)c=vec3(.52,.42,.32)*(.7+.3*step(h-.14,f.y));if(kind>.5&&kind<1.5&&abs(f.x-xo)<.5)c=vec3(.10,.12,.14);}
    float px=W*(.2+.6*h1(s*7.7+floor(uTm*.03+s*10.)));vec2 hd=f.xy-vec2(px,3.72);float pr=h1(s*29.+floor(uTm*.03+s*10.));if(pr>.62){float bw=abs(f.x-px),sk=h1(pr*57.);vec3 skc=mix(vec3(.30,.18,.11),vec3(.78,.56,.42),sk);
      if(dot(hd,hd)<.075)c=hd.y>.06||(sk>.5&&abs(hd.x)>.16)?vec3(.07,.05,.04):skc;else if(bw<.13&&f.y<3.52&&f.y>3.3)c=skc;else if(f.y<3.42&&f.y>1.95&&bw<.40-.07*abs(f.y-3.)){c=vec3(h1(pr*13.),h1(pr*31.),h1(pr*47.))*.75+.08;if(bw>.27)c*=.72;}else if(f.y<=1.95&&bw<.27&&bw>.035)c=mix(vec3(.09,.11,.17),vec3(.30,.26,.22),step(.5,sk));}}
  c*=mix(.46+.54*exp(-q.z*.16),1.-.05*length(q-vec3(W*.5,H,D*.5)),max(lit,step(1.5,kind)*.75));
  if(kind>1.5){float tl=3./rd.z;if(tl<t){vec3 f=o+rd*tl;vec2 g=vec2(mod(f.x+s*2.,2.5)-1.25,f.y-(H-1.35));if(g.y>.12&&g.y<1.4&&abs(g.x)<.025)c=vec3(.08);if(abs(g.y)<.2&&abs(g.x)<.34-.7*max(0.,g.y))c=vec3(.12,.13,.14);if(abs(g.y+.2)<.05&&abs(g.x)<.3)c=vec3(2.2,1.9,1.4);}
    float tv=1.05/rd.z;vec3 f=o+rd*tv;if(f.x>wr.x+.25&&f.x<wr.z-.25){if(f.y<1.05)c=mix(vec3(.50,.36,.22),vec3(.86,.84,.80),step(.5,s1))*(.7+.3*step(.04,1.05-f.y));else{float gx=f.x*1.25+s*9.,id=floor(gx),u=fract(gx)-.5,hh=.45+1.15*h1(id*3.1+s*7.),k=h1(id*1.7+s*3.);float w=k<.35?.30:k<.7?.30-.16*smoothstep(.45,.75,(f.y-1.05)/hh):.34*sqrt(max(0.,1.-pow((f.y-1.05)/hh*2.-1.,2.)));if(h1(id*5.3+s)>.28&&f.y<1.05+hh&&abs(u)<w){vec3 pc=vec3(h1(id*2.3+s),h1(id*4.1+s),h1(id*6.7+s));c=mix(pc,vec3(.95,.92,.86),.25)*(.62+.38*(1.-abs(u)/w))*(abs(f.y-1.05-hh*.5)<hh*.14?1.25:1.);}}}}
  if(kind<.5){float tc=.22/rd.z;vec3 k=o+rd*tc;float cw=(wr.z-wr.x)*(.13+.24*s3*step(.25,s2));float ed=min(k.x-wr.x,wr.z-k.x);if(ed<cw){float fo=.74+.24*sin(k.x*13.+s*30.)*clamp(1.4-nd*.012,0.,1.);c=mix(mix(vec3(.86,.82,.74),vec3(.62,.26,.24),step(.62,s1)),vec3(.42,.52,.56),step(.8,s2))*fo*mix(.62,1.,lit);}else if(s2>.84&&k.y>wr.y+(wr.w-wr.y)*s3)c=vec3(.78,.77,.73)*(.8+.2*step(.3,fract(k.y*4.)))*mix(.7,1.,lit);}
  return c;}`;
/* 3.8r : halls des tours de verre : un seul grand espace clair d'un bout à l'autre de la façade (sol poli, colonnes, accueil, canapés, plantes, gens),
   à la place d'une boutique par travée dont on ne voyait que les cloisons quand on longe la rue */
const HALL_GLSL=`vec3 murH(vec2 q,float s,float af){float id=floor(q.x/22.),u=fract(q.x/22.)*22.-11.,h=h1(id*1.37+s*11.);vec3 c;
  if(h<.34)c=vec3(.54,.36,.21)*(1.-.30*af*step(.62,fract(q.x*1.7)));
  else if(h<.62)c=vec3(.76,.75,.72)*(.93+.07*sin(q.x*.9+sin(q.y*1.3)*1.7))*(1.-.12*af*step(.96,fract(q.x*.25)));
  else if(h<.80){float n=.5+.5*sin(q.x*6.1+2.*sin(q.y*2.7))*sin(q.y*7.3+1.7*sin(q.x*2.1));c=mix(vec3(.08,.21,.07),vec3(.36,.55,.19),mix(.45,n,af));}
  else{float e=abs(fract(q.x/5.5)-.5)*5.5;c=vec3(.64,.65,.66);if(q.y<4.4&&e<1.5)c=vec3(.44,.46,.49)*(1.-.5*af*step(e,.05));else if(abs(q.y-4.9)<.10&&e<.5)c=vec3(1.7,1.2,.5);}
  if(h<.62&&h1(id*3.3+s*5.)>.35){vec2 d=vec2(u,q.y-4.3);float r=length(d);if(abs(r-.95)<.13||(r<.6&&abs(d.x)<.16)||(abs(d.y)<.15&&d.x>1.6&&d.x<5.2))c=vec3(1.8,1.55,1.1);}
  c=mix(c,vec3(1.3,1.1,.80),smoothstep(5.9,6.8,q.y)*.55);return c*(.66+.34*smoothstep(0.,1.2,q.y));}
vec3 hallC(vec2 p,vec3 rd,float s){float H=6.9,D=12.+h1(s*3.1)*4.;vec3 o=vec3(p.x,max(.02,p.y-.25),0.);if(o.y>H-.02)return vec3(.30,.31,.33);
  float af=clamp(1.25-nd*.013,0.,1.),ty=rd.y>0.?(H-o.y)/max(rd.y,1e-4):-o.y/min(rd.y,-1e-4),tz=D/rd.z,t=min(ty,tz);vec3 q=o+rd*t,c;
  if(tz<ty)c=murH(q.xy,s,af);
  else if(rd.y>0.)c=vec3(.80,.79,.76)+smoothstep(.12,.07,abs(fract(q.z/3.6)-.5))*vec3(1.15,1.0,.78);
  else{vec2 g=vec2(q.x,q.z)/2.8,f=fract(g);float n=h1(floor(g.x)*1.3+floor(g.y)*7.7+s);c=mix(vec3(.58,.56,.52),vec3(.68,.66,.61),mix(.5,n,af))*(1.-.22*af*(1.-step(.03,f.x)*step(.03,f.y)));float yr=-rd.y*(tz-t);c=yr<H?mix(c,murH(vec2(o.x+rd.x*tz,yr),s,0.),.34):c+vec3(.12,.11,.09);
    float it=floor(q.x/14.);if(abs(q.z-5.6)<1.7&&h1(it+s*3.)>.4&&abs(fract(q.x/14.)-.5)<.30)c=mix(vec3(.15,.30,.38),vec3(.48,.21,.16),step(.5,h1(it*2.3+s)));}
  float ta=8.4/rd.z;if(ta<t){vec3 f=o+rd*ta;float id=floor(f.x/30.),u=fract(f.x/30.)*30.-15.;if(h1(id*5.1+s*2.)>.25&&abs(u)<3.6&&f.y<1.95){c=f.y>1.80?vec3(.86,.84,.80):vec3(.44,.29,.18)*(1.-.25*af*step(.7,fract(f.x*1.3)));if(abs(f.y-1.62)<.06)c=vec3(1.9,1.6,1.1);t=ta;}}
  float tb=5.6/rd.z;if(tb<t){vec3 f=o+rd*tb;float id=floor(f.x/11.),u=fract(f.x/11.)*11.-5.5,k=h1(id*2.9+s*9.);if(k>.42&&abs(u)<1.9&&f.y<1.02+.34*step(1.60,abs(u))){c=mix(mix(vec3(.12,.36,.40),vec3(.74,.48,.14),step(.62,k)),vec3(.55,.17,.14),step(.82,k))*(.70+.30*step(.52,f.y));t=tb;}}
  float tq=4.6/rd.z;if(tq<t){vec3 f=o+rd*tq;float id=floor(f.x/9.),pr=h1(id*3.7+s*13.+floor(uTm*.021+id*.37)),px=(h1(pr*91.)-.5)*5.+sin(uTm*.25+id)*1.1,dx=fract(f.x/9.)*9.-4.5-px,bw=abs(dx);vec2 hd=vec2(dx,f.y-3.72);if(pr>.52){float sk=h1(pr*57.);vec3 skc=mix(vec3(.30,.18,.11),vec3(.78,.56,.42),sk);
      if(dot(hd,hd)<.075)c=hd.y>.06?vec3(.07,.05,.04):skc;else if(bw<.13&&f.y<3.52&&f.y>3.3)c=skc;else if(f.y<3.42&&f.y>1.95&&bw<.40-.07*abs(f.y-3.))c=(vec3(h1(pr*13.),h1(pr*31.),h1(pr*47.))*.75+.08)*(bw>.27?.72:1.);else if(f.y<=1.95&&bw<.27&&bw>.035)c=mix(vec3(.09,.11,.17),vec3(.30,.26,.22),step(.5,sk));}}
  float tc=3.4/rd.z;if(tc<t){vec3 f=o+rd*tc;float u=mod(f.x,11.6)-5.8;if(abs(u)<.55)c=vec3(.84,.83,.80)*(1.-1.3*u*u)*(f.y<.35?.55:1.);}
  float tp=2.0/rd.z;if(tp<t){vec3 f=o+rd*tp;float id=floor(f.x/8.7),u=fract(f.x/8.7)*8.7-4.35-(h1(id*4.4)-.5)*3.;if(h1(id*7.7+s*4.)>.45){if(abs(u)<.42-.10*step(f.y,.2)&&f.y<.95)c=vec3(.88,.86,.82)*(1.-1.9*u*u);else if(f.y>.9){vec2 d=vec2(u,f.y-.95);float r=length(d),a=atan(d.x,d.y),n=cos(a*(9.+4.*h1(id*2.2))+id*3.),l=(1.75+h1(id*6.1)*.9)*(.56+.44*n)*(1.-.24*abs(a));if(r<l&&abs(a)<1.7)c=mix(vec3(.05,.17,.06),vec3(.34,.56,.18),(.5+.5*n)*(.35+.65*r/l));}}}
  return c;}`;
function facadeMat2(st){const TF=FACADES[st],glassy=st===4||st===6,B=BAYW[st],WR=WINR[st]||WINR[3],fx=v=>v.toFixed(3),rc=(r,g)=>`vec4(${fx(r[0]/256*B)},${fx(g?(1-(r[3]-256)/256)*GF:(1-r[3]/256)*FLOOR)},${fx(r[2]/256*B)},${fx(g?(1-(r[1]-256)/256)*GF:(1-r[1]/256)*FLOOR)})`,noG=WR[1][2]===0,LOB=WR[2]===1&&!noG;
  const m=new THREE.MeshStandardMaterial({map:TF.col,roughnessMap:TF.rm,metalnessMap:TF.rm,bumpMap:TF.bp,bumpScale:.06,roughness:1,metalness:1,envMapIntensity:glassy?1.3:1});
  const APP=st===1||st===12?[.52,.175,.015,.70,1.24,.35,'vec3(.20,.185,.165)',.45]:st===0?[1.62,.76,.012,.90,1.07,.55,'vec3(.05,.042,.03)',.35]:null;
  const PLA=st===2||st===3||st===7||st===11||st===13||st===9||st===5||st===15||st===16||st===1||st===12;/* 3.8r : béton et école : grain fin (avant : relief de rocher) */
  const LITE=(MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy,ND=LITE?120:XED.detail?460:260;
  m.onBeforeCompile=sh=>{sh.uniforms.uNight=NIGHTU;Object.assign(sh.uniforms,FACU);sh.uniforms.uWall={value:wallTex};holeUni(sh);
    sh.vertexShader='varying vec3 vFac;varying vec2 vSeed;varying vec3 vHW;varying vec3 vRay;varying vec3 vDim;\n'+sh.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
${HOLE_GLSL_V}#ifdef USE_INSTANCING
vec3 scl=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));vSeed=instanceMatrix[3].xz;vec3 cpw=cameraPosition-instanceMatrix[3].xyz;vec3 cl=vec3(dot(instanceMatrix[0].xyz,cpw)/scl.x,dot(instanceMatrix[1].xyz,cpw)/scl.y,dot(instanceMatrix[2].xyz,cpw)/scl.z);
#else
vec3 scl=vec3(1.);vSeed=vec2(0.);vec3 cl=cameraPosition;
#endif
vec3 lp=position*scl;bool sx=abs(normal.x)>.5;float fW=sx?scl.z:scl.x,fN=max(1.,floor(fW/${B.toFixed(2)}+.02));vFac=vec3((sx?lp.z:lp.x)+fN*${B.toFixed(2)}*.5,lp.y,abs(normal.y)>.5?1.:0.);vUv=vec2(vFac.x/${B.toFixed(2)},vFac.y);
vec3 vl=lp-cl;vRay=vec3(sx?vl.z:vl.x,vl.y,-dot(vl,normal)>0.?-dot(vl,normal):.001);vDim=vec3(sx?scl.z:scl.x,scl.y,(sx?1.:0.)+(normal.x>.5||normal.z<-.5?.25:0.));`);
    const FR=`uniform float uNight,uLitK,uTm,uNF;uniform sampler2D uWall,uNA,uNB;float nd;float oA;
#define OPD ${glassy?'52.':'34.'}
#define OPH0 ${glassy?'24.':'17.'}
#define OPH1 ${glassy?'95.':'26.'}
varying vec3 vFac;varying vec2 vSeed;varying vec3 vRay;varying vec3 vDim;vec2 gF,gC;vec3 emR;float wBm;
#if __VERSION__>=300
#define FB(u) textureGrad(bumpMap,u,dFdx(gC),dFdy(gC))
#else
#define FB(u) texture2D(bumpMap,u)
#endif
${ROOMS_GLSL}
${LOB?HALL_GLSL:''}
/* le vrai ciel et ses nuages, vus dans une vitre (3.8l) */
vec3 cielV(vec3 ray,float dz,vec3 fc,vec3 til){vec3 rv=normalize(vec3(ray.xy,max(ray.z,1e-3)));float fg=step(.1,fract(dz)),sg=dz>.5?fg*2.-1.:1.-fg*2.;vec3 r2=dz>.5?vec3(sg*rv.z,abs(rv.y),rv.x):vec3(rv.x,abs(rv.y),sg*rv.z);r2=normalize(r2+til);
vec3 sk=mix(fc,fc*vec3(.30,.52,.94),smoothstep(0.,.60,r2.y));vec2 cu=r2.xz/(1.+r2.y)*.5+.5;vec4 nu=mix(texture2D(uNA,cu),texture2D(uNB,cu),uNF);return sk*(1.-nu.a)+nu.rgb;}
`;
    const nearC=`if(nd<${ND.toFixed(1)}&&vFac.z<.5&&side<.5){vec4 wr=gr?${rc(WR[1],1)}:${rc(WR[0],0)};vec2 pb=vec2(fract(vUv.x)*${B.toFixed(2)},gr?vFac.y:fract((vFac.y-${GF.toFixed(2)})/${FLOOR.toFixed(2)})*${FLOOR.toFixed(2)});
  if(${noG?'!gr&&':''}pb.x>wr.x&&pb.x<wr.z&&pb.y>wr.y&&pb.y<wr.w){vec3 rd=normalize(vRay);rd.z=max(rd.z,.06);float dr=${glassy?'.10':st===5||st===12?'.30':'.46'};vec2 p2=pb+rd.xy*(dr/rd.z);
    if(p2.x<wr.x||p2.x>wr.z||p2.y<wr.y||p2.y>wr.w){vec2 tt=vec2(rd.x>0.?(wr.z-pb.x)/rd.x:(wr.x-pb.x)/min(rd.x,-1e-4),rd.y>0.?(wr.w-pb.y)/rd.y:(wr.y-pb.y)/min(rd.y,-1e-4));revS=tt.x<tt.y?.62:(rd.y>0.?.34:.92);}
    else{fuv=vec2(p2.x/${B.toFixed(2)},gr?p2.y/${GF.toFixed(2)}*.5:.5+p2.y/${FLOOR.toFixed(2)}*.5);pW=p2;wR=wr;rD=rd;inW=1.;}}}`;
    sh.fragmentShader=HOLE_DECL+FR+sh.fragmentShader
      .replace('#include <map_fragment>',`emR=vec3(0.);nd=length(vViewPosition);oA=0.;bool gr=vFac.y<${GF.toFixed(2)};float revS=0.,inW=0.;vec2 pW=vec2(0.);vec4 wR=vec4(0.);vec3 rD=vec3(0.,0.,1.);
vec2 cuv=vec2(vUv.x,vUv.y/${FLOOR.toFixed(2)}*.5);vec2 fuv=vec2(fract(vUv.x),gr?vFac.y/${GF.toFixed(2)}*.5:.5+fract((vFac.y-${GF.toFixed(2)})/${FLOOR.toFixed(2)})*.5);
#if __VERSION__>=300
#define FTX(t) textureGrad(t,fuv,dFdx(cuv),dFdy(cuv))
#else
#define FTX(t) texture2D(t,fuv)
#endif
float side=0.;{float fN=max(1.,floor(vDim.x/${B.toFixed(2)}+.02));${glassy?'':`if(vUv.x<0.||vUv.x>fN){side=1.;float wl=max(.1,(gr?${fx(Math.max(10,noG?20:WR[1][0]))}:${fx(WR[0][0])})/256.*.92);fuv.x=mod(abs(vUv.x<0.?vUv.x:vUv.x-fN),wl);}`}}
${HOLE_GLSL_F}${nearC}
${st===0?'if(gr&&side<.5&&fract(vDim.z)>.1)fuv.x=1.-fuv.x;/* 3.8f : sur deux faces sur quatre, les noms des boutiques se lisaient à l\'envers */':''}gF=fuv;gC=cuv;vec4 texelColor=FTX(map);texelColor=mapTexelToLinear(texelColor);vec4 rmT=FTX(roughnessMap);
if(vFac.z>.5){texelColor=vec4(vec3(.36,.36,.37),1.);rmT=vec4(1.,.9,0.,1.);}
if(revS>0.){texelColor=vec4(vec3(.72,.69,.63)*revS,1.);rmT=vec4(.6,.92,0.,1.);}
diffuseColor*=texelColor;
vec2 sdq=floor(vSeed*2.+.5)*.5;vec2 cell=floor(vec2(vUv.x,(vFac.y-${GF.toFixed(2)})/${FLOOR.toFixed(2)}));float rnd=fract(sin(dot(cell+mod(sdq*.137,97.)+step(.5,vDim.z)*3.1,vec2(12.9898,78.233)))*43758.5453);rnd=floor(rnd*1021.)/1021.;float wmk=step(.55,rmT.b)*(vFac.z<.5?1.:0.);
float shop=gr?1.:0.;float lit=step(1.-(gr?min(1.,uLitK*1.5+.2):uLitK),rnd)*uNight;${glassy?'if(!gr)lit*=step(.27,fract(sin(cell.y*3.713+mod(sdq.x*.71+sdq.y*.37,61.))*931.7));/* bureaux : des étages entiers sont éteints */':''}vec3 lc=mix(vec3(1.,.76,.46),vec3(.80,.90,1.),step(.80,fract(rnd*13.7)));if(fract(rnd*31.1)>.94)lc=vec3(.35,.55,1.)*(.7+.3*sin(uTm*9.+rnd*50.)*sin(uTm*5.3));${LOB?'if(gr){lit=uNight*.85;lc=vec3(1.,.84,.62);}':''}
float kF=smoothstep(${(ND*.72).toFixed(1)},${ND.toFixed(1)},nd);vec3 emF=uNight*wmk*lit*lc*(.15+1.05*pow(fract(rnd*7.3),2.3))${glassy?'*step(.52,fract(rnd*3.17))*1.25':''};
${glassy?'':`/* 3.8h : de loin, la nuit, les fenêtres étaient plus petites qu'un point et la ville paraissait éteinte. On les regroupe : une lumière garde toujours environ deux points de large. */
if(uNight>.01&&vFac.z<.5){vec2 cg=vec2(vUv.x,(vFac.y-${GF.toFixed(2)})/${FLOOR.toFixed(2)}),fw2=fwidth(cg);float fwd=max(max(fw2.x,fw2.y),1e-4),fa=smoothstep(.20,.48,fwd);
if(fa>0.){vec3 cl=vec3(0.);float Lg=clamp(log2(fwd*2.1),0.,7.),n0=floor(Lg),kk=Lg-n0;for(int i=0;i<2;i++){float n=n0+float(i),sz=exp2(n),wg=i==0?1.-kk:kk;vec2 c2=cg/sz+vec2(.13,.07)*n,id=floor(c2),f2=fract(c2);float r2=fract(sin(dot(id+mod(sdq*.137,97.)+n*7.31+step(.5,vDim.z)*3.1,vec2(12.9898,78.233)))*43758.5453);
float ms=step(.16,f2.x)*step(f2.x,.84)*step(.18,f2.y)*step(f2.y,.82);cl+=wg*step(1.-uLitK*.92,r2)*ms*mix(vec3(1.,.72,.40),vec3(.76,.88,1.),step(.84,fract(r2*13.7)))*(.35+1.05*pow(fract(r2*7.3),1.6));}
emF=mix(emF,uNight*cl*1.12,fa);}}`}
vec3 dF=diffuseColor.rgb;if(wmk>.5&&!gr){dF=mix(dF,dF*vec3(2.4,2.1,1.6)+vec3(.05,.04,.02),step(.86,rnd)*.7);dF*=mix(1.,.6,step(rnd,.16));}
if(wmk>.5&&inW>.5){float kd=gr?${WR[3]!=null?WR[3].toFixed(1):st===7||st===10?'0.':'2.'}:${WR[2].toFixed(1)};vec3 rm;${LOB?`if(gr)rm=hallC(vec2(floor(vUv.x)*${B.toFixed(2)}+pW.x,pW.y),rD,fract(mod(sdq.x,97.)*.137+mod(sdq.y,89.)*.071+step(.5,vDim.z)*.31));else `:''}rm=roomC(pW,rD,vec2(${B.toFixed(2)},gr?${GF.toFixed(2)}:${FLOOR.toFixed(2)}),wR,rnd,kd,lit);float cz=clamp(vRay.z/max(length(vRay),1e-4),.02,1.),fz=pow(1.-cz,4.),fr=1.-.88*fz;
  vec3 dayL=kd>1.5?vec3(1.,.95,.86)*.50:vec3(.92,.96,1.)*.30;${LOB?`if(gr)dayL=vec3(1.,.95,.87)*${glassy?'1.12':'.70'};`:''}emR=rm*(lc*lit*(${LOB?'gr?1.05:':''}.55+1.05*fract(rnd*7.3))+dayL*(1.-uNight)*${glassy?'.62':'1.'}+vec3(.012,.014,.022))*fr;vec4 op=opp(vDim.z>.5?vHW.z:vHW.x,vFac.y,normalize(vRay));vec3 fc1=vec3(.62,.74,.88);
#ifdef USE_FOG
fc1=fogColor;
#endif
float rr=${glassy?(LOB?'(gr?.17:.30)':'.30')+'+.62*fz':'.10+.80*fz'};oA=1.-kF;emR=mix(emR,mix(cielV(vRay,vDim.z,fc1,(fract(rnd*vec3(17.3,31.7,47.9))-vec3(.5,.4,.5))*.022),op.rgb*1.25,op.a)*rr+emR*(1.-rr),oA);
  diffuseColor.rgb=mix(${glassy?'vec3(.25,.31,.36)':'vec3(.10,.115,.13)'},dF,kF);emR=mix(emR,emF,kF);rmT.g=mix(.07,rmT.g,kF);rmT.b=.95;}
else{emR=emF;diffuseColor.rgb=dF;}
${glassy?`/* de loin, le jour : les vitres renvoient le ciel ; chaque tour a sa teinte (bleu, turquoise, bronze, argent) */
if(uNight<.99&&vFac.z<.5&&kF>0.){float c2=clamp(vRay.z/max(length(vRay),1e-4),0.,1.),hh=clamp(vFac.y/300.,0.,1.),tb=fract(sin(dot(sdq,vec2(.0173,.0291)))*43758.5);vec3 tv=tb<.32?vec3(.60,.84,1.10):tb<.56?vec3(.62,.98,1.):tb<.72?vec3(1.12,.90,.66):vec3(.94,1.,1.06);
float so=0.;
#if NUM_DIR_LIGHTS>0
so=max(0.,dot(normalize(vNormal),directionalLights[0].direction));
#endif
vec3 fcol=vec3(.62,.74,.88);
#ifdef USE_FOG
fcol=fogColor;
#endif
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.062,.080)*tv,kF*wmk*.82*(1.-uNight));
/* 3.8l : les tours de verre renvoient le vrai ciel et ses nuages, chaque vitre un peu de travers (avant : un grand pan blanc au soleil) */
vec3 sk=cielV(vRay,vDim.z,fcol,(fract(rnd*vec3(17.3,31.7,47.9))-vec3(.5,.35,.5))*.055);
emR+=sk*tv*(.135+.40*pow(1.-c2,2.5)+.08*hh)/* 3.8r : verre plus brillant (.065, .35, .05 avant) : les tours restaient sombres en plein jour */*(.82+.30*so)*kF*(.24+.76*wmk)*(.95+.10*fract(rnd*5.9)-.30*step(.93,rnd))*(1.-uNight);}
if(uNight>.01)emR+=uNight*kF*(1.-step(.5,vFac.z))*vec3(.115,.062,.026)*exp(-vFac.y*.016);/* la nuit : la lueur des rues monte au pied des tours */`:''}
// usure des murs
wBm=0.;{float wm=rmT.r*(vFac.z<.5?1.:0.)*(1.-step(.001,revS)),nk=1.-smoothstep(70.,${LITE?'150.':'420.'},nd),age=fract(vSeed.x*.0137+vSeed.y*.0071);vec2 wp=vec2(vFac.x+vDim.z*37.,vFac.y);
  if(wm>.05){vec4 w1=texture2D(uWall,wp*.034+vSeed.yx*.0031),w2=texture2D(uWall,wp*${PLA||st===0||st===14?'.47':'.19'}+.37),w3=texture2D(uWall,vec2(wp.x*.05,wp.y*.011)+vSeed*.0017);wBm=(w2.r*.7+w1.a*.3)*wm*nk*${st===8?'.08':PLA?'.30':st===0||st===14?'.34':'.85'};${APP?`{/* 3.8r : vraies briques et vraies pierres de taille : rangs croisés, joints fins, chaque bloc a sa teinte */vec2 bq=vec2(wp.x/${fx(APP[0])},wp.y/${fx(APP[1])});float br=floor(bq.y);bq.x+=.5*mod(br,2.);vec2 bi=mod(vec2(floor(bq.x),br),977.),bf=vec2(fract(bq.x)*${fx(APP[0])},fract(bq.y)*${fx(APP[1])});float bp=.004+nd*.0018,bh=fract(sin(dot(bi,vec2(12.9898,78.233)))*43758.5453),jm=(1.-smoothstep(${fx(APP[2])},${fx(APP[2])}+bp,min(min(bf.x,${fx(APP[0])}-bf.x),min(bf.y,${fx(APP[1])}-bf.y))))*clamp(${fx(APP[2]*3)}/bp,0.,1.)${st===0?`*step(${fx(GF)},wp.y)`:''};diffuseColor.rgb*=mix(1.,mix(${fx(APP[3])},${fx(APP[4])},bh),wm*clamp(1.4-bp*${fx(1.2/APP[1])},0.,1.)${st===0?`*step(${fx(GF)},wp.y)`:''});diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*${fx(APP[5])}+${APP[6]},jm*wm*.8);wBm-=jm*wm*${fx(APP[7])};}`:''}
    diffuseColor.rgb*=mix(1.,.74+.52*w2.r,wm*nk*.8)*mix(1.,.86+.28*w1.a,wm);
    float co=smoothstep(.50,.78,w3.g)*(.35+.65*smoothstep(.25,.7,w1.a))*(.25+.75*age);if(!gr){vec4 f=${rc(WR[0],0)};if(side>.5)f.xz=vec2(-9.);float px=fract(vUv.x)*${B.toFixed(2)},py=fract((vFac.y-${GF.toFixed(2)})/${FLOOR.toFixed(2)})*${FLOOR.toFixed(2)};co+=smoothstep(f.y,f.y-.2,py)*smoothstep(-1.2,f.y,py)*max(smoothstep(.5,.0,abs(px-f.x)),smoothstep(.5,.0,abs(px-f.z)))*.8*w3.g;}
    diffuseColor.rgb*=1.-wm*co*${st===4||st===6?'.08':'.34'};
    float ba=exp(-vFac.y*.62)*(.4+1.1*w1.a);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.105,.045)*(.6+w2.r),clamp(wm*ba*(.35+.75*age),0.,.78));
    float cr=(1.-w1.b)*step(.52,age)*smoothstep(.45,.7,w1.a);diffuseColor.rgb*=1.-wm*cr*.62*nk;
    ${st===2||st===3||st===7||st===11?'float pe=smoothstep(.60,.66,w1.a*.62+w2.r*.38+age*.13-.10)*step(.45,age);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.40,.33,.27)*(.5+w2.r*.8),wm*pe*.8);wBm-=pe*.35*nk;':''}}
  diffuseColor.rgb*=mix(.80,1.,smoothstep(0.,1.6,vFac.y));
  // la nuit : lueur des lampadaires au pied des murs, lueur de la ville au-dessus
  if(uNight>.01){float al=vDim.z>.5?vHW.z:vHW.x,lp=.5+.5*cos(al*.2094);emR+=uNight*diffuseColor.rgb*(1.-inW)*(vec3(1.,.70,.40)*(.18+.62*lp*lp)*exp(-vFac.y*.085)*.62+vec3(.040,.052,.088));}}`)
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=emR;')
      .replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.indirectSpecular*=1.-oA;'+(glassy?'reflectedLight.indirectSpecular*=1.-kF*.82;reflectedLight.directSpecular*=1.-kF*.75;reflectedLight.directDiffuse*=1.-kF*.35;':''))
      .replace('#include <color_fragment>','#if defined(USE_COLOR)||defined(USE_INSTANCING_COLOR)\ndiffuseColor.rgb*=mix(vec3(1.),vColor,rmT.r);\n#endif')
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness*rmT.g;')
      .replace('#include <metalnessmap_fragment>','float metalnessFactor=metalness*rmT.b;')
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
if(wBm>.001&&nd<${LITE?'90.':'260.'}){vec3 pS=-vViewPosition,qx=dFdx(pS),qy=dFdy(pS),R1=cross(qy,normal),R2=cross(normal,qx);float fd=dot(qx,R1);vec3 vg=sign(fd)*(dFdx(wBm)*R1+dFdy(wBm)*R2)*.16;if(abs(fd)>1e-9)normal=normalize(abs(fd)*normal-vg);}`)
      .replace('#include <bumpmap_pars_fragment>',BUMP_FAC)};
  m.customProgramCacheKey=()=>'fac3'+st;return m}
/* lueur de nuit pour un matériau à couleurs par sommet (pièces d'immeuble, mobilier urbain) */
function nightGlow(m,k){const o=m.onBeforeCompile,ck=m.customProgramCacheKey;m.onBeforeCompile=(sh,r)=>{if(o)o.call(m,sh,r);sh.uniforms.uNightG=NIGHTU;sh.vertexShader='varying vec3 vNGp;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n#ifdef USE_INSTANCING\nvNGp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;\n#else\nvNGp=(modelMatrix*vec4(transformed,1.)).xyz;\n#endif');
    sh.fragmentShader='uniform float uNightG;varying vec3 vNGp;\n'+sh.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
if(uNightG>.01){float lp=.5+.5*cos(vNGp.x*.2094)*cos(vNGp.z*.2094);totalEmissiveRadiance+=uNightG*diffuseColor.rgb*(vec3(1.,.70,.40)*(.18+.62*lp)*exp(-max(0.,vNGp.y)*.085)*${(k||.62).toFixed(2)}+vec3(.040,.052,.088));}`)};
  m.customProgramCacheKey=function(){return(ck?ck.call(this):'')+'|ng'+(k||'')};m.needsUpdate=true;return m}
/* murs-rideaux déjà modelés (sommets de tours, passerelles, Tour Céleste) : pièces et reflets derrière chaque carreau.
   u,v : carreaux par motif de texture ; B,F : largeur et hauteur d'un carreau en unités du monde */
function glassRooms(m,o){o=Object.assign({u:4,v:8,B:7,F:FLOOR,fr:.05,kind:'1.',nd:XED.detail?620:340},o||{});if((MOBILE||XED.k==='mobile'||XED.k==='gratuite')&&!XED.heavy)o.nd=160;
  m.onBeforeCompile=sh=>{sh.uniforms.uNight=NIGHTU;Object.assign(sh.uniforms,FACU);sh.vertexShader='varying vec3 vGRw;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvGRw=(modelMatrix*vec4(transformed,1.)).xyz;');
    sh.fragmentShader=`uniform float uNight,uLitK,uTm;varying vec3 vGRw;float nd;float oA;vec3 emR;float gK;
#define OPD 60.
#define OPH0 24.
#define OPH1 95.
${ROOMS_GLSL}
`+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
nd=length(vViewPosition);oA=0.;emR=vec3(0.);gK=1.;{vec3 gP=-vViewPosition,gV=normalize(gP),gN=normalize(vNormal),gU=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);if(dot(gN,gV)>0.)gN=-gN;
vec3 q0=dFdx(gP),q1=dFdy(gP);vec2 s0=dFdx(vUv),s1=dFdy(vUv);float dt=s0.x*s1.y-s1.x*s0.y;vec2 cel=vUv*vec2(${o.u.toFixed(1)},${o.v.toFixed(1)});
if(nd<${o.nd.toFixed(1)}&&abs(dot(gN,gU))<.6&&abs(dt)>1e-12){vec3 gT=normalize((q0*s1.y-q1*s0.y)*sign(dt));vec3 rd=vec3(dot(gV,gT),dot(gV,gU),max(.06,-dot(gV,gN)));vec2 f=fract(cel),id=floor(cel);float rnd=fract(sin(dot(mod(id,211.)+floor(vGRw.xz*.004)*3.7,vec2(12.9898,78.233)))*43758.5453);rnd=floor(rnd*1021.)/1021.;
float kF=smoothstep(${(o.nd*.7).toFixed(1)},${o.nd.toFixed(1)},nd);if(f.x>${o.fr.toFixed(3)}&&f.x<1.-${o.fr.toFixed(3)}&&f.y>${(o.fr*1.1).toFixed(3)}&&f.y<1.-${(o.fr*1.1).toFixed(3)}){vec2 sz=vec2(${o.B.toFixed(2)},${o.F.toFixed(2)});vec4 wr=vec4(sz*${o.fr.toFixed(3)},sz*(1.-${o.fr.toFixed(3)}));float lit=step(1.-uLitK,rnd)*uNight;vec3 lc=mix(vec3(1.,.78,.50),vec3(.80,.90,1.),step(.6,fract(rnd*13.7)));
vec3 rm=roomC(f*sz,normalize(rd),sz,wr,rnd,${o.kind},lit);float cz=clamp(rd.z,.02,1.),fz=pow(1.-cz,4.);emR=rm*(lc*lit*(.55+1.05*fract(rnd*7.3))+vec3(.92,.96,1.)*.17*(1.-uNight)+vec3(.012,.014,.022))*(1.-.88*fz);vec3 wT=(vec4(gT,0.)*viewMatrix).xyz;vec4 op=opp(dot(vGRw,wT),vGRw.y,normalize(rd));oA=op.a*(1.-kF);emR=mix(emR,op.rgb*(.09+.80*fz)*1.35+emR*(1.-.09-.80*fz),oA)*(1.-kF);diffuseColor.rgb=mix(vec3(.25,.31,.36),diffuseColor.rgb,kF);gK=kF;}}}`)
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance=totalEmissiveRadiance*uNight*gK+emR;')
      .replace('#include <aomap_fragment>','#include <aomap_fragment>\nreflectedLight.indirectSpecular*=1.-oA;')};
  m.customProgramCacheKey=()=>'grm'+[o.u,o.v,o.B,o.F,o.kind].join('_');return m}
/* grain et relief fins pour un mur uni (villa, pavillons) */
function wallDetail(m,o){o=Object.assign({s:.5,b:.05,d:.16,g:.2},o||{});const p=m.onBeforeCompile,ck=m.customProgramCacheKey;m.onBeforeCompile=(sh,r)=>{if(p)p.call(m,sh,r);sh.uniforms.uWallD={value:wallTex};sh.vertexShader='varying vec3 vWDp;varying vec3 vWDn;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvWDp=transformed;vWDn=normal;');
    sh.fragmentShader='uniform sampler2D uWallD;varying vec3 vWDp;varying vec3 vWDn;float wdB;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
{vec3 a=abs(vWDn);vec2 q=a.y>.6?vWDp.xz:a.x>a.z?vWDp.zy:vWDp.xy;vec4 w1=texture2D(uWallD,q*${(.047).toFixed(3)}),w2=texture2D(uWallD,q*${o.s.toFixed(2)});float k=1.-smoothstep(60.,220.,length(vViewPosition));wdB=(w2.r*.7+w1.a*.3)*k;diffuseColor.rgb*=mix(1.,1.-${(o.g*.5).toFixed(3)}+${o.g.toFixed(3)}*w2.r,k*.8)*(1.-${o.d.toFixed(2)}+${(o.d*2).toFixed(2)}*w1.a);if(vWDn.y<-.5)diffuseColor.rgb*=vec3(.86,.60,1.25);}`).replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 pS=-vViewPosition,qx=dFdx(pS),qy=dFdy(pS),R1=cross(qy,normal),R2=cross(normal,qx);float fd=dot(qx,R1);vec3 vg=sign(fd)*(dFdx(wdB)*R1+dFdy(wdB)*R2)*${o.b.toFixed(3)};if(abs(fd)>1e-9)normal=normalize(abs(fd)*normal-vg);}`)};m.customProgramCacheKey=function(){return(ck?ck.call(this):'')+'|wd'+o.s+o.b};m.needsUpdate=true;return m}
/* matières de la villa : crépi fin, basalte et bois en relief, grandes baies vraiment transparentes */
function VMAT(M){wallDetail(nightGlow(M.white,.4),{s:.62,b:.03,d:.04,g:.10});wallDetail(nightGlow(M.slab,.4),{s:.9,b:.006,d:.03,g:.04});for(const k of['wood','basalt','deck','paver','hedge']){const m=M[k];if(!m||!m.map)continue;m.bumpMap=m.map;m.bumpScale=k==='basalt'?.16:k==='wood'?.09:.05;nightGlow(m,.45)}
  const b=M.bay=std('#cfe2ea',{transparent:true,opacity:.09,roughness:.03,metalness:.2,envMapIntensity:1.1,depthWrite:false});b.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\n{float sl=dot(reflectedLight.indirectSpecular+reflectedLight.directSpecular,vec3(.33));gl_FragColor.a=clamp(gl_FragColor.a+sl*.62,0.,.8);}')};b.customProgramCacheKey=()=>'baie'}
