# 4 vues extérieures : bash tests/live/extcap.sh "SY" sortie [s]
S(){ python3 lv.py ev "$2" >/dev/null; sleep .4; python3 lv.py shot $O-$1.png >/dev/null; }
T=$1;O=$2
S 1 "extV($T,0,22,24,9,14,4)"; S 2 "extV($T,68,6,17,8,8,5)"; S 3 "extV($T,0,26,-14,16,16,3)"; S 4 "extV($T,0,-14,34,8,14,4)"
python3 mont.py $O.jpg $O-1.png $O-2.png $O-3.png $O-4.png
