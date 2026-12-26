/* =====================================================================
   RENDU 3D — véhicules (berlines, citadines, SUV, utilitaires, bus, camions, vélos), feux tricolores, réverbères
   ===================================================================== */
await PROG(.66,'Voitures, bus et camions…');
// carrosserie extrudée (profil latéral arrondi) + vitrage + roues + feux ; couleurs par sommet, teinte par instance
const carModel=k=>XAUTO.trafficGeo(k);
const BUSC=['#2a78c2','#d4237a','#3f8f5a'];
const bikeGeoV=mergeGeos([vcCyl(.82,.09,1.05,.84,0,'#151515',16),vcCyl(.82,.09,-1.05,.84,0,'#151515',16),vcBox(2.0,.1,.1,0,1.25,0,'#ffffff',-.12),vcBox(.1,1.1,.1,-.35,1.35,0,'#ffffff',.25),vcBox(1.3,.09,.09,-.6,.95,0,'#ffffff',.5),
  vcBox(.1,.95,.1,.95,1.3,0,'#ffffff',-.3),vcBox(.12,.08,1.0,.8,1.82,0,'#222222'),vcBox(.55,.1,.3,-.5,1.95,0,'#222222')]);
const carCols=['#b8201a','#1f4f9a','#e9e9e9','#1b1d22','#c9a227','#2f6b45','#8d9399','#5d3a8a','#c46a24','#d9d4c8','#f2f2f0','#2a2d33','#6b0f12','#3a5f8a','#f0c419','#4a7a8c'];
const VTYPES={police:{len:8.6},pickup:{len:9.6},sport:{len:9.0},moto:{len:3.2},taxi:{len:8.6},sedan:{len:8.6},hatch:{len:7.5},suv:{len:8.8},van:{len:9.5},bus:{len:22},truck:{len:16.6},bike:{len:2.2}};
const VSC=(MOBILE&&!XED.heavy?.5:1)*XED.traf,vehicles=[];
const cityE=TE.filter(e=>e.street&&e.len>20),roadE=TE.filter(e=>!e.street&&!e.ringE&&!e.hw&&!e.village&&e.len>40),hwE=TE.filter(e=>e.hw&&e.len>60),villE=TE.filter(e=>e.village&&e.len>20);
function spawnV(type,pool){if(!pool.length)return;for(let tries=0;tries<40;tries++){const e=pool[(Math.random()*pool.length)|0],len=VTYPES[type].len,s=4+Math.random()*Math.max(1,e.len-8);
    if(type!=='bike'&&e.cars.some(c=>Math.abs(c.s-s)<(c.len+len)/2+6))continue;
    const vmax=type==='moto'?34+Math.random()*10:type==='sport'?36+Math.random()*10:type==='police'?34+Math.random()*6:type==='bike'?11+Math.random()*4:type==='bus'?22:type==='truck'?30+Math.random()*6:30+Math.random()*10;
    const v={type,e,s,len,v:0,vmax,ci:(Math.random()*3)|0,col:type==='police'?'#ffffff':type==='moto'?['#c8102e','#1b1d22','#f2c230','#2c6fd6','#e9e9e9','#3f8f5a'][(Math.random()*6)|0]:type==='taxi'?'#f2c230':type==='bus'?'#ffffff':type==='truck'?['#f1f1ef','#c8302a','#2f5f9a','#e3b23c'][(Math.random()*4)|0]:carCols[(Math.random()*carCols.length)|0],k:0,tr:null,bc:['#c8302a','#2c6fd6','#e8e8e8','#2f6b45','#f2b33d','#1b1d22'][(Math.random()*6)|0]};
    v.nx=pickNext(e);if(type==='bike')(e.bikes||(e.bikes=[])).push(v);else e.cars.push(v);vehicles.push(v);return v}}
