# relance les serveurs du banc d'essai (après une coupure)
A=/home/claude/atelier
up(){ (echo > /dev/tcp/127.0.0.1/$1) >/dev/null 2>&1; }
# chaque groupe ferme ses propres sorties : sinon un « | tail » derrière ce script attend pour toujours
{ up 8772 || setsid nohup bash -c "cd $A/tsite && exec python3 -m http.server 8772" >/tmp/h2.log 2>&1 </dev/null; } >/dev/null 2>&1 </dev/null &
{ up 8771 || setsid nohup bash -c "cd /home/claude/jean.github.io && exec python3 -m http.server 8771" >/tmp/h1.log 2>&1 </dev/null; } >/dev/null 2>&1 </dev/null &
{ up 8790 || setsid nohup bash -c "cd $A && exec python3 live.py" >/tmp/live.log 2>&1 </dev/null; } >/dev/null 2>&1 </dev/null &
sleep 2; for p in 8772 8771 8790; do up $p && echo "$p ok" || echo "$p KO"; done
