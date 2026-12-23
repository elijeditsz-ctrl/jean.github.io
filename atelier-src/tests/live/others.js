// place chaque train sur un tronçon dégagé et le cadre
window.openS=(t)=>{const P=t.path;for(let s=3000;s<P.len;s+=350){let ok=1;for(let d=-500;d<=200;d+=50){const q=((s+d)%P.len+P.len)%P.len;if(hiddenAt(P,q)){ok=0;break}const p=pointAt(P,q);for(const w of[-40,-18,18,40])if(gH(p.x-Math.sin(p.a)*w,p.y+Math.cos(p.a)*w)>2.5){ok=0;break}if(!ok)break}if(ok)return s}return 3000};
window.byM=m=>trains.find(t=>t.model===m&&!t.__own);
window.__h4=null;XT.frame.push(()=>{const h=window.__h4;if(h){h.t.s=h.s;h.t.kmh=h.k;h.t.dwell=0}});
window.seeT=(m,back,fw,sd,h,la,lh)=>{const t=byM(m);if(!window.__h4||window.__h4.t!==t)window.__h4={t,s:openS(t),k:160};t.s=window.__h4.s;selectTrain(FOLLOW.indexOf(t));return[m,window.__h4.s|0,extV(t,back,fw,sd,h,la,lh)]};1
