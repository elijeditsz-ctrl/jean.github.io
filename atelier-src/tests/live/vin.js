/* VIN() : entre dans la villa par les vraies actions, puis VUP() monte au quatrième niveau ; VAC() liste les actions */
window.VAC=()=>ME._d.actions().map(a=>a.t);window.VDO=q=>{const a=ME._d.actions().find(a=>a.t.includes(q));if(!a)return'absent : '+VAC().join(' | ');a.fn();return'fait : '+a.t};
window.VPOZ=(X,Z)=>{const a=EWP(X,Z);ME.PL.x=a[0];ME.PL.y=a[1];return ME.PL.mode+' '+ME.PL.lv};
window.VIN=()=>{window.__camAll=0;ME._d.setMode('walk');VPOZ(-20,-10);return VDO('Entrer dans la villa')};
window.VCAM=(X,Z,h,X2,Z2,h2,t)=>{const a=EWP(X,Z),b=EWP(X2,Z2),H=ESTATE.H;window.__camAll=1;window.__fov=70;window.__cs=20;window.__camOv=[a[0],H+h,a[1],b[0],H+h2,b[1]];camera.position.set(a[0],H+h,a[1]);DAY.t=t||15;DAY.speed=0;return ME.PL.mode+' '+ME.PL.lv};1
