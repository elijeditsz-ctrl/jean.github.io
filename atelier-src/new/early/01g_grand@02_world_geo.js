/* =====================================================================
   3.5 — LE GRAND MONDE : 100 000 km² (339 km × 295 km), quatre fois la carte d'avant
   Le cœur de la carte (l'ancienne carte) ne bouge pas. Tout autour : quatre nouveaux pays, une vraie côte
   sur les quatre côtés, des mers et des dizaines d'îles.
   - 🌄 PONANTIE (ouest) : pampas, Cordillère du Couchant, canyon ; capitale Fort-Ponant.
   - 🧊 BORÉALIE (nord) : fjords, glaciers, banquise, le plus haut sommet du monde ; capitale Cap-Boréal.
   - 🌿 MÉRIDIA (sud) : la plus grande forêt, savane, désert rouge ; capitale Port-Austral.
   - 🌋 LÉVANIE (est) : grande île volcanique en plein océan ; capitale Port-Levant.
   Rien de lourd n'est fabriqué d'avance : le terrain se construit autour de toi et se libère quand tu t'éloignes
   (voir override/11_r_terrain.js). Ici : la géographie, calculée à la demande et toujours identique.
   ===================================================================== */
const GX0=-436000,GX1=318000,GY0=-314000,GY1=342000,GCX=(GX0+GX1)/2,GCY=(GY0+GY1)/2;
const XGM=(()=>{
  /* 3.7 : le monde entier est ouvert partout, sauf sur les très petits appareils (2 Go) ou si le joueur a choisi « pays seul » */
  const ON=(()=>{try{if(globalThis.__GRAND!=null)return !!globalThis.__GRAND;if(/[?&#]petit/.test(location.href))return false;const c=localStorage.getItem('tgvm_petit');if(c==='1')return false;const m=navigator.deviceMemory;return!(m&&m<=2&&c!=='0')}catch(e){return true}})();
  const hors=(x,y)=>x<WX0||x>WX1||y<WY0||y>WY1,dans=(x,y,m)=>{m=m||0;return x>GX0+m&&x<GX1-m&&y>GY0+m&&y<GY1-m};
  /* bord du monde jouable (marge m) : le grand monde s'il est allumé, sinon le cœur */
  const bord=(x,y,m)=>ON?x<GX0+m||x>GX1-m||y<GY0+m||y>GY1-m:x<WX0+m||x>WX1-m||y<WY0+m||y>WY1-m;
  /* ---------- pays, villes, lignes ---------- */
  const P={pon:{n:'Ponantie',ic:'🌄',cap:'Fort-Ponant',col:'#f0a35e',d:'Le grand pays de l’ouest : pampas sans fin, Cordillère du Couchant, canyons et longues plages sur l’océan.'},
    bor:{n:'Boréalie',ic:'🧊',cap:'Cap-Boréal',col:'#bfe6ff',d:'Le pays des glaces : fjords, glaciers, banquise, nuits d’aurores et le Pic du Pôle, plus haut sommet du monde.'},
    mer:{n:'Méridia',ic:'🌿',cap:'Port-Austral',col:'#5fd38a',d:'Le grand sud : la plus grande forêt du monde, une savane dorée, un désert rouge et des volcans au bord de l’eau.'},
    lev:{n:'Lévanie',ic:'🌋',cap:'Port-Levant',col:'#ff8d7a',d:'Une grande île volcanique en plein océan, entourée d’atolls ; on y arrive par le plus long viaduc du monde.'}};
  const C=[{id:'W',name:'Fort-Ponant',cx:-292000,cy:30000,s:1.2,rot:0,towns:['Belle-Pampa','Les Gauchos','Pied-des-Cimes','Rio-Doré','Les Tamaris','Haute-Plaine','Trois-Chevaux','Val-Ponant','Les Éoliennes'],fret:1,pays:'pon'},
    {id:'Y',name:'Cap-Boréal',cx:-25000,cy:-236000,s:1.0,rot:0,towns:['Fjord-Bleu','Les Banquises','Phare-du-Nord','Baie-des-Phoques','Neige-Dorée','Les Igloos','Port-Gelé','Roc-Boréal','Lueur-du-Nord'],cold:1,pays:'bor'},
    {id:'U',name:'Port-Austral',cx:-34000,cy:282000,s:1.15,rot:0,towns:['Rive-Australe','Les Aras','Forêt-Haute','Anse-du-Sud','Les Lianes','Terre-Rouge','Bois-Géant','Pointe-Australe','Les Jaguars'],bio:'jungle',fret:1,pays:'mer'},
    {id:'Z',name:'Port-Levant',cx:216000,cy:34000,s:1.15,rot:0,towns:['Sable-Noir','Les Embruns','Pied-du-Feu','Anse-Dorée','Les Filaos','Corniche','Baie-du-Levant','Les Geysers','Rade-Bleue'],bio:'lagon',pays:'lev'}];
  if(ON)try{XMAP.CITIES.push(...C);
    XMAP.LINES.push({a:'K',aa:'SW',b:'W',ba:'E',via:[[-249000,-9000],[-264000,8000],[-277000,24000]]},
      {a:'G',aa:'N1',b:'Y',ba:'S',via:[[-10000,-134000],[-15000,-158000],[-21000,-186000],[-24000,-216000]]},
      {a:'Q',aa:'S',b:'U',ba:'N1',via:[[-13500,166000],[-18000,190000],[-26000,216000],[-33000,244000],[-35000,264000]]},
      {a:'A',aa:'E',b:'Z',ba:'SW',via:[[108000,-27000],[134000,-12000],[164000,8000],[192000,27000]]});
    XMAP.LONG.push(['TGV Duplex',['K','W'],7,1],['Glacier Express',['G','Y'],6,.95],['Ouigo',['Q','U'],7,.98],['Shinkansen',['A','Z'],8,1]);XMAP.FRET.push([['K','W'],14]);
    XGROW.W=[12,6];XGROW.Y=[9,5];XGROW.U=[12,6];XGROW.Z=[12,6];Object.assign(XPAYSV.P,P);XPAYSV.P.home.d='Ton pays, le plus grand des neuf (près d’un tiers des terres) : plaines et grandes prairies, montagnes, savane, désert, forêts tropicales, lagune des palétuviers, côtes et treize villes.'}catch(e){console.warn('grand monde',e)}
  const M=(name,x,y,rx,ry,rot,h,kind,seed)=>({name,x,y,rx,ry,rot,h,kind,seed,gm:1});
  const MONTS=[M('Cordillère du Couchant',-344000,-26000,23000,82000,.05,4300,'alps',211),M('Aiguilles de Fer',-300000,-122000,30000,17000,.2,3200,'alps',217),M('Monts Cuivrés',-356000,120000,24000,20000,-.3,1900,'range',223),M('Canyon des Géants',-298000,152000,27000,15000,.12,1150,'range',227),M('Volcan du Ponant',-388000,62000,11000,11000,0,2300,'volcano',229),
    M('Chaîne Polaire',-150000,-214000,66000,15000,.05,3300,'alps',233),M('Fjords Boréaux',58000,-232000,31000,20000,-.15,2100,'alps',239),M('Dôme Blanc',-262000,-232000,40000,20000,.1,1700,'hills',241),M('Pic du Pôle',34000,-184000,17000,13000,.3,4800,'alps',251),M('Dents du Givre',-88000,-172000,16000,8000,.4,2300,'alps',253),
    M('Monts des Nuages',-128000,214000,40000,14000,.1,1700,'range',257),M('Tepuis de Méridia',36000,218000,25000,17000,-.1,1550,'range',263),M('Sierra Australe',-212000,262000,44000,14000,.12,2700,'alps',269),M('Volcan Austral',4000,284000,10000,9500,0,1600,'volcano',271),M('Arches Rouges',-332000,236000,32000,20000,.2,950,'range',277),M('Collines des Aras',-78000,284000,17000,9000,0,520,'hills',279),
    M('Mont Levant',250000,26000,15500,13500,0,2900,'volcano',281),M('Crêtes du Levant',232000,4000,14000,6500,.35,1250,'range',283),M('Île de Feu',176000,-92000,6900,6700,0,1750,'volcano',293),M('Piton de l’Océan',282000,-150000,6200,5600,.2,1500,'volcano',307),M('Mornes de l’Est',262000,176000,7600,6000,.4,900,'range',311)];
  if(ON)XMAP.MASSIFS.push(...MONTS);
  const BIO=[{k:'prairie',n:'Pampas du Ponant',x:-292000,y:20000,rx:37000,ry:78000,c:[176,186,104]},{k:'desert',n:'Désert Rouge',x:-322000,y:236000,rx:66000,ry:52000,c:[203,140,94]},{k:'savane',n:'Savane d’Or',x:-206000,y:222000,rx:56000,ry:44000,c:[208,182,100]},
    {k:'jungle',n:'Grande Forêt de Méridia',x:-36000,y:240000,rx:104000,ry:62000,c:[38,92,42]},{k:'jungle',n:'Forêts de Lévanie',x:244000,y:34000,rx:25000,ry:24000,c:[44,98,48]},{k:'lagon',n:'Côtes de Lévanie',x:213000,y:36000,rx:17000,ry:24000,c:[226,208,166]},{k:'prairie',n:'Grandes Steppes',x:-330000,y:-170000,rx:60000,ry:30000,c:[164,170,110]}];
  if(ON)XBIO.B.push(...BIO);
  /* ---------- la mer : >0 en mer (distance approchée à la côte, plafonnée à 3000) ---------- */
  const fb=(a,b)=>(fbm(a,b,3)-.5)*2,xw=y=>-404000+27000*fb(y*.0000105+3.3,1.7),yn=x=>-277000+25000*fb(x*.000012-5.1,8.3),ys=x=>305000+24000*fb(x*.0000115+9.4,2.6);
  const xe=y=>y<WY0?87206.7+sstep(0,42000,WY0-y)*(-9000+44000*fb(y*.000014+1.2,5.5)):y>WY1?87653.9+sstep(0,42000,y-WY1)*(6000+40000*fb(y*.000014-2.2,7.5)):90000;
  const RC=64000;
  function cote(x,y){const w=xw(y),n=yn(x),s=ys(x),e=xe(y);let d=Math.max(w-x,n-y,y-s,x-e);
    const lx=x<w+RC?w+RC-x:x>e-RC?x-(e-RC):0,ly=y<n+RC?n+RC-y:y>s-RC?y-(s-RC):0;if(lx>0&&ly>0){const q=Math.hypot(lx,ly)-RC;if(q>d)d=q}
    const o=Math.max(WX0-x,x-WX1,WY0-y,y-WY1,0),k=sstep(0,7000,o);if(d>-9000&&d<9000)d+=k*((vnoise(x*.00017+7.7,y*.00017-3.1)-.5)*5200+(vnoise(x*.0009-4,y*.0009+9)-.5)*1100+(vnoise(x*.0041,y*.0041+3)-.5)*170);return d}
  /* îles : les grandes sont placées à la main, les petites naissent toutes seules dans les mers */
  const ILES=[{n:'Lévanie',x:232000,y:30000,r:34000,g:1},{n:'Île de Feu',x:176000,y:-92000,r:9300},{n:'Atoll des Perles',x:170000,y:120000,r:8600,a:1},{n:'Île du Piton',x:282000,y:-150000,r:8800},{n:'Mornes de l’Est',x:262000,y:176000,r:10500},{n:'Atoll du Silence',x:268000,y:-48000,r:6200,a:1},{n:'Île aux Voiles',x:156000,y:52000,r:3900},{n:'Île du Grand Large',x:206000,y:232000,r:5200},{n:'Atoll du Corail Noir',x:150000,y:212000,r:5600,a:1},{n:'Terre des Phoques',x:150000,y:-236000,r:9800}],MI=26000,CI=new Map();
  const IG=new Map();if(ON)for(const I of ILES){const R=I.r*1.35+3000;for(let i=Math.floor((I.x-R)/MI);i<=Math.floor((I.x+R)/MI);i++)for(let j=Math.floor((I.y-R)/MI);j<=Math.floor((I.y+R)/MI);j++){const k=i*4096+j;(IG.get(k)||IG.set(k,[]).get(k)).push(I)}}
  const NI=[['Île ','Îlet ','Caye '],['de l’Aube','du Vent','des Sternes','de la Brume','aux Crabes','du Naufrage','des Alizés','du Sextant','de l’Ancre','des Dauphins','du Récif','des Vagues','du Pélican','de la Boussole','des Embruns','du Calme']];
  function petite(ci,cj){const k=ci*4096+cj;let I=CI.get(k);if(I!==undefined)return I;I=null;if(ON&&ihash(ci,cj,771)<.42){const x=(ci+.2+ihash(ci,cj,772)*.6)*MI,y=(cj+.2+ihash(ci,cj,773)*.6)*MI,r=1100+3400*Math.pow(ihash(ci,cj,774),1.8);
      if(hors(x,y)&&dans(x,y,7000)&&!(x>WX1-9000&&x<WX1+9000&&y>WY0&&y<WY1)&&cote(x,y)>r*1.5+3200&&!ILES.some(q=>Math.hypot(q.x-x,q.y-y)<q.r*1.3+r+3500))I={n:NI[0][(ihash(ci,cj,775)*3)|0]+NI[1][(ihash(ci,cj,776)*16)|0],x,y,r,p:1}}CI.set(k,I);return I}
  function dIle(I,x,y){const dx=x-I.x,dy=y-I.y,q=Math.hypot(dx,dy);if(q>I.r*1.35+3000)return 3000;const t=Math.atan2(dy,dx);
    if(I.a){const R=I.r*(1+.05*Math.sin(t*3+I.r)),w=I.r*(.09+.05*Math.sin(t*5+I.x*.01)),d=Math.abs(q-R*.84)-w;return q<R*.84?Math.min(d,70):d}
    let k=1+.09*Math.sin(t*3+I.r)+.05*Math.sin(t*7);if(I.g)k+=.30*(fbm(x*.00006+9,y*.00006-4,4)-.5)+.10*(vnoise(x*.0004,y*.0004)-.5);return q-I.r*k}
  function ile(x,y){const ci=Math.floor(x/MI),cj=Math.floor(y/MI);let m=3000;const L=IG.get(ci*4096+cj);if(L)for(const I of L){const d=dIle(I,x,y);if(d<m)m=d}for(let i=ci-1;i<=ci+1;i++)for(let j=cj-1;j<=cj+1;j++){const I=petite(i,j);if(I&&Math.abs(I.x-x)<I.r*1.35+3000&&Math.abs(I.y-y)<I.r*1.35+3000){const d=dIle(I,x,y);if(d<m)m=d}}return m}
  /* les atolls et les petites îles restent bas sur l'eau (cocotiers et sable), les grandes gardent leurs collines */
  function bas(o,x,y){if(o<1)return o;const L=IG.get(Math.floor(x/MI)*4096+Math.floor(y/MI));let k=1;if(L)for(const I of L)if(!I.g){const q=Math.hypot(x-I.x,y-I.y);if(q<I.r*1.3)k=I.a?.05:I.r<7000?.22:k}if(k===1&&cote(x,y)>0){const c=Math.floor(x/MI),d=Math.floor(y/MI);for(let i=c-1;i<=c+1&&k===1;i++)for(let j=d-1;j<=d+1;j++){const I=petite(i,j);if(I&&Math.hypot(x-I.x,y-I.y)<I.r*1.3){k=.16;break}}}return k===1?o:1+(o-1)*k}
  function sea(x,y){let d=cote(x,y);if(d<-3000)return-3000;if(d>-400){const i=ile(x,y);if(i<d)d=i}return d>3000?3000:d}
  /* ---------- fleuves et lacs (l'eau est au niveau de la mer : une seule nappe suffit) ---------- */
  const FLEUVES=[{n:'Rio Ponant',w0:120,w1:620,pts:[[-316000,-14000],[-307000,18000],[-312000,58000],[-318000,96000],[-326000,128000],[-318000,172000],[-300000,206000],[-276000,232000],[-262000,264000],[-256000,296000],[-252000,334000]]},{n:'Fleuve Vert',w0:160,w1:760,pts:[[-96000,190000],[-84000,206000],[-66000,220000],[-58000,242000],[-61000,264000],[-54000,284000],[-50000,304000],[-46000,334000]]},
    {n:'Rivière des Glaces',w0:80,w1:420,pts:[[-62000,-168000],[-58000,-190000],[-50000,-212000],[-51000,-236000],[-46000,-258000],[-47000,-300000]]},{n:'Rio Couchant',w0:70,w1:380,pts:[[-361000,20000],[-371000,33000],[-381000,37000],[-393000,33000],[-404000,38000],[-426000,40000]]},{n:'Rivière du Levant',w0:36,w1:170,pts:[[238000,20000],[229000,17000],[221000,9000],[215000,-2000],[211000,-14000],[208000,-24000]]}];
  const LACS=[{n:'Lac des Pampas',x:-274000,y:78000,rx:7600,ry:3900,r:.4},{n:'Lac du Condor',x:-322000,y:-86000,rx:5200,ry:2600,r:1.1},{n:'Grand Lac Glacé',x:-196000,y:-184000,rx:12000,ry:5600,r:.1},{n:'Lac de l’Aurore',x:10000,y:-206000,rx:5200,ry:2700,r:.6},{n:'Lac Émeraude',x:-6000,y:226000,rx:7200,ry:3600,r:-.3},{n:'Mare aux Hippos',x:-186000,y:206000,rx:5200,ry:2400,r:.2},{n:'Lac Salé',x:-286000,y:262000,rx:9800,ry:4300,r:.35},{n:'Lac du Cratère',x:226000,y:42500,rx:2100,ry:1500,r:.5}];
  for(const l of LACS){l.c=Math.cos(l.r);l.s=Math.sin(l.r);l.R=l.rx*1.75}
  function lacs(o,x,y){for(const l of LACS){const dx=x-l.x,dy=y-l.y;if(dx>l.R||dx<-l.R||dy>l.R||dy<-l.R)continue;const u=(dx*l.c+dy*l.s)/l.rx,w=(-dx*l.s+dy*l.c)/l.ry,q=Math.hypot(u,w)*(1+.22*(vnoise(x*.0006+3,y*.0006)-.5));if(q<1)o=Math.min(o,WATER_LEVEL-1.2-13*(1-q*q));else if(q<1.55)o=Math.min(o,lerp(WATER_LEVEL-1,o,sstep(1,1.55,q)))}return o}
  function rivieres(H){if(!ON)return;for(const R of FLEUVES){const Q=resample(catmull(R.pts,40,true),true,12);R.path=Q;let L=0;for(let i=0;i<Q.N;i++){const f=i/(Q.N-1),a=nb(Q,i,-2),b=nb(Q,i,2),tx=Q.xs[b]-Q.xs[a],ty=Q.ys[b]-Q.ys[a],l=Math.hypot(tx,ty)||1,m=((vnoise(i*.012+R.w1,3.3)-.5)*3400+(vnoise(i*.05+R.w0,8.1)-.5)*900)*Math.sin(Math.PI*Math.min(1,f*1.02));H.add(Q.xs[i]-ty/l*m,Q.ys[i]+tx/l*m,(R.w0+(R.w1-R.w0)*f)/2,-1)}}}
  /* ---------- masque d'aplanissement hors du cœur : petites tuiles créées seulement là où passent villes, rails et routes ---------- */
  let FX=null;
  function plat(F){if(!ON)return;const rs=F.res,N=64,T=new Map(),key=(i,j)=>(i+4096)*16384+(j+4096);const tile=(i,j,c)=>{const k=key(i,j);let t=T.get(k);if(!t&&c){t=new Float32Array(N*N).fill(1);t.i=i;t.j=j;T.set(k,t)}return t};
    const wx0=WX0-rs,wx1=WX0+(F.w-2)*rs,wy0=WY0-rs,wy1=WY0+(F.h-2)*rs;
    const each=(x0,y0,x1,y1,f)=>{if(x0>=wx0&&x1<=wx1&&y0>=wy0&&y1<=wy1)return;const i0=Math.floor((x0-WX0)/rs),i1=Math.ceil((x1-WX0)/rs),j0=Math.floor((y0-WY0)/rs),j1=Math.ceil((y1-WY0)/rs);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=WX0+i*rs,y=WY0+j*rs,v=f(x,y);if(v==null)continue;const a=i>>6,b=j>>6,t=tile(a,b,1),k=(j&63)*N+(i&63);if(v<t[k])t[k]=v}};
    const d0=F.disc,r0=F.rect,e0=F.ell,b0=F.blur,g0=F.get;
    F.disc=function(x,y,r,v,op){d0.call(this,x,y,r,v,op);const R2=r*r;each(x-r,y-r,x+r,y+r,(a,b)=>(a-x)**2+(b-y)**2>R2?null:v)};
    F.rect=function(x0,y0,x1,y1,v,op){r0.call(this,x0,y0,x1,y1,v,op);each(x0,y0,x1,y1,()=>v)};
    F.ell=function(x,y,rx,ry,rot,v,op){e0.call(this,x,y,rx,ry,rot,v,op);const R=Math.max(rx,ry),c=Math.cos(rot||0),s=Math.sin(rot||0);each(x-R,y-R,x+R,y+R,(a,b)=>{const px=a-x,py=b-y,u=(px*c+py*s)/rx,w=(-px*s+py*c)/ry;return u*u+w*w>1?null:v})};
    F.blur=function(r,it){b0.call(this,r,it);const m=r*(it||2),W=N+2*m,O=[];const src=[...T.values()];for(const t of src)for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)tile(t.i+a,t.j+b,1);
      const at=(i,j)=>{if(i>=0&&j>=0&&i<F.w-2&&j<F.h-2)return F.a[j*F.w+i];/* le cœur, déjà flouté */const t=T.get(key(i>>6,j>>6));return t?t[(j&63)*N+(i&63)]:1};for(const t of T.values()){let A=new Float32Array(W*W),B=new Float32Array(W*W);const i0=t.i*N-m,j0=t.j*N-m;for(let j=0;j<W;j++)for(let i=0;i<W;i++)A[j*W+i]=at(i0+i,j0+j);
        for(let n=0;n<(it||2);n++){for(let j=0;j<W;j++){let s=0,c=0;for(let i=-r;i<W+r;i++){const p=i+r,q=i-r-1;if(p<W&&p>=0){s+=A[j*W+p];c++}if(q>=0&&q<W){s-=A[j*W+q];c--}if(i>=0&&i<W)B[j*W+i]=s/c}}for(let i=0;i<W;i++){let s=0,c=0;for(let j=-r;j<W+r;j++){const p=j+r,q=j-r-1;if(p<W&&p>=0){s+=B[p*W+i];c++}if(q>=0&&q<W){s-=B[q*W+i];c--}if(j>=0&&j<W)A[j*W+i]=s/c}}}
        const o=new Float32Array(N*N);for(let j=0;j<N;j++)for(let i=0;i<N;i++)o[j*N+i]=A[(j+m)*W+i+m];O.push([t,o])}for(const[t,o] of O)t.set(o)};
    F.get=function(x,y){if(x>=WX0&&x<wx1&&y>=WY0&&y<wy1)return g0.call(this,x,y);const fx=(x-WX0)/rs,fy=(y-WY0)/rs,i=Math.floor(fx),j=Math.floor(fy),a=i>>6,b=j>>6;const t=T.get(key(a,b)),u=i&63,v=j&63;if(!t&&u<63&&v<63)return 1;const q=(p,r)=>{const s=(p>>6)===a&&(r>>6)===b?t:T.get(key(p>>6,r>>6));return s?s[(r&63)*N+(p&63)]:1},tx=fx-i,ty=fy-j,A=q(i,j),B=q(i+1,j),C2=q(i,j+1),D=q(i+1,j+1);return A+(B-A)*tx+(C2-A)*ty+(A-B-C2+D)*tx*ty};
    FX={T,n:()=>T.size}}
  /* ---------- forêts et caractère des régions hors du cœur : mêmes formules, calculées à la demande ---------- */
  const FC=new Map();let frF=null;
  function fNode(i,j){const k=(i+8192)*16384+(j+8192);let v=FC.get(k);if(v!==undefined)return v;const x=WX0+i*200,y=WY0+j*200,fl=FLAT.get(x,y);if(fl<.25)v=0;else{let f=sstep(.5,.64,fbm(x*.00022+7,y*.00022-3,4));const m=massifH(x,y),cd=coldAt(y),top=980-cd*430;if(cd>0)f=Math.max(f,cd*sstep(.42,.6,fbm(x*.0005+3,y*.0005+9,3))*.85*(y<WY0?1-.75*sstep(0,70000,WY0-y):1));if(m>40)f=Math.max(f*.6,sstep(60,220,m)*(1-sstep(top-200,top,m))*.9*sstep(.35,.55,fbm(x*.0006,y*.0006,2)+.15));v=XBIO.forest(x,y,f)*sstep(.25,.6,fl);if(sea(x,y)>-60)v=0;else if(v>0){const rv=RIVH.dist(x,y,520);if(rv.d<rv.w*1.1+110)v=0;else for(const l of LACS){const dx=x-l.x,dy=y-l.y;if(dx>l.R||dx<-l.R||dy>l.R||dy<-l.R)continue;if(Math.hypot((dx*l.c+dy*l.s)/l.rx,(-dx*l.s+dy*l.c)/l.ry)<1.18)v=0}}}
    if(FC.size>90000)FC.clear();FC.set(k,v);return v}
  function foret(x,y){const fx=(x-WX0)/200,fy=(y-WY0)/200,i=Math.floor(fx),j=Math.floor(fy),u=fx-i,v=fy-j,a=fNode(i,j),b=fNode(i+1,j),c=fNode(i,j+1),d=fNode(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
  const RCg=new Map(),wk=(k,x,y)=>{let m=0;for(const b of XBIO.B)if(b.k===k){const q=XBIO.w(b,x,y);if(q>m)m=q}return m};
  function rNode(i,j){const k=(i+2048)*8192+(j+2048);let g=RCg.get(k);if(g)return g;const x=WX0+i*1000,y=WY0+j*1000;g=[clamp((fbm(x*.00009+31,y*.00009-17,2)-.3)/.4,0,1),wk('desert',x,y),wk('savane',x,y),wk('jungle',x,y),coldAt(y),Math.max(wk('prairie',x,y),wk('lagon',x,y))];if(RCg.size>60000)RCg.clear();RCg.set(k,g);return g}
  const RG=[0,0,0,0,0,0];
  function reg(x,y){const fx=(x-WX0)/1000,fy=(y-WY0)/1000,i=Math.floor(fx),j=Math.floor(fy),u=fx-i,v=fy-j,a=rNode(i,j),b=rNode(i+1,j),c=rNode(i,j+1),d=rNode(i+1,j+1),p=(1-u)*(1-v),q=u*(1-v),r=(1-u)*v,s=u*v;for(let k=0;k<6;k++)RG[k]=a[k]*p+b[k]*q+c[k]*r+d[k]*s;return RG}
  /* pays */
  if(ON){const a0=XPAYSV.at;XPAYSV.at=(x,y)=>hors(x,y)?(x>WX1?'lev':y<WY0?'bor':y>WY1?'mer':'pon'):a0(x,y)}
  /* couleur du sol hors du cœur (vue de haut), mêmes teintes que la grande peinture du cœur */
  const mix3=(c,r,g,b,k)=>{c[0]+=(r-c[0])*k;c[1]+=(g-c[1])*k;c[2]+=(b-c[2])*k};
  /* bourgs et villages du grand monde : sol battu, comme sur la peinture du cœur */
  let BG=null;const bourgs=(x,y)=>{if(!BG){if(typeof TOWNS==='undefined')return null;BG=new Map();for(const t of TOWNS){if(t.type==='city'||!t.r)continue;const R=t.r*1.1;if(!hors(t.x,t.y))continue;for(let i=Math.floor((t.x-R)/3000);i<=Math.floor((t.x+R)/3000);i++)for(let j=Math.floor((t.y-R)/3000);j<=Math.floor((t.y+R)/3000);j++){const k=i*65536+j;(BG.get(k)||BG.set(k,[]).get(k)).push(t)}}}return BG.get(Math.floor(x/3000)*65536+Math.floor(y/3000))};
  function col(x,y,c){c[0]=98;c[1]=128;c[2]=63;const n1=fbm(x*.00042+5,y*.00042-9,3),n2=vnoise(x*.0011-7,y*.0011+2);mix3(c,150,165,85,.42*sstep(.48,.72,n1));mix3(c,55,80,38,.40*sstep(.52,.30,n1));mix3(c,170,160,100,.22*sstep(.6,.85,n2));
    const f=foret(x,y);if(f>.02)mix3(c,42,66,30,Math.min(1,f*1.18));
    const cg=y>=COLD_Y0?0:y<=WY0?.96:(()=>{const t=(COLD_Y0-y)/(COLD_Y0-COLD_Y1);return t<.45?t/.45*.55:t<1?.55+(t-.45)/.55*.41:.96})();if(cg>0)mix3(c,236,241,247,cg);
    for(const b of XBIO.B){const dx=(x-b.x)/b.rx,dy=(y-b.y)/b.ry,r=dx*dx+dy*dy;if(r>=1)continue;const q=Math.sqrt(r),a=q<.6?.9-.2*q:.78*(1-(q-.6)/.4);mix3(c,b.c[0],b.c[1],b.c[2],a*(b.k==='jungle'||f<.3?1:.6))}
    const s=sea(x,y);if(s>-900){mix3(c,cg>.5?226:217,cg>.5?230:201,cg>.5?232:154,sstep(-560,-150,s)*(cg>.5?.5:1))}
    const r=RIVH.dist(x,y,560);if(r.d<r.w*1.45+36)mix3(c,169,154,114,.85*(1-sstep(r.w+20,r.w*1.45+36,r.d)));
    for(const l of LACS){const dx=x-l.x,dy=y-l.y;if(dx>l.R||dx<-l.R||dy>l.R||dy<-l.R)continue;const q=Math.hypot((dx*l.c+dy*l.s)/l.rx,(-dx*l.s+dy*l.c)/l.ry);if(q<1.3)mix3(c,cg>.5?223:181,cg>.5?232:163,cg>.5?240:122,1-sstep(1.05,1.3,q))}
    const bg=bourgs(x,y);if(bg)for(const t of bg){const q=Math.hypot((x-t.x)/(t.r*1.1),(y-t.y)/(t.r*.95));if(q<1)mix3(c,q<.75?165-20*q:150,q<.75?158-11*q:150,q<.75?140-27*q:120,q<.75?.8-.467*q:.45*(1-(q-.75)/.25))}
    const fl=FLAT.get(x,y);if(fl<.5)for(const ct of CITIES){const t=ct.town,ax=Math.abs(x-t.x)-t.w/2,ay=Math.abs(y-t.y)-t.h/2;if(ax<120&&ay<120)mix3(c,150,144,134,1-sstep(0,120,Math.max(ax,ay)))}
    return c}
  return{ON,P,C,MONTS,BIO,ILES,FLEUVES,LACS,hors,dans,fin:bord,cote,sea,ile,petite,bas,rivieres,lacs,plat,foret,reg,col,MI,fx:()=>FX,km2:Math.round((GX1-GX0)*(GY1-GY0)*.2025/1e6)}})();
