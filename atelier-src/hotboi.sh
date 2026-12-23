# recharge à chaud la tenue du verre : bash hotboi.sh
cd /home/claude/atelier; sed 's/^const XBOI=(()=>{/window.XB2=(()=>{/' new/93j_boissons.js > /tmp/hotboi.js; echo ';Object.assign(XBOI,XB2);1' >> /tmp/hotboi.js; python3 lv.py file /tmp/hotboi.js
