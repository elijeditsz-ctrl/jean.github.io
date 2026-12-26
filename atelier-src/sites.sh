#!/bin/bash
# bash sites.sh ["message"] : refait les trois sites séparés (vidéos, fichiers, jeu) et publie ceux qui ont changé. Appelé par sync.sh.
cd /home/claude/atelier; python3 sites.py || exit 1
for r in tgvm-videos tgvm-fichiers tgvm-jeu; do D=/home/claude/sites/$r; git -C $D add -A
  if git -C $D diff --cached --quiet; then echo "$r : rien de nouveau"; continue; fi
  git -C $D commit -qm "${1:-Mise à jour}"; git -C $D push -q origin HEAD 2>&1 | grep -v -i -E "agent-proxy|negotiation" | tail -2; echo "$r : $(git -C $D log --oneline | head -1)"
done
