import Link from 'next/link';
import { COMPANY_INFO } from '@/config/company';

export const metadata = {
  title: `İptal, İade ve Teslimat Koşulları | ${COMPANY_INFO.brandName}`,
  description:
    'VESPER BODY sipariş iptali, hijyen bandı korumalı iç giyim iade/değişim şartları, ücret iadesi ve gizli kargo teslimat koşulları.',
};

export default function IptalIadeKosullariPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          Müşteri Hizmetleri
        </span>
        <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
          İptal, İade ve Teslimat Koşulları
        </h1>
        <p className="text-xs text-[var(--text-secondary)]">
          Teslimat süreçleri, gizli paketleme standardı ve hijyen kapsamındaki iade/değişim politikamız.
        </p>
      </div>

      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            1. Kargo ve Gizli Paketleme Teslimatı
          </h2>
          <p>
            Siparişleriniz, ödeme onayının ardından <strong className="text-[var(--text-primary)]">1–3 iş günü</strong> içinde kargoya teslim edilir. Tüm gönderiler, dışarıdan ürün içeriği kesinlikle anlaşılmayacak şekilde özel mühürlü, logosuz veya yalnızca genel tekstil göndericisi ibareli{' '}
            <strong className="text-[var(--text-primary)]">%100 Gizli Paketleme</strong> ile sevk edilir.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            2. Sipariş İptali
          </h2>
          <p>
            Siparişiniz henüz kargoya verilmeden önce{' '}
            <strong className="text-[var(--text-primary)]">{COMPANY_INFO.email}</strong> adresine sipariş numaranızı ileterek veya{' '}
            <strong className="text-[var(--text-primary)]">{COMPANY_INFO.phone}</strong> numaralı destek hattımız üzerinden iptal talebi oluşturabilirsiniz. Kargoya verilmemiş siparişlerin iptalinde tutarın tamamı aynı gün iade sürecine alınır.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            3. Cayma Hakkı ve İç Giyim Hijyen Şartları
          </h2>
          <p>
            Teslimat tarihinden itibaren <strong className="text-[var(--text-primary)]">14 gün</strong> içinde iade veya beden değişimi talebinde bulunabilirsiniz. Sağlık ve hijyen kuralları ile Mesafeli Sözleşmeler Yönetmeliği gereği:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              Ürünün <strong className="text-[var(--text-primary)]">koruyucu hijyen bandı, mühürlü ambalajı ve ürün etiketlerinin açılmamış/çıkarılmamış</strong> olması zorunludur.
            </li>
            <li>
              Denenmiş, yıkanmış, parfüm/koku sinmiş veya koruyucu hijyen bandı çıkarılmış alt iç giyim, bodysuit ve çorap ürünlerinde hijyen nedeniyle iade ve değişim kabul edilmemektedir.
            </li>
            <li>
              Ayıplı veya hatalı gönderilen ürünlerde kargo ücreti tamamen Satıcı&apos;ya aittir.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            4. Ücret İadesi Süreci
          </h2>
          <p>
            İade edilen ürün depomuza ulaşıp hijyen ve ambalaj kontrolünden geçtikten sonra en geç <strong className="text-[var(--text-primary)]">3 iş günü</strong> içinde iade onaylanır. Ödemenin kartınıza yansıması bankanızın işlem sürelerine bağlı olarak genellikle <strong className="text-[var(--text-primary)]">3–7 iş günü</strong> sürmektedir.
          </p>
          <p className="pt-2">
            İade ve destek talepleriniz için{' '}
            <Link href="/iletisim" className="text-[var(--accent-primary)] underline">
              İletişim
            </Link>{' '}
            sayfamızdan bize ulaşabilirsiniz.
          </p>
        </section>
      </div>
    </div>
  );
}
