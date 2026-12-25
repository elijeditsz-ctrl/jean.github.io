#!/bin/bash
# bash apk/fais.sh 3.7 37 : fabrique les deux applications Android (outils d'Ubuntu : aapt, dx, zipalign, apksigner)
#   TGVM-Le-Monde.apk : le jeu complet, sans Internet      TGVM-Studio.apk : ouvre le site, toujours à jour
set -e; cd /home/claude/atelier/apk; unset JAVA_TOOL_OPTIONS _JAVA_OPTIONS; VN=$1; VC=$2; J=/usr/lib/android-sdk/platforms/android-23/android.jar; R=/home/claude/jean.github.io; K=/home/claude/atelier/secret
rm -rf t; mkdir -p t/classes t/stub t/assets/site
if [ ! -f $K/apk.p12 ]; then umask 077; head -c 24 /dev/urandom | base64 | tr -d '/+=' > $K/apk-mdp.txt; keytool -genkeypair -alias tgvm -keyalg RSA -keysize 3072 -validity 12000 -dname "CN=TGVM Studio" -storetype PKCS12 -keystore $K/apk.p12 -storepass "$(cat $K/apk-mdp.txt)" 2>/dev/null; fi
# le jeu publié (jamais les pages de travail)
for f in mobile chromebook foot lib icon-192.png icon-512.png manifest.json coffre.js; do git -C $R archive HEAD $f | tar -x -C t/assets/site; done
python3 accueil.py $R t/assets/site
javac -nowarn -source 8 -target 8 -bootclasspath $J -d t/stub stub/android/webkit/*.java 2>/dev/null
javac -nowarn -Xlint:-options -source 8 -target 8 -bootclasspath $J -cp t/stub -d t/classes src/io/tgvm/monde/*.java
(cd t && dalvik-exchange --dex --min-sdk-version=24 --output=classes.dex classes)
fab(){ # paquet, nom, studio (true/false), fichier
  rm -rf t/$4; mkdir -p t/$4; cp -r res t/$4/res; sed -i "s/@APP@/$2/;s/@ST@/$3/" t/$4/res/values/values.xml; sed "s/@VC@/$VC/;s/@VN@/$VN/;s/@PK@/$1/" AndroidManifest.xml > t/$4/AndroidManifest.xml
  A=""; [ "$3" = false ] && A="-A t/assets"
  aapt package -f -M t/$4/AndroidManifest.xml -S t/$4/res -I $J $A -0 arsc -F t/$4/base.apk; cp t/classes.dex t/$4/; (cd t/$4 && aapt add base.apk classes.dex >/dev/null)
  zipalign -p -f 4 t/$4/base.apk t/$4/aligne.apk
  apksigner sign --ks $K/apk.p12 --ks-key-alias tgvm --ks-pass file:$K/apk-mdp.txt --min-sdk-version 24 --v1-signing-enabled true --v2-signing-enabled true --v3-signing-enabled true --out $4.apk t/$4/aligne.apk
  apksigner verify --min-sdk-version 24 $4.apk && zipalign -c -p 4 $4.apk && chmod 644 $4.apk && aapt dump badging $4.apk 2>/dev/null | grep -E "^package|application-label:|^targetSdk"; ls -la $4.apk; }
fab io.tgvm.monde "TGV M — Le Monde" false TGVM-Le-Monde
fab io.tgvm.studio "TGVM Studio" true TGVM-Studio
