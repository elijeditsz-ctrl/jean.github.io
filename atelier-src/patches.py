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
("txt(s,'TGV M',uT,.42,F1,SYM?FIN.txt:'#1b1c22');txt(s,'maglev',uM,.42,F2,PINK);","txt(s,NM1,uT,.445,F1,SYM?FIN.txt:'#1b1c22');txt(s,NM2,uM,.445,F2,PINK);"),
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
("      // boiseries en bas des parois, moulure dorée","      if(LX)PH='S';\n      // boiseries en bas des parois, moulure dorée"),
("const lus=(x,d)=>{put(G0+'|light'","const lus=(x,d)=>{if(LX){SL.push({lus:1,x,y:tops[d]});return}put(G0+'|light'"),
("for(const x of[cX,4,12])if(Math.abs(x)<L/2-3){put(G0+'|light'","for(const x of[cX,4,12])if(Math.abs(x)<L/2-3){if(LX){if(d||x<10)SL.push({lus:1,x,y:tops[d]});continue}put(G0+'|light'"),
("    if((CL.sym||SPN[k]||k==='suite2')&&k!=='suite'&&k!=='cabine'){","    if(LX)PH='S';\n    if((CL.sym||SPN[k]||k==='suite2')&&k!=='suite'&&k!=='cabine'){"),
("    if(SPN[k]){const dS=c.two?1:0,","    PH=LX&&k!=='enfants'&&k!=='velos'?'S':'F';\n    if(SPN[k]){const dS=c.two?1:0,"),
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
("    else if(k==='bar'){const d=decks.length-1","    else if(k==='bar'){if(LX)PH='S';const d=decks.length-1"),
("    /* ---------- SUITE PRIVÉE · voiture « réception » : rien que pour toi ---------- */","    if(LX&&k==='suite2')PH='S';\n    /* ---------- SUITE PRIVÉE · voiture « réception » : rien que pour toi ---------- */"),
("    // toilettes (au bout opposé à l'escalier, salle basse)","    PH='F';\n    // toilettes (au bout opposé à l'escalier, salle basse)"),
("scr.position.set(cX,fS+2.4,hw-.15)","scr.position.set(cX,fS+2.4,hw-.15-(LX?.42:0))"),
("scr.position.set(cX,fU+2.55,hw-.16)","scr.position.set(cX,fU+2.55,hw-.16-(LX?.78:0))"),
("scr.position.set(0,fS+2.5,hw-.16)","scr.position.set(0,fS+2.5,hw-.16-(LX?.62:0))"),
# caméra derrière le joueur : ne sort plus de la coque galbée
("const top=S.deck===1||!c.two?(c.two?c.top:c.top):c.y1-.35;ey=clamp(S.ly+4.6+po*2,S.ly+1.6,top-.3);","const top=S.deck===1||!c.two?(c.two?c.top:c.top):c.y1-.35;ey=clamp(S.ly+4.6+po*2,S.ly+1.6,top-.3);if(XT.lx&&c.two){ez=clamp(ez,-2.45,2.45);ey=Math.min(ey,S.deck===1?12.3:7.25)}"),
# l'ancienne lueur du boost teintait aussi tout l'intérieur ; les couleurs de la rame ne doivent pas toucher la cabine
("function glow(t,st){for(const g of t.g3||[])","function glow(t,st){if(typeof XEM!=='undefined')return;for(const g of t.g3||[])"),
("function livery(t,col){try{t.__col=col||'#ffffff';const c=SC(t.__col);for(const g of t.g3||[])g.traverse(o=>{if(!o.isMesh||","const inTW=o=>{for(let p=o;p;p=p.parent)if(p.userData&&p.userData.twInt)return true;return false};\n  function livery(t,col){try{t.__col=col||'#ffffff';const c=SC(t.__col);for(const g of t.g3||[])g.traverse(o=>{if(!o.isMesh||inTW(o)||"),
("for(const g of t.g3||[])g.traverse(o=>{if(!o.isMesh||!o.material)return;if(o.material.map&&o.userData.livM)","for(const g of t.g3||[])g.traverse(o=>{if(!o.isMesh||!o.material||o.userData.noLiv)return;for(let p=o;p;p=p.parent)if(p.userData&&p.userData.twInt)return;if(o.material.map&&o.userData.livM)"),
# ---- extérieur réaliste des trains (94_trains3d.js) ----
("const noseF=(pr,s)=>{const e=s*s*(3-2*s);return{wf:","const noseF=(pr,s)=>{const e=s*s*(3-2*s);if(pr.sp){const c=(A)=>{const n=A.length-1,f=Math.min(n-1e-6,s*n),i=f|0,t=f-i,p=k=>A[Math.max(0,Math.min(n,k))],a=p(i-1),b=p(i),d=p(i+1),g=p(i+2);return .5*(2*b+(d-a)*t+(2*a-5*b+4*d-g)*t*t+(3*b-a-3*d+g)*t*t*t)};return{wf:c(pr.sp.w),bot:Math.max(0,c(pr.sp.b)),top:c(pr.sp.t),m:(pr.round||.6)*Math.pow(s,1.4),s}}return{s,wf:"),
("out[0]=z*o.w*S.wf;out[1]=o.y0+o.h*S.bot+y*o.h*(S.top-S.bot);return out}","out[0]=z*o.w*S.wf;out[1]=o.y0+o.h*S.bot+y*o.h*(S.top-S.bot);if(o.sc&&S.s>0&&S.s<1)XSC(o,S.s,z,y,out);return out}\n/* relief du nez : bulle du poste de conduite, ailes au-dessus des phares, rainure latérale */\nfunction XSC(o,s,z,y,out){const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)},bell=(a,m,b)=>sm(a,m,s)*(1-sm(m,b,s)),az=Math.abs(z),sg=z<0?-1:1,h=o.h*o.sc,my=sm(.55,.95,y);\n  out[1]+=.05*h*bell(.16,.42,.76)*Math.exp(-Math.pow(az/.22,2.4))*my-.02*h*bell(.28,.55,.88)*Math.exp(-Math.pow((az-.335)/.07,2))*my;\n  const f=bell(.42,.76,.985)*Math.exp(-Math.pow((az-.405)/.075,2))*sm(.3,.7,y);out[1]+=.026*h*f;out[0]+=sg*.014*o.w*o.sc*f;out[0]-=sg*.02*o.w*o.sc*bell(.3,.7,.98)*Math.exp(-Math.pow((y-.40)/.075,2))}"),
("dims=mag?{w:8.6,h:MH,y0:0}:{w:TW,h:TH,y0:TY0};\n","dims=mag?{w:8.6,h:MH,y0:0,sc:1}:{w:TW,h:TH,y0:TY0,sc:pr.nl>14?.75:0};\n"),
("const PROF={'TGV M maglev':{nl:25,drop:.64,chin:.10,minW:.34,round:.9,box:.22,tipR:.85}","const PROF={'TGV M maglev':{nl:26,drop:.64,chin:.10,minW:.34,round:.9,box:.22,tipR:.85,sp:{t:[1,.985,.925,.815,.70,.605,.525,.445,.365,.31],w:[1,.996,.985,.958,.915,.85,.765,.655,.51,.36],b:[0,0,0,0,.002,.01,.028,.055,.085,.115]}}"),
("function XMC(m){","const TRLIT={value:.62};// éclairage intérieur vu par les fenêtres : plus fort la nuit\nfunction XMC(m){"),
("uOcc:occ,uIK:{value:.62}})","uOcc:occ,uIK:TRLIT})"),
# livrée : blanc, or, turquoise et traces rouge-rose ; masque noir du nez affiné ; textes du flanc espacés
("f=Math.min(.985,fl(u)+tk(u)+.05);","f=Math.min(.985,Math.max(fl(u)+tk(u)+.05,.745+.22*sm(uOf(.74),uOf(.95),u)*(u>uOf(.6)?1:0)-(u>uOf(.6)?0:1)));"),
("if(C){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=lw*1.4;","if(TRC)for(const[a0,a1,cc] of TRC){g.fillStyle=pick(cc,'rgb(0,60,40)','#000','#808080');g.beginPath();const w0=u=>.25+.75*sm(.0,.5,u);for(let i=0;i<=N;i++){const u=i/N,b=a0<0?fl(u):fl(u)+tk(u);i?g.lineTo(X(u),Y(vAt(b+(a0<0?a1:a0)*(a0<0?1:w0(u)),s))):g.moveTo(X(u),Y(vAt(b+(a0<0?a1:a0)*(a0<0?1:w0(u)),s)))}for(let i=N;i>=0;i--){const u=i/N,b=a0<0?fl(u):fl(u)+tk(u);g.lineTo(X(u),Y(vAt(Math.min(.99,b+(a0<0?a1+(a0-a1)*w0(u):a1*w0(u)+a0*(1-w0(u))*0+(a0-a0*w0(u)))),s)))}g.closePath();g.fill()}\n          if(C){g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=lw*1.4;"),
("PINK=SYM?FIN.acc:'#d4237a',","PINK=SYM?FIN.acc:'#d4237a',TRC=SYM?(FIN.tr||null):[[.012,.022,'#d9ae45'],[-.030,-.014,'#17c3cf']],TRM=SYM?(FIN.tr?[[.494,.5005,'#e23b63'],[.5265,.534,'#17c3cf']]:null):[[.494,.5005,'#17c3cf'],[.5265,.532,'#d9ae45']],"),
("rect(0,1,.503,.521,s,MG);rect(0,1,.112,.121,s,MG);","rect(0,1,.503,.521,s,MG);rect(0,1,.112,.121,s,MG);if(TRM&&!E)for(const[a0,a1,cc] of TRM)rect(0,1,a0,a1,s,pick(cc,'rgb(0,60,40)','#000','#808080'));"),
("perle:{body:'#f1efe9',acc:'#b8902a',txt:'#1b1c22'}","perle:{body:'#f6f4ee',acc:'#c99a2e',txt:'#1b1c22',tr:[[.014,.027,'#17c3cf'],[-.036,-.014,'#e23b63']]}"),
("txt(s,'ÉDITION LIMITÉE',uT+.002,.315,","txt(s,'ÉDITION LIMITÉE',uT+.002,.300,"),
("txt(s,SYM?'TGV M · MAGLEV 950 KM/H':'PREMIUM · ÉDITION M',uT+.002,.262,","txt(s,SYM?'TGV M · MAGLEV 950 KM/H':'PREMIUM · ÉDITION M',uT+.002,.247,"),
("['perle','⚪ Perle et or']","['perle','⚪ Blanc, or, turquoise et rose (d’origine)']"),
("if(sym){r.no=no;r.fin='noir';r.opt={}}","if(sym){r.no=no;r.fin='perle';r.finV=33;r.opt={}}"),
("function ensure(r){let t=trains.find(q=>q.__own===r.id);","function ensure(r){if(r.m==='symphor'&&!r.finV){r.finV=33;if(!r.fin||r.fin==='noir')r.fin='perle'}let t=trains.find(q=>q.__own===r.id);"),
("{const g=new THREE.CylinderGeometry(1.9,1.9,16,18,1,false,0,Math.PI);g.rotateZ(Math.PI/2);g.scale(1,.32,1);g.translate(-6,o.y0+o.h-.08,0);dark.push(tint(g,'#c3c7cb'))}","{const g=new THREE.SphereGeometry(1,26,14).toNonIndexed();g.scale(7.5,.6,1.75);g.translate(-8.5,o.y0+o.h-.08,0);dark.push(tint(g,'#e4e6e8'))}"),
# dans un maglev, « ma place » et « vue extérieure » passent par le nouvel intérieur
("add.push({t:'💺 Retourner à ma place',fn:()=>stop(true)});A.unshift(...add)});","if(XT.lx&&S.t&&(S.t.lead||S.t.mag)){if(!S.sit&&!S.drive)add.push({t:'💺 Retourner à ma place',fn:()=>XT.lx.seatMe()});add.push({t:'🎥 Vue extérieure',fn:()=>{stop();PL.view='ext';D.resetActs()}})}else add.push({t:'💺 Retourner à ma place',fn:()=>stop(true)});A.unshift(...add)});"),
# ni herbe ni cailloux sur les pistes et les parkings d'avions
("const grassOk=(x,y)=>{const k=","function XTARM(x,y){for(const A of AIRPORTS){const dx=x-A.x,dy=y-A.y;if(Math.abs(dx)>4000||Math.abs(dy)>4000)continue;const c=Math.cos(A.a),s=Math.sin(A.a),u=Math.abs(dx*c+dy*s),w=dy*c-dx*s;if(u<A.L/2+60&&Math.abs(w)<A.W/2+16)return true;const v=w*(A.od||-1);if(u<(A.T1||600)+650&&v>200&&v<950)return true;if(u<A.L/2&&v>225&&v<295)return true}return false}\nconst grassOk=(x,y)=>{const k="),
("&&!inAirport(x,y,-300)&&!onEPave(x,y,3)&&y>-58585&&massifH(x,y)<600","&&!inAirport(x,y,-300)&&!XTARM(x,y)&&!onEPave(x,y,3)&&y>-58585&&massifH(x,y)<600"),
# ---- mémoire : voies du métro indexées puis libérées, silhouettes partagées, tours libérées ----
("const tun=new THREE.Mesh(mergeGeos(parts.map(g=>g.index?g.toNonIndexed():g)),mTunM);","const tun=XMEM.reg(new THREE.Mesh(mergeIdx(parts),mTunM));"),
("const bm=new THREE.Mesh(mergeGeos(bed),mTrackM),rm=new THREE.Mesh(mergeGeos(rails),mRailM);","const bm=XMEM.reg(new THREE.Mesh(mergeIdx(bed),mTrackM)),rm=XMEM.reg(new THREE.Mesh(mergeIdx(rails),mRailM));"),
("const rm=new THREE.Mesh(mergeGeos(rails),mRailM),wire=","const rm=XMEM.reg(new THREE.Mesh(mergeIdx(rails),mRailM)),wire="),
("const me=new THREE.Mesh(mergeGeos(L),m);me.castShadow=false;me.receiveShadow=false;scene.add(me);L.forEach(g=>g.dispose())","const me=XMEM.reg(new THREE.Mesh(mergeGeos(L),m));me.castShadow=false;me.receiveShadow=false;scene.add(me);L.forEach(g=>g.dispose())"),
("const me=new THREE.Mesh(mergeGeos(e.g),e.mat);me.castShadow=true;me.receiveShadow=true;e.par.add(me)}}","const me=new THREE.Mesh(XGEOC(mergeGeos(e.g)),e.mat);me.castShadow=true;me.receiveShadow=true;e.par.add(me)}}"),
("function mergeGeos(list){","/* géométries identiques partagées (personnages de même silhouette) : une seule copie en mémoire */\nconst XGEOM=new Map();function XGEOC(g){const P=g.attributes.position.array,n=P.length;let h=2166136261;for(let i=0;i<n;i++){h^=(P[i]*4096)|0;h=Math.imul(h,16777619)}const U=g.attributes.uv&&g.attributes.uv.array,C=g.attributes.color&&g.attributes.color.array;for(const A of[U,C])if(A)for(let i=0;i<A.length;i+=3){h^=(A[i]*4096)|0;h=Math.imul(h,16777619)}const k=n+':'+(h>>>0),o=XGEOM.get(k);if(o)return o;XGEOM.set(k,g);if(XGEOM.size>900)XGEOM.delete(XGEOM.keys().next().value);return g}\nfunction mergeGeos(list){"),
("const me=new THREE.Mesh(B.geo(),m);me.receiveShadow=true;me.matrixAutoUpdate=false;scene.add(me)}}","const me=XMEM.reg(new THREE.Mesh(B.geo(),m));me.receiveShadow=true;me.matrixAutoUpdate=false;scene.add(me)}}"),
("function pick(x,y,h){if(isWater(x,y))return null;{const bz=","function pick(x,y,h){if(isWater(x,y)||XTARM(x,y))return null;{const bz="),
# enseignes : le texte trop long est resserré au lieu d'être coupé sur les bords
("g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,50)})}","g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,50,470)})}"),
("g.fillText((r.ic||'🏢')+'  '+t,w/2,h/2+3)})}","g.fillText((r.ic||'🏢')+'  '+t,w/2,h/2+3,w-44)})}"),
('g.fillText(t1,w/2,118);g.font=\'600 50px "Barlow Condensed",Arial\';g.fillText(t2,w/2,196)});','g.fillText(t1,w/2,118,w-50);g.font=\'600 50px "Barlow Condensed",Arial\';g.fillText(t2,w/2,196,w-50)});'),
# ---- 3.4 : relief (04a_relief0, 06b_relief)
('+fbm(x*.0018+2,y*.0018+9,3)*16)*k}','+fbm(x*.0018+2,y*.0018+9,3)*16)*k+(XRELF?XRELF(x,y):0)}'),
('function groundH(x,y){return epad(carveH(hillsH(x,y)*flatW(x,y)+massifH(x,y),x,y),x,y)}','function groundH(x,y){const h=epad(carveH(hillsH(x,y)*flatW(x,y)+massifH(x,y),x,y),x,y);return XRELZ?XRELZ(h,x,y):h}'),
('function terrH(x,y){return epad(carveH(hillsH(x,y)*flatW(x,y)*edgeFade(x,y)+massifH(x,y),x,y),x,y)}','function terrH(x,y){const h=epad(carveH(hillsH(x,y)*flatW(x,y)*edgeFade(x,y)+massifH(x,y),x,y),x,y);return XRELZ?XRELZ(h,x,y):h}'),
('const isWater=(x,y)=>voidUnder(x,y)<-1.2;','const isWater=(x,y)=>voidUnder(x,y)<-1.2||!!(XWETF&&XWETF(x,y));'),
# ciel (99c_ciel) : les nuages en images ne servent plus qu'en avion
('function updateClouds(dt){const above=camera.position.y>1500;','function updateClouds(dt){const above=camera.position.y>1500;if(window.__ciel){const v=camera.position.y>700;if(!v){if(window.__ciel!==2){window.__ciel=2;for(const c of clouds)for(const s of c.sp)s.visible=false}return}if(window.__ciel===2){window.__ciel=1;for(const c of clouds)for(const s of c.sp)s.visible=true}}'),
("try{cloudTick(dt)}catch(e){XERR('nuages',e)}","if(!window.__ciel)try{cloudTick(dt)}catch(e){XERR('nuages',e)}"),
# eau douce des cascades, végétation absente des parois et de l'eau
('    if(g>=SEA_LEVEL+.25)return null;if(deckAt(x,y)!=null)return null;return{surf:SEA_LEVEL,bot:g}}',"    {const q=typeof XREL!=='undefined'?XREL.water(x,y):null;if(q&&g<q.surf-.25)return{surf:q.surf,bot:g,fresh:1}}\n    if(g>=SEA_LEVEL+.25)return null;if(deckAt(x,y)!=null)return null;return{surf:SEA_LEVEL,bot:g}}"),
('||inTownCore(x,y)||isWater(x,y)||nearBld(x,y,3)||inAirport(x,y,-200)||inObst(x,y,4))continue;','||inTownCore(x,y)||isWater(x,y)||nearBld(x,y,3)||inAirport(x,y,-200)||inObst(x,y,4)||XREL.clearAt(x,y,6)||XREL.slope(x,y,8)>.95)continue;',2),
('const grassOk=(x,y)=>{const k=Math.round(x/10)*1e6+Math.round(y/10);let v=gOkC.get(k);if(v!=null)return v;v=','const grassOk=(x,y)=>{const k=Math.round(x/10)*1e6+Math.round(y/10);let v=gOkC.get(k);if(v!=null)return v;v=XREL.slope(x,y,6)<.72&&'),
# escalade, mini-carte en relief
("else if(dh>0&&!PL.slopeT){PL.slopeT=2.5;toast('⛰ Trop raide pour monter par ici')}}}","else if(XREL.on&&Math.abs(dh)<dd*10+1.4&&!(PL.vit&&PL.vit.e<3)&&deckAt(q[0],q[1],fy)==null&&deckAt(PL.x,PL.y,fy)==null&&gH(q[0],q[1])>SEA_LEVEL+.25){/* escalade : lente et fatigante, à la montée comme à la descente */const k=dh>0?.16:.3;PL.x+=(q[0]-PL.x)*k;PL.y+=(q[1]-PL.y)*k;PL.h=floorH(PL.x,PL.y,fy);PL.climb=.45;if(PL.vit)PL.vit.e=Math.max(0,PL.vit.e-dt*(dh>0?.55:.25));if(!PL.climbT){PL.climbT=1;toast('🧗 Tu escalades la paroi : c’est lent et ça fatigue')}break}\n            else if(dh>0&&!PL.slopeT){PL.slopeT=2.5;toast(PL.vit&&PL.vit.e<3?'😮\u200d💨 Trop fatigué pour grimper : repose-toi ou mange':'⛰ Trop raide pour monter par ici')}}}"),
('m=massifH(x,y);if(m<40)continue;const sl=1000-1050*coldAt(y);','m=massifH(x,y);if(m<40){const q=groundH(x,y);if(q<SEA_LEVEL+1)continue;const e=groundH(x-420,y-420)-q,k=clamp(e/90,-1,1);g.fillStyle=k<0?`rgba(255,250,215,${(-k*.34).toFixed(3)})`:`rgba(18,28,10,${(k*.40).toFixed(3)})`;g.fillRect(i*4,j*4,4,4);continue}const sl=1000-1050*coldAt(y);'),
# emplacements gardés malgré le nouveau relief
('  function findSite(){let best=null;for(let x=52000;','  function findSite(){const b=XREL.flatWorld(findSite0);if(b){const h=clamp(gH(b.x,b.y),SEA_LEVEL+5,SEA_LEVEL+40);b.h=h;XREL.pad(b.x,b.y,420,420,h)}return b}\n  function findSite0(){let best=null;for(let x=52000;'),
('  function site(seed,mount){const R=XRND(seed);','  function site(seed,mount){const b=XREL.flatWorld(()=>site0(seed,mount));if(b&&XREL.on)XREL.pad(b.x,b.y,46,60);return b}\n  function site0(seed,mount){const R=XRND(seed);'),
('function drawParcel(p){const G=new THREE.Group(),h=gHm(p.x,p.y);','function drawParcel(p){if(XREL.on)XREL.pad(p.x,p.y,72,60);const G=new THREE.Group(),h=gHm(p.x,p.y);'),
# arbres détaillés près du joueur (93b_arbres)
('function updateTrees(force){if(cs.dist>5200){for(const k in TM)TM[k].count=0;','function updateTrees(force){if(cs.dist>5200){if(XTREEH)XTREEH.clear();for(const k in TM)TM[k].count=0;'),
("let nt=0;const R2=NR*NR,cx=cs.tx,cy=cs.ty;\n  const put=t=>{const ty=t.type==='banana'?'orch':t.type;","let nt=0;const R2=NR*NR,cx=cs.tx,cy=cs.ty;if(XTREEH)XTREEH.begin();\n  const put=(t,sh)=>{if(sh===1||XTREEH&&XTREEH.put(t,cx,cy,put)){if(sh===1&&nt<TMAX.trunk){setI(TSH,nt,t.x+t.r*.3,t.gy+.15,t.y+t.r*.2,t.r*2.5,1,t.r*2.5,0);setI(TRK,nt,t.x,-999,t.y,.001,.001,.001,0);nt++}return}const ty=t.type==='banana'?'orch':t.type;"),
("const pal=TCOL[t.type==='banana'?'banana':ty];m.setColorAt(i,pal[(t.tc*pal.length)|0]);","const pal=TCOL[t.type==='banana'?'banana':ty];m.setColorAt(i,t.fc||pal[(t.tc*pal.length)|0]);"),
('  for(const k in TM){TM[k].count=cnt[k];TM[k].instanceMatrix.needsUpdate=true;','  if(XTREEH)XTREEH.end();for(const k in TM){TM[k].count=cnt[k];TM[k].instanceMatrix.needsUpdate=true;'),
# feuillage lointain : même éclairage léger que les arbres proches
("function foliageMat(map,sway){const m=std(null,{map,alphaTest:.36,side:THREE.DoubleSide,roughness:.88});\n  m.onBeforeCompile=sh=>{sh.uniforms.uTime=windU;sh.vertexShader='uniform float uTime;\\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>\\n#ifdef USE_INSTANCING\\nvec3 ip=instanceMatrix[3].xyz;\\n#else\\nvec3 ip=vec3(0.);\\n#endif\\nfloat swy=sin(uTime*1.3+ip.x*.021+ip.z*.017)*${sway.toFixed(3)}*max(0.,position.y+.6);transformed.x+=swy;transformed.z+=swy*.6;`);sh.fragmentShader=sh.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\\nnormal=normalize(vNormal);')};return m}",'function foliageMat(map,sway){return leafMat(map,{alphaTest:.36},`float swy=sin(uTime*1.3+ip.x*.021+ip.z*.017)*${sway.toFixed(3)}*max(0.,position.y+.6);transformed.x+=swy;transformed.z+=swy*.6;`)}'),
# façades 3.4 (15a_facade)
('const BAYW=[7.2,6.4,6.6,7.4,5.6,7.8,5.0,7.4,10,6.8];','FACADES.push(...FACNEW());\nconst BAYW=[7.2,6.4,6.6,7.4,5.6,7.8,5.0,7.4,10,6.8,7.0,8.4,7.8,7.2,7.6,7.8,7.6];'),
('const FMATS=FACADES.map((f,i)=>facadeMat(i));','const FMATS=FACADES.map((f,i)=>facadeMat2(i));'),
('const tint=st===2?pastel[(b.i*7)%pastel.length]:',"const tint=st===1?['#ffffff','#f2ddd0','#ffe9d8','#d8c4bc','#fff2e6'][b.i%5]:st===5?['#ffffff','#e6e2da','#d9dde0','#f4ead8'][b.i%4]:st===8?['#ffffff','#9fc0d8','#d8b09a','#b8d0b0','#e8d8a8'][b.i%5]:st===10?['#ffffff','#f2e2c8','#dfe2e0','#f0d8c0'][b.i%4]:st===11?['#ffffff','#fff0e0','#ffe4e8','#e4f4f8','#f6ffe8','#fff6d0'][b.i%6]:st===12?['#ffffff','#d8b8a8','#c8c8cc','#f0d0b8'][b.i%4]:st===13?['#ffffff','#f0e4d4','#d8dcd8'][b.i%3]:st===2?pastel[(b.i*7)%pastel.length]:"),
# intérieurs 3.4 (97b_interieurs)
('    const B={p,G,cols,acts,seats,hums,dyn,\n','    const B={p,G,cols,acts,seats,hums,dyn,put(k,g){put(k,g.index?g.toNonIndexed():g);return B},\n'),
("        else if(f==='metal')m=std(col,{roughness:.3,metalness:.75});else if(f==='gold')","        else if(XINM&&(m=XINM(col,f))){}else if(f==='metal')m=std(col,{roughness:.3,metalness:.75});else if(f==='gold')"),
('byKind:k=>PLACES.filter(p=>p.kind===k),toW,toL,KINDS,BANK,IMMO,SKILL,place:()=>S.cur,buildInterior,disposeInterior}})();','byKind:k=>PLACES.filter(p=>p.kind===k),toW,toL,KINDS,BANK,IMMO,SKILL,place:()=>S.cur,buildInterior,disposeInterior,LAY,FU:F,room,LUXC,LUXN,lvY,goLevel,buyApt,STAFF,txtTex,hdL,order}})();'),
# feuilles qui tombent : vraie forme de feuille
('LG=new THREE.PlaneGeometry(.3,.22),LM=','LG=(()=>{const s=new THREE.Shape();s.moveTo(-.2,0);s.lineTo(-.12,.006);s.quadraticCurveTo(-.06,.085,.03,.075);s.quadraticCurveTo(.1,.06,.17,0);s.quadraticCurveTo(.1,-.06,.03,-.075);s.quadraticCurveTo(-.06,-.085,-.12,-.006);const g=new THREE.ShapeGeometry(s,3),P=g.attributes.position;for(let i=0;i<P.count;i++)P.setZ(i,Math.abs(P.getY(i))*.35-P.getX(i)*P.getX(i)*.6);return g})(),LM='),
# équipements publics 3.4 (15b_public)
("G.position.set(S.cx,0,S.cy);const c=CITIES[S.city];\n    if(S.kind==='mairie'){","G.position.set(S.cx,0,S.cy);const c=CITIES[S.city];\n    if(XPUB(S,G,c)){}else if(S.kind==='mairie'){"),
('scene.add(G);COL.fromGroup(G,{maxArea:90000});S.g3=G}}','scene.add(G);if(G.userData.cols)for(const q of G.userData.cols)COL.local(G,...q);else COL.fromGroup(G,{maxArea:90000});S.g3=G}XPUBV()}'),
# gratte-ciel et villa 3.4
("m.customProgramCacheKey=()=>'skyN';return m};","m.customProgramCacheKey=()=>'skyN';return glassRooms(m)};"),
("dark:std('#15181b',{roughness:.6})};\n  /* ---------- outils : boîtes à UV","dark:std('#15181b',{roughness:.6})};VMAT(M);\n  /* ---------- outils : boîtes à UV"),
("W(-82,-26,0,8.6,-70,44,M.white,12);W(-26,-20,0,8.6,-68,42,M.glass,6,'h');","WO(-82,-26,0,8.6,-70,44,M.white,12);W(-26,-20,0,8.6,-68,42,M.bay,6,'h');"),
("W(-68,-12,9.2,16.8,-46,78,M.white,12);W(-12,5,9.2,16.8,-44,76,M.glass,6,'h');","WO(-68,-12,9.2,16.8,-46,78,M.white,12);W(-12,5,9.2,16.8,-44,76,M.bay,6,'h');"),
("W(-76,-36,18,26.2,-78,-2,M.wood,6);W(-36,-27,18,26.2,-76,-4,M.glass,6,'h');","WO(-76,-36,18,26.2,-78,-2,M.wood,6);W(-36,-27,18,26.2,-76,-4,M.bay,6,'h');"),
('if(y1>.6&&y0<3.6)colV(x0,x1,y0,y1,z0,z1)};\n','if(y1>.6&&y0<3.6)colV(x0,x1,y0,y1,z0,z1)},WO=(x0,x1,y0,y1,z0,z1,mat,su)=>{const g=bxs(x0,x1,y0,y1,z0,z1,su),ix=Array.from(g.index.array).slice(6);g.setIndex(ix);V.put(mat,g);if(y1>.6&&y0<3.6)colV(x0,x1,y0,y1,z0,z1)};\n'),
('  return{PL,NPCS,toast,follow:[PL,...NPCS],','  return{villa:{IG,UG,upBuild,LVY,goLv,sitAt,lhd,loc},PL,NPCS,toast,follow:[PL,...NPCS],'),
# textures dessinées à la demande, mémoire rendue après envoi
("const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);\n  if(o.srgb!==false)t.encoding=THREE.sRGBEncoding;t.anisotropy=ANI;if(o.rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;if(o.free)t.onUpdate=()=>{c.width=c.height=1};return t}","/* le dessin n'est fait qu'au moment où la carte graphique en a besoin, puis la mémoire est rendue ; il est refait tout seul si on le redemande */\n  let c=null;const mk=()=>{if(c)return c;c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);CTXS.n++;return c};const t=new THREE.CanvasTexture(null);Object.defineProperty(t,'image',{configurable:true,enumerable:true,get:mk,set(v){c=v}});CTXS.t++;\n  if(o.srgb!==false)t.encoding=THREE.sRGBEncoding;t.anisotropy=ANI;if(o.rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.onUpdate=()=>{c=null};return t}\nconst CTXS={t:0,n:0};"),
# pièces 3.4 : sols, corniches, vitrines
('function floorTex(k){if(FLT[k])return FLT[k];return FLT[k]=ctex(256,256,',"function floorTex(k){if(FLT[k])return FLT[k];if(FLOORTX[k]||!['wood','marble','stone'].includes(k))return FLT[k]=(FLOORTX[k]||FLOORTX.tile)();return FLT[k]=ctex(256,256,"),
('const T=.25,wm=wall,gm=o.glass','const T=.25,wm=PNT(wall),gm=o.glass'),
('if(o.door!==false){if(a>u0)B.box(a-u0,H,T,(u0+a)/2,y+H/2,.15,wm,1);if(u0+W>b2)B.box(u0+W-b2,H,T,(b2+u0+W)/2,y+H/2,.15,wm,1);','if(o.door!==false){if(a>u0)VITR(B,u0,a,y,H,wm);if(u0+W>b2)VITR(B,b2,u0+W,y,H,wm);'),
("const wd=o.dado||(fl==='marble'?'#8a7d6a':fl==='stone'?'#7d6f5d':'#9b7b5a');","const wd=(o.dado||(fl==='marble'?'#8a7d6a':fl==='stone'?'#7d6f5d':'#9b7b5a'))+'|bois';ROOMX(B,u0,W,D,H,y,wd);"),
('if(o.door!==false&&o.front!==false){const a2=-dw/2-.2;','if(o.door!==false&&o.front!==false&&!SHOPK[p.kind]){const a2=-dw/2-.2;'),
("B.box(2.4,.08,1.2,u0+(i+.5)*W/nL,y+H-.05,(j+.5)*D/nD,'#fff4dc|light');","B.box(2.4,.08,1.2,u0+(i+.5)*W/nL,y+H-.05,(j+.5)*D/nD,'#fff4dc|light').box(2.62,.12,1.42,u0+(i+.5)*W/nL,y+H-.01,(j+.5)*D/nD,'#d5dade|metal');"),
('fg.translate(u0+W/2,y+.06,D/2);\n    const fm=std(null,{map:floorTex(fl)','fg.translate(u0+W/2,y+(y<1?.14:.06),D/2);\n    const fm=std(null,{map:floorTex(fl)'),
# villa : quatrième niveau (97c_villa)
('LVY=[0,9.2,18],LVB=[[-80,-28.5,-68,42.5],[-67,4,-45,77],[-75,-36.8,-77,-3]];','LVY=[0,9.2,18,27.4],LVB=[[-80,-28.5,-68,42.5],[-67,4,-45,77],[-75,-36.8,-77,-3],[-73,-31,-72,-8]];'),
('const UG=[IG,null,null],SLEEP={};','const UG=[IG,null,null,null],SLEEP={};'),
('function upBuild(lv){if(UG[lv])return UG[lv];','function upBuild(lv){if(UG[lv])return UG[lv];if(lv===3)return UG[3]=VPANO();'),
('function setLv(n){PL.lv=n;for(let i=0;i<3;i++)','function setLv(n){PL.lv=n;for(let i=0;i<4;i++)'),
('if(UG[2])UG[2].visible=v&&PL.lv===2;EM.glass.transparent=v;','if(UG[2])UG[2].visible=v&&PL.lv===2;if(UG[3])UG[3].visible=v&&PL.lv===3;EM.glass.transparent=v;'),
("n===1?'🛏 1er étage : les chambres de ta famille et le salon vitré':'👑 Ta suite parentale au dernier niveau')","n===1?'🛏 1er étage : les chambres de ta famille et le salon vitré':n===3?'🔝 Le salon panoramique : cinéma, billard, bar et vue sur la mer':'👑 Ta suite parentale au 2e étage')"),
("      else{if(X<-55&&Math.abs(Z+45)<10)A.push({t:'🛏 S’allonger'","      else if(PL.lv===2){if(X<-55&&Math.abs(Z+45)<10)A.push({t:'🛏 S’allonger'"),
('W(-92,-14,0,30,-86,-80,M.basalt,10);','W(-92,-14,0,39.4,-86,-80,M.basalt,10);'),
# habitants 3.4 (93e_humains) : tous les corps passent par les séries HUMR
("function updatePeople3D(dt){let n=0,nd=0;","let HUMX=null;\nfunction updatePeople3D(dt){let n=0,nd=0;if(HUMX)HUMX.begin();"),
("const d2=(x-cx)**2+(z-cz)**2+(y-camera.position.y)**2;if(d2<DR2&&nd<DMAX&&QUALITY>0){personD(","const d2=(x-cx)**2+(z-cz)**2+(y-camera.position.y)**2;if(HUMX&&HUMX.draw(o,x,y,z,hd,sw,ride,d2))return;if(!HUMX&&d2<DR2&&nd<DMAX&&QUALITY>0){personD("),
("const HUMANS=[];function humanLOD()","const HUMANS=[],HALL=[];function humanLOD()"),
("G.userData={legs,arms,tm,tm2,glasses,ph:0};if(__fc)","G.userData={legs,arms,tm,tm2,glasses,ph:0,o,ms:[]};G.traverse(q=>{if(q.isMesh)G.userData.ms.push(q)});HALL.push(G);if(__fc)"),
("TS,HUMANS,applyAge,","TS,HUMANS,HALL,applyAge,"),
("for(const k of ['legs','arms','tm','tm2','glasses','knees','elbows','mouth','lids'])M.userData[k]=u[k];","for(const k of ['legs','arms','tm','tm2','glasses','knees','elbows','mouth','lids','o','ms'])M.userData[k]=u[k];M.userData.nh=0;{const i=(DD.HALL||[]).indexOf(N);if(i>=0)DD.HALL.splice(i,1)}"),
# villes : tout le plan de rues est bien plat (le bord de la ville était enterré sous le relief)
("for(const[dr,v] of [[0,0],[45,.14],[90,.3]]){for(const p of groundTracks)","for(const[dr,v] of [[0,0],[45,.14],[90,.3]]){for(const c of CITIES){const t=c.town,m=170+dr*1.5;FLAT.rect(t.x-t.w/2-m,t.y-t.h/2-m,t.x+t.w/2+m,t.y+t.h/2+m,v,'min')}for(const p of groundTracks)"),
# roues de la circulation : vrai pneu avec flancs, jante à cinq branches (avant : un simple disque)
("if(q.lite)return[[new THREE.CylinderGeometry(R,R,W,9,1,true).rotateX(PI/2),'tyre'],[new THREE.CircleGeometry(rr,7).translate(0,0,side*W*.5).rotateY(side>0?0:PI),'rim']];",
 "if(q.lite){const n=MOBILE&&!XED.heavy?9:14,pf=[[rr*.96,-W*.36],[rr*1.02,-W*.5],[R*.93,-W*.52],[R,-W*.34],[R,W*.34],[R*.93,W*.52],[rr*1.02,W*.5],[rr*.96,W*.36]].map(a=>new THREE.Vector2(a[0],a[1])),L=[[new THREE.LatheGeometry(pf,n).rotateX(PI/2),'tyre']],zf=W*.40,F=g=>side>0?g:g.rotateY(PI);L.push([F(new THREE.CircleGeometry(rr,n).translate(0,0,zf)),'rim']);if(n>9)for(let i=0;i<5;i++){const a=i/5*PI*2,g=new THREE.CircleGeometry(rr*.25,5);g.scale(1,.86,1);g.translate(rr*.62,0,zf+.012);g.rotateZ(a);L.push([F(g),'well'])}return L}"),
