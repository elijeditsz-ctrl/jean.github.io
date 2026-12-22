PATCHES=[
# U. jet du joueur : il s'incline du bon côté (aile intérieure vers le bas), comme les avions de ligne
("JET.bank+=(clamp(-dh/Math.max(dt,1e-3)*.9,-.55,.55)-JET.bank)","JET.bank+=(clamp(dh/Math.max(dt,1e-3)*.9,-.55,.55)-JET.bank)"),
# U. vol de ligne : léger roulis et petites turbulences en croisière (l'horizon bouge un peu, comme en vrai)
("F.g.rotation.set(0,-F.hd,u<.2?.1*(1-u/.2)+.02:u>.8?-.05:0);","F.g.rotation.set((u>.12&&u<.88?1:0)*(Math.sin(F.t*.45)*.035+Math.sin(F.t*1.7)*.006+Math.sin(F.t*5.3)*.002),-F.hd,(u<.2?.1*(1-u/.2)+.02:u>.8?-.05:0)+(u>.12&&u<.88?Math.sin(F.t*2.3)*.004:0));"),
# V. sièges rembourrés et classe Affaires (avion)
("for(let x=-L/2+2.6;x<=L/2-1.8;x+=c.pitch)for(const z of seatZ){rows.push([x,z]);const w=c.lay==='b'?.9:c.lay==='a'?.8:1.0;\n      const bh=c.lay==='b'?1.3:1.75;",
 "const SEATS=[];for(let x=-L/2+2.6;x<=L/2-1.8;x+=c.pitch){const biz=kind==='plane'&&x>L/2-10.5,ZS=biz?[hw-.95,hw-2.15,-(hw-.95),-(hw-2.15)]:seatZ;for(const z of ZS){rows.push([x,z]);const w=biz?1.05:c.lay==='b'?.9:c.lay==='a'?.8:1.0;\n      const bh=c.lay==='b'?1.3:biz?2.0:1.75;if(typeof XSEAT!=='undefined'&&XSEAT.on){SEATS.push({x,z,w,bh,biz});if(c.lay==='p'&&Math.round((x+L/2)/c.pitch)%3===0)bx(.9,.08,w*.9,x+1.35,fy+1.9,z,'#3a3f46|metal');continue}"),
("if(c.lay==='p'&&Math.round((x+L/2)/c.pitch)%3===0)bx(.9,.08,w*.9,x+1.35,fy+1.9,z,'#3a3f46|metal')}\n    ",
 "if(c.lay==='p'&&Math.round((x+L/2)/c.pitch)%3===0)bx(.9,.08,w*.9,x+1.35,fy+1.9,z,'#3a3f46|metal')}}\n    "),
("G.add(new THREE.Mesh(mergeGeos(P[k]),m))}\n    // écran d'information",
 "G.add(new THREE.Mesh(mergeGeos(P[k]),m))}\n    if(SEATS.length)XSEAT.build(G,SEATS,c,kind);if(typeof XSEAT!=='undefined')XSEAT.extra(G,c,kind);\n    // écran d'information"),
# métro : le nom de la station sur le quai se lisait à l'envers
("qt.wrapS=THREE.RepeatWrapping;qt.repeat.set(3,1);","qt.wrapS=THREE.RepeatWrapping;qt.repeat.set(-3,1);"),
# T. troncs détaillés : écorce dessinée, pied évasé avec contreforts, section irrégulière (éditions fortes)
("const TRK=inst(new THREE.CylinderGeometry(.55,1.05,1,7).translate(0,.5,0),std('#4e3b2b',{roughness:.95}),TMAX.trunk,true);",
 "const TRK=inst(XED.detail?(()=>{const g=new THREE.CylinderGeometry(.55,1.05,1,14,8);g.translate(0,.5,0);const P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=Math.atan2(z,x),k=(1+.55*Math.exp(-y*12)*(1+.35*Math.max(0,Math.sin(a*5))))*(1+.05*Math.sin(a*3+y*9));P.setX(i,x*k);P.setZ(i,z*k)}g.computeVertexNormals();return g})():new THREE.CylinderGeometry(.55,1.05,1,7).translate(0,.5,0),XED.detail?std('#6b5440',{roughness:.95,map:(()=>{const t=ctex(256,512,(g,w,h)=>{g.fillStyle='#8a7560';g.fillRect(0,0,w,h);for(let i=0;i<140;i++){const x=Math.random()*w,ww=2+Math.random()*7;g.fillStyle=`rgba(${30+Math.random()*30|0},${22+Math.random()*20|0},${14+Math.random()*14|0},${.35+Math.random()*.4})`;g.beginPath();g.moveTo(x,0);for(let y=0;y<=h;y+=16)g.lineTo(x+Math.sin(y*.05+i)*3,y);g.lineTo(x+ww,h);for(let y=h;y>=0;y-=16)g.lineTo(x+ww+Math.sin(y*.05+i)*3,y);g.fill()}speck(g,w,h,5000,.18,2,.6);for(let i=0;i<25;i++){g.fillStyle='rgba(90,120,60,.25)';g.beginPath();g.ellipse(Math.random()*w,h*(.75+Math.random()*.25),10+Math.random()*20,6+Math.random()*12,0,0,7);g.fill()}},{rep:true});t.repeat.set(2,2.5);return t})(),bumpScale:.04}):std('#4e3b2b',{roughness:.95}),TMAX.trunk,true);"),
# T. articulations invisibles (corps classique) : membres en capsules arrondies qui se recouvrent aux épaules, coudes, genoux et au cou
("function buildHuman(o){const G=new THREE.Group(),","function buildHuman(o){const CAPS=(a,b,h,n)=>{const P=[],K=5;for(let i=0;i<=K;i++){const t=-Math.PI/2+i/K*Math.PI/2;P.push(new THREE.Vector2(Math.max(.001,Math.cos(t)*b),-h/2+Math.sin(t)*b*.9))}for(let i=0;i<=K;i++){const t=i/K*Math.PI/2;P.push(new THREE.Vector2(Math.max(.001,Math.cos(t)*a),h/2+Math.sin(t)*a*.9))}return new THREE.LatheGeometry(P,n)};const G=new THREE.Group(),"),
("new THREE.CylinderGeometry(.25,.2,1.0,18)","CAPS(.25,.2,1.0,18)"),
("new THREE.CylinderGeometry(.19,.15,.92,18)","CAPS(.19,.15,.92,18)"),
("new THREE.CylinderGeometry(.21,.19,.55,18)","CAPS(.21,.19,.55,18)"),
("new THREE.CylinderGeometry(.15,.13,.5,16)","CAPS(.15,.13,.5,16)"),
("new THREE.CylinderGeometry(.13,.11,.62,16)","CAPS(.13,.11,.62,16)"),
("new THREE.CylinderGeometry(.17,.19,.34,18)","CAPS(.17,.19,.34,18)"),
# K. corps féminin (corps classique) : taille fine, poitrine galbée fondue dans le buste, hanches plus larges, épaules plus étroites
("if(o.female)for(const s of [-1,1])add(new THREE.SphereGeometry(.19,16,12),tm,.2,3.08,s*.19);","if(o.female)for(const s of [-1,1]){const b=add(new THREE.SphereGeometry(.2,22,16),tm,.13,3.07,s*.165);b.scale.set(.95,.82,.95)}"),
("add(HUMB.hips(),o.skirt?tm:bm,0,2.0,0);","{const hp=add(HUMB.hips(),o.skirt?tm:bm,0,2.0,0);if(o.female)hp.scale.set(1.06,1.04,1.16)}"),
("P.position.set(0,1.95,s*.23)","P.position.set(0,1.95,s*(o.female?.255:.23))"),
("const tor=add(HUMB.torso(),tm,0,2.86,0);","const tor=add(o.female?new THREE.LatheGeometry([[.45,-.71],[.44,-.6],[.38,-.42],[.33,-.24],[.35,-.04],[.43,.2],[.47,.42],[.47,.55],[.44,.65],[.36,.705],[.22,.73],[.12,.735]].map(([r,y])=>new THREE.Vector2(r,y)),30):HUMB.torso(),tm,0,2.86,0);"),
("add(new THREE.SphereGeometry(.22,18,14),tm2,0,3.42,s*.5)","add(new THREE.SphereGeometry(o.female?.2:.22,18,14),tm2,0,3.42,s*(o.female?.46:.5))"),
("P.position.set(0,3.42,s*.57)","P.position.set(0,3.42,s*(o.female?.52:.57))"),
# X. stabilité : une erreur isolée ne fige plus jamais le jeu, la boucle d'images repart à l'image suivante
("\n  requestAnimationFrame(frame)}","\n  requestAnimationFrame(XFRAME)}\nlet xfErr=0;function XFRAME(now){try{frame(now)}catch(e){xfErr++;if(xfErr<6||xfErr%600===0){try{XERR('boucle',e)}catch(_){}}requestAnimationFrame(XFRAME)}}"),
("\nrequestAnimationFrame(frame);","\nrequestAnimationFrame(XFRAME);"),
# T. passants : bras et jambes en capsules (coudes, genoux et épaules arrondis, plus de trou aux articulations)
("const L1=(r0,r1,l,s)=>new THREE.CylinderGeometry(r0,r1,l,s||7,1,true).translate(0,-l/2,0);",
 "const L1=(r0,r1,l,s)=>{const P=[],K=XED.detail?4:2,N=XED.detail?12:7;for(let i=0;i<=K;i++){const t=-Math.PI/2+i/K*Math.PI/2;P.push(new THREE.Vector2(Math.max(.001,Math.cos(t)*r1),-l+Math.sin(t)*r1))}for(let i=0;i<=K;i++){const t=i/K*Math.PI/2;P.push(new THREE.Vector2(Math.max(.001,Math.cos(t)*r0),Math.sin(t)*r0))}return new THREE.LatheGeometry(P,s||N)};"),
# T. trains de surface : soufflet pleine section entre toutes les voitures (la jonction ne se voit plus)
("else P.push(...gangParts(false))}if(o.ac)","else P.push(bellowsGeo({w:TW,h:TH,y0:TY0,box:0},o.rg||40))}if(o.ac)"),
# L. en ligne : l'édition gratuite peut jouer en ligne (créer à 2, rejoindre) — elle était bloquée par erreur
("enligne:XED.k==='gratuite'?1:0};","enligne:0};"),
]
