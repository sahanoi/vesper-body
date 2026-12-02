import Link from 'next/link';
import { COMPANY_INFO } from '@/config/company';

export const metadata = {
  title: `Mesafeli Satış Sözleşmesi | ${COMPANY_INFO.brandName}`,
  description:
    '6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği kapsamında Mesafeli Satış Sözleşmesi.',
};

export default function MesafeliSatisSozlesmesiPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          Yasal Bilgilendirme
        </span>
        <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
          Mesafeli Satış Sözleşmesi
        </h1>
        <p className="text-xs text-[var(--text-secondary)]">
          6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca düzenlenmiştir.
        </p>
      </div>

      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            1. Taraflar ve Satıcı Bilgileri
          </h2>
          <p>
            İşbu Mesafeli Satış Sözleşmesi (&ldquo;Sözleşme&rdquo;), aşağıda bilgileri yer alan Satıcı ile{' '}
            <strong className="text-[var(--text-primary)]">{COMPANY_INFO.website}</strong> internet sitesi üzerinden elektronik ortamda sipariş veren Alıcı arasında kurulmuştur.
          </p>
          <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1 text-xs">
            <p><strong className="text-[var(--text-primary)]">Satıcı Unvanı:</strong> {COMPANY_INFO.legalTitle}</p>
            <p><strong className="text-[var(--text-primary)]">Vergi Dairesi / No:</strong> {COMPANY_INFO.taxOffice} / {COMPANY_INFO.taxNumber}</p>
            <p><strong className="text-[var(--text-primary)]">Açık Adres:</strong> {COMPANY_INFO.address}</p>
            <p><strong className="text-[var(--text-primary)]">Telefon:</strong> {COMPANY_INFO.phone}</p>
            <p><strong className="text-[var(--text-primary)]">E-Posta:</strong> {COMPANY_INFO.email}</p>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            2. Sözleşmenin Konusu
          </h2>
          <p>
            İşbu Sözleşme&apos;nin konusu, Alıcı&apos;nın Satıcı&apos;ya ait web sitesi üzerinden siparişini verdiği kadın iç giyim, ev giyimi ve tekstil ürünlerinin satışı ve teslimi ile ilgili olarak tarafların hak ve yükümlülüklerinin belirlenmesidir. Sipariş edilen ürünlerin cinsi, türü, adedi, bedeni, vergiler dahil satış bedeli ve kargo ücreti sipariş özetinde ve ödeme ekranında açıkça yer alır.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            3. Ödeme ve Teslimat Koşulları
          </h2>
          <p>
            Ödemeler 256-Bit SSL sertifikası ve 3D Secure korumalı sanal POS altyapısı üzerinden kredi/banka kartı ile güvenli biçimde gerçekleştirilir. Kredi kartı bilgileri sistemlerimizde saklanmaz.
          </p>
          <p>
            Siparişler onaylandıktan sonra <strong className="text-[var(--text-primary)]">1–3 iş günü</strong> içerisinde kargoya teslim edilir ve azami 30 günlük yasal süre içinde Alıcı&apos;nın belirttiği adrese ulaştırılır. Tüm gönderiler müşteri gizliliği ilkesi gereğince dışarıdan içeriği belli olmayacak şekilde{' '}
            <strong className="text-[var(--text-primary)]">%100 Gizli Paketleme</strong> ile gönderilir; kargo etiketi üzerinde ürün detayı yer almaz.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            4. Cayma Hakkı ve Hijyen İstisnası
          </h2>
          <p>
            Alıcı, ürünü teslim aldığı tarihten itibaren <strong className="text-[var(--text-primary)]">14 (on dört) gün</strong> içinde herhangi bir gerekçe göstermeksizin cayma hakkına sahiptir. Ancak Mesafeli Sözleşmeler Yönetmeliği&apos;nin 15/1-ç maddesi uyarınca,{' '}
            <strong className="text-[var(--text-primary)]">
              tesliminden sonra ambalajı, koruyucu hijyen bandı veya mühürlü paketi açılmış olan kadın iç giyim ürünleri sağlık ve hijyen açısından iadeye uygun değildir ve bu ürünlerde cayma hakkı kullanılamaz.
            </strong>
          </p>
          <p>
            Koruyucu hijyen bandı açılmamış, denenmemiş, etiketleri sökülmemiş ve tekrar satılabilirliğini kaybetmemiş ürünlerin iade ve değişim prosedürleri için{' '}
            <Link href="/iptal-iade-kosullari" className="text-[var(--accent-primary)] underline">
              İptal, İade ve Teslimat Koşulları
            </Link>{' '}
            sayfamızı inceleyebilirsiniz.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            5. Uyuşmazlık Çözümü ve Yürürlük
          </h2>
          <p>
            İşbu Sözleşme&apos;den doğabilecek uyuşmazlıklarda, Ticaret Bakanlığı tarafından her yıl belirlenen parasal sınırlar dahilinde Alıcı&apos;nın veya Satıcı&apos;nın yerleşim yerindeki Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri yetkilidir. Alıcı, sipariş onayını vererek işbu Sözleşme&apos;nin tüm koşullarını kabul etmiş sayılır.
          </p>
        </section>
      </div>
    </div>
  );
}