("vcCyl(.82,.09,1.05,.84,0,'#151515',16),vcCyl(.82,.09,-1.05,.84,0,'#151515',16),",
 "...[1.05,-1.05].flatMap(x=>[tint(new THREE.TorusGeometry(.78,.05,6,22).translate(x,.84,0),'#151515'),vcCyl(.09,.22,x,.84,0,'#8d9398',8),...[0,1,2,3,4,5].map(i=>{const g=new THREE.BoxGeometry(1.5,.014,.014);g.rotateZ(i*Math.PI/6);return tint(g.translate(x,.84,0),'#c9ced4')})]),"),
# anonymes (clients, voyageurs) : tous différents
("let L=Object.assign(look(opt.look,opt.i||((x*13+z*7)|0)),o||{});","let L=Object.assign(look(opt.look,opt.i||((x*13+z*7)|0)),o||{});if(!(o&&(o.top||o.apron||o.hat))&&!(opt.look&&(opt.look.top||opt.look.apron||opt.look.hat)))L.alea=1;"),
("beard:!f&&Math.random()<.25,seat:1,scale:sc,shoes:'#1b1b1d'});","beard:!f&&Math.random()<.25,seat:1,scale:sc,shoes:'#1b1b1d',alea:1});"),
("seat:h.seat?1:0,face:h.face?1:0},h.o));","seat:h.seat?1:0,face:h.face?1:0,alea:h.o&&(h.o.top||h.o.hat||h.o.apron)?0:1},h.o));"),
("bottom:Math.random()<.5?'#24324f':'#2b2b2e',female:f,joints:1,scale:.9});g.userData.keep=1;","bottom:Math.random()<.5?'#24324f':'#2b2b2e',female:f,joints:1,scale:.9,alea:1});g.userData.keep=1;"),
("bottom:R()<.5?'#24324f':'#2b2b2e',female:/bun|ponytail|wavy|braids/.test(L[1]),joints:1,scale:.9});h.userData.keep=1;","bottom:R()<.5?'#24324f':'#2b2b2e',female:/bun|ponytail|wavy|braids/.test(L[1]),joints:1,scale:.9,alea:1});h.userData.keep=1;"),
# pas de feuilles mortes qui volent dans les magasins, les trains ou la villa
("  function leafStep(dt){\n","  function leafStep(dt){{const h=PL.mode==='inside'||ME.rideIn();LF.visible=!h;if(h)return}\n"),
# animaux 3.4 : compagnon accessible au nouveau rendu, plus de races
("return{shop,html,act,tick,spawn,KIND}})();","return{shop,html,act,tick,spawn,KIND,get G(){return G},get pet(){return ST.pet}}})();"),
("const KIND={chien:{n:'Chien',ic:'🐕',p:500,col:'#c8913a'},chat:","const KIND={chien:{n:'Chien créole',ic:'🐕',p:300,col:'#c8913a'},berger:{n:'Berger',ic:'🐕‍🦺',p:700,col:'#c8913a'},labrador:{n:'Labrador',ic:'🦮',p:650,col:'#e2c38c'},husky:{n:'Husky',ic:'🐺',p:900,col:'#8d949c'},lapin:{n:'Lapin',ic:'🐇',p:80,col:'#9b8b78'},cabri:{n:'Cabri',ic:'🐐',p:250,col:'#e9e2d4'},chat:"),
("if(P.k==='chien'){const a=PL.hd;st.ball=","if(/chien|berger|labrador|husky/.test(P.k)){const a=PL.hd;st.ball="),
("P.k==='chat'?'ronronne':P.k==='chien'?'remue la queue':'chante'","P.k==='chat'?'ronronne':/chien|berger|labrador|husky/.test(P.k)?'remue la queue':P.k==='perroquet'?'chante':'se frotte contre toi'"),
# plantes 3.4 (93h_plantes) : vraies fleurs dans les jardinières, haies et massifs de la villa, herbe plus fine
("try{STREETF.update(dt);FAUNA.update(dt);FLORA.update(dt)}","try{STREETF.update(dt);FAUNA.update(dt);if(!XPLAH)FLORA.update(dt)}"),
("const planters=[0,1,2].map(v=>partsGeo([{s:[2.3,1.0,2.3],p:[0,.5,0],c:'#b9b2a6'},{s:[2.05,.1,2.05],p:[0,1.02,0],c:'#4a3626'},{g:ball(.85),p:[0,1.55,0],k:[1,.7,1],c:v===1?'#3f7d3a':'#4f8f45'},\n    ...[0,1,2,3,4,5].map(i=>({g:ball(.32),p:[Math.cos(i*1.05)*.7,1.75+(i%2)*.18,Math.sin(i*1.05)*.7],c:FL[(i+v*2)%6]}))]));",
 "const planters=[0,1,2].map(v=>partsGeo([{g:new THREE.CylinderGeometry(1.66,1.44,.98,v===1?24:4,1).rotateY(v===1?0:Math.PI/4),p:[0,.49,0],c:v===2?'#8d8a84':'#c2bbae'},{g:new THREE.CylinderGeometry(1.72,1.72,.14,v===1?24:4,1).rotateY(v===1?0:Math.PI/4),p:[0,1.0,0],c:v===2?'#7a7771':'#cfc8bb'},{g:new THREE.CylinderGeometry(1.5,1.5,.06,v===1?24:4,1).rotateY(v===1?0:Math.PI/4),p:[0,1.06,0],c:'#3a2a1c'}]));"),
