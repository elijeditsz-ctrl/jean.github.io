#!/bin/bash
# bash pub.sh "lettre du cache" "message" "<li>…</li>" : ajoute la nouveauté, change le cache, publie
python3 - "$1" "$3" <<'P'
import sys,re
R='/home/claude/jean.github.io/'
p=R+'infos/index.html';s=open(p,encoding='utf-8').read();li=sys.argv[2]
if li and li not in s:
    i=s.index('<li><b>Le récif prend vie</b>') if '<!--NEW-->' not in s else s.index('<!--NEW-->')
    s=s[:i]+li+'\n'+s[i:] if '<!--NEW-->' in s else s[:i]+li+'\n<!--NEW-->'+s[i:]
    open(p,'w',encoding='utf-8').write(s)
p=R+'sw.js';t=open(p).read();t=re.sub(r'tgvm-site-[0-9.a-z]+','tgvm-site-'+sys.argv[1],t);open(p,'w').write(t)
P
bash sync.sh "$2" 2>&1 | tail -2
