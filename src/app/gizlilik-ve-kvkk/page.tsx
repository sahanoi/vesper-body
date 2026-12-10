import { COMPANY_INFO } from '@/config/company';

export const metadata = {
  title: `Gizlilik, Çerez Politikası ve KVKK Aydınlatma Metni | ${COMPANY_INFO.brandName}`,
  description:
    '6698 sayılı KVKK kapsamında kişisel verilerin korunması, çerez (cookie) politikası, 256-Bit SSL kart güvenliği ve gizli teslimat politikası.',
};

export default function GizlilikVeKvkkPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          Veri Güvenliği & Mahremiyet
        </span>
        <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
          Gizlilik, Çerez Politikası ve KVKK Aydınlatma Metni
        </h1>
        <p className="text-xs text-[var(--text-secondary)]">
          6698 sayılı Kişisel Verilerin Korunması Kanunu (&ldquo;KVKK&rdquo;) uyarınca bilgilendirme metnidir.
        </p>
      </div>

      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            1. Veri Sorumlusu
          </h2>
          <p>
            6698 sayılı KVKK kapsamında kişisel verileriniz, veri sorumlusu sıfatıyla{' '}
            <strong className="text-[var(--text-primary)]">{COMPANY_INFO.legalTitle}</strong> ({COMPANY_INFO.address}) tarafından aşağıda açıklanan amaçlar doğrultusunda ve hukuka uygun olarak işlenmektedir.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            2. İşlenen Veriler ve İşleme Amaçları
          </h2>
          <p>
            Sipariş oluşturma, ödeme tahsilatı, faturalandırma, gizli kargo teslimatı ve müşteri desteği süreçlerinin yürütülmesi amacıyla ad-soyad, teslimat adresi, telefon numarası ve e-posta adresiniz işlenir. Alışveriş için üyelik zorunlu değildir; üyeliksiz siparişlerde veriler yalnızca ilgili siparişin teslimi ve yasal saklama yükümlülükleri kapsamında kullanılır.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            3. Ödeme Güvenliği ve Kredi Kartı Gizliliği
          </h2>
          <p>
            Web sitemizde tüm veri iletişimi <strong className="text-[var(--text-primary)]">256-Bit SSL</strong> şifreleme protokolü ile korunmaktadır. Ödeme esnasında girdiğiniz kredi veya banka kartı bilgileri kesinlikle{' '}
            <strong className="text-[var(--text-primary)]">{COMPANY_INFO.brandName}</strong> sunucularında kaydedilmez ve tutulmaz; doğrudan BDDK/TCMB lisanslı ödeme kuruluşunun 3D Secure korumalı altyapısı üzerinden bankanıza iletilir. Kredi kartı ekstrenizde mahremiyeti korumak adına genel işletme/tekstil unvanı ({COMPANY_INFO.bankStatementName}) yer alır.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            4. Kişisel Verilerin Aktarılması
          </h2>
          <p>
            Kişisel verileriniz; yalnızca siparişinizin adresinize teslimi için anlaşmalı kargo firmaları, güvenli ödeme tahsilatı için lisanslı ödeme kuruluşu ve yasal zorunluluk halinde yetkili kamu kurumları ile sınırlı olarak paylaşılır. Verileriniz hiçbir koşulda üçüncü kişilere pazarlama amacıyla satılmaz.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            5. KVKK 11. Madde Kapsamındaki Haklarınız
          </h2>
          <p>
            Kişisel verilerinizin işlenip işlenmediğini öğrenme, düzeltilmesini veya silinmesini talep etme haklarınızı kullanmak için{' '}
            <strong className="text-[var(--text-primary)]">{COMPANY_INFO.email}</strong> e-posta adresi veya{' '}
            <strong className="text-[var(--text-primary)]">{COMPANY_INFO.address}</strong> adresi üzerinden bizimle iletişime geçebilirsiniz.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-semibold text-[var(--text-primary)]">
            6. Çerez (Cookie) Politikası
          </h2>
          <p>
            Web sitemizde yalnızca alışveriş sepetinizin korunması, tema tercihinizin hatırlanması ve oturum güvenliğinin sağlanması için <strong className="text-[var(--text-primary)]">zorunlu teknik ve işlevsel çerezler</strong> ile tarayıcı depolama alanları kullanılmaktadır.
          </p>
          <p>
            Üçüncü taraf reklam, takip veya kullanıcı profilleme çerezleri kullanılmamaktadır. Tarayıcınızın ayarlar menüsünden çerezleri dilediğiniz zaman silebilir veya engelleyebilirsiniz; ancak zorunlu teknik depolamanın devre dışı bırakılması sepet ve sipariş adımlarının çalışmasını etkileyebilir.
          </p>
        </section>
      </div>
    </div>
  );
}
