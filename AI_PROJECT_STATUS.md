# EVO MONS: proje durumu

Son güncelleme: 2026-12-24. Yayındaki sürüm: **5.1** (v 17, native 1). Oynanan adres: https://starnet25-afk.github.io/evomons/

## Teknik altyapı
- Derlemesiz HTML, CSS ve JavaScript. Ortak ad alanı `EM`. Savaş 2D canvas üzerinde, 3D gövdeler Three.js r170 ile çizilip aynı canvas'a konur.
- Android WebView uygulaması. En düşük Android 8 (API 26). Kod Chrome 83 düzeyinde tutulur.
- Uygulama GitHub'dan değişen dosyaları indirir, SHA-256 ile denetler, yeni sürüm üç kez açılmazsa pakettekine döner.
- Savaş sabit 1/60 saniye adımla ilerler, görüntü motordan yalnız okur.

## Klasörler
| Yer | İçerik |
|---|---|
| evomons/motor/ | Ekranı bilmeyen kurallar: tür, yaratık, gelişim, hasar, doğma, yakalama, ödül, kayıt |
| evomons/aksiyon/ | Gerçek zamanlı savaş: motor, tarzlar, bosslar, rakip aklı, 2B kukla, çizim, savaş ekranı |
| evomons/gorsel/ | 2.5D modülü: model listesi, animasyon komutu, 3D sahne, 3D gövde, 2D ve 2.5D seçimi, deneme alanı |
| evomons/ekran/ | Menüler, kartlar, gelişim, keşif, kamera, QR, davet, sohbet, sonuç |
| evomons/veri/ | Karakter, yetenek, tür, arena, denge ve doğma JSON dosyaları. veri.js bunlardan üretilir |
| evomons/android/ | APK kaynağı ve derleme betiği |
| evomons/test/ | Testler ve yayın betiği |
| evomons/karakter/, arena/ | Görseller ve sesler |
| evomons/BENIOKU.md | Geliştirici notları |

Depoda olmayanlar: imza anahtarı, kaynak görseller, eski sürüm arşivi ve Baro modelini üreten Python araçları (gorsel/arac/).

## Tamamlanan
- 15 karakter (12 yaratık, 2 boss, Baro Başkan), üçer evrim (bosslarda yok), 10 arena görseli.
- Gerçek zamanlı savaş: kombo, hava, savunma, yetenek, final, boss aşamaları.
- Gelişim modu, bot rakipler, gelişim ağacı, koleksiyon, kayıt ve eski kaydı çevirme.
- Rekabet modu: oda kodu, davet linki, üç maçın ikisi, yaratık kaybetme, sohbet.
- QR ile kart, kamera üstünde 2B yaratık yakalama.
- GitHub'dan otomatik ve elle güncelleme.
- 2.5D modülü ve 3D Baro Başkan, sorun olursa 2D'ye dönüş.

## Kısmen ya da prototip
- Keşif haritası kurmacadır. Gerçek GPS ile doğma yoktur.
- Kamera modu 2B bindirmedir, gerçek AR değildir.
- 3D model yalnız Baro Başkan'da var. Diğer 14 karakter 2B'dir.
- Rekabet modu bir bilgisayarda iki tarayıcıyla denendi, iki gerçek telefonla denenmedi.

## Devam eden
- Baro Başkan'ın yeni 3D modeli: kullanıcının çizimine daha çok benzeyen yüz ve saç, gömülü dokular, 11 zorunlu animasyon. **Oyuna takılmadı, teslim edilmedi.** Oyuna girmesi kullanıcı onayına bağlı.

## Çalışmayan ya da olmayan
- Depodaki evomons/EvoMons.apk hâlâ 4.2 paketidir. Kurulunca oyun içeriğini kendisi 5.1'e günceller, ama yeni APK (5.0) depoya konmadı. İnternetsiz ilk kurulumda eski oyun açılır.
- gorsel/arac/ depoda olmadığı için model üretim kodu ChatGPT tarafından incelenemez. Eklenmesi kullanıcı onayına bağlı.
- Kameralı masa savaşı (eski sıra tabanlı motora bağlıydı, 4.0'dan beri çalışmaz, yayında yok).
- Sunucu tarafında hile ve sonuç doğrulaması yok.
- Bulut kaydı yok, kayıt telefondadır.
- iOS uygulaması yok.

## Bilinen hatalar (onay bekliyor)
- Her savaşta bir ekran dinleyicisi bellekte kalıyor (ekran/efekt.js:76). Uzun oturumda bellek artar.
- İçe aktarılan kayıt kodunun alanları doğrulanmıyor.

## Test durumu (5.1)
| Test | Sonuç |
|---|---|
| test/testler.js (kurallar) | 14 geçti, 2026-12-24 tekrar çalıştırıldı |
| test/arayuz.js (tarayıcı) | 5.1'de geçti, ardından yalnız bir yenilgi duruşu değişti |
| test/gorsel.js (2.5D) | 5.1'de geçti; Chrome 83 denemesi 5.0'da |
| test/aksiyon.js, test/davet.js | 5.0'da geçti; 5.1'de motor değişmediği için tekrarlanmadı |
| Gerçek telefon | 5.0 kullanıcının telefonunda videoda yaklaşık 117 kare/sn. 5.1 telefonda görülmedi |
| Düşük donanımlı telefon | Denenmedi |

## Sonraki hedefler
1. Baro modelini bitirip kullanıcıya göstermek, onaylarsa takmak.
2. AI_PENDING_REVIEWS.md konularını ChatGPT'ye inceletmek.
3. Diğer karakterlerin 3D geçiş sırasına karar vermek.
