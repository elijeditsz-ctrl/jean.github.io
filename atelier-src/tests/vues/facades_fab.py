import re
J=open('/home/claude/atelier/jeu.js',encoding='utf-8').read().split('\n')
def i(d,a=0): return next(k for k in range(a,len(J)) if J[k].startswith(d))
B=[]
B+=["const THREE_=THREE,MOBILE=Q.get('ed')==='mobile',XED={k:Q.get('ed')||'chromebook',heavy:Q.get('ed')==='ultime'?1:0,detail:Q.get('ed')==='ultime'?1:0,dens:1,far:1},ANI=8,CTXS={t:0,n:0},NIGHTU={value:+(Q.get('n')||0)},FLOOR=6.6,GF=8.4,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;"]
B+=[l for l in J[:200] if l.startswith('const mulberry')or l.startswith('function mulberry')][:1]
a=i('const PERM=');B.append(J[a]);a=i('function ctex(');B+=J[a:a+3];a=i('function speck(');B.append(J[a])
a=i('const TNOISE=');B+=J[a:a+4]
a=i('const HOLEU=');b=i('// matériau ordinaire');B+=J[a:b]
a=i('const FACU=');b=i('/* lueur de nuit pour un matériau');B+=J[a:b]
a=i('function facadeSet(');b=i('function facadeMat(st)');B+=J[a:b]
open('/tmp/fac/code.js','w',encoding='utf-8').write('\n'.join(B));print(len(B),'lignes')
open('/tmp/fac/fac.html','w',encoding='utf-8').write('''<!doctype html><meta charset="utf-8"><body style="margin:0;background:#000"><script src="three.min.js"></script><script>const Q=new URLSearchParams(location.search);</script><script src="code.js"></script><script>
const W=1280,H=720,r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.82;r.physicallyCorrectLights=false;document.body.appendChild(r.domElement);
const N=NIGHTU.value,s=new THREE.Scene();s.background=new THREE.Color(N?'#0a1020':'#8fb6d8').convertSRGBToLinear();s.fog=new THREE.FogExp2(new THREE.Color(N?'#0a1020':'#c3d4e2').convertSRGBToLinear(),.00005);s.add(new THREE.HemisphereLight('#bcd4f0','#8a8478',N?.14:.45));const l=new THREE.DirectionalLight('#fff2dc',N?.1:2.0);l.position.set(+(Q.get('lx')||40),70,+(Q.get('lz')||60));s.add(l);
FACU.uLitK.value=.55;FACU.uTm.value=+(Q.get('t')||3);
{const w=new Uint8Array(4*16);const nt=new THREE.DataTexture(w,4,4,THREE.RGBAFormat);nt.needsUpdate=true;FACU.uNA.value=FACU.uNB.value=nt}
const st=+(Q.get('st')||4),L=+(Q.get('L')||70),HT=+(Q.get('H')||GF+FLOOR*10),m=facadeMat2(st);
const g=new THREE.BoxGeometry(1,1,1);g.translate(0,.5,0);const im=new THREE.InstancedMesh(g,m,2);const M=new THREE.Matrix4();M.compose(new THREE.Vector3(0,0,-20),new THREE.Quaternion(),new THREE.Vector3(L,HT,40));im.setMatrixAt(0,M);M.compose(new THREE.Vector3(L+20,0,-20),new THREE.Quaternion(),new THREE.Vector3(L*.6,HT*.8,40));im.setMatrixAt(1,M);im.setColorAt(0,new THREE.Color(1,1,1));im.setColorAt(1,new THREE.Color(1,1,1));im.frustumCulled=false;s.add(im);
const gr=new THREE.Mesh(new THREE.PlaneGeometry(400,400),new THREE.MeshStandardMaterial({color:'#8d8d8a',roughness:.95}));gr.rotation.x=-Math.PI/2;s.add(gr);
const c=new THREE.PerspectiveCamera(+(Q.get('f')||55),W/H,.1,3000);c.position.set(+(Q.get('x')||-20),+(Q.get('y')||4.6),+(Q.get('z')||9));c.lookAt(+(Q.get('tx')||10),+(Q.get('ty')||4.2),+(Q.get('tz')||0));r.render(s,c);r.render(s,c);/*BANCM*/if(Q.get('b')){const gl=r.getContext(),px=new Uint8Array(4);const t=performance.now();for(let i=0;i<8;i++){r.render(s,c);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px)}console.error('BANC '+((performance.now()-t)/8).toFixed(1))}
const D=(r.info.programs||[]).map(p=>p.diagnostics?p.diagnostics:null).filter(Boolean);if(D.length)console.error('shader '+JSON.stringify(D).slice(0,1500));
</script></body>''')
