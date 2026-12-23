# bash lvstart.sh <edition> [metro]
cd /home/claude/atelier
python3 lv.py load ${1:-ultime} ${LVW:-960} ${LVH:-540} && python3 lv.py file tests/lv_helpers.js >/dev/null
python3 lv.py js "()=>{__tg.take();const k=[...document.querySelectorAll('button')].find(b=>/Passer le tutoriel/.test(b.textContent));if(k)k.click();__tg.D.closeDlgIf();HUI();__tg.PL.money=5e9;return __tg.PL.mode}"
if [ "$2" = metro ]; then python3 lv.py file tests/live/m1.js; sleep 2; for f in mt mcd mc stc; do python3 lv.py file tests/live/$f.js >/dev/null; done; fi
python3 lv.py ev "XT.errs.map(e=>e.m).slice(-5)"
