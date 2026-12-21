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
]
