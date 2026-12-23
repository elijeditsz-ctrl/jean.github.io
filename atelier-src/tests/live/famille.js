// photo de famille : la SYMPHOR devant, tous les trains à côté, du monde derrière (vrais modèles du jeu)
(()=>{const A=AIRPORTS[0],O={x:A.x-60,y:A.y-392},gy=x=>Math.max(1.1,gH(O.x+x,O.y));const M=['TGV M maglev','TGV Duplex','ICE 3','Ouigo','Frecciarossa','Eurostar e320','AVE','Shinkansen','Intercités','TER Régional','Tram-train','Glacier Express','Fret'];
 const L=[[SY,0,60]];let z=-26,k=1;for(const m of M){const t=trains.find(q=>q.model===m&&q!==SY&&!q.__own);if(!t)continue;try{XFLEET.livery(t,'#ffffff')}catch(e){}L.push([t,z,64+k*3.2]);z-=21;k++}
 window.__FAM=L;const Y0=gH(O.x,O.y)+.05;window.__famO=O;
 const place=()=>{if(!window.__famOn)return;for(const[t,z0,xn] of L){t.vis3=true;const mag=t.lead||t.mag;for(let i=0;i<t.g3.length;i++){const g=t.g3[i];g.visible=true;g.position.set(O.x+xn-CAR/2-i*(CAR+GAP),Y0+(mag?4.75:-1.95),O.y+z0);g.rotation.y=0;for(const c of g.userData.ch||[])c.visible=true;if(g.userData.dc)g.userData.dc.visible=false}}};
 XT.postDay.unshift(place);window.__famOn=1;
 // la foule : habitants du jeu, tournés vers les trains
 const R=n=>{const x=Math.sin(n*12.9898)*43758.5453;return x-Math.floor(x)},skin=['#3e2417','#5a3a28','#8d5a3b','#c99a72','#e8bf9a','#4a2c1d'],top=['#c8102e','#2c6fd6','#3f8f5a','#f2c230','#ffffff','#7a4fd0','#ff8c42','#1b1b1d','#4fe3ff','#d4237a'],bot=['#24324f','#1b1b1d','#5a4a3a','#3a5a7a','#8a8f96'],hair=['short','afro','bun','braids','locs','wavy','short'],hc=['#0d0805','#1a100a','#3a2214','#6a4424','#0a0a0a'];
 const C=new THREE.Group();scene.add(C);window.__famC=C;const put=(x,z1,rot,i)=>{try{const f=R(i+7)<.5;const g=ME.buildHuman({skin:skin[(R(i)*6)|0],hair:f?['bun','braids','wavy','locs'][(R(i+1)*4)|0]:hair[(R(i+2)*7)|0],hairCol:hc[(R(i+3)*5)|0],top:top[(R(i+4)*10)|0],bottom:bot[(R(i+5)*5)|0],shoes:R(i+6)<.5?'#1b1b1d':'#f4f4f2',scale:.94+R(i+8)*.14,female:f?1:0,face:1});g.position.set(O.x+x,Y0,O.y+z1);g.rotation.y=rot;const a=g.userData.arms;if(a&&R(i+9)<.35){a[0].rotation.z=2.5+R(i)*.4}C.add(g);const q=ME._d.HUMANS.indexOf(g);if(q>=0)ME._d.HUMANS.splice(q,1)}catch(e){}};
 let n=0;const zl=i=>-15-i*21;// du monde devant les nez, entre les rames, et derrière
 for(let i=0;i<12;i++){const xn=68+i*3.2;for(let r=0;r<6;r++){n++;put(xn+7+r*4.6+R(n)*3.2,zl(i)-R(n+40)*17,Math.PI+(R(n+20)-.5)*1.3,n)}}
 for(let i=0;i<9;i++){n++;put(70+R(n)*16,-3-i*2.6,(R(n)<.5?1:-1)*(1.2+R(n+1)*.8),n)}
 try{const E=SY.emR;if(E){for(const c of E.coil)c.visible=true;E.mc.uniforms.uL.value=1;E.mc.uniforms.uV&&(E.mc.uniforms.uV.value=.5)}}catch(e){}
 return[L.length,L.map(q=>q[0].model),n,Y0]})()