("if(t==='bench')BENCHL.push([x,y,ang]);return true};","if(t==='bench')BENCHL.push([x,y,ang]);if(t==='p0'||t==='p1'||t==='p2')PLSTAT.push(['@'+t[1],x,y]);return true};"),
# touffes d'herbe : brins fins, hauteur du genou
("const grassTex=ctex(128,128,(g,w,h)=>{for(let i=0;i<80;i++){const x=6+Math.random()*(w-12),hh=h*(.4+Math.random()*.58),bend=(Math.random()-.5)*22;g.strokeStyle=`hsl(${74+Math.random()*34},${32+Math.random()*24}%,${24+Math.random()*26}%)`;g.lineWidth=1.4+Math.random()*2.2;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x+bend*.3,h-hh*.5,x+bend,h-hh);g.stroke()}});",
 "const grassTex=ctex(MOBILE&&!XED.heavy?256:512,MOBILE&&!XED.heavy?128:256,(g,w,h)=>{const s=w/512;g.scale(s,s);for(let i=0;i<190;i++){const x=10+Math.random()*492,l=256*(.32+Math.random()*.62)*(.3+.7*Math.pow(Math.sin(Math.PI*x/512),.6)),b=(Math.random()-.5)*52+(x-256)*.09,k=1.5+Math.random()*1.9,H=72+Math.random()*32,S=34+Math.random()*18,L=26+Math.random()*16,q=g.createLinearGradient(0,258,0,258-l);q.addColorStop(0,`hsl(${H},${S}%,${L*.55}%)`);q.addColorStop(.5,`hsl(${H},${S}%,${L}%)`);q.addColorStop(1,`hsl(${H-10},${S}%,${L*1.5}%)`);g.fillStyle=q;g.beginPath();g.moveTo(x-k,258);g.quadraticCurveTo(x+b*.25-k*.8,258-l*.55,x+b,258-l);g.quadraticCurveTo(x+b*.25+k*.8,258-l*.55,x+k,258);g.fill()}for(let i=0;i<9;i++){const x=110+Math.random()*290,l=170+Math.random()*70,b=(Math.random()-.5)*40;g.strokeStyle='#a39a5e';g.lineWidth=1.6;g.beginPath();g.moveTo(x,258);g.quadraticCurveTo(x+b*.2,258-l*.6,x+b,258-l);g.stroke();for(let k=0;k<14;k++){g.fillStyle=`hsl(${44+Math.random()*16},36%,${54+Math.random()*18}%)`;g.beginPath();g.ellipse(x+b-b*k/40+(Math.random()-.5)*7,258-l+k*3.4,1.8,4.2,k%2?.5:-.5,0,7);g.fill()}}});"),
