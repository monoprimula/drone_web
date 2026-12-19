# DroneMaster – Drone Yönetim Paneli

Bir drone'un durumunu tek ekrandan izlemek ve yönetmek için tasarlanmış bir **React web arayüzü**. Uçuş bilgileri, batarya, kamera, bağlantı, hava durumu ve bakım gibi verileri ayrı panellerde gösterir.

> Uygulama şu an gerçek bir drone'a bağlanmaz. `src/data/droneData.js` içindeki örnek veriler kullanılır ve hız, irtifa, batarya ile sinyal gücü birkaç saniyede bir canlıymış gibi güncellenir.

## Özellikler

- **Tanıtım sayfası** (`/`): Ürün özellikleri, sıkça sorulan sorular ve iletişim bilgileri
- **Giriş ekranı** (`/admin`): Giriş formu ve şifre sıfırlama görünümü
- **Yan menülü kontrol paneli:**

| Panel | İçerik |
|---|---|
| Drone Bilgisi | Model, kimlik ve genel durum |
| Uçuş Kontrolleri | Uçuş komutları ve acil iniş düğmesi |
| Hız ve İrtifa | Anlık hız ve yükseklik |
| Batarya | Şarj seviyesi, tahmini uçuş süresi, sıcaklık, sağlık, şarj döngüsü |
| Kamera | Kamera durumu, çözünürlük, depolama |
| Bağlantı | Bağlantı durumu, sinyal gücü, gecikme |
| Hava Durumu | Sıcaklık, rüzgâr, nem, basınç, görüş mesafesi |
| Uçuş Kayıtları | Geçmiş uçuşların süre, mesafe ve irtifa bilgileri |
| Bakım | Bakım durumu ve geçmişi |
| Uyarılar | Sistem uyarıları (ör. acil iniş başlatıldı) |

Drone verileri ve uyarılar `DroneContext` ile tüm panellere paylaştırılır.

## Kullanılan teknolojiler

- React 19
- React Router 7
- Lucide React (ikonlar)
- Create React App

## Kurulum ve çalıştırma

```bash
npm install
npm start
```

Uygulama `http://localhost:3000` adresinde açılır. Geliştirme amaçlı giriş bilgileri `src/pages/Admin.js` içinde tanımlıdır.

| Komut | Açıklama |
|---|---|
| `npm start` | Geliştirme sunucusunu başlatır |
| `npm test` | Testleri çalıştırır |
| `npm run build` | Üretim derlemesini `build/` klasörüne oluşturur |
