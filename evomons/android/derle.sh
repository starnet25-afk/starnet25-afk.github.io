#!/bin/bash
# APK derler: SDK=<build-tools ve platform klasörlerinin yeri> ANAHTAR=<keystore> SIFRE=<parola> ./derle.sh <sürüm kodu> <sürüm adı> <çıktı.apk>
set -euo pipefail
A=$(cd "$(dirname "$0")" && pwd); BT=$SDK/android-15; PL=$SDK/android-35/android.jar; T=$(mktemp -d)
mkdir -p "$T"/{web/web,sinif,dex}
cp "$A"/../{index.html,*.js,*.css,*.woff2} "$T/web/web/"
rm "$T/web/web/"{masa,figur,tarayici,three.module.min}.js # kameralı masa 4.0 motoruna çevrilene kadar girmez
cp -r "$A/../karakter" "$A/../arena" "$A/../motor" "$A/../ekran" "$A/../aksiyon" "$A/../gorsel" "$T/web/web/"; rm -rf "$T/web/web/gorsel/arac"
node "$A/../test/surum.js" "$T/web/web"
"$BT/aapt2" compile --dir "$A/res" -o "$T/res.zip"
"$BT/aapt2" link -I "$PL" --manifest "$A/AndroidManifest.xml" -A "$T/web" --min-sdk-version 26 --target-sdk-version 34 --version-code "$1" --version-name "$2" -o "$T/a.apk" "$T/res.zip"
javac -nowarn -source 8 -target 8 -bootclasspath "$PL:$BT/core-lambda-stubs.jar" -d "$T/sinif" $(find "$A/src" -name '*.java')
"$BT/d8" --release --min-api 26 --lib "$PL" --output "$T/dex" $(find "$T/sinif" -name '*.class')
(cd "$T/dex" && zip -q "$T/a.apk" classes.dex)
"$BT/zipalign" -f 4 "$T/a.apk" "$T/b.apk"
"$BT/apksigner" sign --ks "$ANAHTAR" --ks-pass env:SIFRE --out "$3" "$T/b.apk"
rm -rf "$T"
