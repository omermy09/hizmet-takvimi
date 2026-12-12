# Hizmet Takvimi

Mobil öncelikli, çevrimdışı çalışan kişisel hizmet ajandası. Veriler tarayıcıda `hizmet-takvimi-v1` localStorage anahtarında tutulur; sunucu hesabı veya API yoktur.

## Çalıştırma

```sh
npm install
npm run dev
```

Üretim derlemesi: `npm run build` (TypeScript kontrolü + Vite derlemesi).

UI entegrasyon testleri: `npm test`.

PWA için uygulamayı HTTPS üzerinden açın. İlk ziyaret sırasında uygulama ve temel ikonlar önbelleğe alınır; ardından internet olmadan da açılabilir. iPhone'da Safari'de uygulamayı açıp **Paylaş → Ana Ekrana Ekle**'yi seçin. Bildirimler web uygulaması kapalıyken çalışmaz; hatırlatma için faaliyet detayından `.ics` takvim dosyası indirin.
