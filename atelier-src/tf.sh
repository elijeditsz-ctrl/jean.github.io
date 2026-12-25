#!/bin/bash
# construit, copie pour le tournage et relance le banc du tournage (8791)
cd /home/claude/atelier; bash bld.sh || exit 1; rm -rf tfilm; cp -r tsite tfilm; (nohup film/relance.sh > /tmp/rel.log 2>&1 </dev/null &); for i in $(seq 1 30); do sleep 5; grep -q "walk" /tmp/rel.log && break; done; tail -1 /tmp/rel.log; LVPORT=8791 SITEPORT=8773 python3 /tmp/init91.py
