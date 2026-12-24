# EVO MONS: ChatGPT incelemesi bekleyen konular

Kullanıcı bir bölümü kopyalayıp ChatGPT'ye verir, cevabı Claude'a taşır. Depo herkese açıktır, dosyalar bağlantılardan okunabilir. ChatGPT bağlantıyı açamazsa kullanıcı dosyayı sohbete ekler.

| No | Konu | Öncelik | Durum |
|---|---|---|---|
| R-01 | 2.5D çizim yolu ve performans | Yüksek | İlk görüş geldi, cihaz ölçümü eksik |
| R-02 | Animasyon eşlemesi ve vuruş zamanı | Orta | Görüş geldi, değerlendirildi |
| R-03 | Yeni Baro GLB modeli | Yüksek | Paket hazır, görüş bekliyor |
| R-04 | Güncelleme ve rekabet güvenliği | Yüksek | Tasarım hazır: AI_SECURITY_DESIGN.md, ikinci görüş bekliyor |
| R-05 | Kod düzeni ve test kapsamı | Orta | Yalnız cihaz testleri değerlendirildi |
| R-06 | AI_REVIEW_001.md sonundaki üç soru | Yüksek | Bekliyor |

---
## R-01
PROJE: EVO MONS

KONU: 2.5D çizim yolu ve Android WebView performansı

MEVCUT DURUM: Savaş 2D canvas üzerinde. 3D modeli olan savaşçı ayrı tek bir WebGL2 canvas'ında çizilir, sonra drawImage ile 2D sahneye konur. Yavaşlıkta kalite düşer, en düşükte de yavaşsa 2D'ye dönülür.

YAPILAN DEĞİŞİKLİK: 5.0'da gorsel/ modülü eklendi, 5.1'de çözünürlük artırıldı.

AMAÇ: Savaş motoruna dokunmadan orta düzey telefonlarda akıcı 3D.

TEKNİK DOSYALAR:
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/gorsel/gorunum.js
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/gorsel/sahne.js
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/gorsel/figur.js
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/aksiyon/cizim.js

BEKLENEN DEĞERLENDİRME:
- Kopyalama yolunun GPU ve bellek maliyeti, daha ucuz bir yol var mı?
- Yavaşlık eşikleri (90 karelik ortalama, 36 ms) mantıklı mı?
- Bağlam kaybı, arka plana geçme ve bellek sızıntısı riskleri.
- Hangi telefon sınıfları denenmeli?

CLAUDE'UN NOTU: Kullanıcının 120 Hz telefonunda videoda yaklaşık 117 kare/sn görüldü. Zayıf telefonda ölçüm yok. İki 3D savaşçının aynı anda uzun süreli bellek kullanımı ölçülmedi.

---
## R-02
PROJE: EVO MONS

KONU: Animasyon eşlemesi

MEVCUT DURUM: komut.js motor durumunu animasyon adına ve 0-1 arası ana çevirir. Vuruş teması animasyonun %42'sinde, vuruş sonu %62'sindedir. Süreyi motor belirler.

YAPILAN DEĞİŞİKLİK: 11 zorunlu, 12 ek animasyon. Eksik animasyonun yerine yakını oynar.

AMAÇ: Görüntünün hasar anıyla aynı ana gelmesi, her karakterde aynı sistemin kullanılması.

TEKNİK DOSYALAR:
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/gorsel/komut.js
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/gorsel/figur.js
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/aksiyon/motor.js

BEKLENEN DEĞERLENDİRME: geçiş yumuşatma, sabit %42 kuralının zayıf yanları, dört ayaklı ve uçan yaratıklara uygunluk, eksik durumlar.

CLAUDE'UN NOTU: İki ayaklı karakterde çalışıyor. Diğer beden tiplerinde denenmedi, adım boyu ve bakış açısı ayrı ayar isteyebilir.

---
## R-03
PROJE: EVO MONS

KONU: Yeni Baro Başkan GLB modeli

MEVCUT DURUM: Model bitti, oyuna takılmadı. Oyunda 5.1'deki eski model var.

YAPILAN DEĞİŞİKLİK: Yüz kullanıcının çiziminden, saç, eldiven, arma ve botlar yeniden şekillendirildi. 1,83 MB, 39.956 üçgen, 20 kemik, 23 animasyon, 8 malzeme, 2 gömülü doku. Khronos doğrulayıcıda 0 hata, 0 uyarı. Oyunun geçici kopyasında 2.5D testleri geçti.

AMAÇ: Çizime benzerlik, tek iskelette üç evrim, gömülü doku, en çok 4-5 MB.

TEKNİK DOSYALAR: baro_3d_paket.zip. Depoda değil, kullanıcı ChatGPT'ye taşıyacak.

BEKLENEN DEĞERLENDİRME: glTF geçerliliği, iskelet ve ağırlıklar, animasyonlar, üçgen ve doku bütçesi, çizime benzerlik.

CLAUDE'UN NOTU: Gerçek telefonda denenmedi. Bilinen eksikler paketteki README_TR.txt içinde.

---
## R-04
PROJE: EVO MONS

KONU: Güncelleme ve rekabet güvenliği

MEVCUT DURUM: Uygulama dosyaları GitHub'dan HTTPS ile alır ve aynı depodaki version.json içindeki SHA-256 ile karşılaştırır. Rekabette iki telefon aynı savaşı ayrı ayrı hesaplar, sunucu doğrulaması yok. Kayıt localStorage'dadır.

YAPILAN DEĞİŞİKLİK: Yok, mevcut tasarımın denetimi.

AMAÇ: Riskleri önem sırasına koymak.

TEKNİK DOSYALAR:
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/android/src/com/kartkapismasi/oyun/Guncelle.java
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/android/src/com/kartkapismasi/oyun/Ana.java
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/ekran/davet.js
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/motor/kayit.js

BEKLENEN DEĞERLENDİRME: imzalı güncelleme listesi gerekli mi, JavaScript köprüsü güvenli mi, yaratık el değiştirmede hile ve bağlantı kopması, kayıt kaybı.

CLAUDE'UN NOTU: version.json'u ayrı anahtarla imzalamak bence en değerli iyileştirme. Yeni APK ister, kullanıcı onayı gerekir. Sunucu doğrulaması olmadan rekabette kazanç gerçek değer taşımamalı.

---
## R-05
PROJE: EVO MONS

KONU: Kod düzeni ve test kapsamı

MEVCUT DURUM: Derlemesiz, küresel EM ad alanı. Satırlar çok sıkışık, örneğin ekran/ana.js 128 satırda 40 KB. TypeScript, lint ve otomatik CI yok, testler elle çalıştırılır.

YAPILAN DEĞİŞİKLİK: Yok.

AMAÇ: Denetlenebilirliği, oyunu bozmadan artırmak.

TEKNİK DOSYALAR:
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/ekran/ana.js
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/aksiyon/motor.js
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/test/testler.js
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/test/aksiyon.js
- https://github.com/starnet25-afk/starnet25-afk.github.io/blob/main/evomons/BENIOKU.md

BEKLENEN DEĞERLENDİRME: önce hangi dosyalar bölünmeli, davranışı değiştirmeden biçimlendirme uygun mu, eksik test senaryoları, GitHub Actions önerisi.

CLAUDE'UN NOTU: Sıkışık yazım incelemeyi zorlaştırıyor. Yalnız biçimlendirme içeren ayrı bir sürüm öneriyorum, davranış değişikliğiyle aynı commit'e konmamalı.
