exec(open('/home/claude/atelier/tests/common.py').read())
STEPS=[START,
 ('js',"()=>{const T=__tg,A=T.AIRPORTS;T.D.startPlane(A[0],A[1]);return 1}",'avion'),('wait',3),
 ('js',"()=>{const T=__tg,G=T.D.RIDE.cab,out=[];G.traverse(o=>{if(!o.isMesh)return;o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;if(b.max.y>5.5)out.push([o.material.type,'#'+o.material.color.getHexString(),o.visible,b.min.y.toFixed(1),b.max.y.toFixed(1),b.min.z.toFixed(1),b.max.z.toFixed(1),o.material.side,o.material.fog])});return out}",'haut'),
 ('js',"()=>{const T=__tg;return [T.scene.fog&&('#'+T.scene.fog.color.getHexString()),T.scene.fog&&T.scene.fog.density]}",'fog'),
]
