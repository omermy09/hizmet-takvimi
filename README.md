# Hizmet Takvimi

> “BİSMİLLÂH her hayrın başıdır. Biz dahi başta ona başlarız.” — Bediüzzaman Said Nursî, *Sözler*, Birinci Söz

Hizmet Takvimi; dersleri, ziyaretleri, ikramları ve meşveret gündemini düzenleyen sade bir kişisel ajandadır. Planı kolaylaştırır, dikkati hizmette tutmaya yardımcı olur.

> “İman, hem nurdur hem kuvvettir.” — Bediüzzaman Said Nursî, *Sözler*, 23. Söz

## İndirmeler

- **Web uygulaması:** [Hizmet Takvimi’ni aç](https://omermy09.github.io/hizmet-takvimi/)
- **Android APK ZIP’i:** [Güncel APK’yı indir (GitHub oturumu gerekmez)](https://github.com/omermy09/hizmet-takvimi/releases/download/android-debug-latest/hizmet-takvimi-android-debug-apk.zip) · [APK sürüm sayfası](https://github.com/omermy09/hizmet-takvimi/releases/tag/android-debug-latest)
- **Kaynak kodu ZIP’i:** [Bu dalın kaynak kodunu indir](https://github.com/omermy09/hizmet-takvimi/archive/refs/heads/arena/1d9e55b7-hizmet-takvimi.zip)

> Yukarıdaki **Sürüm sayfası** herkese açık, oturum açmadan indirilebilir ve Actions dosyalarının 30 günlük süresinden etkilenmez. Teknik derleme dosyaları Actions **Artifacts** bölümünde ayrıca 30 gün tutulur.

## Android telefona kurulum

Android'de iki kurulum yolu vardır: aşağıdaki GitHub Actions adımlarından **APK indirip kurabilir** veya Hizmet Takvimi'ni Chrome'dan PWA olarak ana ekrana ekleyebilirsiniz. APK, bildirim izni verildiğinde uygulama kapalıyken de yerel hatırlatmalar planlayabilir.

### APK indirip kurma

1. [Hizmet Takvimi Android APK ZIP’ini](https://github.com/omermy09/hizmet-takvimi/releases/download/android-debug-latest/hizmet-takvimi-android-debug-apk.zip) indirin. Bu bağlantı herkese açıktır; GitHub’da oturum açmanız gerekmez.
2. İndirilen ZIP’i açın ve içindeki `app-debug.apk` dosyasını çıkarın. ZIP indirmezseniz [APK sürüm sayfasını](https://github.com/omermy09/hizmet-takvimi/releases/tag/android-debug-latest) açıp dosyayı oradan indirin.
3. APK'yı telefona aktarın ve dokunun. Android sorarsa, APK'yı açtığınız uygulama için **Bu kaynaktan uygulama yüklemeye izin ver** seçeneğini geçici olarak açın; sonra kurulumu onaylayın.
4. Uygulamayı açıp **Ayarlar → Android bildirim izni ver**'e dokunun. Bildirim iznini ve **Alarmlar ve hatırlatmalar** için kesin zaman iznini onaylayın.

Bu, test amaçlı imzalanan bir APK'dır; Google Play sürümü değildir. Actions indirme dosyası 30 gün saklanır. APK'nın kendi cihaz verisi PWA'nın Chrome verisinden ayrıdır. PWA'daki **Ayarlar → Yedekleme → Yedek indir** ile dışa aktarın; APK'yı kurduktan sonra **Yedekten yükle** ile içe aktarın.

### PWA olarak ana ekrana ekleme

> **Önemli:** PWA'yı kullanmak için HTTPS destekleyen yayımlanmış adres gerekir. Bu sürüm [GitHub Pages'te yayımlıdır](https://omermy09.github.io/hizmet-takvimi/).

**Doğrudan ilgili bölüme gidin:** [Hızlı kurulum](#android-hizli-kurulum) · [Android sürümleri](#android-surumleri) · [Android 10+](#android-yeni) · [Android 8–9](#android-eski) · [Android 7 ve eski](#android-cok-eski) · [Samsung](#samsung) · [Xiaomi / Redmi / POCO](#xiaomi) · [Huawei / Honor](#huawei) · [Diğer Android telefonlar](#diger-android) · [Kurulum sorunu](#android-yardim)

<a id="android-hizli-kurulum"></a>
### Hızlı kurulum — Android telefonların çoğu

1. Yayımlanmış Hizmet Takvimi bağlantısını **Chrome**'da açın.
2. Sayfanın tamamen yüklenmesini bekleyin; bunu ilk kurulumda internet bağlıyken yapın.
3. Sağ üstteki **⋮** menüsüne dokunun.
4. **Uygulamayı yükle** görünüyorsa ona; görünmüyorsa **Ana ekrana ekle** seçeneğine dokunun. İsimler Chrome ve Android sürümüne göre değişebilir.
5. Onay ekranında **Yükle** veya **Ekle**'yi seçin. Hizmet Takvimi simgesi ana ekrana gelir; sonraki açılışlarda bu simgeye dokunun.

<a id="android-surumleri"></a>
### Android sürümüne göre

<a id="android-yeni"></a>
#### Android 10 ve üzeri

Güncel Chrome ile yukarıdaki hızlı kurulum adımlarını izleyin. Chrome, cihaza göre **Uygulamayı yükle** ya da **Ana ekrana ekle** yazabilir. Her iki seçenek de uygulamayı ana ekrandan açmanızı sağlar.

<a id="android-eski"></a>
#### Android 8–9

Chrome menüsünde **Ana ekrana ekle** seçeneği görünüyorsa onu kullanın. Bazı eski tarayıcı sürümlerinde ayrı bir “Uygulamayı yükle” bildirimi çıkmayabilir; bu durumda Chrome'u güncelleyip yeniden deneyin.

<a id="android-cok-eski"></a>
#### Android 7 ve daha eski sürümler

Kurulum ve çevrimdışı kullanım, eski sistem ve tarayıcı desteği nedeniyle değişebilir veya kullanılamayabilir. Mümkünse Android'i ve Chrome'u güncelleyin. Güncelleme yapılamıyorsa uygulama bağlantısını tarayıcıdan kullanabilirsiniz; ana ekrana yükleme her cihazda garanti değildir.

> Menüdeki seçeneği çoğu zaman Android sürümünden çok tarayıcının sürümü ve sitenin HTTPS üzerinden açılması belirler. “Uygulamayı yükle” yoksa “Ana ekrana ekle”yi deneyin.

### Telefon markasına göre kısa yollar

<a id="samsung"></a>
#### Samsung Galaxy — Chrome veya Samsung Internet

En kolay yol Chrome'u açıp **⋮ → Uygulamayı yükle / Ana ekrana ekle** adımlarını izlemektir. Samsung Internet kullanıyorsanız menüde **Sayfayı şuraya ekle → Ana ekran** seçeneğini arayın. Menü simgesinin yeri Samsung Internet sürümüne göre üstte ya da altta olabilir.

<a id="xiaomi"></a>
#### Xiaomi, Redmi ve POCO — Chrome veya Mi Browser

Chrome'da **⋮ → Uygulamayı yükle / Ana ekrana ekle** yolunu kullanın. Mi Browser tercih ediliyorsa tarayıcı menüsünde **Ana ekrana ekle** ya da **Kısayol ekle** seçeneğini arayın. HyperOS/MIUI ve tarayıcı sürümüne göre menü adları değişebilir; seçeneği bulamazsanız Chrome'la deneyin.

<a id="huawei"></a>
#### Huawei ve Honor

Chrome yüklü değilse Huawei Browser veya cihazınızdaki güncel tarayıcıyla yayımlanmış bağlantıyı açın. Tarayıcı menüsünden **Ana ekrana ekle** seçeneğini kullanın. Bu seçeneği göremiyorsanız tarayıcıyı güncelleyin veya mevcutsa Chrome'u kullanın; eski cihazlarda PWA kurulumu sınırlı olabilir.

<a id="diger-android"></a>
#### Google Pixel, Motorola, OnePlus, Oppo ve diğer Android telefonlar

Chrome'da bağlantıyı açıp **⋮ → Uygulamayı yükle** ya da **Ana ekrana ekle**'yi seçin. Üretici arayüzü farklı olsa da Chrome adımları genellikle aynıdır.

<a id="android-yardim"></a>
#### Kurulum seçeneği görünmüyorsa

- Bağlantının `https://` ile başladığını kontrol edin; kurulum ve çevrimdışı kullanım için HTTPS gerekir.
- Sayfayı Chrome'da açın, tamamen yüklenmesini bekleyin ve **⋮** menüsünü yeniden kontrol edin.
- Chrome'u güncelleyin. Bazı Android sürümlerinde **Uygulamayı yükle** yerine yalnızca **Ana ekrana ekle** yazar.
- Kurulum görünmüyorsa sayfayı normal tarayıcı sekmesinde kullanabilirsiniz; uygulama ana ekrana eklenemeyebilir.

## iPhone ve bilgisayara kurulum

- **iPhone / iPad:** Safari'de yayımlanmış HTTPS bağlantısını açın → **Paylaş** → **Ana Ekrana Ekle** → **Ekle**.
- **Bilgisayar:** Chrome veya Edge'de bağlantıyı açın; adres çubuğundaki yükleme simgesini ya da tarayıcı menüsündeki **Uygulamayı yükle** seçeneğini kullanın.

## Veriler ve hatırlatmalar

Kişiler ve faaliyetler yalnızca kullandığınız cihazda saklanır; hesapla eşitlenmez. PWA'nın Chrome verisi ile APK'nın uygulama verisi birbirinden ayrıdır. Tarayıcı veya uygulama verilerini temizlemek kayıtları silebilir. Verilerinizi taşımak veya saklamak için **Ayarlar → Yedek indir**'den yedek alın ve diğer kurulumda **Yedekten yükle**'yi kullanın.

> “Amelinizde rıza-yı İlahî olmalı.” — Bediüzzaman Said Nursî, *Lem'alar*, 21. Lem'a, Birinci Düstur

**Web/PWA sürümü**, uygulama kapalıyken arka plan bildirimi gönderemez; güvenilir alarm için faaliyeti açıp **Takvime ekle** ile `.ics` dosyasını takviminize aktarın. **Android APK**, bildirim ve kesin alarm izinleri verildiğinde faaliyet hatırlatmalarını yerel olarak planlayabilir. Android'in pil tasarrufu ve üretici ayarları yine de gecikmeye neden olabilir.

## Kaynak kodunu indirme ve kendin yayımlama

[Bu dalın kaynak kodunu ZIP olarak indir](https://github.com/omermy09/hizmet-takvimi/archive/refs/heads/arena/1d9e55b7-hizmet-takvimi.zip) ya da terminalden klonlayın:

```sh
git clone --branch arena/1d9e55b7-hizmet-takvimi https://github.com/omermy09/hizmet-takvimi.git
cd hizmet-takvimi
```

Node.js **20.19+** veya **22.12+** ve npm kurulu olmalıdır:

```sh
npm install
npm run build
```

Oluşan `dist/` klasörünü HTTPS destekleyen statik web barındırma hizmetine yükleyin. Geliştirme sırasında yerel sunucu için `npm run dev` komutunu kullanabilirsiniz.

## Geliştirme kontrolleri

```sh
npm test       # Arayüz akışları
npm run build  # TypeScript kontrolü ve üretim derlemesi
```

Uygulama hesap veya dış API kullanmaz. İkonlar ve stiller uygulamayla birlikte yerel olarak sunulur.

### Vecizelerin metin kaynakları

Alıntıları, kaynak başlığında Hizmet Vakfı ve DİB'in 2016 asıl nüsha metni olarak belirtilen transkripsiyonlarla karşılaştırdım:

- [Birinci Söz — Bismillah](https://github.com/alitekdemir/Risale-i-Nur-Diyanet/blob/master/obsidian-markdown/01%20S%C3%B6zler/01%20Birinci%20S%C3%B6z.md)
- [Yirmi Üçüncü Söz — iman bahsi](https://github.com/alitekdemir/Risale-i-Nur-Diyanet/blob/master/obsidian-markdown/01%20S%C3%B6zler/23%20Yirmi%20%C3%9C%C3%A7%C3%BCnc%C3%BC%20S%C3%B6z.md)
- [Yirmi Birinci Lem'a — Birinci Düstur](https://github.com/alitekdemir/Risale-i-Nur-Diyanet/blob/master/obsidian-markdown/03%20Lem%27alar/21%20Yirmi%20Birinci%20Lem%E2%80%99a.md)
