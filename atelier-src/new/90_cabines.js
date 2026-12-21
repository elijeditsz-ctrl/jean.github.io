/* =====================================================================
   CABINES 3.3 — sièges et intérieurs des trains, métros, bus et avions de ligne
   Sièges rembourrés d'un seul tenant (coussin, dossier incliné, appuie-tête, accoudoirs,
   piétement), tissu tissé avec coutures, couleurs par classe. Avion : vrais hublots ovales,
   coffres à bagages fermés, écrans dans les dossiers, classe Affaires à l'avant (2-2, cuir).
   Métro : barres de maintien, poignées suspendues, plan de ligne au-dessus des fenêtres.
   Chromebook, Mobile et Gratuite : mêmes formes, moins de segments.
   ===================================================================== */
const XSEAT=(()=>{
  const HI=typeof XED!=='undefined'&&XED.detail,SEG=HI?4:2,TX=HI?512:256;
  /* boîte aux arêtes arrondies (aucune arête vive, aucune jonction visible) */
  function rbox(w,h,d,r,seg){seg=seg||SEG;r=Math.min(r,w/2-.001,h/2-.001,d/2-.001);const g=new THREE.BoxGeometry(w,h,d,seg*2,seg*2,seg*2),P=g.attributes.position,N=g.attributes.normal,v=new THREE.Vector3(),c=new THREE.Vector3();
    const ix=w/2-r,iy=h/2-r,iz=d/2-r;
    for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);c.set(Math.max(-ix,Math.min(ix,v.x)),Math.max(-iy,Math.min(iy,v.y)),Math.max(-iz,Math.min(iz,v.z)));
      const n=v.clone().sub(c);if(n.lengthSq()<1e-9)n.copy(N.array.length?new THREE.Vector3(N.getX(i),N.getY(i),N.getZ(i)):new THREE.Vector3(0,1,0));n.normalize();P.setXYZ(i,c.x+n.x*r,c.y+n.y*r,c.z+n.z*r);N.setXYZ(i,n.x,n.y,n.z)}
    return g}
  const at=(g,x,y,z,rz,ry)=>{if(rz)g.rotateZ(rz);if(ry)g.rotateY(ry);g.translate(x,y,z);return g};
  /* tissu : trame tissée, chiné, coutures de rembourrage */
  const fabric=ctex(TX,TX,(g,w,h)=>{g.fillStyle='#d8d8d8';g.fillRect(0,0,w,h);const s=w/128;
    for(let y=0;y<h;y+=2*s)for(let x=0;x<w;x+=2*s){const k=((x/s+y/s)/2)%2;g.fillStyle=k?'rgba(255,255,255,.10)':'rgba(0,0,0,.10)';g.fillRect(x,y,2*s,s)}
    speck(g,w,h,Math.round(w*h/9),.10,s,.55);
    g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=2*s;for(const u of [.33,.66]){g.beginPath();g.moveTo(0,h*u);g.lineTo(w,h*u);g.stroke()}
    g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=s;g.setLineDash([4*s,3*s]);for(const u of [.33,.66])for(const o of [-3,3]){g.beginPath();g.moveTo(0,h*u+o*s);g.lineTo(w,h*u+o*s);g.stroke()}g.setLineDash([])},{rep:true});
  const leather=ctex(TX,TX,(g,w,h)=>{g.fillStyle='#e2e2e2';g.fillRect(0,0,w,h);speck(g,w,h,Math.round(w*h/7),.07,w/256,.5);
    for(let i=0;i<40;i++){const x=Math.random()*w,y=Math.random()*h,r=w*(.04+Math.random()*.1),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.06)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r)}
    g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=w/170;g.setLineDash([w/40,w/70]);for(const u of [.2,.8]){g.beginPath();g.moveTo(w*u,0);g.lineTo(w*u,h);g.stroke()}g.setLineDash([])},{rep:true});
  fabric.repeat.set(1.6,1.6);
  const MC={};function mat(k,col,o){const key=k+col;if(MC[key])return MC[key];const m=std(col,Object.assign({roughness:.9},o||{}));m.emissive=SC(col);m.emissiveIntensity=k==='scr'?.9:.08;return MC[key]=m}
  /* un siège, tourné vers +x (dossier vers −x), posé sur le plancher fy */
  function seat(L,s,c,kind){const {x,z,w,bh,biz}=s,fy=c.fy,bus=c.lay==='b';
    const cw=w*.94,cx=x+.02;
    L.fab.push(at(rbox(1.02,.34,cw,.13),cx,fy+.86,z));                                   // coussin
    L.fab.push(at(rbox(.28,bh,cw,.12),x-.6,fy+1.0+bh/2,z,.12));                         // dossier incliné
    if(!bus)L.head.push(at(rbox(.24,.4,cw*(biz?.78:.6),.1),x-.7-bh*.06,fy+1.0+bh+.08,z,.12)); // appuie-tête
    if(!bus)for(const k of [-1,1]){L.arm.push(at(rbox(.9,.14,.16,.06),x-.06,fy+1.36,z+k*(cw/2+.06)));L.met.push(at(rbox(.12,.5,.1,.04),x+.28,fy+1.08,z+k*(cw/2+.06)))}
    // piétement : deux pieds et une traverse
    for(const k of [-1,1])L.met.push(at(rbox(.1,.68,.1,.04),x+(biz?0:.05),fy+.36,z+k*cw*.36));
    L.met.push(at(rbox(.9,.08,.08,.03),x,fy+.68,z));
    if(kind==='plane'&&!biz){L.scr.push(at(new THREE.BoxGeometry(.03,.34,.46),x-.78-bh*.06,fy+2.15,z));L.met.push(at(rbox(.06,.5,.6,.025),x-.765-bh*.06,fy+2.15,z))} // écran du dossier
    if(biz){L.met.push(at(rbox(.9,.5,.22,.06),x-.05,fy+1.1,z+(z>0?-1:1)*(cw/2+.2)))}} // console entre deux sièges
  function build(G,S,c,kind){try{const L={fab:[],bizF:[],head:[],arm:[],met:[],scr:[]};
      for(const s of S){if(s.biz){const T={fab:L.bizF,head:L.bizF,arm:L.bizF,met:L.met,scr:L.scr};seat(T,s,c,kind)}else seat(L,s,c,kind)}
      const add=(list,m)=>{if(!list.length)return;const me=new THREE.Mesh(mergeGeos(list),m);me.castShadow=false;me.receiveShadow=true;G.add(me)};
      const fm=mat('f',c.seat,{map:fabric});add(L.fab,fm);
      add(L.head,mat('h',c.head,{map:fabric}));add(L.arm,mat('a','#3a3d44',{roughness:.55}));
      add(L.met,mat('m','#9aa1aa',{roughness:.35,metalness:.6}));
      add(L.bizF,mat('b','#4a2f26',{map:leather,roughness:.55}));
      if(L.scr.length){const m=new THREE.MeshBasicMaterial({color:SC('#1b3a5c'),toneMapped:false});G.add(new THREE.Mesh(mergeGeos(L.scr),m))}
    }catch(e){if(typeof XERR==='function')XERR('sièges',e)}}
  /* avion : paroi intérieure à hublots ovales (trous dans la texture) */
  function planeWalls(G,c){const {L,hw,wy0,wy1}=c,p=2.05,y0=wy0-.75,y1=wy1+.75,H=y1-y0,n=Math.ceil(L/p);
    const t=ctex(128,Math.round(128*H/p),(g,w,h)=>{g.fillStyle=c.wall;g.fillRect(0,0,w,h);speck(g,w,h,600,.04,1.5,.5);
      const cx=w*(1.025/p),cy=h*(1-((wy0+wy1)/2-y0)/H),rw=w*(.3/p),rh=h*(.48/H);
      g.fillStyle='#b9bcc0';g.beginPath();g.ellipse(cx,cy,rw*1.35,rh*1.22,0,0,7);g.fill();
      g.fillStyle='#d7d9dc';g.beginPath();g.ellipse(cx,cy,rw*1.18,rh*1.1,0,0,7);g.fill();
      g.globalCompositeOperation='destination-out';g.beginPath();g.ellipse(cx,cy,rw,rh,0,0,7);g.fill();g.globalCompositeOperation='source-over';
      g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,0,2,h)},{rep:true});
    t.wrapT=THREE.ClampToEdgeWrapping;t.repeat.set(n,1);t.offset.x=0;
    const m=std(null,{map:t,alphaTest:.5,side:THREE.DoubleSide,roughness:.8,transparent:false});m.emissive=SC(c.wall);m.emissiveIntensity=.12;m.emissiveMap=t;
    for(const s of [-1,1]){const pl=new THREE.Mesh(new THREE.PlaneGeometry(n*p,H),m);pl.position.set(-L/2+n*p/2,y0+H/2,s*(hw-.1));pl.rotation.y=s<0?0:Math.PI;
      G.add(pl)}
    // coffres à bagages fermés et liseuses
    const bins=[],lit=[];for(const s of [-1,1]){bins.push(at(rbox(L-3,.78,1.2,.16),0,c.cy-.55,s*(hw-.72)));
      for(let x=-L/2+3;x<L/2-2;x+=2.05)lit.push(at(new THREE.CircleGeometry(.07,10).rotateX(Math.PI/2),x,c.cy-.95,s*(hw-.9)))}
    const bm=std('#f1efea',{roughness:.45});bm.emissive=SC('#f1efea');bm.emissiveIntensity=.55;G.add(new THREE.Mesh(mergeGeos(bins),bm));
    G.add(new THREE.Mesh(mergeGeos(lit),new THREE.MeshBasicMaterial({color:SC('#fff2cf'),toneMapped:false})))}
  /* métro : barres verticales, mains courantes, poignées, plan de ligne */
  function metroBars(G,c){const {L,hw,fy,cy,wy1}=c,M=[],H=[];
    for(let x=-L/2+2.2;x<L/2-1;x+=4.8)M.push(new THREE.CylinderGeometry(.05,.05,cy-fy,10).translate(x,(fy+cy)/2,0));
    for(const s of [-1,1]){M.push(new THREE.CylinderGeometry(.04,.04,L-2,8).rotateZ(Math.PI/2).translate(0,cy-.55,s*1.15));
      for(let x=-L/2+1.5;x<L/2-1;x+=.95){H.push(new THREE.CylinderGeometry(.012,.012,.32,6).translate(x,cy-.72,s*1.15));H.push(new THREE.TorusGeometry(.1,.025,6,14).translate(x,cy-.95,s*1.15))}}
    const mm=std('#c9ced4',{roughness:.25,metalness:.85});mm.emissive=SC('#9aa1aa');mm.emissiveIntensity=.08;G.add(new THREE.Mesh(mergeGeos(M),mm));
    const hm=std('#f2c230',{roughness:.5});hm.emissive=SC('#f2c230');hm.emissiveIntensity=.15;G.add(new THREE.Mesh(mergeGeos(H),hm));
    const t=ctex(1024,64,(g,w,h)=>{g.fillStyle='#f4f2ee';g.fillRect(0,0,w,h);g.fillStyle='#2c6fd6';g.fillRect(20,28,w-40,8);
      for(let i=0;i<12;i++){const x=40+i*(w-80)/11;g.fillStyle='#ffffff';g.beginPath();g.arc(x,32,9,0,7);g.fill();g.strokeStyle='#2c6fd6';g.lineWidth=4;g.stroke();g.fillStyle='#555';g.fillRect(x-14,46,28,4)}});
    const pm=new THREE.MeshBasicMaterial({map:t});for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(L*.55,.32),pm);p.position.set(0,wy1+.95,s*(hw-.2));p.rotation.y=s<0?0:Math.PI;G.add(p)}}
  function extra(G,c,kind){try{if(kind==='plane')planeWalls(G,c);if(kind==='metro')metroBars(G,c)}catch(e){if(typeof XERR==='function')XERR('cabine',e)}}
  return{on:true,build,extra,rbox}})();
