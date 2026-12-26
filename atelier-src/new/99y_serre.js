/* 3.8r — RANGEMENT : après le chargement, les listes des index de la carte (voies, routes, rivages, immeubles…) sont ramenées
   à leur juste taille. Le moteur JavaScript réserve jusqu'à moitié plus de place que nécessaire pendant qu'on les remplit. */
const XSERRE=(()=>{const st={n:0,ms:0};SHash.prototype.serre=PHash.prototype.serre=function(){for(const r of this.R)if(r)for(const b of r)if(b)for(let k=0;k<1024;k++){const a=b[k];if(a&&a.length){b[k]=a.slice();st.n++}}};
  XT.ready.push(()=>{const L=[COASTH,HG,HM,RIVH,RAVH,HWH,RH,OBH,PILH,MENTH,FIELDH,FIXH,TBLK,SPH,BLD,TUBH];const pas=()=>{const h=L.shift();if(!h)return;const t=performance.now();try{h.serre()}catch(e){XERR('rangement',e)}st.ms+=performance.now()-t;setTimeout(pas,260)};setTimeout(pas,5200)});
  return st})();
