# Evo Mons
Derleme yok; klasör olduğu gibi HTTPS bir adrese konur. Bilgisayarda: `python3 -m http.server` ve `http://localhost:8000`.
- `veri/*.json`: karakterler, yetenekler, türler, durumlar, arenalar, eşyalar, denge sayıları (`kurallar.json`). Elle değiştirilir, sonra `node test/veri-derle.js` ile `veri.js` üretilir.
- `motor/`: ekranı bilmeyen kurallar. `tur`, `yaratik` (güçler, XP, evrim), `gelisim` (geliştirme merkezi ve ağaç), `dogma` (yaratık doğması ve 7 adımlı güvenlik kontrolü), `yakala`, `savas` (savaşçı kurma), `odul`, `kayit` (kayıt, eski kaydı çevirme, yedek).
- `aksiyon/`: ana savaş sistemi. `motor` (sabit 1/60 sn adım), `stiller` (14 tarz, 48 yetenek), `boss`, `yz` (rakip aklı, oyuncuyla aynı girdiler), `kukla` (tek resimden canlandırma), `cizim`, `ekran` (dokunma, klavye, ses). Klavye: oklar, J vur, K zıpla, L kaç, 1-4 yetenek, F final.
- `ekran/`: `ana` (menüler), `gelis` (geliştirme), `kesif` (Evo Adası, kurmaca harita), `kamera` (kamera üstüne 2B yaratık), `kart`, `qr`, `sonuc`, `efekt`.
- Keşif dünyası (5.15, Evo Adası): `test/dunya-uret.js` bölge, engel ve güvenli alanları üretip `veri/bolgeler.json` yazar (sonra `veri-derle.js`); `motor/dunya.js` yürüme, bölge keşfi ve sandıklar; `ekran/dunyacizim.js` çizim; `ekran/kesif.js` ekran. Resimler (5.16) kendi modellerimizden üretilir, dışarıdan alınmış görsel yok: `gorsel/arac/ada-model.py` (Blender, `pip install bpy`) nesneleri çizer, `ada-bolge.js` ve `ada-zemin.py` zemini, `ada-atlas.py` `gorsel/ada-nesne.webp` ile `ekran/adaresim.js`i yapar (betiklerin içindeki /tmp yollarını kendi klasörüne göre değiştir). Bölge, göl ya da kıyı değişirse zemin yeniden üretilmeli. `S.kesif`: `d` dünya sürümü, `bol` keşfedilen bölgeler, `san` açılan sandıklar. Yaratık sayısı `bolgeler.json` `adet`. Gerçek konum ekranı (`ekran/saha.js`) ve kuralları ayrıdır.
- `masa.html`, `masa.js`, `figur.js`, `tarayici.js`: kameralı masa. ESKİ sıra tabanlı motora bağlı, 4.0 ile ÇALIŞMAZ; APK aşamasında çevrilecek.
- Güvenlik kuralı: hiçbir yaratık `EM.dogma.kontrol` olumlu demeden doğmaz. `veri/bolgeler.json` kurmacadır.
- Gerçek konumla keşif (5.4, deneme, yalnız Erzurum): `motor/saha.js` (veri, çevre, doğma), `ekran/saha.js` (ekran), `saha/erzurum.js` (sokak verisi). Veri: `python saha-kaynak/indir.py <klasör> 40.2 39.0 42.7 41.1`, sonra `python saha-kaynak/hazirla.py <klasör> Erzurum saha/erzurum.js`. Yeni il için `IL` listesine ve `test/tek-dosya.js`'e ekle. Konum kaydedilmez, gönderilmez. Sunucu denetimi ve sahte konum tespiti yoktur. Kaynak yazısı (© OpenStreetMap, Overture Maps) haritadan kaldırılmaz (ODbL).
- Tek dosya: `node test/tek-dosya.js <çıktı.html>`.
- `karakterler.json`da sırayı değiştirme: kayıtlar ve QR kodları sıra numarası tutar, yeni karakter sona eklenir.
- `ekran/davet.js`: Rekabet modu. Oda kodu ve davet linki, PeerJS, olmazsa Son Siper ile ortak aktarma sunucusu (oda numarası 9 ile başlar). İki telefon savaşı aynı girdilerle ayrı ayrı hesaplar; motorda Math.pow, sin, cos, atan2 yerine EM.hes kullanılır, savaş kuralında Math.random olmaz. Deneme: `node test/davet.js`.
- `ekran/sohbet.js`: rekabet sohbeti (oda, maç arası, savaşta hazır sözler). Açılış ekranı, mod menüleri ve botlar `ekran/ana.js` içinde (MENU, girisSayfa, BOT).
- Güncelleme: `surum.json` içindeki `v` ve `vn` artırılır, `bash test/yayin.sh <depo yolu> [apk]`, commit, push. Uygulama yalnız değişen dosyaları indirir (`Guncelle.java`). `android/` değişirse `native` ve `Guncelle.YERLI` de artar, yeni APK gerekir.
- Testler: `node test/testler.js` (kurallar), `node test/aksiyon.js` (savaş ve denge, birkaç dakika), `node test/arayuz.js <tek dosya>` (tarayıcı, Playwright gerekir).
- `arsiv/` (depoda yok): 2.1 dosyaları, iki telefonlu maç denemesi ve 3.1'in sıra tabanlı motoru. Pakete girmez.
- Baro Başkan (`karakterler.json` sıra 14, `kahraman:1`, 4.4): yalnız Keşif haritasında çıkar (`veri/dogma.json` `kahraman`: 20 dakikalık dilimlerin %11'i), yalnız savaşta ve canı %25 altındayken yakalanır (`motor/yakala.js`), hediye ya da ödül olarak verilmez. Rekabette ortaya konup kaptırılabilir. Antrenmanda herkese açıktır. Sesi `ekran/bebek.js`: vuruşlar öbürleri gibi kodla, kendi sesi `baro-aslan.mp3`, finali değince "Başkan geldi!" (`baro-yet0.mp3`), başka söz yok (kullanıcı kararı, 4.7). Eski bebek sesleri ve kullanıcının kendi kaydı `karakter-kaynak/baro-sesler/` içinde, kaydı değiştirme.
- `ekran/yakbilgi.js`: kartlardaki "Nasıl yakalanır?" bölümü. Rakamlar kurallardan hesaplanır (harita sıklığı için doğma kuralı 240 dilim çalıştırılır), elle yazılmaz.
- Kare kare canlandırma (4.6): `karakterler.json` içinde `kare` olan yaratık (Baro, 2. ve 3. evrim) `aksiyon/kukla.js` `kareli` ve `kareNo` ile kendi karelerini oynatır; diğerleri tek resimden kukla. Kaynak paket: /mnt/project-files/karakterler/baro-paketi/.

## 2.5D görüntü (5.0, `gorsel/`)
Savaş motoru aynıdır. `aksiyon/ekran.js` görüntüyü `EM.gorsel.kur` ile açar; o da ayara göre Renderer2D (`aksiyon/cizim.js` olduğu gibi) ya da Renderer25D (aynı çizim, savaşçı bedenleri 3B) seçer.
- `modeller.js`: 3B modeli olan yaratıkların listesi. `komut.js`: motor durumundan ortak animasyon komutu. `sahne.js`: Three.js, ışık, gölge. `figur.js`: 3B beden, 2B kuklayla aynı işlevler. `gorunum.js`: seçim, 2B'ye dönüş, yavaş telefon. `deneme.js`: Profil'deki ayar ve 3D deneme alanı.
- 2B'ye dönüş: WebGL 2 yoksa, model açılamazsa, bağlantı koparsa, telefon en düşük kalitede de yavaşsa ya da önceki açılış yarıda kaldıysa. Ayar localStorage `kapisma-gor` (`oto`, `3b`, `2b`), oyun kaydından ayrıdır.
- Yeni karakter: `gorsel/<ad>.glb` koy, `modeller.js` içine `karakterler.json` kimliğiyle bir satır yaz. Model +Z'ye bakar, ayak tabanı y=0, tek iskelet, tek dosyada hareketler. Zorunlu adlar: Idle, Walk, Run, Jump, Dodge, Attack, Combo, SpecialAttack, Hurt, Defeat, Victory. Adlar farklıysa `ad:{Attack:'Punch'}`. Eksik hareketin yerine yakını oynar. Vuruşlarda rakibe değme anı hareketin %42'sindedir; Combo dört eşit bölümdür. En çok yaklaşık 40.000 üçgen, hedef 4 MB, en çok 5 MB (test 2 MB üstünde uyarır, bilerek yükseltilir).
- Baro modeli (5.2) kodla üretilir. Önce yüz: `python gorsel/arac/yuz.py gorsel/arac/yuz-kaynak.png baro-yuz.png` (kullanıcının çiziminden), sonra `python gorsel/arac/baro.py gorsel/baro.glb baro-yuz.png` (numpy, scipy, scikit-image, fast-simplification, opencv). PNG'den `gorsel/baro-yuz.webp` de yenilenir; ikisi birlikte değişmeli, yüz ağının yeri dokuya göredir. Three.js paketi `uc-derle.sh` (0.170.0).
- Test: `node test/gorsel.js <tek dosya>`; `CHROME=<yol>` ile eski tarayıcıda (Chrome 83 denendi).

## Savaş işaretleri (5.10, 5.12)
- Yaratıklar atılma, kaçış, zıplama ve ışınlanmayla birbirinin içinden geçebilir. 5.10 ve 5.11'de taraflar sabitti, kullanıcı geri aldırdı (yedek/evo-mons-5.11).
- Halka, isim, mini can, KAÇ/KORU ve hamle adı `aksiyon/cizim.js` `etiketler` ve `tehlike` içinde. Mavi: ekrandaki oyuncu, kırmızı: rakip. İki kişilik ekranda ilk oyuncu mavi.
- Savaş kuralı değişirse `ekran/davet.js` `PROTO` artırılır (5.13'te 6).

## Evrim taşı (5.13)
Her boss zaferi 1 (lig ve keşif), keşif ve yabani savaşta her 6 zafer 1 (`motor/odul.js` `KES_TAS`, sayaç `S.oyuncu.evt`), ligde her 4 yeni rakip 1, 7 günlük hediye sırasında 1, günün bütün görevleri bitince 1, Markette 150 para.

## Market
Kurallar `motor/market.js`, ekran `ekran/market.js`, bütün fiyat, paket, hediye ve görevler `veri/market.json` (değişince `node test/veri-derle.js`). Yeni arena eklenince `haritalar` listesine aynı sırayla fiyat ekle. Paralı harita ve görünümler elmasla da alınır (`elmasKur`: 1 elmas kaç para, 5.14), Elmas bölümü alınabilecek her şeyi listeler. Yeni kart çerçevesi `ekran/stil.css` içinde `[data-cer=...]` satırı da ister. Elmasla savaş gücü satma, Baro'yu satma. Elmas paketi ve reklam denemedir; gerçeği gelince `paketAl` ve `mkRek` değişir.

## Üyelik
Tarayıcıda geniş ekranda üst çubukta hesap düğmesi (`#hes`, 5.16) ve Çıkış yap; dar ekranda ve uygulamada Profil'de. Çıkıştan sonra giriş seçenekleri açılır.
Ekran ve eşleme `ekran/uyelik.js`, sunucu `sunucu/uyelik.js` (Cloudflare Worker `evomons-uyelik`, D1 `evomons-uyelik`, bağlama adı `DB`), tablolar `sunucu/uyelik.sql`. Sunucu değişince Worker ayrıca yüklenir, siteyle birlikte gitmez. Yerelde: `node test/uyelik-sunucu.mjs` (kurallar) ve `node test/uyelik.mjs` (iki cihaz). Sunucuya yalnız github.io ve Android uygulaması ulaşır; tek dosyalı HTML'de üyelik görünmez. PBKDF2 ayarı (`anahtar`) değişirse eski üyeler giremez, değiştirme. Kayda yeni yaratık türü eklenince `bicim` kendiliğinden artar ve eski sürüm yeni kaydı açmaz.
