#!/bin/bash
# Yayın klasörünü hazırlar: bash test/yayin.sh <starnet25-afk.github.io deposunun yolu> [EvoMons.apk]   Sonra depoda commit ve push.
set -euo pipefail
A=$(cd "$(dirname "$0")/.." && pwd); D=$1/evomons; mkdir -p "$D"
find "$D" -mindepth 1 -maxdepth 1 ! -name EvoMons.apk -exec rm -rf {} +
tar -C "$A" --exclude=./masa.html --exclude=./masa.js --exclude=./figur.js --exclude=./tarayici.js --exclude=./three.module.min.js --exclude='./*-kaynak' --exclude=./gorsel/arac --exclude=./arsiv --exclude=./version.json -cf - . | tar -C "$D" -xf -
[ -n "${2:-}" ] && cp "$2" "$D/EvoMons.apk"
node "$A/test/surum.js" "$D"
