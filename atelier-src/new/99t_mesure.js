/* =====================================================================
   VITESSE 3.4 — le jeu note tout seul son temps de démarrage et sa fluidité, endroit par endroit, pendant que tu joues.
   Réglages › 📏 Vitesse du jeu (ou le téléphone) : le résultat en clair, un bouton pour le copier, un autre pour rendre le jeu plus fluide.
   Rien n'est envoyé : tout reste sur l'appareil.
   ===================================================================== */
const XVIT=(()=>{const D=ME._d,PL=ME.PL,K='tgvm_vitesse_'+XED.k,LS='tgvm_regl_'+XED.k,VER='3.4';let R={};try{R=JSON.parse(localStorage.getItem(K))||{}}catch(e){}
  if(R.v!==VER||!R.z)R={v:VER,d:[],z:{}};
  const LIEU={ville:'🏙 En ville',camp:'🌳 À la campagne',dedans:'🏠 À l’intérieur',train:'🚄 En train ou en métro',route:'🚗 En voiture ou en bus',air:'✈️ En avion',mer:'⛵ En mer'};
  const M={car:'route',bus:'route',train:'train',metro:'train',vapeur:'train',waitTrain:'train',plane:'air',jet:'air',pilot:'air',yacht:'mer',dive:'mer',croisiere:'mer',inside:'dedans',pubIn:'dedans',bizIn:'dedans',grotte:'dedans',roof:'ville'};
  const ou=()=>{const m=M[PL.mode];if(m)return m;for(const c of CITIES){const t=c.town;if(Math.abs(PL.x-t.x)<t.w/2+120&&Math.abs(PL.y-t.y)<t.h/2+120)return'ville'}return'camp'};
  let der=0,deb=0,n=0,t=0,acc=0,sv=0;const garder=()=>{try{localStorage.setItem(K,JSON.stringify(R))}catch(e){}};
  /* z[lieu] = [secondes, images, à-coups] ; on oublie doucement les vieilles mesures */
  XT.frame.push(()=>{const now=performance.now(),d=now-der;der=now;if(!deb)deb=now;if(d>1500||d<=0||now-deb<12000||document.hidden)return;n++;t+=d;if(d>120)acc++;if(t<2000)return;const k=ou(),z=R.z[k]||(R.z[k]=[0,0,0]);z[0]+=t/1000;z[1]+=n;z[2]+=acc;if(z[0]>900)for(let i=0;i<3;i++)z[i]*=.7;sv+=t;n=t=acc=0;if(sv>20000){sv=0;garder()}});
  XT.ready.push(()=>{R.d=(R.d||[]).concat(Math.round(performance.now()/1000)).slice(-5);garder()});
  const puce=()=>{try{const g=renderer.getContext(),e=g.getExtension('WEBGL_debug_renderer_info');return String(g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)).replace(/^ANGLE \(/,'').replace(/ Direct3D.*| \(0x.*|, OpenGL.*/,'').slice(0,70)}catch(e){return'?'}};
  const mots=f=>f>=50?['Très fluide','#7ee08f']:f>=32?['Fluide','#7ee08f']:f>=22?['Correct','#f2b33d']:['Ça rame','#ff7a6b'];
  function bilan(){const L=Object.keys(LIEU).filter(k=>R.z[k]&&R.z[k][0]>=6).map(k=>{const z=R.z[k];return{k,f:z[1]/z[0],a:z[2]/z[0]*60}});let s=0,f=0;for(const k in R.z){s+=R.z[k][0];f+=R.z[k][1]}const d=R.d||[];return{L,moy:s>5?f/s:0,s,dem:d.length?Math.round(d.reduce((a,b)=>a+b,0)/d.length):0}}
  const qual=()=>{try{return Q_LABEL[QUALITY]+', image à '+Math.round(RSCALE*100)+' %'}catch(e){return'?'}};
  function texte(){const b=bilan();return'TGV M 3.4 · '+XED.n+' · démarrage '+b.dem+' s · '+b.L.map(o=>LIEU[o.k].slice(3)+' : '+Math.round(o.f)+' images/s, '+o.a.toFixed(1)+' à-coup(s)/min').join(' · ')+' · qualité '+qual()+' · écran '+innerWidth+'×'+innerHeight+' · '+puce()}
  function alleger(){let r={};try{r=JSON.parse(localStorage.getItem(LS)||'{}')||{}}catch(e){}for(const k of['far','dens','people','traf','life'])r[k]=Math.max(.4,Math.round((r[k]||1)*8)/10);try{localStorage.setItem(LS,JSON.stringify(r));R.z={};garder();ME.saveGame&&ME.saveGame()}catch(e){}D.toast('🪶 Le jeu redémarre, plus léger. Ta partie est gardée.');setTimeout(()=>location.reload(),900)}
  function ecran(){const b=bilan(),q=mots(b.moy);
    D.openDlg('📏 Vitesse du jeu',XED.ic+' '+XED.n,(b.moy?`<p style="font-size:22px;margin:2px 0 8px"><b style="color:${q[1]}">${q[0]}</b> · ${Math.round(b.moy)} images par seconde</p>`:'<p style="font-size:18px">Joue une minute, puis reviens ici : le jeu se mesure tout seul.</p>')+`<div class="row2"><span>⏱ Démarrage du jeu</span><b>${b.dem?b.dem+' s':'—'}</b></div>`+b.L.map(o=>`<div class="row2"><span>${LIEU[o.k]}</span><b style="color:${mots(o.f)[1]}">${Math.round(o.f)} images/s${o.a>=.5?' · '+Math.round(o.a)+' à-coup'+(o.a>=1.5?'s':'')+' par minute':''}</b></div>`).join('')+`<div class="row2"><span>🖼 Qualité en ce moment</span><b>${qual()}</b></div><p style="color:var(--muted);margin-top:8px">Au-dessus de 30 images par seconde, le jeu est fluide.</p>`,
      [{t:'📋 Copier le résultat',keep:true,pri:true,fn:()=>{const x=texte(),ok=()=>D.toast('📋 Copié : tu peux le coller dans un message');try{navigator.clipboard.writeText(x).then(ok,()=>prompt('Copie ce texte :',x))}catch(e){prompt('Copie ce texte :',x)}return false}},{t:'🪶 Rendre le jeu plus fluide',fn:alleger},{t:'🎛 Régler moi-même',keep:true,fn:()=>{if(typeof XEDI!=='undefined')XEDI.regler();return false}}])}
  XT.phoneExtra=(XT.phoneExtra||[]).concat([['📏','Vitesse','vitesse']]);XT.phoneApps=XT.phoneApps||{};XT.phoneApps.vitesse=ecran;
  XT.ready.push(()=>{const m=document.getElementById('more');if(m&&!m.querySelector('[data-vit]')){const b=document.createElement('button');b.className='btn';b.dataset.vit=1;b.textContent='📏 Vitesse du jeu';b.onclick=ecran;m.appendChild(b)}});
  return{bilan,texte,ecran,R}})();
/* mise en page : lignes « nom — valeur » des fenêtres, et rien par-dessus le tableau de bord */
(()=>{const s=document.createElement('style');s.textContent='#dlg .row2{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:3px 0}#dlg .row2>:last-child{flex:none;text-align:right}#dlg .row2>:first-child{min-width:0}body:has(#dash.on) #tgvmHome,body:has(#dash.on) #licBadge{display:none!important}';document.head.appendChild(s)})();
