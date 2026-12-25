/* =====================================================================
   FEUILLAGE (3.7a) : les feuilles placées entre la caméra et toi s'effacent ; tu te vois toujours,
   même sous les grands arbres des rues. (La matière des feuilles lit LEAFU.uNe : distance d'effacement.)
   ===================================================================== */
{const V=new THREE.Vector3();XT.frame.push(()=>{const P=ME.PL,m=P.mode;let v=0;
  if(P.ctrl&&!P.fp&&!window.__camFn&&(m==='walk'||(m==='car'||m==='moto'||m==='bike')&&!P.carIn)){v=camera.position.distanceTo(V.set(P.x,(P.h!=null?P.h:gH(P.x,P.y))+2.4,P.y))*1.22;if(!(v>4&&v<60))v=0}
  LEAFU.uNe.value=v})}
