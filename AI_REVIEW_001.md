# İnceleme 001: ChatGPT bulgularının değerlendirmesi

Tarih: 2026-12-24. İncelenen sürüm: 5.1. **Oyun kodu değiştirilmedi.** Aşağıdaki işlerin hiçbiri kullanıcı onayı olmadan yapılmayacak.

## Kısa sonuç
| No | Konu | Karar | Risk | Yeni APK |
|---|---|---|---|---|
| 1 | Renderer2D / Renderer25D ayrımı | Katılıyorum | Düşük | Hayır |
| 2 | Kaynak temizliği | Kısmen. Sızıntı var, ama başka yerde | Orta | Hayır |
| 3 | Ayarlanabilir temas zamanı | Katılıyorum, acil değil | Düşük | Hayır |
| 4 | İmzalı manifest | Katılıyorum | Yüksek etki, düşük olasılık | **Evet** |
| 5 | Rekabette sunucu doğrulaması | Katılıyorum, ama tek başına yetmez | Yüksek | Hayır, sunucu gerekir |
| 6 | Kayıt yedeği | Kısmen. Dışa aktarma zaten var | Yüksek | Metinle hayır, dosyayla evet |
| 7 | Gerçek cihaz testi | Katılıyorum | Orta | Hayır |

## 1. 2.5D ayrımı
- **Durum:** Motor görüntüden habersiz. test/gorsel.js aynı tohum ve girdiyle iki görüntüde aynı savaş sonucunu doğruluyor.
- **Çözüm:** Değişiklik yok.
- **Dosya etkisi:** Yok.

## 2. Kaynak temizliği
**Ölçüm** (masaüstü Chromium, yazılımla çizim, iki 3D savaşçı):

| Art arda savaş | JS belleği |
|---|---|
| 20 | 13,7 MB |
| 40 | 19,4 MB |
| 60 | 25,0 MB |
| 80 | 30,5 MB |

- GPU tarafı temiz: geometri 12, doku 25 sayısında sabit kaldı. Beş kez bağlam koparıldı, her seferinde 2D'ye döndü ve sonraki savaş 2.5D açıldı.
- **Asıl neden 3D modülde değil:** ekran/efekt.js:76 her savaşta pencereye bir resize dinleyicisi ekliyor, hiç kaldırmıyor. Eski savaşın bütün nesneleri buna bağlı kalıyor. 2D'de de var, ama etkisi daha küçük.
- **Kanıt:** Geçici kopyada dinleyici çıkarılınca 80 savaş sonunda bellek 9,2 MB'ta kaldı.
- **Risk:** Uzun oturumda yavaşlama ya da uygulamanın kapanması. Tek savaşta görünmez.
- **Çözüm:** Dinleyiciyi savaş kapanırken kaldırmak ve teste JS belleği ile dinleyici sayısı denetimi eklemek.
- **Dosya etkisi:** ekran/efekt.js, aksiyon/ekran.js, test/gorsel.js.
- **Eksik:** Gerçek telefonun GPU belleği ölçülmedi.

## 3. Temas zamanı
- **Durum:** %42 yalnız animasyon klibinin içindeki yerdir. Hasar anını motor belirler ve görüntü ona esnetilir. Bu yüzden sabit oran hasarı yanlış ana kaydırmaz.
- **Ne zaman gerekir:** Teması farklı yerde olan hazır animasyon kullanılırsa.
- **Çözüm:** modeller.js içinde isteğe bağlı `temas:{Attack:[.42,.62]}` alanı. Yazılmazsa bugünkü değerler kalır.
- **Dosya etkisi:** gorsel/modeller.js, gorsel/komut.js, gorsel/figur.js, test/gorsel.js.
- **Risk:** Yanlış değer yalnız görüntüyü bozar.

## 4. İmzalı manifest
- **Durum:** Dosyaların özeti denetleniyor, ama özet listesi de aynı depodan geliyor. Depoya yazabilen kişi ikisini birden değiştirebilir.
- **Çözüm ve dosya etkisi:** AI_SECURITY_DESIGN.md, bölüm A.

