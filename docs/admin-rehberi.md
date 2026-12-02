# VESPER BODY — Mağaza & Yönetici Paneli Kullanım El Kitabı

Bu rehber, **vesperbody.com.tr** mağazasının günlük operasyonlarını (ürün ekleme, taslak/yayın kontrolü, stok güncelleme, sipariş ve gizli kargo yönetimi) teknik bilgi gerektirmeden güvenle yönetebilmeniz için hazırlanmıştır.

---

## 1. Müşteri Gözünden Site Nasıl Çalışır?

Müşteriler **https://www.vesperbody.com.tr** adresine girdiklerinde ana vitrini, kategorileri ve koleksiyon ürünlerini görürler.

![Ana Vitrin](./admin-rehberi-gorseller/01-vitrin.png)

Bir ürüne tıklandığında beden seçenekleri (`XS`–`XL`), her bedenin güncel stok adedi ve **Beden Tablosu** görünür. Müşteri bedenini seçip **Gizli Sepete Ekle** butonuna basar.

![Ürün Sayfası](./admin-rehberi-gorseller/02-urun.png)

Sağdan açılan **Gizli Sepetiniz** çekmecesinde adet artırıp azaltabilir, isterse ücretsiz **Gizli Zarf Notu** yazabilir ve **Ödeme Sayfasına Geç** butonuyla sipariş özetine ilerler.

![Sepet Çekmecesi](./admin-rehberi-gorseller/03-sepet.png)

Ödeme özeti (`/odeme`) ekranında müşteri gizli paketleme tercihini ve yasal sözleşme onay kutusunu (Mesafeli Satış Sözleşmesi, KVKK Aydınlatma Metni, İptal ve İade Koşulları) işaretleyerek ödeme adımına geçer.

![Ödeme Özeti](./admin-rehberi-gorseller/04-odeme.png)

---

## 2. Yönetici Paneline Giriş

1. Tarayıcıdan **https://www.vesperbody.com.tr/admin** adresine gidin.
2. **Yönetici E-Posta:** `admin@vesperbody.com`
3. **Yönetici Şifresi:** Site sahibinden aldığınız güncel yönetici şifresini girin ve **Yönetici Paneline Giriş Yap** butonuna basın.

![Yönetici Giriş Ekranı](./admin-rehberi-gorseller/05-admin-giris.png)

> **Güvenlik Notu:** Ortak bir bilgisayar veya telefondan işlem yaptıysanız işiniz bittiğinde mutlaka sağ üstteki **Çıkış Yap** butonuna basın.

---

## 3. Panel Genel Bakışı

Giriş yaptığınızda üstte 4 özet kart ve altında 3 ana sekme görürsünüz:

- **Koleksiyon Ürünleri:** Toplam ürün sayısı ile kaç tanesinin **Yayında**, kaç tanesinin **Taslak** olduğunu gösterir.
- **Toplam Ciro:** İptal edilmemiş siparişlerin toplam tutarı.
- **Hazırlanacak Gizli Siparişler:** Kargoya verilmemiş yeni/hazırlanan sipariş adedi.
- **Kritik Stok Uyarısı (`≤ 3 Adet`):** Stoğu 3 veya altına düşen beden sayısı (tabloda turuncu/kırmızı görünür).

![Yönetici Paneli Genel Bakış](./admin-rehberi-gorseller/06-admin-panel.png)

---

## 4. Yeni Ürün Ekleme (Önce Taslak, Sonra Yayın!)

1. **2. Yeni Ürün & Çoklu Fotoğraf/Video Ekle** sekmesine tıklayın.
2. Formdaki alanları kendi ürününüze göre doldurun:
   - **Ürün Adı `*`** ve **Kısa Alt Başlık**
   - **Kategori** ve **Koleksiyon Stili**
   - **Satış Fiyatı (TL) `*`** ve varsa **İndirim Öncesi Üstü Çizili Fiyat (TL)**
   - **Kargo:** Ürüne özel ücretsiz kargo tanımlayabilir veya kargo ücreti belirleyebilirsiniz.
   - **Ürün Açıklaması**
   - **Fotoğraf / Video Galerisi:** Bilgisayarınızdan veya telefonunuzdan fotoğraf/video seçebilir ya da URL ekleyebilirsiniz.
   - **Beden Bazlı Başlangıç Stokları:** `XS`, `S`, `M`, `L`, `XL` için elinizdeki gerçek adetleri girin.

