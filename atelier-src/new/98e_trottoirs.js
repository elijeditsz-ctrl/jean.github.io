/* =====================================================================
   TROTTOIRS (3.7a) : les chaussures s'enfonçaient dans la chaussée et le trottoir des villes.
   Le sol suit maintenant ce qu'on voit : chaussée 0,30 — trottoir 0,50 — places 0,12 — pelouses 0,10 ;
   la marche du trottoir se monte en douceur.
   ===================================================================== */
const XTROT=(()=>{const RW=6.5,LT=5;let der=null;
  const dans=(c,x,y)=>{const t=c.town;return t&&c.grid&&Math.abs(x-t.x)<t.w/2+9&&Math.abs(y-t.y)<t.h/2+9};
  const ville=(x,y)=>{if(der&&dans(der,x,y))return der;for(const c of CITIES)if(dans(c,x,y))return der=c;return null};
  const rang=(V,v)=>{let a=0,b=V.length-1;if(!(v>=V[0]))return -1;while(a<b){const m=(a+b+1)>>1;if(V[m]<=v)a=m;else b=m-1}return a};
  const bloc=(c,k,j)=>{let A=c.grid.__bk;if(!A){A=c.grid.__bk=new Map();for(const b of c.grid.blocks)A.set(b.k*4096+b.j,b)}return A.get(k*4096+j)};
  /* hauteur du sol peint d'une ville, ou null si on n'est pas sur une rue, un trottoir ou un îlot */
  function haut(x,y){const c=ville(x,y);if(!c)return null;const G=c.grid,VX=G.VX,HY=G.HY,k=rang(VX,x),j=rang(HY,y),K=VX.length-1,J=HY.length-1;
    const kn=k>=0&&x-VX[k]<=RW?k:k<K&&VX[k+1]-x<=RW?k+1:-1,jn=j>=0&&y-HY[j]<=RW?j:j<J&&HY[j+1]-y<=RW?j+1:-1,V=(a,b)=>!!(G.hasV[a]&&G.hasV[a][b]),H=(b,a)=>!!(G.hasH[b]&&G.hasH[b][a]);
    if(kn>=0&&jn>=0)return V(kn,jn)||V(kn,jn-1)||H(jn,kn)||H(jn,kn-1)?.3:null;
    if(kn>=0)return V(kn,j)?.3:null;if(jn>=0)return H(jn,k)?.3:null;
    const B=bloc(c,k,j);if(!B||B.type==='vide')return null;const s=B.sd|0;
    if(s&1&&y-HY[j]-RW<=LT||s&2&&HY[j+1]-RW-y<=LT||s&4&&x-VX[k]-RW<=LT||s&8&&VX[k+1]-RW-x<=LT)return .5;return B.type==='plaza'?.12:.1}
  XT.sol=(prev=>(x,y,h)=>{const p=prev?prev(x,y,h):null;if(p!=null)return p;const r=haut(x,y);if(r==null||ME._d.deckAt(x,y,h)!=null)return null;const g=gH(x,y);if(g>r||g<SEA_LEVEL+.25)return null;
    return r})(XT.sol);
  /* le corps monte et descend la marche en douceur (le sol, lui, garde sa vraie hauteur) */
  let hs=null;function lisse(h,dt){if(!Number.isFinite(h))/* 3.8t : une hauteur inconnue pendant une image ne doit jamais rester collée au personnage */h=Number.isFinite(hs)?hs:0;if(!(Math.abs(h-hs)<=.75))hs=h;else hs+=(h-hs)*Math.min(1,(dt||0)*15);return hs}
  return{haut,ville,lisse}})();
