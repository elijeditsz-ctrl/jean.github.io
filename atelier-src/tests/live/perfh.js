/* coût des habitants : temps JS par image, triangles et appels dessinés */
(()=>{const R=XHUM.R;let tb=0,te=0,n=0;const q=XHUM;let tri=0,v=0,l=0;for(const e of R.lots.values())if(e&&e.im.visible){l++;tri+=e.im.count*e.im.geometry.index.count/3;v+=e.im.count}
 const t0=performance.now();for(let i=0;i<20;i++){q.begin();updatePeople3D(0);q.end()}const t1=performance.now();return JSON.stringify({lots:l,morceaux:v,tri:tri|0,msParImage:((t1-t0)/20).toFixed(2),n:q.C.n,g:q.C.g})})()
