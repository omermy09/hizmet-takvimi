# Hizmet Takvimi

> “İman hem nurdur, hem kuvvettir.” — Bediüzzaman Said Nursî, *Sözler*, 23. Söz

Hizmet Takvimi, günlük dersleri, ziyaretleri, ikramları ve meşveret gündemini düzenlemeye yardımcı olan kişisel bir ajandadır. Planı sadeleştirir; asıl vakti hizmete bırakır.

## Telefona veya bilgisayara kurulum

Hizmet Takvimi, mağazadan indirilen bir iOS/Android paketi değil; tarayıcıdan açılıp ana ekrana eklenen bir **PWA** uygulamasıdır. Kurulum için uygulamanın HTTPS kullanan bir web adresinde yayımlanmış olması gerekir. Bu GitHub deposunda şu anda herkese açık bir dağıtım adresi tanımlı değildir.

Uygulama bir HTTPS adresinde yayımlandıktan sonra:

- **iPhone / iPad:** Safari'de uygulama adresini açın → **Paylaş** → **Ana Ekrana Ekle** → **Ekle**.
- **Android:** Chrome'da uygulama adresini açın → **⋮** menüsü → **Uygulamayı yükle** veya **Ana ekrana ekle**.
- **Bilgisayar:** Chrome veya Edge'de uygulama adresini açın; adres çubuğundaki yükleme simgesini ya da tarayıcı menüsündeki **Uygulamayı yükle** seçeneğini kullanın.

İlk açılışta uygulama dosyaları indirilip önbelleğe alınır. Sonraki açılışlarda internet bağlantısı olmadan kullanılabilir. Yeni sürümleri almak için ara sıra internete bağlanıp uygulamayı yeniden açın.

### Veriler ve hatırlatmalar

Kişileriniz ve faaliyetleriniz yalnızca kullandığınız cihazın tarayıcısında saklanır; hesapla eşitlenmez. Tarayıcı verilerini temizlemek kayıtları silebilir. Ayarlar'dan düzenli olarak **Yedek indir** ile yedeğinizi alın.

Web uygulaması kapalıyken bildirim gönderemez. Telefon takviminde güvenilir hatırlatma için faaliyeti açıp **Takvime ekle** seçeneğiyle `.ics` dosyasını indirin ve takvim uygulamanıza ekleyin.

## Kaynak kodunu indirme ve kendin yayımlama

[Bu dalın kaynak kodunu ZIP olarak indir](https://github.com/omermy09/hizmet-takvimi/archive/refs/heads/arena/1d9e55b7-hizmet-takvimi.zip) ya da terminalden klonlayın:

```sh
git clone --branch arena/1d9e55b7-hizmet-takvimi https://github.com/omermy09/hizmet-takvimi.git
cd hizmet-takvimi
```

Node.js **20.19+** veya **22.12+** ve npm kurulu olmalıdır. Ardından:

```sh
npm install
npm run build
```

Oluşan `dist/` klasörünü HTTPS destekleyen bir statik web barındırma hizmetine yükleyin. PWA kurulumu ve çevrimdışı önbellek için HTTPS gerekir. Geliştirme sırasında yerel önizleme için `npm run dev` komutunu kullanabilirsiniz.

## Geliştirme kontrolleri

```sh
npm test       # Arayüz akışları
npm run build  # TypeScript kontrolü ve üretim derlemesi
```

Uygulama sunucu, hesap veya dış API kullanmaz. İkonlar ve stiller uygulamayla birlikte yerel olarak sunulur.
