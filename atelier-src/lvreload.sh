# recharge la page sans reconstruire : bash lvreload.sh ultra
timeout 290 bash lvstart.sh ${1:-ultra} 2>&1 | grep -v -i "proxy\|allow\|README\|domains\|google\|test which" | tail -3;for f in camall pose feats quart dbg uni shad struct inn vill;do python3 lv.py file tests/live/$f.js >/dev/null;done;python3 lv.py ev "WEATHER.clouds=WEATHER.tc=.25;WEATHER.next=99;1" >/dev/null
