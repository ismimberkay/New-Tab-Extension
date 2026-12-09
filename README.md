# Saat ve Hava Durumu

Chrome'da yeni sekme sayfasını sade bir saat, tarih ve anlık hava durumu ekranıyla değiştiren, Manifest V3 tabanlı bir tarayıcı eklentisi.

Eklenti varsayılan olarak Adana hava durumunu gösterir. Kod içinden Tokat veya eklediğin başka bir şehre geçilebilir. Hava durumu verileri Open-Meteo üzerinden alınır ve 15 dakikada bir yenilenir.

## Özellikler

- Anlık saat göstergesi
- Türkçe gün adı ve tarih
- Güncel sıcaklık bilgisi
- Gece ve gündüz ayrımı, geceleri ay simgesi
- Hava durumuna göre açıklama ve animasyonlu SVG simgesi
- Sıcaklığa göre değişen gösterge rengi
- Son güncelleme saati ve çevrimdışı veri etiketi
- İnternet yokken önbellekteki verinin "çevrimdışı" olarak gösterilmesi
- 24 saatten eski önbellek verisinin otomatik olarak silinmesi
- `clamp()` ile küçük ekranlara uyumlu ölçeklenen yazı boyutları
- `prefers-reduced-motion` desteği
- Harici kütüphane gerektirmeyen vanilla HTML, CSS ve JavaScript yapısı
- Chrome Extensions Manifest V3 desteği

## Kullanılan Teknolojiler

- HTML5
- CSS3
- Vanilla JavaScript
- Chrome Extensions Manifest V3
- Open-Meteo API
- Local Storage

## Kurulum

1. Bu repoyu bilgisayarına indir veya klonla.
2. Google Chrome'u aç.
3. Adres çubuğuna `chrome://extensions/` yaz.
4. Sağ üst köşedeki **Geliştirici modu** seçeneğini etkinleştir.
5. **Paketlenmemiş öğe yükle** düğmesine tıkla.
6. Projenin bulunduğu klasörü seç.
7. Yeni bir sekme aç.

Eklenti etkinleştirildiğinde Chrome'un standart yeni sekme sayfasının yerine saat ve hava durumu ekranı görüntülenir.

## Şehir Ayarı

Varsayılan şehir `script.js` dosyasındaki `TARGET_CITY` değişkeninden belirlenir:

    const TARGET_CITY = "Adana";

Tokat için:

    const TARGET_CITY = "Tokat";

Tanımlı koordinatlar `CITY_COORDS` nesnesinde tutulur:

| Şehir | Enlem | Boylam |
| --- | --- | --- |
| Adana | 37.0000 | 35.3213 |
| Tokat | 40.3167 | 36.5500 |

Yeni şehir eklemek için `CITY_COORDS` nesnesine satır ekle:

    const CITY_COORDS = {
        "Adana": { lat: 37.0000, lon: 35.3213 },
        "Tokat": { lat: 40.3167, lon: 36.5500 },
        "Ankara": { lat: 39.9334, lon: 32.8597 }
    };

Listede olmayan bir şehir yazılırsa ekranda `Tanımsız şehir` uyarısı gösterilir. Değişiklikten sonra `chrome://extensions/` sayfasında eklentinin yenileme düğmesine bas.

## Hava Durumu Verileri

Veriler Open-Meteo API üzerinden alınır ve `current` sorgusunda şu alanlar kullanılır:

- `temperature_2m` (güncel sıcaklık)
- `weather_code` (WMO hava durumu kodu)
- `is_day` (gündüz mü gece mi)

İstek her 15 dakikada bir tekrarlanır. Son başarılı sonuç `weatherCache` anahtarıyla tarayıcının yerel depolama alanında saklanır.

Önbellek kuralları:

| Verinin yaşı | Davranış |
| --- | --- |
| 15 dakikadan yeni | Güncel kabul edilir |
| 15 dakika – 24 saat | Çevrimdışı veri olarak gösterilebilir |
| 24 saatten eski | Silinir, gösterilmez |

