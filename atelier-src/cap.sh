# bash cap.sh sortie.jpg "expr1" "expr2"… : pose + capture + planche
o=$1;shift;i=0;L="";for q in "$@"; do python3 lv.py ev "$q";sleep ${W:-4};python3 lv.py shot shots/cap/$i.png >/dev/null;L="$L shots/cap/$i.png";i=$((i+1));done;python3 mont.py $o $L;python3 lv.py ev "XT.errs.map(e=>e.m+' '+(e.s||'').slice(0,160)).slice(-4)"
