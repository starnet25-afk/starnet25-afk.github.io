# EVO MONS: güvenlik teknik tasarımı

Durum: **öneri**. Hiçbir bölüm uygulanmadı. Uygulama kullanıcı onayı ister.

## A. İmzalı güncelleme listesi
**Tehdit:** Depoya ya da GitHub hesabına giren biri oyuna kod gönderebilir. Bugünkü SHA-256 yalnız bozuk indirmeyi yakalar.

**Biçim:** Yeni dosya `version2.json`, tek dosyada:
```
{"alg":"ES256","kid":"k1","payload":"<base64url liste>","sig":"<base64url imza>"}
```
- İmza, payload'un çözülmüş baytları üzerinden atılır. JSON yeniden yazılmaz, böylece biçim farkı imzayı bozmaz.
- Tek dosya olduğu için liste ile imza farklı sürümlerden gelemez.
- Liste bugünkü alanlara ek olarak `app` ve `date` taşır. `app` başka projenin imzalı listesinin kullanılmasını önler.

**Algoritma:** ECDSA P-256, SHA-256. Ed25519 daha sade, ama uygulama Android 8'den başlıyor ve eski sürümlerde platform desteğine güvenilemez.

**Uygulamadaki sıra:**
1. version2.json boyut sınırıyla indirilir.
2. İmza, APK içindeki açık anahtarla doğrulanır. Geçmezse hiçbir dosya indirilmez.
3. app ve native denetlenir, v bugünkünden büyük olmalıdır.
4. Dosyalar listedeki boyut ve özetle denetlenir.
5. Açılışta kayıtlı listenin imzası yeniden denetlenir. Geçmezse pakettekine dönülür.

**Anahtarlar:**
- Güncelleme anahtarı APK imza anahtarından ayrı olur.
- APK'da iki açık anahtar bulunur: k1 etkin, k2 yedek. k1 sızarsa k2 ile imzalı sürüm çıkar.
- Özel anahtarlar depoya, APK'ya ve GitHub Actions'a konmaz. İmza depo dışında atılır. Actions'a konursa depoya giren kişi imza da atabilir.
- k2 kullanıcıda, ayrı ve çevrimdışı yerde durmalıdır. İki anahtar da kaybolursa yeni APK gerekir.

**Geçiş:** Eski uygulamalar version.json okumayı sürdürür. Yeni APK yalnız version2.json kabul eder. Geçiş sonunda version.json içindeki native artırılır, eski uygulama yeni APK ister. **Yeni APK kurmayan telefon bu korumayı almaz.**

**Dosya etkisi:** android/.../Guncelle.java, yeni imza sınıfı, android/derle.sh, test/surum.js, test/yayin.sh, surum.json. **Yeni APK: evet.**

**Testler:** doğru imza, değişmiş liste, değişmiş imza, bilinmeyen kid, eski sürüm, yanlış app, fazla büyük dosya, yarım indirme, k2 ile geçiş, internetsiz açılış, Android 8 cihaz.

**Geri dönüş:** Yeni sürüm açılmazsa bugünkü üç deneme kuralı pakettekine döner.

**Kalan risk:** İmza anahtarı çalınırsa koruma düşer. Saldırgan yeni sürümü gizleyip eski sürümde tutabilir.

## B. Kayıt güvenliği ve yedek
**Tehdit:** Bozuk, elle değiştirilmiş ya da yabancıdan alınmış kayıt kodu.

**Tasarım:**
1. Tek doğrulama kapısı: her alan tür ve sınırla denetlenir (tür 0-14, seviye 1-100, evrim sınırı, para ve eşya üst sınırı, ad uzunluğu, benzersiz kimlik). Tanınmayan alan atılır.
2. Ekrana basılan kayıt alanları sayıya çevrilir ya da kaçışlanır.
3. Kod biçimi EVOMONS2: içerik, sürüm ve SHA-256 özeti. EVOMONS1 okunmaya devam eder. Özet yanlış kopyalamayı yakalar, hileyi önlemez.
4. Dönüşümlü yedek: son sağlam üç kayıt. Asıl kayıt okunmazsa en yeni sağlam yedek açılır ve oyuncuya söylenir.
5. Yükleme önizlemesi: yaratık sayısı, seviye ve tarih gösterilir, onaydan sonra yazılır.
6. Yazma başarısızsa uyarı.
7. İçerik Güvenlik İlkesi: yalnız oyunun kendi betikleri çalışır. Tek dosyalı HTML sürümü ayrı ayar ister.

**Dosya etkisi:** motor/kayit.js, ekran/ana.js, kod.js, index.html, test/testler.js, test/arayuz.js. **Yeni APK: hayır.** Kaydı dosya olarak seçmek istenirse dosya seçici değişir ve APK gerekir.

**Korunan:** kapisma1 anahtarı ve v:3 biçimi değişmez, eski kayıt aynen açılır.

**Geri dönüş:** Önceki sürüm aynı kaydı okuyabilir, çünkü biçim aynı kalır.

## C. Rekabette sahiplik ve doğrulama
**Tehdit:** sahte yaratık, bağlantı kesme, kayıt kopyalayarak çoğaltma, bot.

**Adımlar:**
1. **Sunucuda sahiplik:** Rekabete girecek yaratık sunucuya bir kez kaydedilir, eşsiz numara alır. Her numaranın tek sahibi olur, geçiş tek işlemde yapılır.
2. **Ortaya koyma kilidi:** Maç başlarken iki yaratık kilitlenir. Bağlantı kesen taraf için süre ve kural bellidir. Bugünkü "kopunca kimse kaybetmez" kuralı değişecekse kullanıcı karar verir.
3. **Maç doğrulaması:** Telefonlar yalnız girdileri yollar, sunucu aynı motoru aynı tohumla yeniden oynatır. Sonucu sunucu yazar.

**Uygunluk:** Motor ekransız ve sabit adımlı, sunucuda çalışabilir. Ölçüm: 71-168 saniyelik dört 3'e 3 maçın yeniden hesabı bilgisayarda 53-80 ms sürdü. Cloudflare Workers ücretsiz planında HTTP isteği başına CPU sınırı 10 ms. Bu yüzden tek istekte hesap ücretsiz plana sığmaz, parçalama ya da ücretli plan gerekir.

**Kimlik:** Cihazda üretilen anahtar çifti. Ad ve e-posta istenmez. Telefon değişince taşıma kodu gerekir.

**Sınır:** İlk kayıt sırasında yaratığın gerçekten kazanıldığı kanıtlanamaz. Botu bu tasarım tek başına durdurmaz.

**Dosya etkisi:** ekran/davet.js, motor/kayit.js, ayrı bir sunucu projesi. Son Siper'in kullandığı aktarma sunucusuna dokunulmaz. **Yeni APK: hayır**, sunucu adresi güncellemeyle gelir.

**O zamana kadar:** Rekabet arkadaşlar arası sayılmalı, gerçek para ya da değerli ödül bağlanmamalı.

## Kullanıcının vereceği kararlar
1. İmzalı güncelleme için yeni APK çıkarılsın mı?
2. Yedek anahtarı kim, nerede saklayacak?
3. Rekabet için sunucu ve olası ücret kabul mü?
4. Bağlantıyı kesen oyuncu yaratığını kaybetsin mi?

## Kaynaklar
- Cloudflare Workers sınırları: https://developers.cloudflare.com/workers/platform/limits
- Firebase Test Lab kotaları: https://firebase.google.com/docs/test-lab/usage-quotas-pricing
