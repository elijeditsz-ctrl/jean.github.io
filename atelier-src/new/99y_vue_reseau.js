/* =====================================================================
   « TOUT LE RÉSEAU » 3.7 — vu de très haut, le sol disparaissait (écran noir ou bleu).
   Maintenant le monde entier est peint sur une grande nappe : relief, mers, fleuves, routes, voies, villes, gares ;
   les trains roulent dessus en direct (la SYMPHOR en turquoise). Une seule surface à dessiner : très léger.
   ===================================================================== */
const XNAP=(()=>{const T=THREE,G=typeof XGM!=='undefined'&&XGM.ON,A0=G?GX0:WX0,B0=G?GY0:WY0,A1=G?GX1:WX1,B1=G?GY1:WY1,st={on:false,pas:-1,n:0},CO=5;
  const S=Math.min(2400/(A1-A0),MMW/(WX1-WX0)*(G?2:3)),W=Math.round((A1-A0)*S),H=Math.round((B1-B0)*S);let ca=null,tx=null,m=null,mer=null;
  function dessine(){if(!ca){ca=document.createElement('canvas')}ca.width=W;ca.height=H;const g=ca.getContext('2d');g.fillStyle='#2f6f98';g.fillRect(0,0,W,H);if(G&&XMM.C)g.drawImage(XMM.C,0,0,W,H);
    g.drawImage(miniSrc,(WX0-A0)*S,(WY0-B0)*S,(WX1-WX0)*S,(WY1-WY0)*S);g.setTransform(S,0,0,S,-A0*S,-B0*S);g.lineCap=g.lineJoin='round';const px=1/S;
    /* mer du cœur : même bleu qu'ailleurs, plus clair au bord des plages ; îles de l'archipel */
    const cote=()=>{g.beginPath();g.moveTo(WX1,WY0);g.lineTo(COAST.xs[0],WY0);for(let k=0;k<COAST.N;k+=20)g.lineTo(COAST.xs[k],COAST.ys[k]);g.lineTo(COAST.xs[COAST.N-1],COAST.ys[COAST.N-1]);g.lineTo(COAST.xs[COAST.N-1],WY1);g.lineTo(WX1,WY1);g.closePath()};g.save();cote();g.clip();g.fillStyle='#2f6f98';g.fillRect(WX0,WY0,WX1-WX0,WY1-WY0);for(const[l,al] of[[9000,.16],[5600,.22],[2600,.34]]){g.strokeStyle='rgba(130,196,214,'+al+')';g.lineWidth=l;g.beginPath();for(let k=0;k<COAST.N;k+=20)k?g.lineTo(COAST.xs[k],COAST.ys[k]):g.moveTo(COAST.xs[k],COAST.ys[k]);g.stroke()}
      for(const I of (typeof XMAP!=='undefined'&&XMAP.ISLES)||[]){const r=I.r||I.rx||900;if(!isFinite(I.x)||!isFinite(r))continue;for(const[q,c] of[[r*1.9,'rgba(130,196,214,.45)'],[r*1.12,'#e6d6a4'],[r*.9,'#5d8f45']]){g.fillStyle=c;g.beginPath();g.arc(I.x,I.y,Math.max(q,1.2*px),0,7);g.fill()}}g.restore();
    const trait=(P,pas,l,c,fin)=>{g.strokeStyle=c;g.lineWidth=l*px;g.beginPath();for(let k=0;k<P.N;k+=pas)k?g.lineTo(P.xs[k],P.ys[k]):g.moveTo(P.xs[k],P.ys[k]);if(P.open)g.lineTo(P.xs[P.N-1],P.ys[P.N-1]);else if(fin!==0)g.closePath();g.stroke()};
    if(G){for(const R of XGM.FLEUVES)if(R.path)trait(Object.assign({open:true},R.path),20,1.7,'#3d7fa8');g.fillStyle='#3d7fa8';for(const l of XGM.LACS){g.beginPath();g.ellipse(l.x,l.y,l.rx,l.ry,l.r,0,7);g.fill()}}
    for(const r of roadNet){const l=r.hw?2.8:r.pts.length>700?1.1:0;if(!l)continue;g.strokeStyle=r.hw?'rgba(248,206,92,.95)':'rgba(255,250,235,.45)';g.lineWidth=l*px;g.beginPath();r.pts.forEach((p,k)=>{if(k%8===0||k===r.pts.length-1)k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.stroke()}
    for(const c of CITIES){const t=c.town;g.fillStyle='rgba(20,18,16,.35)';g.fillRect(t.x-t.w/2-1.6*px,t.y-t.h/2-1.6*px,t.w+3.2*px,t.h+3.2*px);g.fillStyle=c.cold?'#e6ebf2':'#dccfb8';g.fillRect(t.x-t.w/2,t.y-t.h/2,t.w,t.h);g.strokeStyle='rgba(90,80,70,.5)';g.lineWidth=.45*px;g.beginPath();for(let i=1;i<9;i++){const x=t.x-t.w/2+t.w*i/9;g.moveTo(x,t.y-t.h/2);g.lineTo(x,t.y+t.h/2)}for(let j=1;j<4;j++){const y=t.y-t.h/2+t.h*j/4;g.moveTo(t.x-t.w/2,y);g.lineTo(t.x+t.w/2,y)}g.stroke()}
    g.fillStyle='rgba(250,244,228,.9)';for(const t of TOWNS)if(t.type!=='city'){g.beginPath();g.arc(t.x,t.y,(t.type==='town'?1.25:.7)*px,0,7);g.fill()}
    for(const p of groundTracks)if(p.kind!=='conn')trait(p,10,4.4,'rgba(20,18,20,.88)');for(const p of groundTracks)if(p.kind!=='conn')trait(p,10,1.7,'rgba(255,255,255,.92)');
    trait(MAG,10,6.6,'rgba(16,10,40,.85)');trait(MAG,10,3.6,'#19d8e6');for(const s of STATIONS){g.fillStyle=s.mag?'#19d8e6':'#ffffff';g.strokeStyle='rgba(0,0,0,.75)';g.lineWidth=.6*px;g.beginPath();g.arc(s.x,s.y,(s.mag?3.6:2.7)*px,0,7);g.fill();g.stroke()}
    g.setTransform(1,0,0,1,0,0);st.n++}
  function pose(){if(!m){tx=new T.CanvasTexture(ca);tx.encoding=T.sRGBEncoding;tx.anisotropy=typeof ANI!=='undefined'?ANI:4;tx.generateMipmaps=true;tx.minFilter=T.LinearMipmapLinearFilter;
      const nap=(w,h,o,y,r)=>{const q=new T.Mesh(new T.PlaneGeometry(w,h).rotateX(-Math.PI/2),new T.MeshBasicMaterial(Object.assign({fog:false,depthWrite:false,depthTest:false},o)));q.position.set((A0+A1)/2,y,(B0+B1)/2);q.layers.set(CO);q.renderOrder=r;q.frustumCulled=false;q.matrixAutoUpdate=true;q.raycast=()=>{};q.userData.noLiv=1;q.userData.noCol=1;scene.add(q);return q};
      mer=nap((A1-A0)*7,(B1-B0)*7,{color:SC('#2f6f98')},-12,-1001);m=nap(A1-A0,B1-B0,{map:tx},-6,-1000)}else{tx.needsUpdate=true}m.visible=mer.visible=true}
  /* de retour au sol, la peinture est rendue à la mémoire */
  function range(){if(!m)return;for(const q of[m,mer]){scene.remove(q);q.geometry.dispose();q.material.dispose()}tx.dispose();ca.width=ca.height=1;m=mer=tx=null;st.pas=-1}
  const haut=()=>!follow&&!document.body.classList.contains('spc')&&camera.position.y>(st.on?11000:14000);
  function tick(){const h=haut();if(h){const p=G&&XMM.st?XMM.st.pas:0;if(!st.on||p!==st.pas){st.pas=p;dessine();pose()}const n=typeof DAY!=='undefined'?DAY.dayK:1,k=.30+.70*n;m.material.color.setRGB(k,k,k*(1+.12*(1-n)));mer.material.color.copy(SC('#2f6f98')).multiplyScalar(k)}
    if(h!==st.on){st.on=h;window.__nappe=h;if(h)camera.layers.set(CO);else{camera.layers.set(0);range()}}}
  const uc0=updateCamera;updateCamera=function(dt,TR,SS){uc0(dt,TR,SS);try{tick()}catch(e){XERR('vue du réseau',e);if(st.on){st.on=false;window.__nappe=false;camera.layers.set(0)}}};
  /* les trains, en direct */
  const COL={sym:'#19e3ee',mag:'#d4237a',tgv:'#ffffff',int:'#ffd166',reg:'#7ee08f',fret:'#c9a06a'};
  function trainsVus(){let n=0;ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';for(const t of trains){if(!t.path||t.metro)continue;const p=pointAt(t.path,t.s),q=proj(p.x,20,p.y);if(!q)continue;n++;const sy=typeof XNEZ!=='undefined'&&XNEZ.est(t),c=sy?COL.sym:t.mag||t.lead?COL.mag:/Fret/.test(t.model||t.name||'')?COL.fret:/Intercit/.test(t.model||'')?COL.int:/TER|Tram/.test(t.model||'')?COL.reg:COL.tgv,r=sy?6:t.mag||t.lead?5:3.6;
      if(sy){ctx.fillStyle='rgba(25,227,238,.28)';ctx.beginPath();ctx.arc(q[0],q[1],13+3*Math.sin(performance.now()/260),0,7);ctx.fill()}ctx.fillStyle=c;ctx.strokeStyle='rgba(0,0,0,.8)';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(q[0],q[1],r,0,7);ctx.fill();ctx.stroke();if(sy)oText('SYMPHOR',q[0],q[1]-19,'700 15px "Barlow Condensed",Arial Narrow,sans-serif','#bff8ff',4)}
    {const P=ME.PL,q=proj(P.x,20,P.y);if(q){const b=.5+.5*Math.sin(performance.now()/300);ctx.strokeStyle='#ffffff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(q[0],q[1],8+5*b,0,7);ctx.stroke();ctx.fillStyle='#ff3d86';ctx.beginPath();ctx.arc(q[0],q[1],5,0,7);ctx.fill();oText('Toi',q[0],q[1]+20,'700 15px "Barlow Condensed",Arial Narrow,sans-serif','#ffffff',4)}}
    if(G)for(const[t,x,y,c] of[['PONANTIE',-330000,-60000,'#ffd9b0'],['BORÉALIE',-60000,-190000,'#e2f4ff'],['MÉRIDIA',-60000,200000,'#d2f7dc'],['LÉVANIE',222000,62000,'#ffd2c8']]){const q=proj(x,20,y);if(q)oText(t,q[0],q[1],'700 24px "Barlow Condensed",Arial Narrow,sans-serif',c,5)}ctx.restore();st.trains=n}
  const do0=drawOverlay;drawOverlay=function(...a){do0(...a);if(st.on)try{trainsVus()}catch(e){}};
  return{st,dessine,range,W,H,get ca(){return ca}}})();
