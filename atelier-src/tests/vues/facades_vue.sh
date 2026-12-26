#!/bin/bash
timeout 160 google-chrome --headless=new --no-sandbox --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --hide-scrollbars --allow-file-access-from-files --user-data-dir=/tmp/chr_rue --virtual-time-budget=40000 --enable-logging=stderr --screenshot=$1 --window-size=1280,720 "file:///tmp/fac/fac.html?$2" >/tmp/fac/log.txt 2>&1
grep -i "shader\|uncaught\|TypeError\|ERROR:" /tmp/fac/log.txt | grep -v "dbus\|gcm\|ssl_client\|proxy" | cut -c1-900 | head -6; ls -la $1 | awk '{print $5,$9}'