## Desteklenen Hava Durumları

| Kod aralığı | Gösterilen durum |
| --- | --- |
| 0 (gündüz) | Güneşli / Açık |
| 0 (gece) | Açık |
| 1–2 | Az Bulutlu |
| 3 | Çok Bulutlu |
| 45, 48 | Puslu ve Sisli |
| 51–55 | Hafif Çisenti |
| 56–57 | Donan Çisenti |
| 61–65 | Sağanak Yağışlı |
| 66–67 | Donan Yağmur |
| 71–77 | Kar Yağışlı |
| 80–82 | Kuvvetli Sağanak Yağışlı |
| 85–86 | Yoğun Kar Yağışlı |
| 95 | Gök Gürültülü Fırtına |
| 96, 99 | Dolulu Gök Gürültülü Fırtına |

## Sıcaklık Renkleri

| Sıcaklık | Renk |
| --- | --- |
| 38°C ve üzeri | Koyu kırmızı |
| 32–37°C | Kırmızı |
| 28–31°C | Turuncu |
| 22–27°C | Sarı |
| 15–21°C | Yeşil |
| 10–14°C | Açık mavi |
| 0–9°C | Mavi |
| 0°C altı | Koyu mavi |

## Proje Yapısı

    .
    ├── index.html
    ├── script.js
    ├── manifest.json
    ├── .gitattributes
    └── README.md

- `index.html`: Yeni sekme sayfasının HTML yapısını içerir.
- `script.js`: Saat ve tarih güncellemesini, API isteğini, önbelleği, sıcaklık renklerini ve hava durumu simgelerini yönetir.
- `manifest.json`: Chrome eklentisinin adını, sürümünü, izinlerini ve yeni sekme yönlendirmesini tanımlar.
- `.gitattributes`: Metin dosyalarının satır sonlarının Git tarafından düzenlenmesini sağlar.

## İzinler

Eklenti yalnızca Open-Meteo alan adına erişim izni ister:

    "host_permissions": [
        "https://api.open-meteo.com/*"
    ]

Başka bir internet sitesine erişim izni istemez.

## Gizlilik

- Kişisel veri toplamaz.
- Tarayıcı geçmişini okumaz.
- Konum izni veya kullanıcı hesabı gerektirmez.
- Seçilen şehrin sabit koordinatlarını kullanır.
- Hava durumu önbelleğini yalnızca kullanıcının tarayıcısında saklar.

## Geliştirme

Projede derleme işlemi veya paket yöneticisi bulunmaz. Değişiklikleri görmek için `chrome://extensions/` sayfasında eklentiyi yenile ve yeni sekme sayfasını yeniden aç.

## Bilinen Sınırlamalar

- Şehir seçimi arayüzden yapılamaz, `script.js` içinden değiştirilir.
- Canlı hava durumu internet bağlantısına bağlıdır.
- Tasarım masaüstü yeni sekme ekranı için hazırlanmıştır.

## Katkıda Bulunma

Katkı yapmak için repoyu fork et, değişikliklerini bir geliştirme dalında yap ve açıklayıcı bir pull request aç.

## Sürüm Geçmişi

### 1.3.0

- Open-Meteo isteği güncel API alanlarına taşındı
- Gece ve gündüz ayrımı ile ay simgesi eklendi
- Donan çisenti ve donan yağmur kodları eklendi
- Önbelleğe şehir, zaman bilgisi ve önbellek sürümü eklendi
- Önbellek yaşlandırma kuralları eklendi
- Son güncelleme ve çevrimdışı veri bilgisi eklendi
- API yanıtı doğrulaması ve istek zaman aşımı eklendi
- Küçük ekran uyumu ve hareket azaltma desteği eklendi

### 1.2.0

- Tarih ve gün gösterimi eklendi

## Lisans

Bu repoda henüz bir LICENSE dosyası bulunmamaktadır. Bir lisans eklenene kadar kaynak kodun yeniden kullanımı, değiştirilmesi veya dağıtılması için proje sahibinden izin alınması gerekir.