> **Önemli Uyarı:** Yeni ürün formu açıldığında örnek fiyat, açıklama, görsel ve stok değerleri dolu gelebilir. Kaydetmeden önce **fiyatı, görseli ve stokları kendi ürününüzle değiştirdiğinizden emin olun.**

![Yeni Ürün Formu](./admin-rehberi-gorseller/08-yeni-urun-formu.png)

3. Formun en altındaki **Yayın Durumu** alanında varsayılan olarak **Taslak (Vitrine Gizli)** seçilidir. Önce taslak kaydetmek en güvenli yöntemdir: fotoğraf ve fiyatları kontrol edene kadar müşteriler ürünü görmez.
4. **Taslak Olarak Kaydet** butonuna basın.

![Doldurulmuş Yeni Ürün Formu](./admin-rehberi-gorseller/08b-form-dolu.png)

---

## 5. Ürün Listesi, Taslak/Yayın Geçişi ve Düzenleme

**1. Ürün Listesi, Düzenleme & Stok Yönetimi** sekmesinde tüm ürünlerinizi yönetebilirsiniz:

- Üstteki **arama kutusundan** ürün adı veya SKU koduyla arama yapabilirsiniz.
- **Tümü / Yayında / Taslak** butonlarıyla sadece taslak veya sadece yayındaki ürünleri filtreleyebilirsiniz.

![Ürün Listesi](./admin-rehberi-gorseller/07-urun-listesi.png)

### Taslak Ürünü Kontrol Etme
Yeni kaydettiğiniz taslak ürün **Taslak** sekmesinde görünür ancak ana sayfa vitrininde müşterilere **kesinlikle görünmez**.

![Taslak Ürün Vitrinde Gizli](./admin-rehberi-gorseller/10-taslak-vitrinde-yok.png)

### Ürünü Detaylı Düzenleme
Herhangi bir ürünün sağındaki **Düzenle** (kalem) butonuna bastığınızda düzenleme penceresi açılır. Buradan:
- **Yayın Durumu** (`Yayında` / `Taslak`),
- **Fiyat, indirimli fiyat ve kargo**,
- **Medya galerisi** (kapak fotoğrafı seçme, yeni fotoğraf ekleme veya silme),
- **Beden Stokları & SKU Kodları** (`XS`–`XL` ayrı SKU ve stok)

alanlarının tamamını güncelleyip kaydedebilirsiniz.

![Ürün Düzenleme Penceresi](./admin-rehberi-gorseller/11-duzenle-modali.png)

### Tek Tıkla Yayına Alma / Gizleme
Ürün adının altındaki **Taslak (Gizli)** rozetine tek tıkla bastığınızda ürün anında **Yayında** durumuna geçer ve vitrinde müşterilere açılır. Tekrar tıklarsanız tekrar **Taslak** olur.

![Yayına Alınmış Ürün](./admin-rehberi-gorseller/12-yayinda-admin.png)

> **Küçük İpucu:** Üstte **Taslak** filtresi seçiliyken bir ürünü **Yayında** yaparsanız listeden kaybolur — korkmayın, ürün silinmedi! Sadece **Yayında** filtresine geçti. **Tümü** veya **Yayında** sekmesine tıklayarak görebilirsiniz.

---

## 6. Hızlı Stok Güncelleme

Trendyol'dan, Instagram'dan veya mağazadan bir satış olduğunda tek tek düzenleme ekranına girmenize gerek yoktur:

