# recharge ULTIME et entre dans la SYMPHOR : bash tests/live/symload.sh [edition]
bash lvstart.sh ${1:-ultime} 2>&1 | grep -v -i "proxy\|allow\|README\|domains\|google"
for f in sy camall sy2 incar; do python3 lv.py file tests/live/$f.js >/dev/null; done
python3 lv.py ev "window.__symHold=null;window.__camOv=null;DAY.speed=0;DAY.t=16;XT.frame.push(()=>{const h=window.__hold2;if(!h||!window.SY)return;SY.s=h.s;SY.kmh=h.k;SR.emt=SR.emt||{b:0,l:0,bc:0,lc:0};SR.emt.b=h.b?600:0;SR.emt.l=h.l?600:0;SY.ems={l:h.l||0,b:h.b||0}});window.__hold2={s:581600,k:300};boardSY(SY,1)"
python3 lv.py ev "XT.errs.map(e=>e.m+' '+(e.w||'')).slice(-6)"
