/* =====================================================================
   CARTE DU GRAND MONDE (3.5) — 339 km sur 295 km, environ 100 000 km².
   - La mini-carte garde sa taille et son échelle : dans le cœur du pays elle ne change pas ;
     dès que tu en sors, elle suit ton personnage au-dessus de la grande carte.
   - La grande carte se dessine toute seule, un petit morceau à chaque image (aucun à-coup).
   - Bouton « 🌍 » sur la mini-carte : le monde entier d'un coup d'œil.
   ===================================================================== */
const XMM=(()=>{if(typeof XGM==='undefined'||!XGM.ON)return{on:false};
  const S0=mm.width/(WX1-WX0),W=Math.round((GX1-GX0)*S0),H=Math.round((GY1-GY0)*S0),B=document.createElement('canvas'),C=document.createElement('canvas');B.width=C.width=W;B.height=C.height=H;const g=C.getContext('2d'),b=B.getContext('2d'),X=x=>(x-GX0)*S0,Y=y=>(y-GY0)*S0;
  const V={x:WX0,y:WY0,k:1,tout:false},st={pas:0,k:0,fini:false,ms:0};
  g.fillStyle='#2f6f98';g.fillRect(0,0,W,H);
  /* couleur d'un point : terre, relief ombré, neige des sommets, mer plus claire près des côtes */
  const c=[0,0,0];function point(x,y,d){const s=seaD(x,y);if(s>0){const k=1-sstep(0,2600,s);return[47+70*k,111+72*k,152+46*k]}XGM.col(x,y,c);const cg=coldAt(y);if(cg>.4){/* sapins sous la neige : même dessin que dans ton pays */const f=XGM.foret(x,y);if(f>.15){const k=Math.min(1,f*1.2)*.62*sstep(.4,.8,cg);c[0]+=(150-c[0])*k;c[1]+=(163-c[1])*k;c[2]+=(158-c[2])*k}}const h=massifH(x,y);if(h>40){const e=massifH(x-d,y-d),o=clamp((h-e)/(d*1.1),-1,1),sl=1000-1050*coldAt(y),r=h>450?1:.5;if(h>sl){c[0]+=(240-c[0])*.9;c[1]+=(244-c[1])*.9;c[2]+=(250-c[2])*.9}else{c[0]+=(146-c[0])*.55*r;c[1]+=(136-c[1])*.55*r;c[2]+=(118-c[2])*.55*r}const q=1+o*.55;c[0]*=q;c[1]*=q;c[2]*=q}return c}
  const PAS=[8,2];let i=0,j=0;
  function peint(ms){const t0=performance.now(),p=PAS[st.pas],D=p/S0;while(j<H){while(i<W){const x=GX0+(i+p/2)/S0,y=GY0+(j+p/2)/S0;if(XGM.hors(x,y)){const q=point(x,y,D);g.fillStyle='rgb('+(clamp(q[0],0,255)|0)+','+(clamp(q[1],0,255)|0)+','+(clamp(q[2],0,255)|0)+')';g.fillRect(i,j,p,p)}i+=p;if(((++st.k)&15)===0&&performance.now()-t0>ms){st.ms=performance.now()-t0;return}}i=0;j+=p}
    j=0;i=0;compose();if(++st.pas>=PAS.length)st.fini=true}
  /* par-dessus la peinture : rivières, rails, routes, villes, villages, sommets, noms des pays */
  function compose(){b.setTransform(1,0,0,1,0,0);b.globalAlpha=1;b.drawImage(C,0,0);b.save();b.setTransform(S0,0,0,S0,-GX0*S0,-GY0*S0);b.lineCap='round';b.lineJoin='round';
    b.strokeStyle='#3d7fa8';for(const R of XGM.FLEUVES){if(!R.path)continue;b.lineWidth=Math.max(900,R.w1*2);b.beginPath();for(let k=0;k<R.path.N;k+=20)k?b.lineTo(R.path.xs[k],R.path.ys[k]):b.moveTo(R.path.xs[k],R.path.ys[k]);b.stroke()}
    b.fillStyle='#3d7fa8';for(const l of XGM.LACS){b.beginPath();b.ellipse(l.x,l.y,l.rx,l.ry,l.r,0,7);b.fill()}
    b.strokeStyle='rgba(240,200,80,.8)';b.lineWidth=420;for(const r of roadNet){if(!r.hw&&!r.gm&&r.pts.length<40)continue;const p0=r.pts[0],p1=r.pts[r.pts.length-1];if(!XGM.hors(p0[0],p0[1])&&!XGM.hors(p1[0],p1[1]))continue;b.beginPath();r.pts.forEach((p,k)=>k%6===0&&(k?b.lineTo(p[0],p[1]):b.moveTo(p[0],p[1])));b.stroke()}
    b.strokeStyle='rgba(30,26,22,.9)';b.lineWidth=700;for(const p of groundTracks){if(p.kind==='conn')continue;b.beginPath();for(let k=0;k<p.N;k+=10)k?b.lineTo(p.xs[k],p.ys[k]):b.moveTo(p.xs[k],p.ys[k]);if(!p.open)b.closePath();b.stroke()}
    for(const c of CITIES){const T=c.town;if(!T||!XGM.hors(T.x,T.y))continue;b.fillStyle='rgba(225,218,206,.8)';b.fillRect(T.x-T.w/2,T.y-T.h/2,T.w,T.h)}
    for(const s of STATIONS){if(!XGM.hors(s.x,s.y))continue;b.fillStyle='#fff';b.strokeStyle='rgba(0,0,0,.8)';b.lineWidth=260;b.beginPath();b.arc(s.x,s.y,900,0,7);b.fill();b.stroke()}
    b.restore();
    // le cœur : la mini-carte habituelle, déjà complète
    b.drawImage(mBmp,X(WX0),Y(WY0));b.strokeStyle='rgba(255,255,255,.18)';b.lineWidth=1;b.strokeRect(X(WX0),Y(WY0),mBmp.width,mBmp.height);
    const T=(t,x,y,f,c,w)=>{b.font=f;b.textAlign='center';b.lineWidth=w||3;b.strokeStyle='rgba(0,0,0,.65)';b.strokeText(t,X(x),Y(y));b.fillStyle=c;b.fillText(t,X(x),Y(y))};
    for(const M of XGM.MONTS){const x=X(M.x),y=Y(M.y);b.fillStyle=M.h>2400?'#fff':'#e8dcc8';b.beginPath();b.moveTo(x,y-5);b.lineTo(x+5,y+3);b.lineTo(x-5,y+3);b.fill();T(M.name,M.x,M.y+9200,'600 10px "Barlow Condensed",Arial Narrow,sans-serif','#f2ece0',2.5)}
    for(const t of TOWNS){if(t.type==='city'||!XGM.hors(t.x,t.y))continue;b.fillStyle='#f4efe4';b.beginPath();b.arc(X(t.x),Y(t.y),1.6,0,7);b.fill()}
    for(const I of XGM.ILES)if(!I.g)T(I.n,I.x,I.y-I.r-3500,'600 10px "Barlow Condensed",Arial Narrow,sans-serif','#d8f5ff',2.5);for(const l of XGM.LACS)T(l.n,l.x,l.y+l.ry+7000,'italic 600 9px "Barlow Condensed",Arial Narrow,sans-serif','#cfeaff',2.2);
    for(const c of XGM.C)T(c.name,c.cx,c.cy-10000,'700 15px "Barlow Condensed",Arial Narrow,sans-serif','#ffe9a8');
    for(const[t,x,y,c] of[['PONANTIE',-330000,-60000,'#ffd9b0'],['BORÉALIE',-60000,-190000,'#e2f4ff'],['MÉRIDIA',-60000,200000,'#d2f7dc'],['LÉVANIE',222000,62000,'#ffd2c8']])T(t,x,y,'bold 15px Arial',c)}
  /* fenêtre affichée : le cœur si on y est, sinon une fenêtre de même taille centrée sur le joueur ; ou le monde entier */
  function vise(){const P=ME.PL,suivi=typeof follow!=='undefined'&&follow&&P.mode==='walk'&&!P.ctrl,x=suivi?cs.tx:P.x,y=suivi?cs.ty:P.y,w=mm.width/S0,h=mm.height/S0;if(V.tout){V.k=Math.min(mm.width/W,mm.height/H);V.x=GX0-(mm.width/V.k-W)/2/S0;V.y=GY0-(mm.height/V.k-H)/2/S0;return}V.k=1;
    if(!XGM.hors(x,y)){V.x=WX0;V.y=WY0}else{V.x=clamp(x-w/2,GX0,GX1-w);V.y=clamp(y-h/2,GY0,GY1-h)}}
  function fond(m){vise();const k=V.k;m.setTransform(1,0,0,1,0,0);m.fillStyle='#2f6f98';m.fillRect(0,0,mm.width,mm.height);if(V.tout)m.drawImage(B,(GX0-V.x)*S0*k,(GY0-V.y)*S0*k,W*k,H*k);else m.drawImage(V.x===WX0&&V.y===WY0?mBmp:B,V.x===WX0&&V.y===WY0?0:-(V.x-GX0)*S0,V.x===WX0&&V.y===WY0?0:-(V.y-GY0)*S0);m.setTransform(S0*k,0,0,S0*k,-V.x*S0*k,-V.y*S0*k)}
  const px=(x,y)=>[(x-V.x)*S0*V.k,(y-V.y)*S0*V.k];
  let wait=0;XT.frame.push(dt=>{if(st.fini)return;/* première ébauche tout de suite, puis de plus en plus fin */if(st.pas>0&&(wait+=dt)<4)return;peint(st.pas?XED.detail?2.6:1.7:5)});
  XT.ready.push(()=>{compose();const box=document.getElementById('mini');if(box&&!box.querySelector('[data-tout]')){const q=document.createElement('button');q.className='btn ghost';q.dataset.tout=1;q.textContent='🌍';q.title='Le monde entier';q.style.cssText='position:absolute;left:44px;top:8px;padding:2px 8px;font-size:15px;line-height:1.2;z-index:2';q.onclick=e=>{e.stopPropagation();V.tout=!V.tout;q.textContent=V.tout?'🏠':'🌍';q.title=V.tout?'Ma région':'Le monde entier'};box.appendChild(q)}});
  const R={on:true,V,st,B,C,fond,px,compose,peint,S0,W,H};window.__MM=R;return R})();
