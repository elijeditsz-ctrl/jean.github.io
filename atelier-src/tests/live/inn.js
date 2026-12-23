/* INN(genre, n, étage, [u,v,h], [u2,v2,h2], {t}) : intérieur d'un lieu, caméra dans son repère */
window.INN=(k,n,lev,A,B,o)=>{o=o||{};renderer.clippingPlanes=[];const S=INTX.S;let p=typeof k==='object'?k:INTX.byKind(k)[n||0];if(!p)return'aucun '+k+' '+[...new Set(INTX.PLACES.map(q=>q.kind))].join();if(!(S.cur===p&&S.lev===(lev||0))||o.re){INTX.buildInterior(p,lev||0,true);S.cur=p;S.lev=lev||0;S.roof=false}
  const P=ME.PL,w=INTX.toW(p,A[0],A[1]),l=INTX.toW(p,B[0],B[1]),y=p.y0+S.B.R.y;P.mode='pubIn';P.x=w[0];P.y=w[1];P.h=null;P.sitI=null;ME._d.ME3.visible=!!o.me;selectTrain(P.idx);DAY.speed=0;DAY.t=o.t==null?14:o.t;window.__camAll=1;window.__fov=o.fov||68;window.__cs=20;window.__camOv=[w[0],y+A[2],w[1],l[0],y+B[2],l[1]];camera.position.set(w[0],y+A[2],w[1]);camInit=false;
  return JSON.stringify({k:p.kind,n:p.name,W:p.W|0,D:p.D|0,fl:p.floors,lux:p.lux,R:[S.B.R.u0,S.B.R.u1,S.B.R.v1,S.B.R.H].map(q=>+q.toFixed(1)),un:S.B.units&&S.B.units.map(u=>[u.type,u.k,u.x0|0,u.x1|0,u.z1|0])})};
JSON.stringify(INTX.PLACES.reduce((a,p)=>{a[p.kind]=(a[p.kind]||0)+1;return a},{}))

/* IM(largeur mini, rang) : crée un immeuble visitable d'au moins cette largeur */
window.IM=(w,r)=>{const L=BUILDINGS.filter(b=>b.city===1&&!b.village&&!b.tower&&b.door&&(b.front==='N'||b.front==='S'?b.w:b.h)>=w&&(b.front==='N'||b.front==='S'?b.h:b.w)>=17&&b.fl>=4);for(let i=(r||0)*7;i<L.length;i++){const p=INTX.PLACES.find(q=>q.b===L[i])||INTX.mkPlace(L[i]);if(p&&p.kind==='immeuble'&&p.W>=w-1)return p}return null};1

/* DHV(p,lev) : vue de maison de poupée, plafond enlevé */
window.DHV=(p,lev,o)=>{o=o||{};const r=INN(p,0,lev,[0,2,4],[0,8,0],{re:1});const S=INTX.S,B=S.B;for(const m of S.G.children){if(!m.geometry)continue;m.geometry.computeBoundingBox();const b=m.geometry.boundingBox;if(m.material.type==='MeshBasicMaterial'&&b.min.y>B.R.y+B.R.H-.4)m.visible=false}
  const mv=(B.R.v1)/2,w=INTX.toW(S.cur,o.u||0,mv+(o.dv==null?-13:o.dv)),l=INTX.toW(S.cur,o.u||0,mv),y=S.cur.y0+B.R.y;renderer.clippingPlanes=[new THREE.Plane(new THREE.Vector3(0,-1,0),y+B.R.H-.5)];window.__fov=o.fov||52;window.__camOv=[w[0],y+(o.h||27),w[1],l[0],y,l[1]];camera.position.set(w[0],y+27,w[1]);return r};1
