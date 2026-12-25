/* =====================================================================
   VILLES AGRANDIES 3.7 — la Métropole couvre 2,5 fois plus de terrain, les autres villes 2 fois plus.
   Une partie commencée avant garde tout : ce qui se trouvait à l'endroit des nouvelles rues est déplacé juste
   à côté (toi, tes voitures, ton campement) ou au bord de la ville (terrains, maisons, usines).
   Fait une seule fois, à la première ouverture (repère « vg » dans la sauvegarde).
   ===================================================================== */
const XVI=(()=>{
  const dans=(x,y,m)=>CITIES.find(c=>Math.abs(x-c.town.x)<c.town.w/2+m&&Math.abs(y-c.town.y)<c.town.h/2+m);
  const mur=(x,y,r)=>COL.each(x,y,r,o=>o.L===0&&o.y1<9e4&&(o.k===1?Math.hypot(x-o.x,y-o.y)<r+o.r:(()=>{const dx=x-o.x,dy=y-o.y,u=dx*o.c+dy*o.s,v=-dx*o.s+dy*o.c;return Math.abs(u)<o.hw+r&&Math.abs(v)<o.hh+r})())?true:undefined);
  const sec=(x,y)=>gH(x,y)>SEA_LEVEL+.4&&!isWater(x,y);
  /* place libre la plus proche : pas dans un mur, pas dans l'eau, pas sur les rails */
  function pres(x,y,r,max){for(let d=0;d<(max||400);d+=6){const n=d?Math.max(8,Math.round(d/3)):1;for(let k=0;k<n;k++){const a=k/n*6.2832+d,px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;if(sec(px,py)&&!HG.near(px,py,r+7)&&!mur(px,py,r))return[px,py]}}return[x,y]}
  /* terrain libre au bord de la ville, du même côté qu'avant */
  function bord(x,y,R){const c=dans(x,y,R*.5);if(!c)return null;const t=c.town,dx=(x-t.x)/(t.w/2),dy=(y-t.y)/(t.h/2);let nx=x,ny=y;if(Math.abs(dx)>Math.abs(dy))nx=t.x+(dx<0?-1:1)*(t.w/2+R+70);else ny=t.y+(dy<0?-1:1)*(t.h/2+R+70);
    for(let d=0;d<2600;d+=30){const n=d?Math.max(8,Math.round(d/18)):1;for(let k=0;k<n;k++){const a=k/n*6.2832+d,px=nx+Math.cos(a)*d,py=ny+Math.sin(a)*d;if(dans(px,py,R)||!sec(px,py)||nearRoad(px,py,R+4)||HG.near(px,py,R+16)||mur(px,py,R))continue;const h=gH(px,py);let plat=true;for(const[u,v]of[[R,0],[-R,0],[0,R],[0,-R]])if(!sec(px+u,py+v)||Math.abs(gH(px+u,py+v)-h)>5){plat=false;break}if(plat)return[px,py]}}return[nx,ny]}
  const fini=o=>o&&isFinite(o.x)&&isFinite(o.y)&&o.x!=null;let n=0;
  function mig(o){if(!XVG||!o||o.vg)return 0;n=0;const X=o.x2||{},va=(q,R)=>{if(!fini(q))return;const p=bord(q.x,q.y,R);if(p){q.x=p[0];q.y=p[1];n++;return p}};
    try{for(const b of o.biz||[])if(b&&!b.virt&&(b.size>=3||b.fac))va(b,46)}catch(e){}
    try{const P=X.monde&&X.monde.parcels||[],H=X.eco2&&X.eco2.houses||[];for(const p of P){const h=H.find(q=>q.id===p.built);if(va(p,34)&&h){h.x=p.x;h.y=p.y;h.__ok=1}}for(const h of H){if(!h.isle&&!h.__ok)va(h,26);delete h.__ok}}catch(e){}
    try{const c=X.camp&&X.camp.c;if(c)va(c,16);const d=X.danger&&X.danger.camp;if(d)va(d,16)}catch(e){}
    try{if(fini(o.pos)&&mur(o.pos.x,o.pos.y,1.4)){const p=pres(o.pos.x,o.pos.y,2);o.pos.x=p[0];o.pos.y=p[1]}}catch(e){}
    try{for(const q of o.cars||[])if(q&&isFinite(q[0])&&mur(q[0],q[1],3)){const p=pres(q[0],q[1],4.5);q[0]=p[0];q[1]=p[1]}for(const q of X.garage&&X.garage.own||[])if(fini(q)&&mur(q.x,q.y,3)){const p=pres(q.x,q.y,4.5);q.x=p[0];q.y=p[1]}}catch(e){}
    return n}
  return{mig,dans,mur,pres,bord}})();
