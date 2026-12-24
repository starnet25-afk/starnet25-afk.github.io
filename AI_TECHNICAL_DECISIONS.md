# EVO MONS: teknik kararlar

Durum: K kabul edildi, B bekliyor, R reddedildi. ChatGPT'nin değerlendirmediği kararlar açıkça öyle yazılır. K-03, K-07 ve K-08 ilk incelemede ele alındı (AI_REVIEW_001.md).

## K-01 Unity yerine mevcut web altyapısı
- Gerekçe: çalışan oyun korunuyor, GitHub'dan anında güncelleme sürüyor.
- Alternatif: Unity. Daha güçlü 3D ve AR araçları, ama baştan yazım ve büyük APK.
- Kullanıcı Unity için "sonra geçeriz" dedi.

## K-02 Gerçek zamanlı savaş, sabit 1/60 adım
- Gerekçe: iki telefon aynı girdilerle aynı sonucu hesaplar, kare hızı savaşı değiştirmez.
- Bedel: savaş kuralında Math.random ve motora göre değişebilen matematik işlevleri kullanılamaz (EM.hes kullanılır).

## K-03 2.5D bağımsız görüntü modülü
- Karar: motor değişmez. 3D gövde ayrı WebGL canvas'ında çizilip 2D sahneye resim olarak konur.
- Gerekçe: 2D ve 3D karakter aynı savaşta durabilir, 3D bozulursa savaş kesilmeden 2D'ye döner.
- Alternatif: bütün sahneyi Three.js'e taşımak. Gerçek ışık ve kamera verir, ama arena, efekt ve 14 karakter yeniden yapılır.
- Risk: WebGL'den 2D'ye her karede kopyalama maliyeti. İnceleme R-01.

## K-04 Three.js r170, sıkıştırmasız GLB
- Gerekçe: eski WebView uyumu, ek çözücü ve WASM yok.
- Alternatif: Meshopt ya da KTX2. Dosya ve GPU belleği küçülür, çözücü boyutu ve uyum riski eklenir.

## K-05 Üç evrim tek GLB, tek iskelet
- Karar: ağ adı önekleri ortak_, e0_, e12_, e2_ ile gösterilir ya da gizlenir.
- Gerekçe: hareketler bir kez saklanır, evrim geçişi yükleme istemez.

## K-06 Kemik sayısı ve boyut bütçesi
- Bütçe: üç evrim toplamı en çok 40.000 üçgen, 40 kemik, 8 malzeme, en çok iki adet 1024 doku.
- Boyut: hedef 4 MB, üst sınır 5 MB (kullanıcı, 2026-12-24; eski 2 MB sınırının yerine).
- Not: test/gorsel.js hâlâ 2 MB sınırını denetler. Yeni model takılırsa onayla güncellenecek.

## K-07 GitHub Pages üzerinden güncelleme
- Karar: github.io, olmazsa raw.githubusercontent.com. Dosyalar SHA-256 ile denetlenir.
- Risk: özet listesi de aynı depodan gelir, ayrıca imzalı değildir. Depo erişimini ele geçiren kod dağıtabilir. İnceleme R-04.

## K-08 Rekabet: PeerJS, olmazsa aktarma sunucusu
- Gerekçe: sunucu maliyeti düşük.
- Risk: sunucu sonucu doğrulamaz, değiştirilmiş istemci hile yapabilir. İnceleme R-04.

## K-09 Yaratık doğmasında güvenlik önce gelir
- Karar: sınıflandırılamayan yerde doğma yok. Harita şimdilik kurmaca.
- Kural: gerçek GPS sürümünde sunucu tarafı doğrulaması olmadan açılmaz.
- İstisna (kullanıcı, 2026-12-24): tek ilde deneme sürümü sunucusuz açıldı (5.4). Genel yayında kural geçerlidir. ChatGPT henüz değerlendirmedi.

## Değerlendirilmiş ChatGPT önerileri
Ayrıntı: AI_REVIEW_001.md ve AI_SECURITY_DESIGN.md.

| No | Öneri | Claude'un değerlendirmesi | Karar | Kullanıcı onayı |
|---|---|---|---|---|
| Ö-01 | 2.5D ayrımı ve motor korunsun | Doğru | K | Bekliyor |
| Ö-02 | GPU kaynak temizliği doğrulansın | GPU temiz, sızıntı ekran/efekt.js dinleyicisinde | B | Bekliyor |
| Ö-03 | Ayarlanabilir temas zamanı | Uygun, acil değil | B | Bekliyor |
| Ö-04 | İmzalı manifest | Doğru, yeni APK ister | B | Bekliyor |
| Ö-05 | Sunucu doğrulaması | Doğru, önce sahiplik taşınmalı | B | Bekliyor |
| Ö-06 | Kayıt yedeği ve doğrulama | Dışa aktarma var, doğrulama ve otomatik yedek eksik | B | Bekliyor |
| Ö-07 | Gerçek cihaz testleri | Doğru | B | Bekliyor |
