(()=>{const pn=window.__pn0||performance.now.bind(performance);let sd=7;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;const co=e=>e.len/(e.hw?2.6:e.ringE?.7:e.vf||1)+(e.virt?40:0);const O=[];let t1=0,t2=0,t3=0,m3=0;
for(let k=0;k<70;k++){const a=CITIES[Math.floor(rn()*21)],b=k%3?a:CITIES[Math.floor(rn()*21)];const A=[a.cx!=null?a.cx:a.x,a.cy!=null?a.cy:a.y],B=[b.cx!=null?b.cx:b.x,b.cy!=null?b.cy:b.y];A[0]+=(rn()-.5)*2400;A[1]+=(rn()-.5)*2400;B[0]+=(rn()-.5)*2400;B[1]+=(rn()-.5)*2400;
let t=pn();const s=XIA.startEdge(A[0],A[1],rn()*6);t1+=pn()-t;t=pn();const g=XIA.goalNode(B[0],B[1]);t2+=pn()-t;let c=-1,n=0;if(s&&g){t=pn();const R=XIA.route(s,g);const d=pn()-t;t3+=d;m3=Math.max(m3,d);if(R){c=0;R.forEach((e,i)=>{if(i)c+=co(e)+(R[i-1].b.sig?6:0)});n=R.length}}
O.push([s?s.e.id:-1,s?Math.round(s.s*10)/10:0,g?g.id:-1,Math.round(c*100)/100,n])}
return JSON.stringify({t1:t1/70,t2:t2/70,t3:t3/70,m3,O})})()
