#!/bin/bash
timeout 100 google-chrome --headless=new --no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --allow-file-access-from-files --user-data-dir=/tmp/chr_rue --virtual-time-budget=9000 --enable-logging=stderr --screenshot=$1 --window-size=1280,720 "file:///tmp/vet/man.html?$2" 2>&1 | grep -i "uncaught\|TypeError\|INFO " | cut -c1-300