1. **1. Ürün Listesi** sekmesinde ürünü bulun.
2. İlgili bedenin (`XS`, `S`, `M`, `L`, `XL`) sütunundaki **`-`** veya **`+`** butonuna basın.
3. Değişiklik **anında** kaydedilir ve site vitrininde güncellenir.

![Stok Güncelleme](./admin-rehberi-gorseller/13-stok-guncelleme.png)

---

## 7. Ürün Silme

Artık satılmayacak veya yanlış açılmış bir ürünü kalıcı olarak kaldırmak için:

1. Ürünün en sağındaki **çöp kutusu** butonuna basın.
2. Açılan onay penceresinde doğru ürün adını gördüğünüzden emin olun ve onaylayın.

![Silme Sonrası Liste](./admin-rehberi-gorseller/15-silindi.png)

> **Tavsiye:** Ürün sadece geçici olarak tükendiyse **silmeyin**; stoğunu `0` yapın veya tek tıkla **Taslak (Gizli)** durumuna alın. Böylece ürün tekrar geldiğinde fotoğraf ve açıklamaları baştan girmek zorunda kalmazsınız.

---

## 8. Sipariş & Gizli Kargo Yönetimi

**3. Sipariş & Gizli Kargo Yönetimi** sekmesinde gelen tüm siparişler listelenir. Her sipariş kartında:
- Sipariş numarası, ödeme yöntemi ve toplam tutar,
- Satın alınan ürünler, beden ve adet bilgisi,
- Müşterinin teslimat adresi, telefonu ve varsa **Mühürlü Zarf Notu** yer alır.

![Sipariş Yönetimi](./admin-rehberi-gorseller/14-siparisler.png)

### Günlük Sipariş İşlemleri
1. **Durum Güncelleme:** Sağdaki **Sipariş Durumunu Güncelle** listesinden sırasıyla:
   - `Ödeme Alındı (Yeni)` → `Gizli Kutuda Hazırlanıyor` → `Gizli Kargoya Verildi` → `Teslim Edildi` seçebilirsiniz.
   - `İptal Edildi (Stok İade)` seçildiğinde sipariş edilen ürünlerin stokları otomatik olarak tekrar stoğa eklenir.
2. **Gizli Kargo Fişi Yazdır:** Butona bastığınızda üzerinde iç giyim/marka ibaresi bulunmayan **Gizli Paketleme Kargo Barkodu** önizlemesi açılır. **Yazdır** ile çıktı alabilir, **Kapat** ile pencereyi kapatabilirsiniz.

![Gizli Kargo Fişi Önizlemesi](./admin-rehberi-gorseller/14b-kargo-fisi.png)

3. **Siparişi Sil (Kırmızı Buton — Dikkat!):**
   - Her kartın sağ altında bulunan kırmızı **Siparişi Sil** butonu siparişi **kalıcı olarak siler ve geri alınamaz**.
   - **Gerçek müşteri siparişlerini asla silmeyin** (iptal olduysa durumunu `İptal Edildi` yapın). Bu butonu yalnızca eski test/deneme siparişlerini temizlemek için kullanın.

---

## 9. Günlük Hızlı Kontrol Listesi

| Ne Zaman? | Ne Yapılır? |
| :--- | :--- |
| **Her sabah** | `/admin` → **3. Siparişler** sekmesinden yeni siparişleri kontrol et, gizli kargo fişini yazdır, durumu güncelle. |
| **Trendyol / dış kanal satışı olunca** | **1. Ürün Listesi** → ilgili bedende `-` butonuna basıp stoğu düş (çift satışı önlemek için). |
| **Yeni ürün geldiğinde** | **2. Yeni Ürün** → önce **Taslak** olarak kaydet → görsel ve fiyatı kontrol et → rozete tıklayıp **Yayında** yap. |
| **Stok bittiğinde** | Ürünü silme; stoğu `0` yap veya **Taslak (Gizli)** durumuna al. |
| **İş bitince** | Sağ üstten **Çıkış Yap** butonuna bas. |
