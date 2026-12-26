/* =====================================================================
   TROTTOIRS 3.8r — les passants regardent où ils marchent : bancs, jardinières, abribus, arbres, terrasses…
   window.__evite(w, longueur, nx, ny) rend le décalage de côté à prendre pour contourner ce qui vient.
   Le trottoir va de 6,5 (bordure) à 12,5 (façade) de l'axe de la rue. Calculé près de la caméra seulement.
   ===================================================================== */
(()=>{const FA=80,B0=new Float64Array(FA);
  /* objets d'un trottoir : [distance le long, distance à l'axe, demi-longueur, demi-profondeur], une seule fois par trottoir */
  function obst(K,ci){if(K.ev!==undefined)return K.ev;const a=K.a,b=K.b;if(a.mo||b.mo||a.k==null||b.k==null)return K.ev=null;const H=a.j===b.j&&a.k!==b.k,V=a.k===b.k&&a.j!==b.j;if(!H&&!V)return K.ev=null;
    const c=CITIES[ci],G=c&&c.grid;if(!G||!c.__bl)return null;const p=(H?a.k<b.k:a.j<b.j)?a:b,k=H?p.k:p.k+(p.sx>0?0:-1),j=H?p.j+(p.sy>0?0:-1):p.j,si=H?(p.sy>0?0:1):(p.sx>0?2:3),B=c.__bl.get(k*1000+j);if(!B||B.type==='vide')return K.ev=null;
    const P=XRUE.plan(ci,B),oc=P.oc&&P.oc[si];if(!oc)return K.ev=null;const s0=H?G.VX[k]:G.HY[j];
    return K.ev={p,nx:H?0:(p.sx>0?1:-1),ny:H?(p.sy>0?1:-1):0,L:oc.map(e=>[e[0]-s0,e[1],e[2],e[4]==='shelter'?1.35:e[4]==='fixe'?Math.min(.55,e[3]):e[3]])}}
  window.__evite=(w,len,nx,ny)=>{const ex=w.x-camera.position.x,ey=w.y-camera.position.z;if(ex*ex+ey*ey>19600||w.L.kind!=='walk'||camera.position.y>260)return 0;const O=obst(w.L,w.city);if(!O)return 0;
    const dir=w.a===O.p?1:-1,t=SWOFF+(dir>0?w.f:1-w.f)*len,s=nx*O.nx+ny*O.ny>0?1:-1,cur=SWOFF+s*w.off;let n=0;
    for(const e of O.L){const d=(e[0]-t)*dir;if(d<e[2]+3.4&&d>-e[2]-.9&&n<FA-1){B0[n++]=e[1]-e[3]-.5;B0[n++]=e[1]+e[3]+.5}}if(!n)return 0;
    let best=0,bd=99;const essai=q=>{if(q<7||q>12)return;const d=Math.abs(q-cur);if(d>=bd)return;for(let i=0;i<n;i+=2)if(q>B0[i]&&q<B0[i+1])return;bd=d;best=q};essai(cur);for(let i=0;i<n;i++)essai(B0[i]+(i&1?.02:-.02));return bd>50?0:s*(best-cur)}})();
