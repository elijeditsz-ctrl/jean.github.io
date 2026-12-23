# recharge ULTRA et cadre la SYMPHOR dehors
timeout 300 bash tests/live/symload.sh ${1:-ultra} | grep -v "^\[agent" ; for f in ext camall; do python3 lv.py file tests/live/$f.js >/dev/null; done
python3 lv.py ev "TWALK.stop();window.__hold2={s:581600,k:300,l:0,b:0};SR.fin='perle';XFLEET.ensure(SR);DAY.t=15;selectTrain(FOLLOW.indexOf(SY));SY.edition"