const carKinds=()=>{const r=Math.random();return r<.36?'sedan':r<.6?'hatch':r<.76?'suv':r<.84?'van':r<.9?'pickup':r<.95?'sport':'moto'};
for(const c of CITIES){const pool=cityE.filter(e=>e.a.city===c.idx),T=c.town,core=T?pool.filter(e=>Math.abs(e.a.x-T.x)<T.w*.28&&Math.abs(e.a.y-T.y)<T.h*.28):[],n=Math.round((c.id==='M'?640:340)*VSC);for(let i=0;i<n;i++)spawnV(carKinds(),core.length&&i%2?core:pool);for(let i=0;i<Math.round((c.id==='M'?44:18)*VSC);i++)spawnV('taxi',core.length&&i%3?core:pool);for(let i=0;i<Math.round((c.id==='M'?16:6)*VSC);i++)spawnV('police',core.length&&i%2?core:pool);for(let i=0;i<Math.round((c.id==='M'?22:12)*VSC);i++)spawnV('bus',core.length&&i%2?core:pool);for(let i=0;i<Math.round((c.id==='M'?70:38)*VSC);i++)spawnV('bike',pool)}
for(let i=0;i<Math.round(260*VSC);i++)spawnV(carKinds(),roadE);for(let i=0;i<Math.round(60*VSC);i++)spawnV('truck',roadE);
for(let i=0;i<Math.round(200*VSC);i++)spawnV(Math.random()<.75?carKinds():'truck',hwE);for(let i=0;i<Math.round(60*VSC);i++)spawnV(carKinds(),villE);
for(const v of vehicles)if(v.e.hw){v.vmax*=2.3}
for(const e of TE)e.cars.sort((a,b)=>b.s-a.s);
const vmat=std(null,{vertexColors:true,roughness:.32,metalness:.35,envMapIntensity:1.1}),bmat=std(null,{vertexColors:true,roughness:.45,metalness:.12});
const vcount=t=>vehicles.filter(v=>v.type===t).length;
// une série d'images par modèle (14b_autos2) : même matière que les voitures proches, donc phares et feux visibles de loin la nuit
const VM=VEHG.flotte(vcount,bikeGeoV);
const VE=new THREE.Euler(0,0,0,'YZX'),VQ=new THREE.Quaternion(),VPOS=[0,0,0,0,0];
function blockedAhead(c,e){const n=e.b;if(n.sig){const st=sigState(n,e.axis);if(st==='R')return true;if(st==='Y'){const d=e.len-c.s;return d>c.v*c.v/90+2}return false}
  if(n.ring&&!e.ringE){for(const f of n.ins)if(f.ringE){for(const o of f.cars)if(o.s>f.len-26)return true}for(const f of n.outs)if(f.ringE){for(const o of f.cars)if(o.s<9)return true}}return false}
function moveV(c,dt,bike){const e=c.e;let gap=1e9;
  if(!bike){const L=e.cars;let i=L.indexOf(c);while(i>0&&L[i-1].s<c.s){L[i]=L[i-1];L[--i]=c}/* la file reste rangée sans tout retrier */if(i>0){const l=L[i-1];gap=l.s-c.s-(l.len+c.len)/2}
    else if(c.nx){const t=trans(e,c.nx),last=c.nx.cars[c.nx.cars.length-1];if(last)gap=(e.len-c.s)+t.len+last.s-(last.len+c.len)/2}}
  if(c.s>=0){const stopD=e.len-c.s-c.len/2-1;if(stopD>-.3&&stopD<70&&blockedAhead(c,e))gap=Math.min(gap,Math.max(0,stopD))}
  // le joueur (à pied ou en voiture) devant le véhicule : il freine et klaxonne
  {const O=window.__plObs;if(O&&c.wx!=null&&Math.abs(O[0]-c.wx)<60&&Math.abs(O[1]-c.wz)<60){const dx=O[0]-c.wx,dy=O[1]-c.wz,ca=Math.cos(c.wa),sa=Math.sin(c.wa),ah=dx*ca+dy*sa,lt=-dx*sa+dy*ca,hw=(c.type==='bike'?.8:2.3)+O[2]+.6;
    if(ah>0&&ah<45&&Math.abs(lt)<hw){gap=Math.min(gap,Math.max(0,ah-c.len/2-O[2]-1.5));if(c.v>4&&ah<30&&!(c.hk>0)){c.hk=4;window.__honk=performance.now()}}}if(c.hk>0)c.hk-=dt}
  let vt=c.vmax*(bike?1:Math.min(e.vf,c.e.hw?1:e.vf));if(c.s<0&&c.tr)vt=Math.min(vt,c.tr.vmax*(bike?.9:1)*(e.hw?2:1));else if(c.nx&&e.len-c.s<30){const t=trans(e,c.nx);vt=Math.min(vt,t.vmax*(e.hw&&c.nx.hw?2:1)+(e.len-c.s)*.9)}
  vt=Math.min(vt,Math.sqrt(Math.max(0,2*55*(gap-2.5))));c.v+=Math.max(-90*dt,Math.min(24*dt,vt-c.v));if(gap<.8)c.v=0;if(c.v<0)c.v=0;c.s+=c.v*dt;
  if(c.s>=e.len&&c.nx){const f=c.nx,t=trans(e,f);const arr=bike?e.bikes:e.cars,i=arr.indexOf(c);if(i>=0)arr.splice(i,1);c.s=c.s-e.len-t.len;c.e=f;c.tr=t;c.k=0;c.nx=pickNext(f);if(bike)(f.bikes||(f.bikes=[])).push(c);else f.cars.push(c)}
  else if(c.s>=e.len){c.s=e.len}}
