/* ============================================================
   MÉMOIRE GRAPHIQUE (3.8g) — normales et coordonnées de texture rangées
   sur 4 octets au lieu de 12 et 8 au moment de l'envoi à la carte graphique.
   Les tableaux du jeu ne changent pas ; même image, un quart de mémoire en moins.
   Appelé par la bibliothèque 3D (voir LIB dans build.py).
   ============================================================ */
(()=>{const G=globalThis,ST=G.XQZ={n:0,oct:0,maj:0,non:0};let tmp=null;
  const norm=(a,n)=>{const b=new Uint32Array(n);for(let i=0,j=0;i<n;i++,j+=3){let x=a[j],y=a[j+1],z=a[j+2];if(!(x<=1.001&&x>=-1.001&&y<=1.001&&y>=-1.001&&z<=1.001&&z>=-1.001))return null;
      x=Math.round(x*511);y=Math.round(y*511);z=Math.round(z*511);b[i]=((z&1023)<<20|(y&1023)<<10|(x&1023))>>>0}return b};
  const coor=(a,n)=>{const m=n*2;for(let i=0;i<m;i++){const v=a[i];if(!(v>=0&&v<=1))return null}const b=new Uint16Array(m);for(let i=0;i<m;i++)b[i]=Math.round(a[i]*65535);return b};
  const borne=(a,n)=>{const m=n*2,b=new Uint16Array(m);for(let i=0;i<m;i++)b[i]=Math.round(Math.min(1,Math.max(0,a[i]))*65535);return b};
  /* premier envoi : rend null si l'attribut doit rester comme avant */
  G.__QZ=(gl,at,nm)=>{if(nm!=='normal'&&nm!=='uv')return null;const a=at.array,n=at.count;if(!(a instanceof Float32Array)||at.isInstancedBufferAttribute||at.usage!==35044||n<24||at.__nq||a.length!==n*at.itemSize)return null;
    const N=nm==='normal';if(at.itemSize!==(N?3:2))return null;const b=N?norm(a,n):coor(a,n);if(!b){ST.non++;return null}
    const buf=gl.createBuffer();gl.bindBuffer(34962,buf);gl.bufferData(34962,b,35044);ST.n++;ST.oct+=a.byteLength-b.byteLength;at.onUploadCallback();
    return{buffer:buf,type:N?36255:5123,bytesPerElement:N?4:2,version:at.version,q:N?4:2}};
  /* mise à jour d'un attribut déjà rangé */
  G.__QU=(gl,at,s)=>{const a=at.array;if(!a)return;ST.maj++;const n=at.count;let b;if(s.q===4){b=norm(a,n);if(!b){const c=new Float32Array(a.length);for(let i=0;i<n*3;i+=3){const l=Math.hypot(a[i],a[i+1],a[i+2])||1;c[i]=a[i]/l;c[i+1]=a[i+1]/l;c[i+2]=a[i+2]/l}b=norm(c,n)}}else b=coor(a,n)||borne(a,n);
    if(b){gl.bindBuffer(34962,s.buffer);gl.bufferSubData(34962,0,b)}};
})();
