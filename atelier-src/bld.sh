#!/bin/bash
# construit le jeu et s'arrête net si une correction n'a pas trouvé son texte
cd /home/claude/atelier; O=$(python3 build.py 2>&1 | tail -2); echo "$O"; case "$O" in *"OK "*) exit 0;; *) echo "ÉCHEC DE LA CONSTRUCTION"; exit 1;; esac
