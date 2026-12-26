/* =====================================================================
   FILET DE SÉCURITÉ (3.8t) : si une position ou un angle devient invalide pendant une image,
   on reprend la dernière bonne valeur, au lieu de laisser le personnage et la caméra disparaître.
   ===================================================================== */
{let x=null,y=0,h=0;const ok=Number.isFinite;XT.frame.push(()=>{const P=ME.PL;
  if(ok(P.x)&&ok(P.y)){x=P.x;y=P.y}else if(x!=null){P.x=x;P.y=y;P.auto=null;P.vx=P.vy=0}
  if(ok(P.hd))h=P.hd;else P.hd=h;if(P.sv!==P.sv)P.sv=0;if(P.vx!==P.vx||P.vy!==P.vy)P.vx=P.vy=0;
  const M=ME._d.ME3,u=M&&M.userData;if(u&&u.ph!==u.ph)u.ph=0})}
