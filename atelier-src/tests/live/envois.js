/* que renvoie-t-on à la carte graphique à chaque image ? */
window.ENV=n=>{const gl=renderer.getContext(),A={};let tot=0;const b0=gl.bufferSubData,b1=gl.bufferData,t0=gl.texImage2D,t1=gl.texSubImage2D;let ob=null;const at=[];
 const rb=renderer.renderBufferDirect;
 gl.bufferSubData=function(t,o,d,a,l){const k=(d&&d.byteLength)||0,s=l!=null&&d.BYTES_PER_ELEMENT?l*d.BYTES_PER_ELEMENT:k;tot+=s;const e=(new Error).stack.split('\n').slice(2,9).map(x=>(x.match(/at ([\w.$]+)/)||[])[1]).filter(Boolean).slice(0,4).join('<');const q=A['sub '+k+' '+e]||(A['sub '+k+' '+e]=[0,0]);q[0]++;q[1]+=s;return b0.apply(this,arguments)};
 gl.texSubImage2D=function(){const q=A.texSub||(A.texSub=[0,0]);q[0]++;return t1.apply(this,arguments)};gl.texImage2D=function(){const q=A.texImage||(A.texImage=[0,0]);q[0]++;return t0.apply(this,arguments)};
 try{for(let i=0;i<n;i++)REG.pas(.033,1)}finally{delete gl.bufferSubData;delete gl.texSubImage2D;delete gl.texImage2D}
 return 'par image : '+(tot/n/1024).toFixed(0)+' Ko\n'+Object.entries(A).sort((a,b)=>b[1][1]-a[1][1]).slice(0,26).map(e=>(e[1][0]/n).toFixed(1)+' envois '+(e[1][1]/n/1024).toFixed(1)+' Ko  '+e[0]).join('\n')};1
