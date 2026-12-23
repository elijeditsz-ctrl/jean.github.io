// cadre la rame : dist, hauteur, angle ; b/l = niveaux forcés
window.symShot=(l,b,opt={})=>{const s=opt.s||20000;SY.s=s;SY.dwell=0;SY.vmax=950;SY.kmh=b?900:l?650:300;SR.emt=SR.emt||{b:0,l:0,bc:0,lc:0};SR.emt.b=b?600:0;SR.emt.l=l?600:0;SY.ems={l,b};window.__symO=opt;
 if(!window.__symHook){window.__symHook=1;XT.frame.push(()=>{if(!window.__symHold)return;SY.s=window.__symHold.s;SY.kmh=window.__symHold.k;if(!window.__camAll)return;const a=window.__symO||{},f=a.f||0,q=pointAt(SY.path,SY.s-(a.back||0)),n=[-Math.sin(q.a),Math.cos(q.a)],t=[Math.cos(q.a),Math.sin(q.a)];const cx=q.x+t[0]*(a.fw||60)+n[0]*(a.sd||50),cy=q.y+t[1]*(a.fw||60)+n[1]*(a.sd||50);const m=pointAt(SY.path,SY.s-(a.back||0)-(a.la||40));window.__camOv=[cx,MAGY+(a.h||14),cy,m.x,MAGY+(a.lh||5),m.y]})}
 window.__symHold={s,k:SY.kmh};return[l,b,s]};
symShot(0,0,{s:20000,fw:50,sd:46,h:12,la:40})