/* feux de chaque véhicule : stop quand il ralentit, clignotant avant de tourner */
function feux(v,dt){const pv=v.pv==null?v.v:v.pv,ac=dt>0?(v.v-pv)/dt:0;v.pv=v.v;v.ac=(v.ac||0)+(ac-(v.ac||0))*Math.min(1,dt*6);const st=(v.ac<-3.5||v.v<.4)?1:0;v.br=(v.br||0)+(st-(v.br||0))*Math.min(1,dt*9);
  let t=0;if(v.type!=='bike'){if(v.s<0&&v.tr)t=v.tu||0;else if(v.nx&&v.e.len-v.s<44){const d=wrapA(v.nx.hStart-v.e.hEnd);t=d>.45?1:d<-.45?-1:0;v.tu=t}else v.tu=0}v.cl=t}
const feuxI=(a,n,v)=>{const o=n*4;a[o]=v.br||0;a[o+1]=v.cl<0?1:0;a[o+2]=v.cl>0?1:0;a[o+3]=v.type==='police'?1:0};
function poseV(v,x,y,z,a,p,cnt){const vk=v.vk||(v.vk=VKV(v)),m=VM[vk]||VM.sedan,n=cnt[vk]++;if(n>=m.instanceMatrix.count)return;VE.set(0,-a,Math.atan(p));VQ.setFromEuler(VE);VP.set(x,y,z);VS.set(1,1,1);M4.compose(VP,VQ,VS);m.setMatrixAt(n,M4);m.setColorAt(n,LC(v.type==='bike'?v.bc:v.type==='bus'?BUSC[v.ci||0]:v.col));if(m.userData.iL)feuxI(m.userData.iL.array,n,v)}
let TFN=0;const TAC=new Float32Array(16);
function updateTraffic(dt){simClock+=dt;if(XCARN)XCARN.begin(dt);
  /* loin de toi (autres villes, autres routes), un véhicule avance une image sur seize, d'un pas seize fois plus long : même circulation, seize fois moins de calcul */
  TFN=(TFN+1)&15;for(let k=0;k<16;k++)TAC[k]+=dt;const dtL=Math.min(.5,TAC[TFN]);TAC[TFN]=0;
  for(let i=0,n=vehicles.length;i<n;i++){const v=vehicles[i];if(v.pr)moveV(v,dt,v.type==='bike');else if((i&15)===TFN)moveV(v,dtL,v.type==='bike')}
  const far=cs.dist>6500,R=Math.max(1500,cs.dist*3.2),R2=R*R,NR2=(R+320)**2,cnt={};for(const k in VM)cnt[k]=0;
  if(!far)for(let i=0,n=vehicles.length;i<n;i++){const v=vehicles[i];if(!v.pr&&(i&15)!==TFN)continue;const P=v.s<0&&v.tr?transPt(v.tr,Math.max(0,Math.min(1,(v.s+v.tr.len)/v.tr.len)),VPOS):edgePt(v.e,v.s,v,VPOS);let x=P[0],z=P[1];const a=P[3];
    if(v.type==='bike'){x+=-Math.sin(a)*2.3;z+=Math.cos(a)*2.3}v.wx=x;v.wz=z;v.wy=P[2];v.wa=a;const q=(x-cs.tx)**2+(z-cs.ty)**2;v.pr=q<NR2;if(q>R2){v.vis=false;continue}v.vis=true;if(v===window.__rideHide)continue;
    feux(v,dt);if(window.__vu&&!window.__vu(x,P[2],z,12))continue;/* 3.8 : derrière toi, il roule mais on ne le dessine pas */if(XCARN&&XCARN.put(v,x,P[2]+.34,z,a,P[4]||0,dt))continue;poseV(v,x,P[2]+.34,z,a,P[4]||0,cnt)}
  if(XCARN)XCARN.end(cnt,poseV);
  for(const k in VM){const n=Math.min(cnt[k],VM[k].instanceMatrix.count);VM[k].count=n;if(!n)continue;VM[k].instanceMatrix.needsUpdate=true;if(VM[k].instanceColor)VM[k].instanceColor.needsUpdate=true;const a=VM[k].userData.iL;if(a){a.updateRange.offset=0;a.updateRange.count=n*4;a.needsUpdate=true}}updateLights()}