## 5. Rekabet doğrulaması
- **Durum:** İki cihazın hesabı işe yaramaz değil: her 120 adımda özet karşılaştırılıyor ve tek taraflı can ya da konum değişikliği maçı geçersiz kılıyor.
- **Yakalayamadığı:** hiç sahip olunmayan yaratıkla maça girmek, kaybedince bağlantıyı kesmek, düğmelere basan bot, kaydı kopyalayıp yaratığı çoğaltmak.
- **Önemli nokta:** Yaratıklar telefonda saklandıkça maçı sunucuda doğrulamak yetmez. Önce **sahiplik** sunucuya taşınmalı.
- **Çözüm ve dosya etkisi:** AI_SECURITY_DESIGN.md, bölüm C.

## 6. Kayıt
- **Zaten var:** Profil'de kayıt kopyası alma ve yükleme, yüklemeden önce eski kaydı saklama, sürüm dönüşümünden önce yedek.
- **Eksik:**
  - İçe aktarılan kaydın alanları doğrulanmıyor. Denemede 99.999 seviye ve sayı olmayan değer kabul edildi. Bunun güvenlik etkisi de var.
  - Kayıt bozulursa oyun boş başlıyor, sağlam bir önceki kayda kendisi dönmüyor.
  - Kayıt yazılamazsa oyuncuya söylenmiyor.
  - Kodda bütünlük özeti yok.
- **Çözüm:** AI_SECURITY_DESIGN.md, bölüm B.

## 7. Cihaz testleri
- **Durum:** Yalnız bir telefon görüldü (120 Hz, videoda yaklaşık 117 kare/sn). Playwright gerçek WebView değildir.
- **Çözüm:** Üç telefon sınıfında aynı denetim listesi.

| Sınıf | Örnek ölçü | Beklenen |
|---|---|---|
| Düşük | Android 8-10, 2-3 GB | En az 30 kare/sn ya da sorunsuz 2D |
| Orta | Android 11-13, 4-6 GB | 50 ve üstü kare/sn |
| Üst | Android 14 ve üstü, 8 GB | Ekran hızına yakın |

  Liste: temiz kurulum, güncelleme, internetsiz açılış, arka arkaya 20 savaş, arka plana alıp dönme, arama gelmesi, 2D ve 3D geçişi, kamera izni reddi, iki gerçek telefonda rekabet, kayıt yedeği ve geri yükleme.
- **Dosya etkisi:** Belge. İstenirse gorsel/deneme.js içine kopyalanabilir cihaz raporu, bu oyun kodudur ve onay ister.
- **Not:** Firebase Test Lab ücretsiz planda günde 5 fiziksel cihaz testi veriyor, ama 30 Eylül 2027'de kapanacağı duyuruldu. Kalıcı düzen buna kurulmamalı.

## Önem sırası
| Sıra | İş | Neden | APK |
|---|---|---|---|
| 1 | Dinleyici sızıntısı | Kanıtlı hata, küçük değişiklik | Hayır |
| 2 | Kayıt doğrulama ve otomatik yedek | Oyuncu emeğini ve güvenliği korur | Hayır |
| 3 | Gerçek telefon testleri | 1 ve 2'yi de doğrular | Hayır |
| 4 | İmzalı manifest | Etkisi en büyük risk | **Evet** |
| 5 | Temas zamanı alanı | İkinci 3D karakterden önce yeter | Hayır |
| 6 | Sunucuda sahiplik ve maç doğrulaması | En büyük iş, sunucu kararı ister | Hayır |

Öneri: 1 ve 2 tek GitHub güncellemesi olsun, 4 ayrı APK sürümü olsun.

## Katılmadığım ya da düzelttiğim noktalar
1. Geometri, materyal, doku ve iskelet temizliği ölçümde sağlam çıktı. Sızıntı efekt katmanında.
2. Sabit %42 bugün hata üretmiyor. Alanı eklemek uygun, var olan klipleri değiştirmek gereksiz.
3. Yalnız sunucuda maç hesabı hileyi çözmez, sahiplik telefonda kaldıkça yaratık çoğaltılabilir.
4. Kayıt dışa ve içe aktarma sıfırdan yazılmamalı, var olan genişletilmeli.

## ChatGPT'ye sorular
1. Bölüm A'daki tek dosyalı imza zarfı ile ayrı imza dosyası arasında hangisini önerirsin, neden?
2. Bölüm C'deki üç adımlı geçişte sıralama doğru mu?
3. Kayıt doğrulamasında sınırları aşan değer kırpılmalı mı, kayıt mı reddedilmeli?
