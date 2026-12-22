cd /home/claude/atelier
python3 lvmod.py new/92_metro.js "{const o=(window.XMETRO||XMETRO).orig;(window.XMETRO||XMETRO).reset();if(o){buildMetroTrain=o.b;placeMetro=o.p;metroPeople=o.q}for(const m of METRO_TRAINS){if(m.cd0)m.camDirect=m.cdO||m.cd0;m.cd0=null}}"
python3 lv.py file tests/live/mcd.js
