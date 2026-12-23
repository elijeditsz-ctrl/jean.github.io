cd /home/claude/atelier; : > /tmp/all.log
for e in mac ultra gamer-pro mobile gratuite v15 ultime; do echo "== $e $(date +%T)" >> /tmp/all.log; timeout 600 python3 tests/live/one.py $e >> /tmp/all.log 2>&1 || echo "ECHEC $e" >> /tmp/all.log; done; echo FIN >> /tmp/all.log
