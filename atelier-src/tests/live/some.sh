# bash some.sh ed1 ed2… : essai rapide de quelques éditions, journal /tmp/some.log
cd /home/claude/atelier; : > /tmp/some.log
for e in "$@"; do echo "== $e $(date +%T)" >> /tmp/some.log; timeout 900 python3 tests/live/one2.py $e >> /tmp/some.log 2>&1 || echo "ECHEC $e" >> /tmp/some.log; done; echo FIN >> /tmp/some.log
