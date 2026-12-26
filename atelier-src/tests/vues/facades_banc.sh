#!/bin/bash
# banc.sh page "q" : temps de dessin moyen (ms)
timeout 150 google-chrome --headless=new --no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --allow-file-access-from-files --user-data-dir=/tmp/chr_rue --enable-logging=stderr --screenshot=/tmp/rue/z.png --window-size=1280,720 "file:///tmp/fac/$1?b=1&$2" 2>&1 | grep -o "BANC [0-9.]*" | head -1