/* feux tricolores (toutes les villes) */
const sigPoles=[];for(const n of TN)if(n.sig)for(const e of n.ins){const h=e.hEnd,px=n.x-Math.cos(h)*12.8-Math.sin(h)*8.6,pz=n.y-Math.sin(h)*12.8+Math.cos(h)*8.6;sigPoles.push({n,e,x:px,z:pz,h})}
const TLMAX=MOBILE?500:1100,/* 3.8o : vrais feux : mât mouluré, boîtier avec casquettes, plaque noire à bord blanc, lentilles rondes (elles restaient blanches : couleurs ignorées) */
  tlPole=inst(new THREE.LatheGeometry([[.42,0],[.42,.03],[.30,.06],[.26,.16],[.17,.19],[.14,1],[.0,1.003]].map(q=>new THREE.Vector2(q[0],q[1])),9),std('#2f3338',{metalness:.6,roughness:.45}),TLMAX,true),
  tlHead=inst((()=>{const D='#17191c',L=[{s:[.55,2.36,.80],p:[0,0,0],c:D},{s:[.05,2.86,1.24],p:[.29,0,0],c:'#e8ebee'},{s:[.05,2.86,1.24],p:[.342,0,0],c:'#1b1e22'},{s:[.06,2.72,1.10],p:[.275,0,0],c:'#0c0d0f'},{s:[.42,1.0,.5],p:[0,-2.75,0],c:D},{s:[.05,.30,.30],p:[-.22,-2.53,0],c:'#5a1410'},{s:[.05,.30,.30],p:[-.22,-2.95,0],c:'#0f5a2c'},{s:[.22,.5,.24],p:[-.1,-4.1,0],c:'#f2c230'}];for(let i=0;i<3;i++){const g=new THREE.CylinderGeometry(.30,.30,.34,10,1,true,Math.PI*.92,Math.PI*1.16);g.rotateZ(Math.PI/2);L.push({g,p:[-.42,.75-i*.72,0],c:D})}return partsGeo(L)})(),std(null,{vertexColors:true,roughness:.5,side:THREE.DoubleSide}),TLMAX,true);
