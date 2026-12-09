Saat ve Hava Durumu

Chrome'da yeni sekme sayfasını sade bir saat, tarih ve anlık hava durumu ekranıyla değiştiren hafif bir tarayıcı eklentisi.

Eklenti varsayılan olarak Adana hava durumunu gösterir. Kod içinden Tokat seçeneğine de geçilebilir. Hava durumu verileri Open-Meteo üzerinden alınır ve 15 dakikada bir yenilenir.

Özellikler

• Anlık saat göstergesi
• Türkçe gün adı ve tarih
• Güncel sıcaklık bilgisi
• Hava durumuna göre açıklama ve animasyonlu SVG simgesi
• Sıcaklığa göre değişen gösterge rengi
• Hava durumu verilerinin 15 dakikada bir yenilenmesi
• Son başarılı hava durumu verisinin tarayıcıda saklanması
• İnternet bağlantısı kesildiğinde önbellekteki son verinin gösterilmesi
• Harici JavaScript veya CSS kütüphanesi gerektirmeyen sade yapı
• Chrome Manifest V3 desteği

Kullanılan Teknolojiler

• HTML5
• CSS3
• Vanilla JavaScript
• Chrome Extensions Manifest V3
• Open-Meteo API
• Local Storage

Kurulum

Bu eklenti henüz Chrome Web Store üzerinden dağıtılmıyorsa geliştirici moduyla kurulabilir.

1. Bu repoyu bilgisayarına indir veya klonla.
2. Google Chrome'u aç.
3. Adres çubuğuna aşağıdaki adresi yaz:

chrome://extensions/

4. Sağ üst köşedeki Geliştirici modu seçeneğini etkinleştir.
5. Paketlenmemiş öğe yükle düğmesine tıkla.
6. Projenin bulunduğu klasörü seç.
7. Yeni bir sekme aç.

Eklenti etkinleştirildiğinde Chrome'un standart yeni sekme sayfasının yerine saat ve hava durumu ekranı görüntülenir.

Şehir Ayarı

Varsayılan şehir script.js dosyasındaki aşağıdaki satırdan belirlenir:

const TARGET_CITY = "Adana";

Tokat hava durumunu göstermek için bu satırı şu şekilde değiştir:

const TARGET_CITY = "Tokat";

Değişikliği yaptıktan sonra:

1. chrome://extensions/ sayfasını aç.
2. Eklentinin kartındaki yenileme düğmesine bas.
3. Yeni sekme sayfasını yeniden aç.

Projede tanımlı şehir koordinatları:

Şehir	Enlem	Boylam
Adana	37.0000	35.3213
Tokat	40.3167	36.5500

Başka bir şehir eklemek için cityCoords nesnesine yeni şehir ve koordinat bilgilerini ekleyebilirsin:

const cityCoords = {
    "Adana": { lat: 37.0000, lon: 35.3213 },
    "Tokat": { lat: 40.3167, lon: 36.5500 },
    "Ankara": { lat: 39.9334, lon: 32.8597 }
};

Ardından hedef şehri değiştir:

const TARGET_CITY = "Ankara";

Hava Durumu Verileri

Hava durumu bilgileri Open-Meteo API üzerinden alınır:

https://api.open-meteo.com/

Eklenti aşağıdaki bilgileri kullanır:

• Güncel sıcaklık
• WMO hava durumu kodu
• Seçilen şehrin enlem ve boylam bilgisi

API isteği her 15 dakikada bir tekrarlanır:

setInterval(fetchWeather, 15 * 60 * 1000);

Son başarılı sonuç weatherCache anahtarıyla tarayıcının yerel depolama alanında saklanır. Yeni veri alınamazsa kayıtlı son hava durumu gösterilmeye devam eder.

Desteklenen Hava Durumları

Kod aralığı	Gösterilen durum
0	Güneşli / Açık
1–2	Az Bulutlu
3	Çok Bulutlu
45, 48	Puslu ve Sisli
51–55	Hafif Çisenti
61–65	Sağanak Yağışlı
71–77	Kar Yağışlı
80–82	Kuvvetli Sağanak Yağışlı
85–86	Yoğun Kar Yağışlı
95–99	Gök Gürültülü Fırtına

Sıcaklık Renkleri

Hava durumu metni ve simgesi sıcaklığa göre otomatik olarak renklendirilir.

Sıcaklık	Renk
38°C ve üzeri	Koyu kırmızı
32–37°C	Kırmızı
28–31°C	Turuncu
22–27°C	Sarı
15–21°C	Yeşil
10–14°C	Açık mavi
0–9°C	Mavi
0°C altı	Koyu mavi

Proje Yapısı

.
├── index.html
├── script.js
├── manifest.json
├── .gitattributes
└── README.md

index.html

Yeni sekme sayfasının HTML yapısını, görünümünü ve animasyonlarını içerir.

script.js

Saat ve tarih güncellemesini, API isteğini, önbelleği, sıcaklık renklerini ve hava durumu simgelerini yönetir.

manifest.json

Chrome eklentisinin adını, sürümünü, izinlerini ve yeni sekme yönlendirmesini tanımlar.

.gitattributes

Metin dosyalarının satır sonlarını Git tarafından otomatik olarak düzenler.

İzinler

Eklenti yalnızca Open-Meteo alan adına erişim izni ister:

"host_permissions": [
    "https://api.open-meteo.com/*"
]

Başka bir internet sitesine erişim izni istemez.

Gizlilik

Bu proje:

• Kullanıcı hesabı gerektirmez.
• Konum izni istemez.
• Kullanıcının tarayıcı geçmişini okumaz.
• Kişisel veri toplamaz.
• Seçilen şehrin sabit koordinatlarını kullanır.
• Hava durumu önbelleğini yalnızca kullanıcının tarayıcında saklar.

Geliştirme

Projede derleme işlemi veya paket yöneticisi bulunmaz. Değişiklik yapmak için dosyaları doğrudan düzenlemek yeterlidir.

Yaptığın değişiklikleri görmek için:

1. chrome://extensions/ sayfasını aç.
2. Eklentinin yenileme düğmesine bas.
3. Yeni sekme sayfasını yeniden yükle.

Bilinen Sınırlamalar

• Şehir seçimi şu anda arayüzden yapılamaz.
• Hedef şehir script.js içinden elle değiştirilir.
• Hava durumu internet bağlantısına bağlıdır.
• API isteği başarısız olduğunda yalnızca daha önce kaydedilmiş veri varsa eski sonuç gösterilir.
• Tasarım masaüstü yeni sekme ekranı için hazırlanmıştır.

Katkıda Bulunma

Katkıda bulunmak için:

1. Repoyu fork et.
2. Yeni bir geliştirme dalı oluştur.
3. Değişikliklerini yap.
4. Değişikliklerini açıklayan bir commit oluştur.
5. Dalını GitHub'a gönder.
6. Pull request aç.

Örnek komutlar:

git checkout -b feature/sehir-secimi
git add .
git commit -m "Şehir seçimi özelliği eklendi"
git push origin feature/sehir-secimi

Lisans

Bu repoda henüz bir LICENSE dosyası bulunmamaktadır. Bir lisans eklenene kadar kaynak kodun yeniden kullanımı, değiştirilmesi veya dağıtılması için proje sahibinden izin alınması gerekir.