("setI(grassMesh,n,x,gH(x,y),y,s,s*(.75+hash2(y,x)*.7),s,hash2(x*.1,y*.1)*6.28)","setI(grassMesh,n,x,gH(x,y)-.05,y,s,s*(.42+hash2(y,x)*.48),s,hash2(x*.1,y*.1)*6.28)"),
# feuillages et herbes : plus de liseré noir au bord des feuilles
("transformed.z+=cos(uTime*1.4+gp.z*.05)*.22*gw;');sh.fragmentShader=sh.fragmentShader.replace(","transformed.z+=cos(uTime*1.4+gp.z*.05)*.22*gw;');sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>',LISERE).replace("),
# villa : haies feuillues et vrais massifs fleuris
("W(-130,112,0,3.4,-119,-115,M.hedge,4);W(-130,-112,0,3.4,115,119,M.hedge,4);W(-88,112,0,3.4,115,119,M.hedge,4);W(-141,-137,0,3.4,-119,119,M.hedge,4);",
 "{const HG_=(x0,x1,z0,z1,y,h)=>{W(x0+.35,x1-.35,y,y+h*.93,z0+.35,z1-.35,M.hedge,4);const X=x1-x0,Z=z1-z0,n=Math.max(1,Math.round(Math.max(X,Z)/4));for(let i=0;i<n;i++){const t=(-.5+(i+.5)/n),[wx,wy]=EWP((x0+x1)/2+(X>Z?t*X:0),(z0+z1)/2+(X>Z?0:t*Z));PLSTAT.push(['haieG',wx,wy,H+y,1,(X>Z?0:Math.PI/2)-Math.atan2(ESTATE.s,ESTATE.c)+(i%2?Math.PI:0),0,h/3.45])}};HG_(-130,112,-119,-115,0,3.4);HG_(-130,-112,115,119,0,3.4);HG_(-88,112,115,119,0,3.4);HG_(-141,-137,-119,119,0,3.4)}"),
