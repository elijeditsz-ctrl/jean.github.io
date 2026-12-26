#!/bin/bash
# bash quatre.sh sortie.jpg "q1" "q2" "q3" "q4"
o=$1;shift;n=0;for q in "$@"; do n=$((n+1)); bash /tmp/fac/vue.sh /tmp/fac/v$n.png "$q" | grep -i "shader"; done
python3 - $o $n <<'P'
import sys,cv2,numpy as np
n=int(sys.argv[2]);L=[cv2.resize(cv2.imread('/tmp/fac/v%d.png'%k),(960,540),interpolation=cv2.INTER_AREA) for k in range(1,n+1)]
if n%2: L.append(np.zeros_like(L[0]))
cv2.imwrite(sys.argv[1],np.vstack([np.hstack(L[k:k+2]) for k in range(0,len(L),2)]))
P
