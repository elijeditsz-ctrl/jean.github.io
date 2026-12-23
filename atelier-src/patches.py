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
# SYMPHOR et maglevs du joueur : la caméra visait 40 unités trop bas (sous le viaduc, écran noir en tunnel)
("return{tx:h.x,ty:h.y,th:(T.lead?MAGY+lift*2:0)+6,yaw:Math.atan2(ah.y-h.y,ah.x-h.x)+Math.PI+.3,pitch:.26,dist:T.lead?240*(1+.35*lift+.3*boostF):210}}",
 "return{tx:h.x,ty:h.y,th:(T.lead||T.mag?MAGY+XEMS(T).l*2:0)+6,yaw:Math.atan2(ah.y-h.y,ah.x-h.x)+Math.PI+.3,pitch:.26,dist:T.lead||T.mag?240*(1+.35*XEMS(T).l+.3*XEMS(T).b):210}}"),
("return{tx:h.x,ty:h.y,th:(t.lead?MAGY+lift*2:0)+6,yaw:","return{tx:h.x,ty:h.y,th:(t.lead||t.mag?MAGY+XEMS(t).l*2:0)+6,yaw:"),
("fr=T.s+Math.max(d,T.lead?75:55);","fr=T.s+Math.max(d,T.lead||T.mag?75:55);"),
("const mag=!!T.lead,base=mag?MAGY+(typeof lift!=='undefined'?lift*2:0):0,c=pointAt(P,sc)","const mag=!!(T.lead||T.mag),base=mag?MAGY+XEMS(T).l*2:0,c=pointAt(P,sc)"),
("const y0=t.lead?MAGY+.6+lift*2.2:t.mag?MAGY+.6:0;","const y0=t.lead||t.mag?MAGY+.6+XEMS(t).l*2.2:0;"),
("if(t.lead&&g.userData.dc)g.userData.dc.position.y=-.55-lift*2.2","if((t.lead||t.mag)&&g.userData.dc)g.userData.dc.position.y=-.55-XEMS(t).l*2.2"),
# boost et lévitation : mêmes effets de caméra et d'écran pour les rames du joueur que pour le train de tête
("camera.fov=46+(T.lead?15*boostF:0);camera.near=.3;","camera.fov=46+(T.lead||T.mag?15*XEMS(T).b:0);camera.near=.3;"),
("const sh=T.lead&&follow&&!SS?boostF*1.2:0;","const sh=(T.lead||T.mag)&&follow&&!SS?XEMS(T).b*1.2:0;"),
("camera.fov=46+(T.lead&&follow&&!SS&&!selPOI?15*boostF:0);","camera.fov=46+((T.lead||T.mag)&&follow&&!SS&&!selPOI?15*XEMS(T).b:0);"),
("if(isLead&&follow&&!SS&&!selPOI&&boostF>.12){ctx.save();ctx.globalAlpha=Math.min(.6,boostF*.65);","if((isLead||T.mag)&&follow&&!SS&&!selPOI&&XEMS(T).b>.12){const boostF=XEMS(T).b;ctx.save();ctx.globalAlpha=Math.min(.6,boostF*.65);"),
("tag(proj(sp.x,T.under?sp.h+10:T.plane?sp.h+14:18,sp.y),T.disp+' · '+(T.dwell>0?'en gare':","tag(proj(sp.x,T.under?sp.h+10:T.plane?sp.h+14:T.mag?MAGY+18+XEMS(T).l*2:18,sp.y),T.disp+' · '+(T.mag&&XEMS(T).b>.3?'⚡ BOOST EM · ':T.mag&&XEMS(T).l>.3?'🧲 LÉVITATION · ':'')+(T.dwell>0?'en gare':"),
# l'intérieur vu par les fenêtres disparaissait dès qu'une rame avait une couleur (copie du matériau sans son programme)
("function interiorize(m,t,dk){","function XMC(m){const c=m.clone();c.onBeforeCompile=m.onBeforeCompile;c.customProgramCacheKey=m.customProgramCacheKey;return c}\nfunction interiorize(m,t,dk){"),
("if(!o.userData.livM){o.userData.livM=o.material;o.material=o.material.clone()}","if(!o.userData.livM){o.userData.livM=o.material;o.material=XMC(o.material)}"),
("if(!o.userData.glowM){o.userData.glowM=o.material;o.material=o.material.clone()}","if(!o.userData.glowM){o.userData.glowM=o.material;o.material=XMC(o.material)}"),
# la SYMPHOR porte son nom et son numéro sur les flancs
("const edOf=r=>r.m==='symphor'?'symphor:'+(r.fin||'noir'):undefined;","const edOf=r=>r.m==='symphor'?'symphor:'+(r.fin||'noir')+':'+(r.no||1):undefined;"),
("g.font=F1;const wT=g.measureText('TGV M ').width/w;g.font=F2;const wM=g.measureText('maglev ').width/w;","const NM1=SYM?'SYMPHOR':'TGV M',NM2=SYM?'n°'+(t.edition.split(':')[2]||1):'maglev';g.font=F1;const wT=g.measureText(NM1+' ').width/w;g.font=F2;const wM=g.measureText(NM2+' ').width/w;"),
("txt(s,'TGV M',uT,.42,F1,SYM?FIN.txt:'#1b1c22');txt(s,'maglev',uM,.42,F2,PINK);","txt(s,NM1,uT,.42,F1,SYM?FIN.txt:'#1b1c22');txt(s,NM2,uM,.42,F2,PINK);"),
("txt(s,'TGV M PREMIUM',.18,.165,","txt(s,SYM?'SYMPHOR · LE TRAIN QUE PERSONNE N’A':'TGV M PREMIUM',.18,.165,"),
("txt(s,SYM?'PREMIUM · SYMPHOR':'PREMIUM · ÉDITION M',","txt(s,SYM?'TGV M · MAGLEV 950 KM/H':'PREMIUM · ÉDITION M',"),
# ---- intérieur SYMPHOR / TGV M (96_symphor.js) branché dans 27_trainwalk.js ----
("{hw:3.75,y0:3.2,y1:8.4,top:12.6,two:true}","{hw:3.75,y0:3.2,y1:8.4,top:XT.lx?XT.lx.TOP:12.6,two:true}"),
("const JAC=[],put=(m,g)=>{(P[m]||(P[m]=[])).push(g)},bx=(w,h,d,x,y,z,m,col,deck)=>{put(m,new THREE.BoxGeometry(w,h,d).translate(x,y,z));",
 "const LX=c.two&&XT.lx?1:0,SL=[];let PH='S';const JAC=[],put=(m,g)=>{if(LX&&PH==='S'){g.dispose();return}(P[m]||(P[m]=[])).push(g)},bx=(w,h,d,x,y,z,m,col,deck)=>{put(m,(LX&&PH!=='S'?XT.lx.box(w,h,d,m):new THREE.BoxGeometry(w,h,d)).translate(x,y,z));"),
