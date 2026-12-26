# copie les sources de l'atelier dans le dépôt (sans secret ni captures) et publie
set -e
D=/home/claude/jean.github.io/atelier-src
mkdir -p $D/new $D/tests
cp build.py patches.py harness.py mont.py sync.sh $D/ ; cp new/*.js $D/new/ ; cp tests/*.py $D/tests/ 2>/dev/null || true
cp *.py *.sh NOTES.md $D/ 2>/dev/null || true; mkdir -p $D/testhooks $D/tests/live $D/new/early; cp testhooks/*.js $D/testhooks/; cp tests/live/*.js $D/tests/live/; cp new/early/*.js $D/new/early/ 2>/dev/null || true; mkdir -p $D/override $D/net $D/dossier; mkdir -p $D/attente; cp attente/*.js $D/attente/ 2>/dev/null || true; cp dossier/DOSSIER-*.pdf dossier/dossier.py $D/dossier/ 2>/dev/null || true; cp override/*.js $D/override/ 2>/dev/null || true; cp /home/claude/net/*.js /home/claude/net/*.html $D/net/ 2>/dev/null || true
mkdir -p $D/film/ep/yt; cp film/ep/*.py film/ep/*.js $D/film/ep/ 2>/dev/null || true; cp film/ep/yt/*.py film/ep/yt/*.json $D/film/ep/yt/ 2>/dev/null || true
mkdir -p $D/film/plans $D/ultimate; cp film/*.py film/*.js film/vue.c $D/film/ 2>/dev/null || true; cp film/plans/* $D/film/plans/ 2>/dev/null || true; cp -r ultimate/*.py ultimate/LISEZ-MOI.txt ultimate/base $D/ultimate/ 2>/dev/null || true
P="CREA-";P="${P}BYUK";if grep -rl "$P" $D /home/claude/jean.github.io --include=* -s | grep -v "/.git/"; then echo "SECRET TROUVÉ : arrêt"; exit 1; fi
mkdir -p $D/tests/vues; cp tests/vues/* $D/tests/vues/
python3 sites.py >/tmp/sites.txt || { cat /tmp/sites.txt; exit 1; }   # les trois sites séparés et les liens de la galerie
A=-A;if [ "$1" = "--src" ]; then shift;A=atelier-src;fi
# SANS="galerie" bash pub.sh … : publie tout sauf ce dossier
cd /home/claude/jean.github.io && if [ -n "$SANS" ]; then git add -A -- . ":(exclude)$SANS"; else git add $A; fi && git commit -qm "${1:-atelier 3.3}" && git push -q origin HEAD 2>&1 | tail -2; git log --oneline | head -1
bash /home/claude/atelier/sites.sh "${1:-atelier}" | tail -3
