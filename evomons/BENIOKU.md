# Evo Mons
Derleme yok; klasör olduğu gibi HTTPS bir adrese konur. Bilgisayarda: `python3 -m http.server` ve `http://localhost:8000`.
- `veri/*.json`: karakterler, yetenekler, türler, durumlar, arenalar, eşyalar, denge sayıları (`kurallar.json`). Elle değiştirilir, sonra `node test/veri-derle.js` ile `veri.js` üretilir.
- `motor/`: ekranı bilmeyen kurallar. `tur`, `yaratik` (güçler, XP, evrim), `gelisim` (geliştirme merkezi ve ağaç), `dogma` (yaratık doğması ve 7 adımlı güvenlik kontrolü), `yakala`, `savas` (savaşçı kurma), `odul`, `kayit` (kayıt, eski kaydı çevirme, yedek).
- `aksiyon/`: ana savaş sistemi. `motor` (sabit 1/60 sn adım), `stiller` (14 tarz, 48 yetenek), `boss`, `yz` (rakip aklı, oyuncuyla aynı girdiler), `kukla` (tek resimden canlandırma), `cizim`, `ekran` (dokunma, klavye, ses). Klavye: oklar, J vur, K zıpla, L kaç, 1-4 yetenek, F final.
- `ekran/`: `ana` (menüler), `gelis` (geliştirme), `kesif` (kurmaca harita), `kamera` (kamera üstüne 2B yaratık), `kart`, `qr`, `sonuc`, `efekt`.
- `masa.html`, `masa.js`, `figur.js`, `tarayici.js`: kameralı masa. ESKİ sıra tabanlı motora bağlı, 4.0 ile ÇALIŞMAZ; APK aşamasında çevrilecek.
- Güvenlik kuralı: hiçbir yaratık `EM.dogma.kontrol` olumlu demeden doğmaz. `veri/bolgeler.json` kurmacadır; gerçek konumda doğma yoktur.
- Tek dosya: `node test/tek-dosya.js <çıktı.html>`.
- `karakterler.json`da sırayı değiştirme: kayıtlar ve QR kodları sıra numarası tutar, yeni karakter sona eklenir.
- Testler: `node test/testler.js` (kurallar), `node test/aksiyon.js` (savaş ve denge, birkaç dakika), `node test/arayuz.js <tek dosya>` (tarayıcı, Playwright gerekir).
- `arsiv/`: 2.1 dosyaları, iki telefonlu maç denemesi ve 3.1'in sıra tabanlı motoru. Pakete girmez.
