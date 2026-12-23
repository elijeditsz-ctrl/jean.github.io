# relance les serveurs du banc d'essai (après une coupure)
cd /home/claude/atelier
pgrep -f "http.server 8772" >/dev/null || (cd tsite && nohup python3 -m http.server 8772 >/tmp/h2.log 2>&1 &)
pgrep -f "http.server 8771" >/dev/null || (cd /home/claude/jean.github.io && nohup python3 -m http.server 8771 >/tmp/h1.log 2>&1 &)
pgrep -f "live.py" >/dev/null || (nohup python3 live.py >/tmp/live.log 2>&1 &)
sleep 2; pgrep -af "http.server|live.py"