const tlLamp=inst(new THREE.CylinderGeometry(.25,.25,.07,14).rotateZ(Math.PI/2),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}),TLMAX*3,false);tlLamp.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(TLMAX*9).fill(.05),3);
const SPH=new SHash(400);sigPoles.forEach(p=>SPH.add(p.x,p.z,p));let tlKey='',tlNear=[];
const TLC={R:[SC('#ff2a1f'),SC('#2a0806'),SC('#06200c')],Y:[SC('#2a0806'),SC('#ffb21a'),SC('#06200c')],G:[SC('#2a0806'),SC('#2a1c04'),SC('#3dff74')]};
let tlT=0;function updateLights(){tlT-=1;if(tlT>0)return;tlT=6;const key=Math.round(cs.tx/150)+','+Math.round(cs.ty/150);if(cs.dist>3000){tlPole.count=tlHead.count=tlLamp.count=0;tlKey='';return}
  if(key!==tlKey){tlKey=key;tlNear=[];SPH.each(cs.tx,cs.ty,1300,p=>{if(tlNear.length<TLMAX&&(p.x-cs.tx)**2+(p.z-cs.ty)**2<1300*1300){p.__i=-1;tlNear.push(p)}});
    tlNear.forEach((p,i)=>{setI(tlPole,i,p.x,0,p.z,1,5.6,1);setI(tlHead,i,p.x,6.6,p.z,1,1,1,-p.h);for(let k=0;k<3;k++){const fx=-Math.cos(p.h)*.28,fz=-Math.sin(p.h)*.28;setI(tlLamp,i*3+k,p.x+fx,7.35-k*.72,p.z+fz,1,1,1,-p.h)}});
    tlPole.count=tlHead.count=tlNear.length;tlLamp.count=tlNear.length*3;tlPole.instanceMatrix.needsUpdate=tlHead.instanceMatrix.needsUpdate=tlLamp.instanceMatrix.needsUpdate=true}
  /* 3.8s : seuls les feux qui changent sont repeints */let ch=false;tlNear.forEach((p,i)=>{const st=sigState(p.n,p.e.axis);if(p.__st===st&&p.__i===i)return;p.__st=st;p.__i=i;ch=true;const c=TLC[st];for(let k=0;k<3;k++)tlLamp.setColorAt(i*3+k,c[k])});if(ch&&tlLamp.instanceColor)tlLamp.instanceColor.needsUpdate=true}
/* réverbères des villes */
{const lpM=std('#3f444a',{metalness:.6,roughness:.5}),lhM=std('#fff7da',{emissive:SC('#ffe9b0'),emissiveIntensity:.25});window.__lampM=lhM;for(const c of CITIES){const L=LAMPS.filter(l=>l[3]===c.idx);if(!L.length)continue;const t=c.town,bx=[t.x-t.w/2-100,t.y-t.h/2-100,t.x+t.w/2+100,t.y+t.h/2+100,6,20];
  const lp=instB(new THREE.CylinderGeometry(.2,.28,1,6,1,true).translate(0,.5,0),lpM,L.length,true,bx),/* 3.8l : bras fin, coque sombre et plaque lumineuse mince ; lanterne dans les villes de charme (avant : un gros bloc beige) */an=[1,2,3,5,8,9,11,14,17,19].includes(c.idx)?'B':'A',LG=window.__lampG||(window.__lampG={A:[mergeGeos([new THREE.BoxGeometry(2.5,.17,.17).translate(-1.2,11.12,0),new THREE.BoxGeometry(1.7,.15,.62).translate(-3.05,11.06,0)]),new THREE.BoxGeometry(1.35,.07,.5).translate(-3.1,10.95,0)],B:[mergeGeos([new THREE.BoxGeometry(3.0,.12,.12).translate(-1.5,11.12,0),new THREE.BoxGeometry(.7,.16,.7).translate(-3.05,10.52,0),new THREE.BoxGeometry(.08,.6,.08).translate(-3.05,10.8,0)]),new THREE.BoxGeometry(.52,.86,.52).translate(-3.05,9.96,0)]}),la=instB(LG[an][0],lpM,L.length,false,bx),lh=instB(LG[an][1],lhM,L.length,false,bx);
  L.forEach(([x,y,o],i)=>{setI(lp,i,x,.5,y,1,10.5,1);for(const q of[la,lh])setI(q,i,x,0,y,1,1,1,o?-Math.PI/2:0)})}}

