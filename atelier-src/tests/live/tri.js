/* TRI() : promesse → triangles et appels d'une image entière, plus durée CPU */
window.TRI=()=>new Promise(r=>{const i=renderer.info;i.autoReset=false;requestAnimationFrame(()=>{i.reset();const t=performance.now();requestAnimationFrame(()=>{const o=JSON.stringify({tri:i.render.triangles,appels:i.render.calls,ms:Math.round(performance.now()-t)});i.autoReset=true;r(o)})})});1
