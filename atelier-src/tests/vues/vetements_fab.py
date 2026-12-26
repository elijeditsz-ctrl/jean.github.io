import re
J=open('/home/claude/atelier/jeu.js',encoding='utf-8').read()
i=J.index('function mergeGeos(list)');j=J.index('\nfunction ',i+10) if J.find('\nfunction ',i+10)>0 else i+3000
mg=J[i:j];m=re.search(r'(const ihash=.*|function ihash.*)',J).group(0)
v=open('/home/claude/atelier/new/97ba_vetements.js',encoding='utf-8').read()
open('/tmp/vet/man.html','w',encoding='utf-8').write('''<!doctype html><meta charset="utf-8"><body style="margin:0"><script src="three.min.js"></script><script>const MOBILE=false,XED={detail:0};
'''+mg+'\n'+m+'\n'+v+'''
const Q=new URLSearchParams(location.search),W=1280,H=720,r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.outputEncoding=THREE.sRGBEncoding;r.toneMapping=THREE.ACESFilmicToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;document.body.appendChild(r.domElement);
const s=new THREE.Scene();s.background=new THREE.Color('#d8d4cc').convertSRGBToLinear();s.add(new THREE.HemisphereLight('#ffffff','#b8b0a4',.7));const l=new THREE.DirectionalLight('#fff',1.5);l.position.set(6,12,9);l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{left:-9,right:9,top:9,bottom:-9});s.add(l);
const B={put(k,g){const c=k.split('|')[0];const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:new THREE.Color(c).convertSRGBToLinear(),roughness:/inox/.test(k)?.3:/laque/.test(k)?.35:.9,metalness:/inox/.test(k)?.8:0,side:/tissu|cuir/.test(k)?2:0}));m.castShadow=m.receiveShadow=true;s.add(m)}};
const h=+(Q.get('h')||0);
XVET.mannequin(B,-4.8,0,0,h,'robe',['#c8324a','#2b1a14']);XVET.mannequin(B,-1.6,0,0,h,'tee',['#f2c230','#2f4a6e']);XVET.mannequin(B,1.6,0,0,h,'veste',['#1f2a44','#3a3f48','#ffffff','#273456']);XVET.mannequin(B,4.8,0,0,h,'jupe',['#ffffff','#3f8f5a']);
const f=new THREE.Mesh(new THREE.PlaneGeometry(40,40),new THREE.MeshStandardMaterial({color:'#b89a78'}));f.rotation.x=-Math.PI/2;f.receiveShadow=true;s.add(f);
const c=new THREE.PerspectiveCamera(+(Q.get('f')||32),W/H,.1,100);c.position.set(+(Q.get('x')||0),+(Q.get('y')||2.6),+(Q.get('z')||11));c.lookAt(+(Q.get('tx')||0),+(Q.get('ty')||2.1),0);r.render(s,c);console.error('INFO '+r.info.render.triangles);
</script></body>''')
