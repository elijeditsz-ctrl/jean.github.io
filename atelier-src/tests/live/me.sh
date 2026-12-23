# photos du personnage à l'intérieur : bash tests/live/me.sh
S(){ python3 lv.py ev "$2" >/dev/null; sleep .6; python3 lv.py shot shots/me/$1.png >/dev/null; }
mkdir -p shots/me
python3 lv.py ev "window.__hold2={s:581600,k:300,l:0,b:0};DAY.t=15.5;ME.PL.fp=false;1" >/dev/null
S 1 "inCar(1,-6.5,.2,1,0,{fp:false});yawOff=2.75;pitchOff=-.05;zoomMul=.95;1"
S 2 "inCar(1,-12.5,-.2,1,.15,{fp:false});yawOff=0;pitchOff=0;zoomMul=1.05;1"
S 3 "inCar(4,-8,.1,1,0,{fp:false});yawOff=2.9;pitchOff=0;zoomMul=1;1"
S 4 "inCar(2,-4.6,-.3,0,0,{fp:false});yawOff=2.55;pitchOff=0;zoomMul=.95;1"
S 5 "inCar(1,-13.2,.6,0,0,{fp:false});yawOff=2.4;pitchOff=0;zoomMul=1;1"
S 6 "window.__hold2={s:581600,k:940,l:1,b:1};inCar(5,-10,0,1,0,{fp:false});yawOff=0;zoomMul=1.1;1"
python3 mont.py shots/me/planche.jpg shots/me/1.png shots/me/2.png shots/me/3.png shots/me/4.png shots/me/5.png shots/me/6.png
