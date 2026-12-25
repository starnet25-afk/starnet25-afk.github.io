# EVO MONS: değişiklik kaydı

En yeni üstte. Her kayıtta tarih, sürüm, dosyalar, açıklama, test ve geri dönüş bulunur. Geçmiş kayıtlar commit geçmişinden ve test notlarından çıkarıldı; test notu bulunmayan yerde "kayıt yok" yazar.

## 2026-12-25, 5.16
- Dosyalar: ekran/dunyacizim.js (yeniden yazıldı), yeni ekran/adaresim.js, yeni gorsel/ada-*.webp (18 dosya, 1,8 MB), ekran/kesif.js, ekran/uyelik.js, ekran/ana.js, ekran/stil.css, index.html, test/arayuz.js, test/uyelik.mjs, BENIOKU.md. Çizim betikleri kaynak klasöründe gorsel/arac/ada-*.
- Açıklama (harita): Kullanıcı Evo Adası çizimlerini çok basit buldu. Kodla çizilen düz şekillerin yerine kendi 3B modellerimizden üretilen ışıklı, gölgeli resimler geldi: zemin, su, uçurum, ağaçlar, evler, değirmen, yanardağ, fener, kale, tapınaklar. Dışarıdan alınmış ya da yapay zekâ servisinde üretilmiş görsel yok. Bölge sınırları, engeller ve doğma kuralları değişmedi.
- Açıklama (çıkış): Geniş ekranlı tarayıcıda (900 piksel ve üstü) üst çubuğa hesap düğmesi eklendi, içinde Çıkış yap var. Telefonda ve uygulamada Profil'de kalır. Çıkıştan sonra cihaz boşalır ve giriş, üyelik, misafir seçenekleri açılır (önce sessizce misafire geçiyordu).
- Uyum: kayıt biçimi aynı, APK gerekmez. Üyelik sunucusu değişmedi.
- Test: kurallar 25, arayüz 58, üyelik ekranı 23 geçti. Arayüz testindeki yürüme denemesi saate göre değişen yerden başlıyordu, sabit yere alındı. Yavaşlatılmış işlemcide 33 kare/sn (5.15'te 48). Savaş motoru, davet ve üyelik sunucusu değişmedi, tekrarlanmadı. Gerçek telefonda denenmedi.
- Geri dönüş: 31a6ede

## 2026-12-25, 5.15
- Dosyalar: yeni motor/dunya.js, ekran/dunyacizim.js, test/dunya-uret.js; veri/bolgeler.json, veri/dogma.json, motor/dogma.js, motor/yukle.js, ekran/kesif.js (yeniden yazıldı), ekran/stil.css, ekran/yakbilgi.js, index.html, testler, BENIOKU.md
- Açıklama: Kullanıcı kurmaca haritayı küçük ve sıkıcı buldu. Mahalle haritasının yerine 9 bölgeli Evo Adası geldi (3200x2200, eskisi 1000x680). Tam ekran görünüm, mini harita, dünya haritası, bölge keşfi ve ışınlanma, sandıklar, bölgeye göre yaratık türleri, gece ve hava efektleri. Kurmaca haritada doğan yaratık sayısı 14'ten 46'ya çıktı.
- Güvenlik: 7 adımlı doğma denetimi aynen çalışır. Gerçek konum ekranı ve kuralları değişmedi.
- Kayıt: S.kesif içine d, bol, san alanları eklendi; eski kayıt köyde başlar. APK gerekmez.
- Test: kurallar 25, arayüz 58 geçti. Savaş motoru, davet ve üyelik değişmedi, tekrarlanmadı. Gerçek telefonda denenmedi.
- Geri dönüş: 1806499

## 2026-12-25, 5.14
- Dosyalar: motor/market.js, ekran/market.js, veri/market.json, ekran/simge.js, ekran/stil.css, testler, BENIOKU.md
- Açıklama: Elmasla yalnız 6 ürün alınabiliyordu. Paralı harita ve görünümler elmasla da alınır, Elmas bölümü hepsini listeler, 6 yeni görünüm eklendi. Elmasla savaş gücü satılmaz. Evrim taşı simgesi değişti.
- Test: kurallar 24, arayüz 57 geçti. Gerçek telefonda denenmedi.
- Geri dönüş: b029d0f

## 2026-12-24, 5.13
- Dosyalar: motor/odul.js, motor/market.js, veri/market.json, veri/esyalar.json, ekran/ana.js, ekran/market.js (evrim taşı); aksiyon/stiller.js, yz.js, cizim.js (Baro); ekran/davet.js (PROTO 6); test/testler.js; BENIOKU.md
- Açıklama (evrim taşı): Kullanıcı taşın para dışında kazanılmadığını bildirdi. Taş yalnız Lig'de geliyordu; keşif bossları bile vermiyordu. Artık her boss zaferi 1, her 6 keşif ya da yabani savaş zaferi 1 (sayaç sonuç ekranında), 7 günlük hediye sırasında 1, günün bütün görevleri bitince 1. Ligdeki ve Marketteki yollar kaldı. Dağılımı kullanıcı Claude'a bıraktı.
- Açıklama (Baro): Liderlik Aurası, kusursuz kaçıştan gelen güç artışını siliyordu, düzeltildi. Koruma ve Liderlik çalışıyor ama görünmüyordu: işaret ve geri sayım eklendi. Koruma sarsılmazlığı 1,4 sn yerine 2 sn (o sürede hasar azaltması %25 yerine %30). Darbe ve Patlama'nın menzili arttı, Patlama 10 sn yerine 9 sn. Denge için genel çarpan 1.14'ten 1.06'ya indi.
- Uyum: internet odasında iki taraf da 5.13 olmalı. Kayıtta yeni sayaç: oyuncu.evt. APK gerekmez.
- Test: savaş motoru geçti (Baro kazanma oranı %50), kurallar 23, arayüz 56, 2.5D 20, davet 18, üyelik 34 ve 21. Gerçek telefonda denenmedi.
- Geri dönüş: 464dd2b

## 2026-12-24, 5.12
- Dosyalar: aksiyon/motor.js, stiller.js, boss.js (5.9 kurallarına dönüş + kısa vuruş donması), cizim.js, kukla.js; ekran/davet.js (PROTO 5); test/taraf.js kaldırıldı; BENIOKU.md
- Açıklama: Kullanıcı sabit tarafları denedi ve oynanışı bozduğunu söyledi; isteğiyle yaratıklar yine birbirinin içinden geçebiliyor, yetenekler ve boss saldırıları eski davranışında. İsim, renk, uyarı, kamera, final yazısı ve 5.11'in akıcılık düzeltmeleri kaldı. Yere düşen yaratık 77 derece döndürüldüğü için kuyruğunun üstünde dikiliyordu; artık yere yığılıyor (2B yaratıklar).
- Uyum: internet odasında iki taraf da 5.12 olmalı. APK gerekmez.
- Test: savaş motoru, kurallar 22, arayüz 56, 2.5D 20, davet 18, üyelik 21 geçti; kazanma oranı %41-58. Gerçek telefonda denenmedi.
- Geri dönüş: c1b925c

## 2026-12-24, 5.11
- Dosyalar: aksiyon/motor.js, ekran.js, cizim.js, stiller.js (denge); ekran/davet.js (PROTO 4); BENIOKU.md
- Açıklama: Kullanıcı 5.10'da üst üste vuruşlarda hafif kasma bildirdi. Ölçümde sabit tarafların temas anında ani itmeleri artırdığı görüldü (120 dövüşte 2818'den 3464'e). Temas itmesi yumuşatıldı (1653), art arda vuruşlarda vuruş donması kısaldı (dövüş süresinin %14,7'sinden %7,5'ine), isim ve sayılar bir kez resme çizilip yeniden kullanılıyor, 60 Hz üstü ekranda iki kural adımının arası yumuşatılıyor (yalnız çizim). Dört yaratığın dengesi ince ayarlandı.
- Uyum: internet odasında iki taraf da 5.11 olmalı. APK gerekmez.
- Test: savaş motoru, taraf, kurallar 22, arayüz 56, 2.5D 20, davet 18, üyelik 21 geçti. Kazanma oranı %43-58. Test bilgisayarında kare süresi belirgin değişmedi; telefondaki etki ölçülmedi.
- Geri dönüş: f4c0421

## 2026-12-24, 5.10
- Dosyalar: aksiyon/motor.js, stiller.js, boss.js, cizim.js, ekran.js; ekran/davet.js (PROTO 3); yeni test/taraf.js; BENIOKU.md
- Açıklama: Kullanıcının isteğiyle savaşta taraflar sabit: soldaki hep solda, sağdaki hep sağda. Atılma, ışınlanma, zıplama, kaçış, çekilme ve takım değişimi rakibin öbür yanına geçiremez; ileri kaçış dibindeki rakibi iter (köşeden çıkış). Arkaya geçen yetenekler önden vuracak biçimde değişti, güçleri aynı. Bosslar büyük saldırıda sağa çekilir, güvenli yerler oyuncunun tarafında çıkar.
- Görüntü: yaratık üstünde isim ve mini can, ayak altında mavi ya da kırmızı halka, saldırılarda taraf rengi, daha az parlama ve parça, KAÇ / KORU uyarısı, daha yakın ve daha az sallanan kamera, finalde yavaşlama ve kimin finali yazısı, hamle adı kullananın üstünde.
- Uyum: savaş kuralı değiştiği için internet odasında iki taraf da 5.10 olmalı. Kayıt biçimi değişmedi, APK gerekmez.
- Test: taraf denemesi 448.557 adımda taraf değişimi yok; savaş motoru (792 dövüş, boss, final) geçti, yaratıkların kazanma oranı %42-58; kurallar 22, arayüz 56, 2.5D 20, davet 18, üyelik 34 ve 21 geçti. Gerçek telefonda denenmedi.
- Geri dönüş: 553f602

## 2026-12-24, 5.9
- Dosyalar: yeni ekran/uyelik.js, sunucu/uyelik.js, sunucu/uyelik.sql, test/uyelik.mjs, test/uyelik-sunucu.mjs; motor/kayit.js (arit), ekran/ana.js, index.html, ekran/stil.css
- Açıklama: Kullanıcının isteğiyle üyelik: kullanıcı adı ve şifre, e-posta yok, kurtarma kodu var, misafir oynamak açık. Kayıt hesapla eşlenir, başka cihazda girince geri gelir. İki cihaz ayrı ilerlediyse oyuncu seçer, öbürü yedekte kalır. Sunucu ayrı bir Cloudflare Worker ve D1 veritabanıdır; site GitHub'da kalır. APK gerekmez.
- Güvenlik: şifre cihazdan çıkmaz (PBKDF2, 310 bin tur), sunucuda anahtarın, oturumun ve kurtarma kodunun yalnız özeti durur, deneme sınırı vardır. Hesaptan gelen kayıttaki HTML işaretleri atılır.
- Bilinen sınır: sunucu kaydın doğruluğunu (hile, çoğaltma) denetlemez, R-04 sürüyor. Elle yapıştırılan kayıt kodunun alanları hâlâ doğrulanmıyor (İnceleme 001); üyelikle birlikte kötü niyetli bir kod oturumu da çalabileceği için önemi arttı, kullanıcı kararı bekleniyor. Cloudflare ücretsiz planının günlük sınırları geçerli.
- Test: sunucu kuralları 34, iki cihazlı üyelik 21 (güncel Chromium ve Chrome 83), kurallar 22, arayüz 56, 2.5D 20, davet 18 geçti. Gerçek telefonda denenmedi.
- Geri dönüş: f7e4da5 (hesaplar sunucuda kalır)

## 2026-12-24, 5.8
- Dosyalar: yeni motor/market.js, ekran/market.js, veri/market.json; veri/esyalar.json, motor/odul.js, motor/kayit.js, ekran/ana.js, ekran/davet.js (unvan), aksiyon/ekran.js ve cizim.js (büyük iksir düğmesi, vuruş izi rengi), stil dosyaları, testler
- Açıklama: Kullanıcının isteğiyle "Çanta" yerine "Market". Bölümler: Vitrin (günlük hediye, günlük görevler, günün indirimleri), Eşyalar, Haritalar, Görünümler, Yaratıklar, Elmas. Harita satın almak onu savaştan önce seçme hakkı verir; otomatik gelen arenalar kapanmaz. Elmas yalnız görünüm ve harita alır, savaş gücü almaz. Baro ve bosslar satılmaz. Kayıt kopyası Profil'e taşındı. Hasar kuralları değişmedi, APK gerekmez.
- Gerçek değil: elmas paketleri ve reklamlar denemedir. Ödeme, reklam ağı ve sunucu bağlantısı yok; deneme elması kayıtta ayrı sayılır.
- Bilinen sınır: günler telefonun saatine bağlı, saat değiştirilerek hile yapılabilir.
- Test: kurallar 22, arayüz 56, 2.5D 20 geçti; market Chrome 83'te açıldı. Davet ilk çalışmada 1. maçın bitiş canında fark gösterip süreye takıldı, ikincide tamamı geçti: bitişten sonraki karelerde can yenilenmesi sürdüğü için ölçüm anına bağlı. Klavye denemesinde "E mühür atar" adımı bazen kalıyor, 5.7'de de aynı. Gerçek telefonda denenmedi.
- Geri dönüş: 647fdc7

## 2026-12-24, 5.7
- Dosyalar: motor/odul.js (fiyat, satış, geri alma), ekran/ana.js (market), ekran/davet.js (oyuncuya satış), ekran/stil.css, testler
- Açıklama: Kullanıcının isteğiyle yaratık satışı, yalnız oyun parasıyla. Markete: çoklu seçim, "fazlaları seç", son satışı geri alma. Oyuncuya: internet odasında fiyat teklifi, alıcı kabul edince el değişir. Baro satılmaz (yalnız Rekabet maçında el değiştirir), bosslar yalnız markete satılır, son yaratık satılmaz. APK gerekmez.
- Test: kurallar 16, arayüz 45, davet 18 (iki tarayıcı, yerel aktarma sunucusu) geçti; klavye ve fare denemesi geçti. İki gerçek telefonda denenmedi.
- Bilinen sınır: teslim mesajı sırasında bağlantı koparsa alıcı ödemez ve almaz, satıcı parasını almış olur. Sunucu denetimi yok, değiştirilmiş istemci hile yapabilir (R-04 ile aynı).
- Geri dönüş: ada3133

## 2026-12-24, 5.6
- Dosyalar: yeni ekran/web.js, web/ (site.webmanifest, ikonlar); aksiyon/ekran.js ve stil.css (klavye, fare, tuş yazıları), ses.js, ekran/stil.css, ekran/ana.js, index.html, test/tek-dosya.js
- Açıklama: Kullanıcının isteğiyle bilgisayar ve iPhone için web sürümü. Fare (sol vur, sağ kaç, orta final), yeni tuşlar (Q, E, T, R, C, Enter), yetenek tuşları ekrandaki sırayla. Shift kaç tuşu kaldırıldı (Windows yapışkan tuşlar). iOS: ana ekran simgesi, güvenli kenarlar, ses kilidi, 100dvh. Savaş motoru değişmedi, APK gerekmez.
- Test: kurallar 15, arayüz 43, 2.5D geçti; klavye ve fare 13 adım gerçek tarayıcıda denendi. iPhone yalnız Chromium'da taklit edildi, gerçek Safari'de denenmedi. Aksiyon ve davet tekrarlanmadı.
- Geri dönüş: 9db5f31

## 2026-12-24, 5.5
- Dosyalar: ekran/ana.js, ekran/saha.js, ekran/kesif.js, test/arayuz.js, surum.json
- Açıklama: Kullanıcı yakaladıklarını bulamadı. Kayıt doğruydu (savaşta yakalama yeniden açınca da duruyor). Keşif'e "Yakaladıkların" düğmesi, sonuç ekranına kısayol ve "yenildi ama yakalanmadı" açıklaması eklendi; koleksiyonda son yakalanan başta. APK gerekmez.
- Test: kurallar 15, arayüz 43 geçti; ayrıca gerçek harita, mühür, yeniden açma ve koleksiyon uçtan uca denendi. Son düğme genişliği ayarından sonra yalnız sözdizimi denetlendi.
- Geri dönüş: 747a06d

## 2026-12-24, 5.4
- Dosyalar: yeni motor/saha.js, ekran/saha.js, saha/erzurum.js (sokak verisi); motor/dogma.js, ekran/kesif.js, ekran/ana.js, stil.css, index.html, testler, surum.json. Üretim betikleri kaynak klasöründe (saha-kaynak/), yayına girmez.
- Açıklama: Kullanıcının isteğiyle gerçek konumla keşif denemesi. Yalnız Erzurum ili. Ana caddeler dışındaki sokaklar açık (kullanıcının kararı). Veri Overture Maps ve OpenStreetMap; konum telefondan çıkmaz ve kaydedilmez. Yeni APK gerekmez.
- Güvenlik: ana cadde, demiryolu, kapalı bölge, kavşak, bina, çıkmaz sokak ve sınıflandırılamayan yer elenir; telefonda dogma.kontrol her yaratık için yeniden çalışır. Zayıf konumda (±20 m üstü), hızlı giderken ve yasak yere yaklaşınca yaratıklar gizlenir.
- Düzeltilen hata: dogma.uzak, çokgende art arda aynı nokta varsa NaN veriyor ve tampon denetimini geçiriyordu.
- Test: kurallar 15 geçti (515 gerçek harita yaratığı denetlendi), arayüz 42 geçti (sahte konumla), 2.5D geçti, yeni ekran Chrome 83'te açıldı. Aksiyon ve davet tekrarlanmadı. Gerçek sokakta henüz denenmedi.
- Bilinen eksik: sunucu denetimi ve sahte konum tespiti yok; açık veride kaldırım bilgisi yok; haritada işaretlenmemiş tesis bilinemez.
- Geri dönüş: 1160f37 içindeki evomons/ geri konur, v yükseltilir.

## 2026-12-24, 5.3
- Dosyalar: aksiyon/ekran.js, aksiyon/stil.css, surum.json
- Açıklama: Kullanıcının isteğiyle koruma tuşu Final'in altına alındı, öbür üç yetenek yan yana. Bütün yaratıklarda geçerli: koruma yoksa şifa, o da yoksa güçlenme, o da yoksa son yetenek oraya gelir. İki kişilik düzende Final de sağ kenara alındı. Yalnız tuş yerleri değişti; motor, hasar ve klavye tuşları aynı. APK gerekmez.
- Test: kurallar 14 geçti, arayüz 35 geçti, 2.5D 20 geçti; dört ekran görüntüsünde tuş çakışması yok. Aksiyon ve davet tekrarlanmadı (motor ve bağlantı aynı). Gerçek telefonda henüz denenmedi.
- Geri dönüş: cb3b26d içindeki iki dosya geri konur, v yükseltilir.

## 2026-12-24, 5.2
- Dosyalar: gorsel/baro.glb, gorsel/baro-yuz.webp, surum.json, BENIOKU.md
- Açıklama: Yeni Baro Başkan 3D modeli. Kullanıcı onayladı. Savaş motoru ve öbür kodlar değişmedi, APK gerekmez.
- Test: kurallar 14 geçti, arayüz geçti, 2.5D 20 denetim geçti (güncel Chromium ve Chrome 83). Aksiyon ve davet tekrarlanmadı, çünkü savaş ve bağlantı dosyaları aynı. Gerçek telefonda henüz denenmedi.
- Geri dönüş: 6dc78c7 içindeki baro.glb ve baro-yuz.webp birlikte geri konur, v yükseltilir. Oyuncu Profil'den 2D'yi de seçebilir.

## 2026-12-24, inceleme 001 (oyun sürümü değişmedi)
- Dosyalar: AI_REVIEW_001.md, AI_SECURITY_DESIGN.md ve ilgili belgeler
- Açıklama: ChatGPT'nin yedi bulgusu kod ve ölçümle değerlendirildi. evomons/ klasörüne dokunulmadı.
- Test: ölçümler geçici kopyada yapıldı, oyun testleri gerekmedi.
- Geri dönüş: commit geri alınır, oyunu etkilemez.

## 2026-12-24, belgeler (oyun sürümü değişmedi)
- Dosyalar: AI_DEVELOPMENT_PROTOCOL.md, AI_PROJECT_STATUS.md, AI_CHANGELOG.md, AI_TECHNICAL_DECISIONS.md, AI_PENDING_REVIEWS.md
- Açıklama: Claude ve ChatGPT ortak çalışma belgeleri. evomons/ klasörüne dokunulmadı, APK gerekmez.
- Test: evomons/ altında fark olmadığı denetlendi.
- Geri dönüş: commit geri alınır, oyunu etkilemez.

## 2026-12-24, 5.1 (6dc78c7)
- Dosyalar: gorsel/ ve modeldeki duruşlar
- Açıklama: 3D görüntü daha net, ışıltı kare hızından bağımsız, kafa vuruşu ve yenilgi duruşu düzeltildi.
- Test: kurallar 14 geçti, arayüz geçti, 2.5D geçti. Aksiyon ve davet tekrarlanmadı.
- Geri dönüş: e0ddd2f

## 2026-12-24, 5.0 (e0ddd2f)
- Dosyalar: yeni gorsel/ modülü, aksiyon/ekran.js bağlantısı, android sürümü
- Açıklama: 2.5D görüntü, 3D Baro Başkan, 2D'ye güvenli dönüş, Profil'de ayar ve deneme alanı.
- Test: kurallar 14 geçti; aksiyon, arayüz, davet ve 2.5D geçti (güncel Chromium ve Chrome 83). APK derlendi, imza eşleşti.
- Geri dönüş: 1ec636f ya da Profil'den 2D seçimi

## 2026-12-24, 4.7 (1ec636f)
- Baro Başkan yalnız final değince konuşur. Test: kurallar 14 geçti, arayüz geçti.

## 4.1 ile 4.6 arası
| Sürüm | Commit | Açıklama |
|---|---|---|
| 4.6 | e75825f | Baro Başkan yeni görsel paketi, kare kare canlandırma |
| 4.5 | 13f2f3a | Kartlarda "Nasıl yakalanır?" |
| 4.4 | 1091a0a | Baro Başkan karakteri, haritada zor yakalama |
| 4.3.1 | 8db6100 | Açılışa "Designed By NoKTa" imzası |
| 4.3 | 845ab49 | Açılışta iki mod, Güncelle tuşu, botlar, sohbet |
| 4.2 | b57518e | Gelişim ve Rekabet modu, davet kodu |
| 4.1 | 9dd86c1 | Oyun, kaynak ve kendini güncelleyen uygulama |

Bu sürümlerin test ayrıntısı burada: kayıt yok.
