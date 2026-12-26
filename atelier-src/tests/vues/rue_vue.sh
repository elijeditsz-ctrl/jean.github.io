#!/bin/bash
# bash vue.sh sortie.png "x=..&z=.."
timeout 100 google-chrome --headless=new --no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --allow-file-access-from-files --user-data-dir=/tmp/chr_rue --virtual-time-budget=20000 --enable-logging=stderr --screenshot=$1 --window-size=1280,720 "file:///tmp/rue/rue.html?$2" >/tmp/rue/log.txt 2>&1
grep -i "shader\|uncaught\|TypeError" /tmp/rue/log.txt | cut -c1-500 | head -6; ls -la $1 | awk '{print $5,$9}'
