# bash tests/live/symcap.sh S out "t" : 4 vues de la rame (arrêt, lévitation, boost, large)
S=$1;O=$2
python3 lv.py ev "symShot(0,0,{s:$S,fw:26,sd:34,h:10,la:24,lh:3})" >/dev/null; sleep 1; python3 lv.py shot $O-0.png >/dev/null
python3 lv.py ev "symShot(1,0,{s:$S,fw:26,sd:34,h:10,la:24,lh:3})" >/dev/null; sleep 1; python3 lv.py shot $O-1.png >/dev/null
python3 lv.py ev "symShot(1,1,{s:$S,fw:26,sd:34,h:10,la:24,lh:3})" >/dev/null; sleep 1; python3 lv.py shot $O-2.png >/dev/null
python3 lv.py ev "symShot(1,1,{s:$S,fw:150,sd:110,h:50,la:200})" >/dev/null; sleep 1; python3 lv.py shot $O-3.png >/dev/null
python3 mont.py $O.jpg $O-0.png $O-1.png $O-2.png $O-3.png
