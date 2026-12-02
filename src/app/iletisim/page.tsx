import { Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_INFO } from '@/config/company';

export const metadata = {
  title: `İletişim ve Şirket Bilgileri | ${COMPANY_INFO.brandName}`,
  description:
    'VESPER BODY müşteri hizmetleri iletişim bilgileri, şirket unvanı, vergi bilgileri ve açık adres.',
};

export default function IletisimPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          Bize Ulaşın
        </span>
        <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
          İletişim ve Şirket Bilgileri
        </h1>
        <p className="text-xs text-[var(--text-secondary)]">
          Sipariş, beden seçimi, iade ve tüm müşteri hizmetleri talepleriniz için aşağıdaki kanallardan bize ulaşabilirsiniz.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-4 text-xs sm:text-sm">
          <h2 className="font-serif-editorial text-2xl font-semibold text-[var(--text-primary)]">
            Resmi İşletme Bilgileri
          </h2>
          <div className="space-y-3 text-[var(--text-secondary)]">
            <div className="flex items-start gap-3">
              <Building2 className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[var(--text-primary)]">Şirket Unvanı</p>
                <p>{COMPANY_INFO.legalTitle}</p>
                <p className="text-xs mt-0.5">
                  Vergi Dairesi / No: {COMPANY_INFO.taxOffice} / {COMPANY_INFO.taxNumber}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[var(--text-primary)]">Açık Adres</p>
                <p>{COMPANY_INFO.address}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-4 text-xs sm:text-sm">
          <h2 className="font-serif-editorial text-2xl font-semibold text-[var(--text-primary)]">
            Müşteri Destek Kanalları
          </h2>
          <div className="space-y-3 text-[var(--text-secondary)]">
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[var(--text-primary)]">Telefon</p>
                <p>{COMPANY_INFO.phone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[var(--text-primary)]">E-Posta</p>
                <p>{COMPANY_INFO.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[var(--text-primary)]">Çalışma Saatleri</p>
                <p>{COMPANY_INFO.workingHours}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
