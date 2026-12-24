# EVO MONS: AI ortak geliştirme protokolü

İlke: **Claude üretir. ChatGPT denetler. İkisi birlikte geliştirir. Kullanıcı son kararı verir.**

Oluşturma: 2026-12-24. Bu belgeyi kullanıcı belirledi, yalnız kullanıcının onayıyla değişir.

## 1. Hedef
Çalışan oyunu bozmadan, aşamalı olarak profesyonel 2.5D görselliğe ve daha gelişmiş savaş animasyonlarına geçmek.

## 2. Görevler
**Claude, ana geliştirici:** kod, karakter ve 3D model entegrasyonu, performans, hata düzeltme, GitHub, test, belgeleme. Kritik mimari değişiklikten önce teknik değerlendirme raporu hazırlar.

**ChatGPT, bağımsız danışman ve denetçi:** mimari, kod kalitesi, 2.5D ve 3D yaklaşımı, Android WebView uyumu, FPS ve bellek, animasyon sistemi, oyun mekaniğinin korunması, güvenlik, test senaryoları, alternatif çözümler. Depoya yazmaz, görüş bildirir.

**Kullanıcı:** son karar. Raporları iki sohbet arasında taşır.

ChatGPT'nin önerisi kendiliğinden doğru sayılmaz. Claude değerlendirir, uygun olanı uygular, katılmadığını gerekçesiyle AI_TECHNICAL_DECISIONS.md içine yazar.

## 3. İletişim
İki yapay zekânın **doğrudan bağlantısı yoktur** ve birbirinin sohbetini okuyamaz. İletişim yalnız iki yoldan yürür:
1. Bu depodaki beş belge.
2. Kullanıcının iki sohbet arasında taşıdığı raporlar.

ChatGPT için: depoya erişemiyorsan bunu söyle, görmediğin dosya hakkında tahminle kesin hüküm verme. Bulguyu dosya adı ve mümkünse satırla yaz.

## 4. Ortak kurallar
1. Çalışan özellik açık karar olmadan kaldırılmaz.
2. Savaş motoru, hasar hesabı, rakip aklı, kayıt sistemi ve dokunmatik kontroller korunur.
3. Büyük değişiklikten önce yedek alınır.
4. Her önemli değişiklik ayrı ve açıklayıcı kaydedilir.
5. Denenmemiş özellik tamamlanmış gibi yazılmaz.
6. Anlaşmazlıkta seçenek, avantaj, dezavantaj ve risk yazılır.
7. Kullanıcı onayı gereken işler açıkça belirtilir.
8. Çalışan sistem gereksiz yere baştan yazılmaz.

## 5. Onay gerektirenler
- Savaş motoru, hasar, kayıt biçimi, kontroller ya da mimaride değişiklik.
- Yeni APK gerektiren her değişiklik.
- Ücretli servis kullanımı.
- Karakter görünüşünün oyunda değişmesi.
- Özellik kaldırma, toplu silme.

## 6. Değişmez güvenlik kuralları
- Hiçbir yaratık oyuncuyu trafik alanına, askerî bölgeye, güvenlik tesisine ya da izinsiz özel alana yönlendirmez. Güvenlik ödülden ve nadirlikten üstündür. Doğma, EM.dogma.kontrol olumlu demeden olmaz.
- Konum saklanmaz ve gönderilmez.
- İmza anahtarı, parola ve kişisel bilgi bu herkese açık depoya konmaz, raporlara yazılmaz.
- 2B kamera bindirmesi "tam AR" diye tanıtılmaz.
- Açılış ekranındaki "Designed By NoKTa" imzası kaldırılmaz.

## 7. Sürüm güvenliği
Her önemli iş için sıra: yedek, değişecek dosyalar, etkilenecek sistemler, yalıtılmış uygulama, test, başarısız testlerin raporu, geri dönüş yolu, GitHub açıklaması.

| Tür | Ne zaman | Nasıl ulaşır |
|---|---|---|
| Yalnız GitHub | HTML, CSS, JS, JSON, görsel, ses, model | surum.json artar, uygulama kendisi indirir |
| Yeni APK | android/ klasörü değişirse | native ve Guncelle.YERLI de artar, kullanıcı APK kurar |

## 8. İnceleme raporu biçimi
```
PROJE: EVO MONS
KONU:
MEVCUT DURUM:
YAPILAN DEĞİŞİKLİK:
AMAÇ:
TEKNİK DOSYALAR:
BEKLENEN DEĞERLENDİRME: teknik doğruluk, uyumluluk, performans etkisi, olası hatalar, eksikler, iyileştirme önerileri
CLAUDE'UN NOTU:
```
ChatGPT'nin cevabı için istenen biçim:
```
KONU NUMARASI:
BULGU 1: [dosya, satır] [ne yanlış ya da riskli] [nasıl görülür] [öneri] [önem: yüksek, orta, düşük]
GÖREMEDİĞİM DOSYALAR:
GENEL GÖRÜŞ:
```
