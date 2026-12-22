window.__um=window.__um||updateMetro;updateMetro=dt=>window.__um(window.__pauseM?0:dt);window.__pauseM=true;
window.atStation=(m,i,dir,el)=>{const L=m.line,e=L.tt.find(e=>e.k==='dwell'&&e.i===i&&e.dir===dir)||L.tt.find(e=>e.k==='dwell');mT=e.t0+el-m.ph;mState(L,mT+m.ph,m.st);return [L.st[e.i].name,e.d]};
atStation(METRO_TRAINS[0],2,1,5)
