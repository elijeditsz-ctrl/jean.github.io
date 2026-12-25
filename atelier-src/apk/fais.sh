#!/bin/bash
# bash apk/fais.sh 3.7 37 : fabrique l'application Android (outils d'Ubuntu : aapt, dx, zipalign, apksigner)
set -e; cd /home/claude/atelier/apk; unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS; VN=$1; VC=$2; J=/usr/lib/android-sdk/platforms/android-23/android.jar; R=/home/claude/jean.github.io; K=/home/claude/atelier/secret
rm -rf t; mkdir -p t/classes t/stub t/assets/site
sed "s/@VC@/$VC/;s/@VN@/$VN/" AndroidManifest.xml > t/AndroidManifest.xml
# le jeu publié (jamais les pages de travail)
for f in mobile chromebook foot lib icon-192.png icon-512.png manifest.json coffre.js; do git -C $R archive HEAD $f | tar -x -C t/assets/site; done
python3 accueil.py $R t/assets/site
javac -nowarn -source 8 -target 8 -bootclasspath $J -d t/stub stub/android/webkit/*.java 2>/dev/null
javac -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath $J -cp t/stub -d t/classes src/io/tgvm/monde/*.java
(cd t && dalvik-exchange --dex --min-sdk-version=24 --output=classes.dex classes)
aapt package -f -M t/AndroidManifest.xml -S res -I $J -A t/assets -0 arsc -F t/base.apk
(cd t && aapt add -k base.apk classes.dex >/dev/null 2>&1 || aapt add base.apk classes.dex >/dev/null)
zipalign -p -f 4 t/base.apk t/aligne.apk
if [ ! -f $K/apk.p12 ]; then umask 077; head -c 24 /dev/urandom | base64 | tr -d '/+=' > $K/apk-mdp.txt; keytool -genkeypair -alias tgvm -keyalg RSA -keysize 3072 -validity 12000 -dname "CN=TGVM Studio" -storetype PKCS12 -keystore $K/apk.p12 -storepass "$(cat $K/apk-mdp.txt)" 2>/dev/null; fi
apksigner sign --ks $K/apk.p12 --ks-key-alias tgvm --ks-pass file:$K/apk-mdp.txt --min-sdk-version 24 --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true --out TGVM-Le-Monde.apk t/aligne.apk
apksigner verify --verbose --min-sdk-version 24 TGVM-Le-Monde.apk | head -6; zipalign -c -p 4 TGVM-Le-Monde.apk && echo aligne; ls -la TGVM-Le-Monde.apk