/* Réglages : monde entier ou pays seul (pour les appareils qui manquent de mémoire) ; la partie est gardée */
XT.ready.push(()=>{const m=document.getElementById('more');if(!m||m.querySelector('[data-monde]')||typeof XGM==='undefined')return;const b=document.createElement('button');b.className='btn';b.dataset.monde=1;b.textContent=XGM.ON?'🗺 Carte : monde entier':'🗺 Carte : pays seul';b.title='Monde entier : 100 000 km², neuf pays. Pays seul : plus léger pour les petits appareils.';m.appendChild(b);
  b.onclick=()=>{const D=ME._d,g=XGM.ON;D.openDlg(g?'🗺 Garder seulement ton pays ?':'🗺 Ouvrir le monde entier ?',g?'Plus léger pour un petit appareil':'100 000 km², neuf pays',g?'<p>Le jeu redémarre avec ton pays seulement (25 000 km²). Tu peux revenir au monde entier quand tu veux. Ta partie est gardée.</p>':'<p>Le jeu redémarre avec les neuf pays, leurs mers et leurs îles. Ta partie est gardée.</p>',[{t:g?'✅ Oui, pays seul':'✅ Oui, monde entier',fn:()=>{try{D.curSave();localStorage.setItem('tgvm_petit',g?'1':'0')}catch(e){}location.reload()}}])}});
