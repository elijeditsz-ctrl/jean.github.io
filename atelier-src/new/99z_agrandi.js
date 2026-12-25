/* 3.7 : première ouverture après l'agrandissement des villes : appartements et tours retrouvés, habitants jamais dans un mur */
XT.ready.push(()=>{if(!XVG)return;let vieux=false;try{const s=JSON.parse(localStorage.getItem('tgvm_save_v1')||'null');vieux=!!s&&s.v===1&&!s.vg}catch(e){}
  try{if(vieux&&XT.reloge){XT.reloge();setTimeout(()=>ME._d.toast('🏙 Les villes ont grandi ! La Métropole est 2,5 fois plus grande. Tes biens t’attendent dans les nouveaux quartiers.'),9000)}}catch(e){XERR('villes agrandies',e)}
  /* un habitant dont la place tombe maintenant dans un immeuble s'installe juste à côté */
  try{for(const n of ME.NPCS||[]){if(n.home&&XVI.mur(n.home[0],n.home[1],1)){const p=XVI.pres(n.home[0],n.home[1],1.8);if(Math.hypot(n.x-n.home[0],n.y-n.home[1])<1){n.x=p[0];n.y=p[1]}n.home[0]=p[0];n.home[1]=p[1]}if(!n.follow&&XVI.mur(n.x,n.y,.7)){const p=XVI.pres(n.x,n.y,1.8);n.x=p[0];n.y=p[1]}}}catch(e){XERR('habitants',e)}});
