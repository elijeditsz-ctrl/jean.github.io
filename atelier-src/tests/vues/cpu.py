import sys,json,os
sys.path.insert(0,'/home/claude/atelier')
from lv import call
ev=lambda c:call(c='ev',code=c)
ev(r"""window.CPU=n=>{const P=()=>window.__pn0.call(performance),gl=renderer.getContext(),p=new Uint8Array(4);const w={};const rb=renderer.renderBufferDirect;let cal=0,tri=0,ci=0,om=0,omt=0;
 renderer.renderBufferDirect=function(cam,sc,g,m,o,gr){const k=(g.index?g.index.count:g.attributes.position?g.attributes.position.count:0)/3;const q=(gr?gr.count/3:Math.min(k,g.drawRange.count/3))*(o.isInstancedMesh?o.count:1);if(sc===null){om++;omt+=q}else{cal++;tri+=q}return rb.apply(this,arguments)};
 const L=[];try{for(let i=0;i<n;i++){const t=P();render3D();L.push(P()-t);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p)}}finally{renderer.renderBufferDirect=rb}L.sort((a,b)=>a-b);
 const S=[];for(let i=0;i<30;i++){const t=P();REG.sim(1,.033);S.push(P()-t)}S.sort((a,b)=>a-b);
 return JSON.stringify({dessinJS:L[n>>1].toFixed(1),image:{appels:cal/n|0,triangles:(tri/n/1e3|0)+'k'},ombres:{appels:om/n|0,triangles:(omt/n/1e3|0)+'k'},jeuJS_med:S[15].toFixed(1),jeuJS_max:S[29].toFixed(1),programmes:renderer.info.programs.length})};1""")
for n,c in (('rue Port-Azur',"REG.decor({p:[CITIES[1].town.x+20,CITIES[1].town.y+9.8],h:12});1"),('rue Métropole',"REG.decor({p:[CITIES[0].town.x+20,CITIES[0].town.y+9.8],h:12});1"),('campagne',"REG.decor({p:[CITIES[1].town.x-9000,CITIES[1].town.y+3000],h:12});1")):
    ev(c)
    for i in range(5): ev("REG.pas(.1,1);REG.pas(.4,1);1")
    print(n,ev("CPU(6)"),flush=True)
