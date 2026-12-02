import Link from 'next/link';
import { ShieldCheck, Sparkles, Lock } from 'lucide-react';
import { COMPANY_INFO } from '@/config/company';

export const metadata = {
  title: `Hakkımızda | ${COMPANY_INFO.brandName}`,
  description:
    'VESPER BODY — Kaliteli kumaş dokuları, özenli kalıplar ve %100 gizli paketleme standardıyla lüks kadın iç giyim ve ev giyim markası.',
};

export default function HakkimizdaPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 border-b border-[var(--border-subtle)] pb-6">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)]">
          Kurumsal
        </span>
        <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold text-[var(--text-primary)]">
          VESPER BODY Hakkında
        </h1>
        <p className="text-xs text-[var(--text-secondary)]">
          Zarif dantel işçiliği, konforlu kalıplar ve müşteri gizliliğini merkeze alan lüks kadın iç giyim ve ev giyim koleksiyonu.
        </p>
      </div>

      <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 sm:p-8 space-y-6 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
        <p>
          <strong className="text-[var(--text-primary)]">{COMPANY_INFO.brandName}</strong>, kadın iç giyimi ve ev giyiminde yüksek kumaş kalitesini, kusursuz kalıpları ve zahmetsiz şıklığı bir araya getirmek amacıyla kurulmuştur. Koleksiyonlarımızda Fransız danteli, yumuşak İtalyan tülü ve nefes alan ipek saten dokulara öncelik verir; her parçayı gün boyu konfor ve estetik duruş sunacak şekilde seçeriz.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
            <Sparkles className="w-5 h-5 text-[var(--accent-primary)]" />
            <h2 className="font-semibold text-[var(--text-primary)] text-xs sm:text-sm">
              Seçkin Kumaş & Hijyen
            </h2>
            <p className="text-xs">
              Tüm ürünlerimiz pamuklu iç ağ astarı ve açılmamış koruyucu hijyen bandı garantisiyle gönderilir.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
            <ShieldCheck className="w-5 h-5 text-[var(--accent-primary)]" />
            <h2 className="font-semibold text-[var(--text-primary)] text-xs sm:text-sm">
              %100 Gizli Paketleme
            </h2>
            <p className="text-xs">
              Siparişler dışarıdan içeriği belli olmayan özel mühürlü kutularla, gizlilik esaslı olarak kargolanır.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5">
            <Lock className="w-5 h-5 text-[var(--accent-primary)]" />
            <h2 className="font-semibold text-[var(--text-primary)] text-xs sm:text-sm">
              Güvenli Alışveriş
            </h2>
            <p className="text-xs">
              256-Bit SSL ve 3D Secure doğrulamalı altyapımızla üye olmadan da hızlı ve güvenli sipariş verebilirsiniz.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[var(--border-subtle)] space-y-1 text-xs">
          <p><strong className="text-[var(--text-primary)]">İşletme Unvanı:</strong> {COMPANY_INFO.legalTitle}</p>
          <p><strong className="text-[var(--text-primary)]">Adres:</strong> {COMPANY_INFO.address}</p>
          <p>
            Sorularınız için{' '}
            <Link href="/iletisim" className="text-[var(--accent-primary)] underline">
              İletişim sayfamızdan
            </Link>{' '}
            bize her zaman ulaşabilirsiniz.
          </p>
        </div>
      </div>
    </div>
  );
}
