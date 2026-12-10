import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Lock, Truck, Sparkles } from 'lucide-react';
import { COMPANY_INFO } from '@/config/company';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] mt-20">
      {/* Trust Highlights */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-b border-[var(--border-subtle)]">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold">%100 Gizli Paketleme</h4>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              Kargo poşeti ve faturada mağaza logosu veya &ldquo;iç giyim&rdquo; ibaresi yer almaz.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold">256-Bit SSL &amp; 3D Secure Ödeme</h4>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              256-Bit SSL ve 3D Secure ile kredi kartı, banka kartı ve taksitli ödeme.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold">24 Saatte Hızlı Gönderim</h4>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              Saat 16:00&apos;a kadar verilen siparişler aynı gün gizli kutusunda kargolanır.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold">Hijyen Mühürlü Özel Kutu</h4>
            <p className="text-xs text-[var(--text-secondary)] mt-1">
              Her ürün ilk kez sizin tarafınızdan açılan koruyucu hijyen bandı ile gelir.
            </p>
          </div>
        </div>
      </div>

      {/* Links & Legal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <img
              src="/images/brand/vesper-body-logo.jpg"
              alt="VESPER BODY"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="font-serif-editorial text-2xl font-semibold tracking-wider uppercase block">
              VESPER BODY
            </span>
          </div>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Fransız danteli, İtalyan tülü ve saf saten dokularıyla tasarlanan lüks kadın iç giyim ve ev giyim koleksiyonu.
          </p>
        </div>

        <div className="space-y-2">
          <h5 className="font-semibold uppercase tracking-wider text-[11px]">
            Koleksiyonlar
          </h5>
          <ul className="space-y-1.5 text-[var(--text-secondary)]">
            <li><Link href="/?kategori=bodysuit-tulum#vitrin" className="hover:underline">Bodysuit & Tulum</Link></li>
            <li><Link href="/?kategori=jartiyer-setleri#vitrin" className="hover:underline">Jartiyer Takımları</Link></li>
            <li><Link href="/?kategori=bustiyer-korse#vitrin" className="hover:underline">Büstiyer & Korse</Link></li>
            <li><Link href="/?kategori=babydoll-gecelik#vitrin" className="hover:underline">Gecelik & Sabahlık</Link></li>
            <li><Link href="/?kategori=sutyen-takimlari#vitrin" className="hover:underline">Sütyen & Özel Tasarım Setler</Link></li>
          </ul>
        </div>

        <div className="space-y-2">
          <h5 className="font-semibold uppercase tracking-wider text-[11px]">
            Müşteri Hizmetleri & Yasal
          </h5>
          <ul className="space-y-1.5 text-[var(--text-secondary)]">
            <li><Link href="/hakkimizda" className="hover:underline">Hakkımızda</Link></li>
            <li><Link href="/iletisim" className="hover:underline">İletişim & Şirket Bilgileri</Link></li>
            <li><Link href="/siparis-takip" className="hover:underline">Üyeliksiz Sipariş Sorgulama</Link></li>
            <li><Link href="/hesabim" className="hover:underline">Üye Girişi & Sipariş Geçmişi</Link></li>
            <li><Link href="/mesafeli-satis-sozlesmesi" className="hover:underline">Mesafeli Satış Sözleşmesi</Link></li>
            <li><Link href="/iptal-iade-kosullari" className="hover:underline">İptal, İade & Teslimat Koşulları</Link></li>
            <li><Link href="/gizlilik-ve-kvkk" className="hover:underline">Gizlilik, Çerez Politikası &amp; KVKK</Link></li>
          </ul>
        </div>

        <div className="space-y-2">
          <h5 className="font-semibold uppercase tracking-wider text-[11px]">
            VIP Ayrıcalıklar & Kampanyalar
          </h5>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Üyeliksiz hızlı sipariş ayrıcalığı ile <strong>2. ürüne anında %10</strong>, eldiven ve çorap gibi <strong>tamamlayıcı ürünlere %30 indirim</strong> fırsatından yararlanın.
          </p>
          <p className="text-[11px] text-[var(--accent-primary)] font-semibold pt-1">
            ✦ 1.500 TL Üzeri Siparişlerde Ücretsiz Gizli Kargo
          </p>
        </div>
      </div>

      {/* Corporate Info & Payment Badges Strip */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[var(--text-secondary)]">
          <div className="text-center sm:text-left space-y-0.5">
            <p className="font-medium text-[var(--text-primary)]">
              {COMPANY_INFO.legalTitle}
            </p>
            <p>
              {COMPANY_INFO.phone} • {COMPANY_INFO.email} • © {new Date().getFullYear()} {COMPANY_INFO.brandName}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 font-semibold tracking-wider text-[10px]">
            <span className="px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]">
              VISA
            </span>
            <span className="px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]">
              MASTERCARD
            </span>
            <span className="px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]">
              TROY
            </span>
            <span className="px-2.5 py-1 rounded border border-emerald-500/30 bg-emerald-500/10 text-emerald-500">
              256-BIT SSL & 3D SECURE
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