("    // sièges selon la classe\n    const SEATM=","    // sièges selon la classe\n    PH='F';const SEATM="),
("row=(x,z,d,o)=>{const fy=decks[d],w=o.w||1,bh=o.bh||1.75;","row=(x,z,d,o)=>{const fy=decks[d],w=o.w||1,bh=o.bh||1.75;if(LX){XT.lx.row(SL,x,z,d,fy,w,k);cols.push({x0:x-.75,x1:x+.6,z0:z-w*.55,z1:z+w*.55,deck:d});seats.push({x,z,d,hd:0,h:1.4});return}"),
("if(k==='business'||k==='premium')bx(.9,.08,w*.9,x+1.35,fy+1.9,z,'#3a3f46|metal');if(k==='premium'&&Math.random()<.5)","if(!LX&&(k==='business'||k==='premium'))bx(.9,.08,w*.9,x+1.35,fy+1.9,z,'#3a3f46|metal');if(!LX&&k==='premium'&&Math.random()<.5)"),
("for(let x=-L/2+2.6;x<=c.stair[0]-2;x+=2.4)for(const sd of [-1,1]){bx(1.9,3.1,1.1,","for(let x=-L/2+2.6;x<=c.stair[0]-2;x+=2.4)for(const sd of LX?[1]:[-1,1]){bx(1.9,3.1,1.1,"),
("      // chambre : grand lit double le long de la paroi","      PH='F';\n      // chambre : grand lit double le long de la paroi"),
("      // boiseries en bas des parois, moulure dorée","      if(LX)PH='S';\n      // boiseries en bas des parois, moulure dorée"),
("const lus=(x,d)=>{put(G0+'|light'","const lus=(x,d)=>{if(LX){SL.push({lus:1,x,y:tops[d]});return}put(G0+'|light'"),
("for(const x of[cX,4,12])if(Math.abs(x)<L/2-3){put(G0+'|light'","for(const x of[cX,4,12])if(Math.abs(x)<L/2-3){if(LX){if(d||x<10)SL.push({lus:1,x,y:tops[d]});continue}put(G0+'|light'"),
("    if((CL.sym||SPN[k]||k==='suite2')&&k!=='suite'&&k!=='cabine'){","    if(LX)PH='S';\n    if((CL.sym||SPN[k]||k==='suite2')&&k!=='suite'&&k!=='cabine'){"),
("    if(SPN[k]){const dS=c.two?1:0,","    PH='F';\n    if(SPN[k]){const dS=c.two?1:0,"),
("    const MG=new THREE.Group();try{if(typeof XPOOL!=='undefined')","    if(LX)XT.lx.dress(G,{t,i,k,c,CL,decks,tops,cols,acts,seats,SL,hum});\n    const MG=new THREE.Group();try{if(typeof XPOOL!=='undefined')"),
("const[col,f]=key.split('|');let m;if(f==='light')m=new THREE.MeshBasicMaterial({color:SC(col),toneMapped:false});else if(f==='ceil')","const[col,f]=key.split('|');let m;if(LX)m=XT.lx.mat(col,f);else if(f==='light')m=new THREE.MeshBasicMaterial({color:SC(col),toneMapped:false});else if(f==='ceil')"),
# voyageurs et personnel chauves (indice négatif)
("hair:['short','afro','bun','braids','locs','wavy'][(h.x*5|0)%6|0]","hair:(h.face==='f'?['bun','braids','wavy','locs']:['short','afro','bun','braids','locs','wavy'])[(Math.abs(Math.sin(h.x*12.9+h.z*78.2)*43758)|0)%(h.face==='f'?4:6)]"),
("top:['#c8102e','#2c6fd6','#3f8f5a','#f2c230','#ffffff','#7a4fd0'][(h.x*3+h.z|0)%6|0]","top:['#c8102e','#2c6fd6','#3f8f5a','#f2c230','#ffffff','#7a4fd0'][(Math.abs(Math.sin(h.x*4.1+h.z*9.7)*9631)|0)%6]"),
("if(S.C.G.parent)S.C.G.parent.remove(S.C.G);S.C.G.traverse(o=>{if(o.geometry)o.geometry.dispose()})","if(S.C.G.parent)S.C.G.parent.remove(S.C.G);S.C.G.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)o.geometry.dispose()})"),
("q.C.G.traverse(o=>{if(o.geometry)o.geometry.dispose()})","q.C.G.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)o.geometry.dispose()})"),
("rideBuild(t.lead||t.mag?'mag':'train',car,t);RIDE.car=car;PL.view='in';yawOff=.35;pitchOff=0;zoomMul=1;","rideBuild(t.lead||t.mag?'mag':'train',car,t);RIDE.car=car;PL.view='in';yawOff=.35;pitchOff=0;zoomMul=1;if(XT.lx&&(t.lead||t.mag))setTimeout(()=>{if(PL.mode==='train'&&PL.trip&&PL.trip.t===t)XT.lx.board(t)},60);"),
("      // pupitre sous le pare-brise, écrans inclinés, manipulateur, siège du conducteur\n","      if(LX)PH='S';// en version SYMPHOR, le poste de pilotage est dans 96_symphor.js\n"),
("      seats.push({x:X(L/2-5.4),z:0,d,hd:fw>0?0:Math.PI,h:1.4,drive:1});","      PH='F';seats.push({x:X(L/2-5.4),z:0,d,hd:fw>0?0:Math.PI,h:1.4,drive:1});"),
]