("W(x0,x1,0,1.6,z0,z1,M.basalt,4);W(x0+.4,x1-.4,1.6,3.2,z0+.4,z1-.4,M.hedge,4)}","W(x0,x1,0,1.6,z0,z1,M.basalt,4);W(x0+.4,x1-.4,1.5,1.66,z0+.4,z1-.4,M.basalt,4);const n=Math.round((x1-x0)/2.2);for(let i=0;i<n;i++){const[wx,wy]=EWP(x0+(i+.5)*(x1-x0)/n,(z0+z1)/2+(i%2?.7:-.7));PLSTAT.push([['anthurium','oiseau','ixora','croton','balisier'][Math.abs(i*3+(x0|0)*7)%5],wx,wy,H+1.62,i%5===4?.62:.8,null,(i/3)|0])}}"),
("const g=cg.clone().scale(s*1.25,s*.95,s*1.25).translate(X,y+s*.8,Z);buckets[(k++)%3].push(g)};","const[wx,wy]=EWP(X,Z),kk=k++;PLSTAT.push([['bougainvillier','hibiscus','bougainvillier','laurierrose','ixora','bougainvillier','frangipanier'][kk%7],wx,wy,H+(y>2?.6:.05),s>4?1.45:1.28,null,kk%4])};"),
# papillons 3.4 (93h_plantes) : vraies ailes, ils se posent sur les fleurs
("const bk=ok&&!night;BF.G.visible=bk;","XPAPOK=ok&&!night;const bk=ok&&!night&&!XPLAH;BF.G.visible=bk;"),
("const grassMat=std(null,{map:grassTex,alphaTest:.4,","grassTex.premultiplyAlpha=true;const grassMat=std(null,{map:grassTex,alphaTest:.4,"),
# savane et désert : hautes herbes, cactus et buissons secs du module des plantes
("IDR=inst(dryG,VMAT,VCAP,true,true),ITE=inst(termG,VMAT,VCAP/2,true,true);","IDR=inst(dryG,VMAT,VCAP,true,true),ITE=inst(termG,VMAT,VCAP/2,true,true);XPLVEG={IGR,ICA,IDR,ITE};"),
("setI(IGR,ng,x,gHm(x,y)-.1,y,sc,sc*(1+ihash(i,j,75)*.6),sc,","setI(IGR,ng,x,gHm(x,y)-.12*sc,y,sc,sc*(.8+ihash(i,j,75)*.55),sc,"),
# gazon des parcs et de la villa
("grass=std('#5f8f3f',{map:detailTex,roughness:1})","grass=GAZON(std('#84ac5c',{roughness:1}))"),
("lawn:std(null,{map:lawnTex,roughness:.95})","lawn:GAZON(std('#8fbb62',{roughness:.95}))"),
("gm=std('#6f8f4a',{map:detailTex,roughness:1})","gm=GAZON(std('#86ab5e',{roughness:1}))"),
("earth=std('#93ad62',{map:detailTex,roughness:1,side:THREE.DoubleSide})","earth=GAZON(std('#93b266',{roughness:1,side:THREE.DoubleSide}))"),
# véhicules 3.4 (14b_autos2, 93i_vehicules)
("p.roofCol?'roofc':'paint');                         // toit peint","p.roofCol?'roofc':'paint');if(p.cargo)band(p.cargo[0],p.cargo[1],0,1,1.012,.014,'paint');                         // toit peint"),
("  return{CAT,TRAF,PAL,build,fit,spin,parts,trafficGeo,mats,form,curve,plateTex,QH,QM,QL}})();","  return{CAT,TRAF,PAL,build,fit,spin,parts,trafficGeo,mats,form,curve,plateTex,QH,QM,QL,wheel,VC,rbox,tube}})();"),
# La Céleste (10f_celeste) : carrosserie et habitacle à elle, branchés dans le sculpteur, l'habitacle et le garage
("  function fit(G,id,o){o=o||{};const p=CAT[id]||CAT.gt;","  function fit(G,id,o){o=o||{};if(id==='ia'&&!o.q){try{return CELESTE.fit(G,o)}catch(e){console.error('Céleste',e);if(typeof XERR==='function')XERR('Céleste',e)}}const p=CAT[id]||CAT.gt;"),
("  function spin(G,v,steer,dt){const A=G.userData.auto;if(!A)return;","  function spin(G,v,steer,dt){const A=G.userData.auto;if(!A)return;if(A.tick)A.tick(G,v,dt);"),
("ia:{col:'#dfe4ea',n:'Céleste IA',ic:'🤖',d:'Grand tourisme électrique à conduite autonome (Pilote IA, assistante Aïa), 460 km/h'","ia:{col:'#f3f1ec',n:'Céleste IA',ic:'🤖',d:'La meilleure voiture du jeu : hypercar électrique blanche à rayures rouges, conduite autonome (Pilote IA, assistante Aïa), toit étoilé, 460 km/h'"),
("L:12.2,W:4.7,sill:.46,ovh:.16,tyre:.9,tyreW:1.02,rimK:.8,ax:[3.9,-3.75]","L:12.0,W:4.96,sill:.46,ovh:.16,tyre:.93,tyreW:1.02,rimK:.8,ax:[3.95,-3.72]"),
("roof2:'#0a0d12',roofCol:1,rimS:'aero',rimC:'gun',calC:'bleu',cab:{dy:.0,kz:1.02,dx:.3}}","roof2:'#0a0d12',roofCol:1,rimS:'comete',rimC:'gun',calC:'rouge',cab:{dy:-.24,kz:.80,dx:.22}}"),
("  function cabin(c){if(c.cab&&c.cab.I.parent===c.g)return c.cab;","  function cabin(c){if(c.cab&&c.cab.I.parent===c.g)return c.cab;if(c.g.userData.cel)return CELESTE.cabine(c);"),
("  function shell(c,hide){if(hide){","  function shell(c,hide){if(c.g.userData.cel){if(!!c._sh!==hide){c._sh=hide;CELESTE.vue(c,hide)}return}if(hide){"),
("  function cluster(K,c,kmh){const g=K.ctx,","  function cluster(K,c,kmh){if(K.cel){CELESTE.compteur(K.cel,c,kmh);return}const g=K.ctx,"),
("  function gps(K,c){const g=K.ntx,","  function gps(K,c){if(K.cel){CELESTE.carte(K.cel,c);return}const g=K.ntx,"),
("<p><b>Jantes</b><br>${chips(RIMS,o.rimS,'data-rs')}","<p><b>Jantes</b><br>${chips(o.id==='ia'?[['comete','Comète']].concat(RIMS):RIMS,o.rimS,'data-rs')}"),
("  function apply(c,o){const p=CAT[o.id]||CAT.gt;","  function apply(c,o){const p=CAT[o.id]||CAT.gt;if(o.id==='ia'&&!o.v34){o.v34=1;if(/^#dfe4ea$/i.test(o.col))o.col='#f3f1ec';if(o.rimS==='aero')o.rimS='comete';if(o.cal==='bleu')o.cal='rouge';if(!o.stripe)o.stripe='#d01f35'}"),
("c.occ.d.position.set(-.3+(K.dx||0),-.44+(K.dy||0),-1.0*(K.kz||1))}c.occ.d.visible=true;","c.occ.d.position.set(-.3+(K.dx||0),-.44+(K.dy||0),-1.0*(K.kz||1));c.occ.d.userData.bas=c.g.userData.cel?1:0}c.occ.d.visible=true;"),
("c.occ.p.position.set(-.3+(K.dx||0),-.44+(K.dy||0),1.0*(K.kz||1))}if(c.occ.p)","c.occ.p.position.set(-.3+(K.dx||0),-.44+(K.dy||0),1.0*(K.kz||1));c.occ.p.userData.bas=c.g.userData.cel?1:0}if(c.occ.p)"),
("if(Math.abs(c.v)>.01||c._st)XAUTO.spin(c.g,c.v/1.3,-c._st,dt)}});","if(Math.abs(c.v)>.01||c._st)XAUTO.spin(c.g,c.v/1.3,-c._st,dt);else if(c.g.userData.cel)CELESTE.tick(c.g,0,dt)}});"),
# avions 3.4 (21b_avions) : nouvelle fabrique, livrées, dérives nettes
("function buildPlane(T,alk){const G=new THREE.Group(),M=LIV[alk]","function buildPlane(T,alk){try{return AVIG.avion(T,alk)}catch(e){console.error('avion',e);return buildPlane0(T,alk)}}\nfunction buildPlane0(T,alk){const G=new THREE.Group(),M=LIV[alk]"),
("function livTex(AL){return ctex(512,1024,","function livTex(AL){if(typeof AVIG!=='undefined')return AVIG.livree(AL);return ctex(512,1024,"),
("function finTex(AL,k){return ctex(256,256,(g,w,h)=>{const gr=","function finTex(AL,k){const FZ=XED.detail?1024:512;return ctex(FZ,FZ,(g,w,h)=>{g.scale(w/256,h/256);w=h=256;const gr="),
("  function buildJet(){const G=new THREE.Group(),L=62,R=2.9,hc=4.8,","  function buildJet(){try{return AVIG.jet(PO)}catch(e){console.error('jet',e)}const G=new THREE.Group(),L=62,R=2.9,hc=4.8,"),
("JET.g.position.set(JET.x,JET.h,JET.y);","if(JET.g.userData.props&&JET.st==='fly')for(const q of JET.g.userData.props)q.rotation.x+=dt*38;if(JET.g.userData.beacon){const bt=performance.now()/1000,b1=(bt%1)<.12,b2=JET.st==='fly'&&(bt%1.3)<.07;for(const q of JET.g.userData.beacon)q.visible=b1;for(const q of JET.g.userData.strobe)q.visible=b2}JET.g.position.set(JET.x,JET.h,JET.y);"),
# boissons 3.4 (93j_boissons) : un vrai verre en main partout où l'on boit
("toast(ic+' '+n+' bien frais, servi au comptoir')","toast(ic+' '+n+' bien frais, servi au comptoir');setTimeout(()=>XBOI.boire(n,{ic}),900)"),
("DD.vitEat(it[3],it[4]||0);try{DLG.event('mange')}catch(e){}if(DD.TS)DD.TS.ate=1}","DD.vitEat(it[3],it[4]||0);XBOI.boire(it[1],{ic:it[0]});try{DLG.event('mange')}catch(e){}if(DD.TS)DD.TS.ate=1}"),
("D.vitEat(it[3],it[4]);try{DLG.event('mange')}catch(e){}D.toast(it[0]+' '+it[1]+' : régale-toi","D.vitEat(it[3],it[4]);XBOI.boire(it[1],{ic:it[0]});try{DLG.event('mange')}catch(e){}D.toast(it[0]+' '+it[1]+' : régale-toi"),
("else if(useInv(v)){toast(U.m||'✔');","else if(useInv(v)){toast(U.m||'✔');if(v==='jus')XBOI.boire('goyave');"),
("DD.toast('🍸 Un cocktail planteur'+(fo?","XBOI.boire('mocktail');DD.toast('🍸 Un cocktail planteur'+(fo?"),
("{try{DD.vitEat(4,6)}catch(e){}DD.toast('🍹 Un ti-punch face à la mer… parfait')}","{try{DD.vitEat(4,6)}catch(e){}XBOI.boire('planteur');DD.toast('🍹 Un planteur sans alcool face à la mer… parfait')}"),
("{prop('verre',hx,fy+2.3,hz+.4);D.toast('🥂 « Votre champagne, Monsieur. »');release(q)}","{XBOI.boire('champagne');D.toast('🥂 « Votre coupe bien pétillante, Monsieur. »');release(q)}"),
("function prop(kind,x,y,z){const g=new THREE.Group();if(kind==='verre'){","function prop(kind,x,y,z){const g=new THREE.Group();if(kind==='verre'&&typeof XBOI!=='undefined'){const v=XBOI.faire('mocktail',{sc:.86});v.position.y=-.34;g.add(v)}else if(kind==='verre'){"),
("const g=human(B,h.look,h.x,h.z,h.hd,h.y!=null?h.y:(B.R?B.R.y:0),h.o);","const g=human(B,h.look,h.x,h.z,h.hd,h.y!=null?h.y:(B.R?B.R.y:0),h.o);if(h.o.seat&&typeof XBOI!=='undefined'&&/^(cafe|restaurant|hotel|gare|tour)$/.test(B.p.kind||'')&&h.o.i%3!==2)XBOI.prendre(g,B.p.kind==='cafe'?['cafelait','goyave','maracuja','choco'][h.o.i%4]:['petillante','planteur','ananas','eau','limonade'][h.o.i%5],{npc:1,n:4,rep:3,sc:.92});"),
("I.g.position.set(0,-.43*I.sitK,0);fitLook(I)}","I.g.position.set(0,-.43*I.sitK,0);if(u.bras&&typeof XBOI!=='undefined'){if(u.bras.he)rot(I,'mixamorig_Head',AX,u.bras.he*u.bras.w);XBOI.avatar(I,G,u.bras)}fitLook(I)}"),
# vols commerciaux 3.4 (93n_vol) : guichet par classe, cabine, déroulé du vol
("else if(m==='plane')planeUpdate(dt);","else if(m==='plane'){if(typeof XVOL!=='undefined'&&XVOL.S.on)XVOL.maj(dt,f);else planeUpdate(dt)}"),
("function openFlightsCom(AP){const D=AIRPORTS","function openFlightsCom(AP){if(typeof XVOL!=='undefined'){XVOL.guichet(AP);return}const D=AIRPORTS"),
# mer 3.4 (99c_mer) : l'ancienne houle ne calcule plus rien
("if(rT<=0&&Math.hypot(cx-S.cx,cy-S.cy)>SZ*.12){","if(!S.muet&&rT<=0&&Math.hypot(cx-S.cx,cy-S.cy)>SZ*.12){"),
# bateaux 3.4 (21c_bateaux, 99d_bateaux) : nouveaux modèles, posés sur les vraies vagues
("  function buildYacht(){const G=new THREE.Group(),Lh=92,B=17;","  function buildYacht(){if(typeof BOAG!=='undefined')try{return BOAG.yacht()}catch(e){console.error('yacht',e)}const G=new THREE.Group(),Lh=92,B=17;"),
("    {const t=performance.now()/1000;YA.g.position.set(YA.x,SEA_LEVEL+Math.sin(t*.9)*.18,YA.y);","    if(typeof XBAT==='undefined'||!XBAT.yacht(YA,m,f,dt)){const t=performance.now()/1000;YA.g.position.set(YA.x,SEA_LEVEL+Math.sin(t*.9)*.18,YA.y);"),
("YV.set(-6,14.3,-1.5);","YV.set(7.4,17.15,0);"),
("n.ys.position.set(27,6.2-1.95*.94+.1,-5+(k%3)*5);n.ys.rotation.y=Math.PI;k++","n.ys.position.set(-33+k*2.6,10.85,-5.3);n.ys.rotation.y=-Math.PI/2;k++"),
("  function sailboat(col,yole){const g=new T.Group();","  function sailboat(col,yole,at){if(typeof BOAG!=='undefined')return BOAG.sail(col,yole,at);const g=new T.Group();"),
("'#2c6fd6'][k],k%3===0);sb.position.set(","'#2c6fd6'][k],k%3===0,1);sb.position.set("),
("  function ferry(){const g=new T.Group(),L=150,","  function ferry(){if(typeof BOAG!=='undefined')return BOAG.navette();const g=new T.Group(),L=150,"),
("  function cargo(){const g=new T.Group(),L=420,","  function cargo(){if(typeof BOAG!=='undefined')return BOAG.cargo();const g=new T.Group(),L=420,"),
("  function wake(v){const L=v.g.userData.L,","  function wake(v){if(typeof BOAG!=='undefined')return;const L=v.g.userData.L,"),
("navette:[['🪑 Pont supérieur',-10,29.4,0],['⛵ Proue',55,12.4,0]]","navette:[['🪑 Pont supérieur',-36,17.1,0],['⛵ Proue',62,9.35,0]]"),
("q.g.position.set(x,SL+Math.sin(now+q.a)*.3,y);q.g.rotation.set(Math.sign(q.w)*.18,-h,0)}","q.x=x;q.y=y;q.hd=h;q.v=Math.hypot(Math.sin(q.a)*q.rx,Math.cos(q.a)*q.ry)*Math.abs(q.w);if(typeof XBAT==='undefined'||q.g.position.lengthSq()<1){q.g.position.set(x,SL+Math.sin(now+q.a)*.3,y);q.g.rotation.set(Math.sign(q.w)*.18,-h,0)}}"),
("  return{S,PORTS,V,SHIPS,TAR,LIV,","  return{S,PORTS,V,SMALL,MOORED,BUOYS,SHIPS,TAR,LIV,"),
("if(W2){PL.swimS=W2.surf;h=W2.surf-W2.bot>2.4?W2.surf-1.2-(PL.dive||0)+(PL.bob||0):W2.bot}","if(W2){const sf=W2.pool||typeof XMER==='undefined'||W2.surf>SEA_LEVEL+.5?W2.surf:XMER.h(PL.x,PL.y);PL.swimS=sf;h=W2.surf-W2.bot>2.4?sf-1.2-(PL.dive||0)+(PL.bob||0):W2.bot}"),
# paquebots 3.4 : coque lissée, balcons en relief, canots de sauvetage
("  function hullGeo(L,B,D,dr,sheer,o){o=o||{};const NX=72,","  function hullGeo(L,B,D,dr,sheer,o){if(typeof BOAG!=='undefined')return BOAG.coquePaq(L,B,D,dr,sheer,o);o=o||{};const NX=72,"),
("        g.fillStyle='rgba(225,235,242,.55)';g.fillRect(x+3,y+33,58,20);g.fillStyle='#ffffff';g.fillRect(x+2,y+31,60,3);","        if(typeof BOAG!=='undefined'&&!BOAG.LO){g.fillStyle='#eef2f5';g.fillRect(x+30,y+6,3,46);g.fillStyle='rgba(240,236,226,.5)';g.fillRect(x+7,y+7,7,44);g.fillRect(x+50,y+7,7,44)}else{g.fillStyle='rgba(225,235,242,.55)';g.fillRect(x+3,y+33,58,20);g.fillStyle='#ffffff';g.fillRect(x+2,y+31,60,3)}"),
("const cg=new T.SphereGeometry(1,14,8);cg.scale(5.2,1.55,1.75);const top=new T.BoxGeometry(6.2,.5,2.2);top.translate(0,1.45,0);","const BG=typeof BOAG!=='undefined',cg=BG?BOAG.canotS('coque'):new T.SphereGeometry(1,14,8);if(!BG)cg.scale(5.2,1.55,1.75);const top=BG?BOAG.canotS('toit'):new T.BoxGeometry(6.2,.5,2.2);if(!BG)top.translate(0,1.45,0);"),
# plafond au-dessus des canots de sauvetage (on voyait le ciel à travers le navire)
("const tp=new T.Mesh(capGeo(P,b,0),topM);tp.receiveShadow=true;g.add(tp);sup.push(","const tp=new T.Mesh(capGeo(P,b,0),topM);tp.receiveShadow=true;g.add(tp);if(a===yP){const q=new T.Mesh(capGeo(P,a+.03,0),M('dessousP','#f6f4ee',{roughness:.6,side:T.BackSide}));g.add(q)}sup.push("),
# plongée 3.4 : nouveaux fonds marins (99e_fonds)
("build(PL.x,PL.y);DV.fc=scene.fog.color.clone();","(typeof XFOND!=='undefined'?XFOND.plonge(DV,PL.x,PL.y,SAVD):build(PL.x,PL.y));DV.fc=scene.fog.color.clone();"),
("DV.G.traverse(o=>{if(o.geometry)o.geometry.dispose()});DV.G=null}DV.fish=[];","DV.G.traverse(o=>{if(o.geometry&&(!o.isInstancedMesh||o.userData.jeter))o.geometry.dispose();if(o.isInstancedMesh&&o.dispose)o.dispose()});DV.G=null}DV.fish=[];"),
("scene.fog.color.set('#0d5674');scene.fog.density=.02;if(!DV.bg0){DV.bg0=scene.background;DV.bgC=SC('#0d5674')}scene.background=DV.bgC;","const fB=XFOND.brume();if(!DV.bg0){DV.bg0=scene.background;DV.bgC=new THREE.Color()}DV.bgC.copy(fB);scene.background=DV.bgC;"),
("scene.fog.color.set('#0e5a78');scene.fog.density=.021;","XFOND.brume();"),
("const sw=P&&P.swimS!=null;if(sw&&!fish.length)","const sw=P&&P.swimS!=null&&typeof XFOND==='undefined';if(sw&&!fish.length)"),
("function spawnSea(x,y,k){const g=new THREE.Mesh(SEA[k].g,k==='tortue'?TMAT:SMAT);","function spawnSea(x,y,k){const g=(typeof XFOND!=='undefined'&&XFOND.bete(k))||new THREE.Mesh(SEA[k].g,k==='tortue'?TMAT:SMAT);"),
("function spawnSea(k,x,y){const d=SEAS[k],g=geoOf(d[0]);if(!g)return null;const m=new THREE.Mesh(g,skinMat(d[1]).clone());","function spawnSea(k,x,y){const d=SEAS[k],XF=typeof XFOND!=='undefined'&&XFOND.bete(d[0]==='raie'?'manta':d[0]),g=XF||geoOf(d[0]);if(!g)return null;const m=XF||new THREE.Mesh(g,skinMat(d[1]).clone());"),
("  const UND=typeof UNDER!=='undefined'&&UNDER;","  const UND=(typeof UNDER!=='undefined'&&UNDER)||ME.PL.mode==='dive';"),
]
