'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Package,
  PlusCircle,
  Layers,
  Trash2,
  Printer,
  CheckCircle2,
  Play,
  ExternalLink,
  Sparkles,
  Database,
  Pencil,
  Upload,
  X,
  Star,
  Search,
  Lock,
  LogOut,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { CATEGORIES } from '@/data/initial-catalog';
import { LuxurySelect } from '@/components/LuxurySelect';
import {
  CategorySlug,
  Order,
  OrderStatus,
  Product,
  ProductMedia,
  SizeVariant,
  SpiceLevel,
} from '@/types/commerce';

const SIZE_TEMPLATES: Record<string, { label: string; sizes: string[] }> = {
  standard: { label: 'Standart (XS, S, M, L, XL)', sizes: ['XS', 'S', 'M', 'L', 'XL'] },
  dual: { label: 'Çift Beden (S/M, L/XL)', sizes: ['S/M', 'L/XL'] },
  onesize: { label: 'Tek Beden (Standart)', sizes: ['Standart'] },
  bra: { label: 'Sütyen (75B, 80B, 85B, 90B)', sizes: ['75B', '80B', '85B', '90B'] },
};

const CARRIER_OPTIONS = [
  'Yurtiçi Kargo',
  'Aras Kargo',
  'MNG Kargo',
  'Sürat Kargo',
  'PTT Kargo',
];

function buildInitialVariants(sizes: string[]): SizeVariant[] {
  return sizes.map((sz) => ({
    size: sz,
    sku: '',
    barcode: '',
    color: '',
    stock: 0,
  }));
}

const ORDER_STATUS_LABELS: Record<
  OrderStatus,
  { label: string; badgeClass: string }
> = {
  paid: {
    label: 'Ödeme Alındı (Yeni)',
    badgeClass: 'bg-blue-500/15 text-blue-500 border-blue-500/30',
  },
  preparing: {
    label: 'Gizli Kutuda Hazırlanıyor',
    badgeClass: 'bg-amber-500/15 text-amber-500 border-amber-500/30',
  },
  shipped_discreet: {
    label: 'Gizli Kargoya Verildi',
    badgeClass: 'bg-purple-500/15 text-purple-500 border-purple-500/30',
  },
  delivered: {
    label: 'Teslim Edildi',
    badgeClass: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
  },
  cancelled: {
    label: 'İptal Edildi',
    badgeClass: 'bg-red-500/15 text-red-500 border-red-500/30',
  },
};

export default function AdminDashboardPage() {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    updateVariantStock,
    orders,
    updateOrderStatus,
    deleteOrder,
    isAdmin,
    loginAdmin,
    logoutUser,
  } = useStore();

  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [adminLoginError, setAdminLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<
    'inventory' | 'orders' | 'add-product'
  >('inventory');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [labelPreviewOrder, setLabelPreviewOrder] = useState<Order | null>(null);

  // Edit Product Modal State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editSavedBanner, setEditSavedBanner] = useState(false);
  const [uploadingFiles, setUploadingFiles] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [customMediaUrl, setCustomMediaUrl] = useState('');
  const [customMediaType, setCustomMediaType] = useState<'image' | 'video'>('image');

  // Shipping draft inputs per order
  const [shippingDrafts, setShippingDrafts] = useState<
    Record<string, { carrier: string; trackingCode: string }>
  >({});
  const [savedShippingOrderId, setSavedShippingOrderId] = useState<string | null>(null);

  // Add New Product Form State
  const [name, setName] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [productStatus, setProductStatus] = useState<'draft' | 'published'>('draft');
  const [category, setCategory] = useState<CategorySlug>('bodysuit-tulum');
  const [spiceLevel, setSpiceLevel] = useState<SpiceLevel>('seductive');
  const [price, setPrice] = useState('');
  const [compareAtPrice, setCompareAtPrice] = useState('');
  const [freeShipping, setFreeShipping] = useState(false);
  const [shippingCostInput, setShippingCostInput] = useState('89');
  const [isAfterDarkExclusive, setIsAfterDarkExclusive] = useState(false);
  const [description, setDescription] = useState('');
  const [fabricText, setFabricText] = useState(
    '%82 Fransız Danteli ve İtalyan Tülü, %18 Elastan\n%100 Saf Pamuklu İç Ağ Astarı\nKoruyucu Hijyen Bandı ve %100 Gizli Paketleme'
  );
  const [modelMeasurements, setModelMeasurements] = useState(
    'Model Boy: 176 cm | Göğüs: 85, Bel: 60, Kalça: 90 | Üzerindeki Beden: S'
  );
  const [newProductMedia, setNewProductMedia] = useState<ProductMedia[]>([]);
  const [newMediaUrlInput, setNewMediaUrlInput] = useState('');
  const [newMediaTypeInput, setNewMediaTypeInput] = useState<'image' | 'video'>(
    'image'
  );
  const [sizeTemplate, setSizeTemplate] = useState<string>('standard');
  const [newVariants, setNewVariants] = useState<SizeVariant[]>(() =>
    buildInitialVariants(SIZE_TEMPLATES.standard.sizes)
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [productAddedSuccess, setProductAddedSuccess] = useState(false);

  // KPI Metrics
  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingOrdersCount = orders.filter(
    (o) => o.status === 'paid' || o.status === 'preparing'
  ).length;

  const lowStockCount = products.reduce(
    (acc, p) => acc + p.variants.filter((v) => v.stock <= 3).length,
    0
  );

  const publishedCount = products.filter((p) => p.status !== 'draft').length;
  const draftCount = products.filter((p) => p.status === 'draft').length;

  const filteredProducts = products.filter((p) => {
    const isDraft = p.status === 'draft';
    if (statusFilter === 'published' && isDraft) return false;
    if (statusFilter === 'draft' && !isDraft) return false;
    if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.variants.some(
          (v) =>
            v.sku.toLowerCase().includes(q) ||
            (v.barcode || '').toLowerCase().includes(q)
        )
      );
    }
    return true;
  });

  // Upload files from computer via /api/upload
  const handleFileUpload = async (
    files: FileList | null,
    targetSlug: string,
    onUploaded: (items: ProductMedia[]) => void
  ) => {
    if (!files || files.length === 0) return;
    setUploadingFiles(true);
    setUploadError(null);
    try {
      const formData = new FormData();
      formData.append('slug', targetSlug || 'vesper-urun');
      Array.from(files).forEach((f) => formData.append('files', f));

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setUploadError(
          data?.error || 'Dosya yükleme sırasında beklenmeyen bir hata oluştu.'
        );
        return;
      }
      if (Array.isArray(data.media)) {
        onUploaded(data.media);
      }
    } catch (err) {
      console.error('Dosya yükleme hatası:', err);
      setUploadError('Sunucuya bağlanılamadı. Dosya boyutu veya ağ bağlantısını kontrol edin.');
    } finally {
      setUploadingFiles(false);
    }
  };

  const handleSizeTemplateChange = (tplKey: string) => {
    setSizeTemplate(tplKey);
    const tpl = SIZE_TEMPLATES[tplKey] || SIZE_TEMPLATES.standard;
    setNewVariants(buildInitialVariants(tpl.sizes));
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!name.trim()) {
      setFormError('Lütfen ürün adını girin.');
      return;
    }

    const numericPrice = Number(price);
    if (!numericPrice || numericPrice <= 0) {
      setFormError('Lütfen geçerli bir satış fiyatı (TL) girin.');
      return;
    }

    if (productStatus === 'published' && newProductMedia.length === 0) {
      setFormError('Ürünü doğrudan yayına almak için en az 1 fotoğraf veya video ekleyin (veya önce Taslak olarak kaydedin).');
      return;
    }

    const slug = name
      .toLowerCase()
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const catObj = CATEGORIES.find((c) => c.slug === category);
    const skuPrefix = `VSP-${(slug || 'URN').slice(0, 3).toUpperCase()}`;

    addProduct({
      slug: `${slug || 'urun'}-${Date.now().toString().slice(-3)}`,
      name: name.trim(),
      subtitle: subtitle.trim() || 'Özel Tasarım Lüks İç Giyim',
      status: productStatus,
      category,
      categoryName: catObj?.name || 'Koleksiyon',
      price: numericPrice,
      compareAtPrice: compareAtPrice ? Number(compareAtPrice) : undefined,
      freeShipping,
      shippingCost: freeShipping ? 0 : Math.max(0, Number(shippingCostInput) || 0),
      currency: 'TRY',
      spiceLevel,
      isFeatured: true,
      isNewArrival: true,
      isAfterDarkExclusive,
      description: description.trim() || `${name.trim()} özel tasarım ürün açıklaması.`,
      fabricDetails: fabricText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      modelMeasurements,
      hygieneSealRequired: true,
      media:
        newProductMedia.length > 0
          ? newProductMedia
          : [
              {
                id: `img-${Date.now()}`,
                type: 'image',
                url: '/images/brand/vesper-body-logo.jpg',
                alt: name.trim(),
              },
            ],
      variants: newVariants.map((v) => ({
        size: v.size.trim() || 'Standart',
        sku: v.sku.trim() || `${skuPrefix}-${v.size.trim().replace(/[^a-zA-Z0-9]/g, '')}`,
        barcode: v.barcode?.trim() || undefined,
        color: v.color?.trim() || undefined,
        stock: Math.max(0, Number(v.stock) || 0),
      })),
    });

    setName('');
    setSubtitle('');
    setPrice('');
    setCompareAtPrice('');
    setDescription('');
    setNewProductMedia([]);
    setSizeTemplate('standard');
    setNewVariants(buildInitialVariants(SIZE_TEMPLATES.standard.sizes));
    setProductAddedSuccess(true);
    setTimeout(() => {
      setProductAddedSuccess(false);
      setActiveTab('inventory');
    }, 1500);
  };

  const handleSaveEditProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const catObj = CATEGORIES.find((c) => c.slug === editingProduct.category);
    const finalized: Product = {
      ...editingProduct,
      categoryName: catObj?.name || editingProduct.categoryName,
      fabricDetails: editingProduct.fabricDetails
        .map((s) => s.trim())
        .filter(Boolean),
      variants: editingProduct.variants.map((v) => ({
        size: v.size.trim() || 'Standart',
        sku: v.sku.trim(),
        barcode: v.barcode?.trim() || undefined,
        color: v.color?.trim() || undefined,
        stock: Math.max(0, Number(v.stock) || 0),
      })),
    };

    updateProduct(finalized);
    setEditSavedBanner(true);
    setTimeout(() => {
      setEditSavedBanner(false);
      setEditingProduct(null);
    }, 900);
  };

  const handleAdminLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await loginAdmin(adminEmail, adminPassword);
    if (!ok) {
      setAdminLoginError('Yönetici e-posta veya şifresi hatalı.');
    } else {
      setAdminLoginError('');
    }
  };

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="p-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-primary)] block">
              VESPER BODY
            </span>
            <h1 className="font-serif-editorial text-3xl font-semibold">
              Yönetici Girişi
            </h1>
            <p className="text-xs text-[var(--text-secondary)]">
              Ürün yönetimi, fiyat güncelleme ve sipariş kontrol paneline erişmek için yönetici hesabınızla giriş yapın. Giriş yaptığınızda üst menüde yönetici kısayolu aktif olur.
            </p>
          </div>

          {adminLoginError && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-medium text-center">
              {adminLoginError}
            </div>
          )}

          <form onSubmit={handleAdminLoginSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold mb-1">
                Yönetici E-Posta
              </label>
              <input
                type="text"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="w-full p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Yönetici Şifresi</label>
              <input
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="w-full p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white font-semibold cursor-pointer transition-colors"
            >
              Yönetici Paneline Giriş Yap
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent-primary)] mb-1">
            <Database className="w-3.5 h-3.5" />
            <span>VESPER BODY — TEK ÇATI YÖNETİCİ & VERİTABANI PANELİ (/api/store)</span>
          </div>
          <h1 className="font-serif-editorial text-3xl sm:text-4xl font-semibold">
            Mağaza, Ürün & Sipariş Yönetimi
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Tüm ürünler gerçek zamanlı olarak düzenlenebilir, yeni fotoğraf/video yüklenebilir ve stok/siparişler yönetilebilir.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--accent-primary)] text-white text-xs font-semibold hover:bg-[var(--accent-hover)]"
          >
            <span>Mağaza Vitrinini Gör</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={logoutUser}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-red-500 hover:text-red-500 text-xs font-semibold cursor-pointer transition-colors"
            title="Yönetici Oturumunu Kapat"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Çıkış Yap</span>
          </button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <span className="text-xs text-[var(--text-secondary)]">
            Koleksiyon Ürünleri
          </span>
          <p className="text-2xl font-bold mt-1">{products.length} Ürün</p>
          <span className="text-[11px] text-emerald-500">
            Yayında: {publishedCount} • Taslak: {draftCount}
          </span>
        </div>

        <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <span className="text-xs text-[var(--text-secondary)]">Toplam Ciro</span>
          <p className="text-2xl font-bold mt-1">
            {totalRevenue.toLocaleString('tr-TR')} TL
          </p>
          <span className="text-[11px] text-emerald-500">
            iyzico & PayTR Onaylı Tahsilatlar
          </span>
        </div>

        <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <span className="text-xs text-[var(--text-secondary)]">
            Hazırlanacak Gizli Siparişler
          </span>
          <p className="text-2xl font-bold mt-1">{pendingOrdersCount} Adet</p>
          <span className="text-[11px] text-amber-500">
            Kargo çıkışı bekliyor
          </span>
        </div>

        <div className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <span className="text-xs text-[var(--text-secondary)]">
            Kritik Stok Uyarısı (≤ 3 Adet)
          </span>
          <p className="text-2xl font-bold mt-1 text-rose-500">
            {lowStockCount} Beden Varyantı
          </p>
          <span className="text-[11px] text-[var(--text-secondary)]">
            Tablodan tek tıkla artırabilirsiniz
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('inventory')}
          className={`w-full sm:w-auto text-left px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'inventory'
              ? 'bg-[var(--accent-primary)] text-white shadow-md'
              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Layers className="w-4 h-4 shrink-0" />
          <span>1. Ürün Listesi, Düzenleme & Stok Yönetimi ({products.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('add-product')}
          className={`w-full sm:w-auto text-left px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'add-product'
              ? 'bg-[var(--accent-primary)] text-white shadow-md'
              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <PlusCircle className="w-4 h-4 shrink-0" />
          <span>2. Yeni Ürün & Çoklu Fotoğraf/Video Ekle</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className={`w-full sm:w-auto text-left px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'orders'
              ? 'bg-[var(--accent-primary)] text-white shadow-md'
              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Package className="w-4 h-4 shrink-0" />
          <span>3. Sipariş & Gizli Kargo Yönetimi ({orders.length})</span>
        </button>
      </div>

      {/* TAB 1: INVENTORY, PRODUCT LIST & FULL EDITING */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          {/* Search & Category Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            <div className="relative w-full sm:flex-1 sm:min-w-[240px]">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ürün adı, SKU kodu veya barkod (Örn: VSP-COR, 869...) ile ara..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs w-full lg:w-auto">
              <div className="inline-flex flex-wrap items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-0.5 max-w-full">
                {(['all', 'published', 'draft'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                      statusFilter === st
                        ? 'bg-[var(--accent-primary)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {st === 'all'
                      ? `Tümü (${products.length})`
                      : st === 'published'
                      ? `Yayında (${publishedCount})`
                      : `Taslak (${draftCount})`}
                  </button>
                ))}
              </div>

              <LuxurySelect
                value={categoryFilter}
                onChange={(val) => setCategoryFilter(val)}
                className="w-full sm:w-auto sm:min-w-[230px]"
                options={[
                  {
                    value: 'all',
                    label: `Tüm Kategoriler (${products.length})`,
                  },
                  ...CATEGORIES.map((c) => ({
                    value: c.slug,
                    label: c.name,
                    badge: c.badge,
                  })),
                ]}
              />

              <button
                type="button"
                onClick={() => setActiveTab('add-product')}
                className="w-full sm:w-auto justify-center px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Yeni Ürün Ekle</span>
              </button>
            </div>
          </div>

          {/* Mobile & Tablet Card View (prevents narrow table column collision) */}
          <div className="lg:hidden space-y-3">
            {filteredProducts.length === 0 ? (
              <div className="p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-center text-xs text-[var(--text-secondary)]">
                Aramanızla eşleşen ürün bulunamadı.
              </div>
            ) : (
              filteredProducts.map((prod) => {
                const imgCount = prod.media.filter((m) => m.type === 'image').length;
                const vidCount = prod.media.filter((m) => m.type === 'video').length;
                const coverImg = prod.media.find((m) => m.type === 'image');
                return (
                  <div
                    key={prod.id}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-3 text-xs"
                  >
                    {/* Header: Cover Image + Title + Meta */}
                    <div className="flex items-start gap-3">
                      <div className="relative shrink-0">
                        {coverImg ? (
                          <img
                            src={coverImg.url}
                            alt={prod.name}
                            className="w-16 h-20 object-cover rounded-xl border border-[var(--border-subtle)]"
                          />
                        ) : (
                          <div className="w-16 h-20 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-center text-[10px] text-[var(--text-secondary)]">
                            Görsel Yok
                          </div>
                        )}
                        {imgCount > 1 && (
                          <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded-md bg-black/70 text-white text-[9px] font-semibold">
                            +{imgCount - 1}
                          </span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <Link
                          href={`/urun/${prod.slug}`}
                          className="font-semibold text-sm leading-snug hover:text-[var(--accent-primary)] block break-words"
                        >
                          {prod.name}
                        </Link>
                        <span className="block text-[11px] text-[var(--text-secondary)] break-words">
                          {prod.categoryName} • SKU:{' '}
                          <strong>{prod.variants[0]?.sku.split('-').slice(0, 2).join('-')}</strong>
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              updateProduct({
                                ...prod,
                                status:
                                  prod.status === 'draft' ? 'published' : 'draft',
                              })
                            }
                            title="Tek tıkla Yayında / Taslak durumunu değiştir"
                            className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-semibold border cursor-pointer transition-colors ${
                              prod.status === 'draft'
                                ? 'bg-amber-500/15 text-amber-500 border-amber-500/30 hover:bg-amber-500/25'
                                : 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30 hover:bg-emerald-500/25'
                            }`}
                          >
                            {prod.status === 'draft' ? (
                              <>
                                <EyeOff className="w-3 h-3" />
                                <span>Taslak (Gizli)</span>
                              </>
                            ) : (
                              <>
                                <Eye className="w-3 h-3" />
                                <span>Yayında</span>
                              </>
                            )}
                          </button>
                          <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                            📷 {imgCount} Fotoğraf
                          </span>
                          {vidCount > 0 && (
                            <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] font-semibold">
                              🎬 {vidCount} Video Loop
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Price, Shipping & Edit/Delete Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                      <div>
                        <div className="flex items-baseline gap-2">
                          <span className="font-bold text-base">
                            {prod.price.toLocaleString('tr-TR')} TL
                          </span>
                          {prod.compareAtPrice && (
                            <span className="text-[11px] text-[var(--text-secondary)] line-through">
                              {prod.compareAtPrice.toLocaleString('tr-TR')} TL
                            </span>
                          )}
                        </div>
                        <span
                          className={`inline-block mt-1 text-[10px] px-2 py-0.5 rounded font-semibold ${
                            prod.freeShipping || prod.shippingCost === 0
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                          }`}
                        >
                          {prod.freeShipping || prod.shippingCost === 0
                            ? '🚚 Ücretsiz Kargo'
                            : `🚚 Kargo: ${prod.shippingCost ?? 89} TL`}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingProduct(prod)}
                          className="px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] font-semibold flex items-center gap-1.5 cursor-pointer"
                          title="Ürün Bilgilerini, Fiyatı ve Fotoğrafları Düzenle"
                        >
                          <Pencil className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                          <span>Düzenle</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (
                              confirm(
                                `"${prod.name}" ürününü silmek istediğinize emin misiniz?`
                              )
                            ) {
                              deleteProduct(prod.id);
                            }
                          }}
                          className="p-2 rounded-xl border border-red-500/20 text-[var(--text-secondary)] hover:text-red-500 hover:bg-red-500/10 cursor-pointer"
                          title="Ürünü Koleksiyondan Kaldır"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Variants & Quick Stock */}
                    <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2">
                      <span className="block text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                        Beden &amp; Hızlı Stok Güncelle
                      </span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {prod.variants.map((variant) => {
                          const count = variant.stock || 0;
                          return (
                            <div
                              key={`${variant.size}-${variant.sku}`}
                              className="flex flex-col items-center gap-1 bg-[var(--bg-surface)] px-2.5 py-2 rounded-xl border border-[var(--border-subtle)]"
                              title={`SKU: ${variant.sku}${variant.barcode ? ` | Barkod: ${variant.barcode}` : ''}`}
                            >
                              <span className="text-[10px] font-bold text-[var(--text-secondary)] truncate w-full text-center">
                                {variant.size}
                                {variant.color ? ` • ${variant.color}` : ''}
                              </span>
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateVariantStock(
                                      prod.id,
                                      variant.size,
                                      count - 1
                                    )
                                  }
                                  className="w-7 h-7 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-center font-bold hover:text-[var(--accent-primary)] cursor-pointer"
                                  aria-label={`${variant.size} stok azalt`}
                                >
                                  -
                                </button>
                                <span
                                  className={`w-6 text-center font-bold ${
                                    count === 0
                                      ? 'text-red-500'
                                      : count <= 3
                                      ? 'text-amber-500'
                                      : 'text-emerald-500'
                                  }`}
                                >
                                  {count}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateVariantStock(
                                      prod.id,
                                      variant.size,
                                      count + 1
                                    )
                                  }
                                  className="w-7 h-7 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-center font-bold hover:text-[var(--accent-primary)] cursor-pointer"
                                  aria-label={`${variant.size} stok artır`}
                                >
                                  +
                                </button>
                              </div>
                              {variant.barcode && (
                                <span className="text-[9px] font-mono text-[var(--text-secondary)] truncate max-w-full">
                                  {variant.barcode}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="hidden lg:block overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            <table className="w-full min-w-[960px] text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                  <th className="p-4">Ürün & Medya Galerisi</th>
                  <th className="p-4">Fiyat / İndirim</th>
                  <th className="p-4">Beden, Barkod & Stoklar (Hızlı Güncelle)</th>
                  <th className="p-4 text-right">Düzenle / Sil</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((prod) => {
                  const imgCount = prod.media.filter((m) => m.type === 'image').length;
                  const vidCount = prod.media.filter((m) => m.type === 'video').length;
                  return (
                    <tr
                      key={prod.id}
                      className="border-b border-[var(--border-subtle)] hover:bg-[var(--bg-surface)]/40"
                    >
                      <td className="p-4 min-w-[280px]">
                        <div className="flex items-center gap-3.5">
                          <div className="flex -space-x-2 shrink-0">
                            {prod.media
                              .filter((m) => m.type === 'image')
                              .slice(0, 3)
                              .map((m, idx) => (
                                <img
                                  key={m.id || idx}
                                  src={m.url}
                                  alt={prod.name}
                                  className="w-11 h-14 object-cover rounded-lg border-2 border-[var(--bg-elevated)] shadow-xs"
                                />
                              ))}
                          </div>
                          <div className="min-w-0">
                            <Link
                              href={`/urun/${prod.slug}`}
                              className="font-semibold text-sm hover:text-[var(--accent-primary)] block"
                            >
                              {prod.name}
                            </Link>
                            <span className="block text-[11px] text-[var(--text-secondary)]">
                              {prod.categoryName} • SKU: <strong>{prod.variants[0]?.sku.split('-').slice(0, 2).join('-')}</strong>
                            </span>
                            <div className="flex flex-wrap items-center gap-2 mt-1">
                              <button
                                type="button"
                                onClick={() =>
                                  updateProduct({
                                    ...prod,
                                    status:
                                      prod.status === 'draft'
                                        ? 'published'
                                        : 'draft',
                                  })
                                }
                                title="Tek tıkla Yayında / Taslak durumunu değiştir"
                                className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-semibold border cursor-pointer transition-colors ${
                                  prod.status === 'draft'
                                    ? 'bg-amber-500/15 text-amber-500 border-amber-500/30 hover:bg-amber-500/25'
                                    : 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30 hover:bg-emerald-500/25'
                                }`}
                              >
                                {prod.status === 'draft' ? (
                                  <>
                                    <EyeOff className="w-3 h-3" />
                                    <span>Taslak (Gizli)</span>
                                  </>
                                ) : (
                                  <>
                                    <Eye className="w-3 h-3" />
                                    <span>Yayında</span>
                                  </>
                                )}
                              </button>
                              <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                                📷 {imgCount} Fotoğraf
                              </span>
                              {vidCount > 0 && (
                                <span className="text-[10px] px-2 py-0.5 rounded bg-[var(--accent-primary)]/15 text-[var(--accent-primary)] font-semibold">
                                  🎬 {vidCount} Video Loop
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="p-4 whitespace-nowrap">
                        <span className="font-bold text-sm block">
                          {prod.price.toLocaleString('tr-TR')} TL
                        </span>
                        {prod.compareAtPrice && (
                          <span className="text-[11px] text-[var(--text-secondary)] line-through block">
                            {prod.compareAtPrice.toLocaleString('tr-TR')} TL
                          </span>
                        )}
                        <span
                          className={`inline-block mt-1 text-[10px] px-2 py-0.5 rounded font-semibold ${
                            prod.freeShipping || prod.shippingCost === 0
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]'
                          }`}
                        >
                          {prod.freeShipping || prod.shippingCost === 0
                            ? '🚚 Ücretsiz Kargo'
                            : `🚚 Kargo: ${prod.shippingCost ?? 89} TL`}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="flex flex-wrap gap-2">
                          {prod.variants.map((variant) => {
                            const count = variant.stock || 0;
                            return (
                              <div
                                key={`${variant.size}-${variant.sku}`}
                                className="flex flex-col items-center gap-1 bg-[var(--bg-surface)] px-2.5 py-1.5 rounded-xl border border-[var(--border-subtle)] min-w-[78px]"
                                title={`SKU: ${variant.sku}${variant.barcode ? ` | Barkod: ${variant.barcode}` : ''}`}
                              >
                                <span className="text-[10px] font-bold text-[var(--text-secondary)]">
                                  {variant.size}
                                  {variant.color ? ` • ${variant.color}` : ''}
                                </span>
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateVariantStock(
                                        prod.id,
                                        variant.size,
                                        count - 1
                                      )
                                    }
                                    className="px-1 font-bold hover:text-[var(--accent-primary)] cursor-pointer"
                                    aria-label={`${variant.size} stok azalt`}
                                  >
                                    -
                                  </button>
                                  <span
                                    className={`w-5 text-center font-bold ${
                                      count === 0
                                        ? 'text-red-500'
                                        : count <= 3
                                        ? 'text-amber-500'
                                        : 'text-emerald-500'
                                    }`}
                                  >
                                    {count}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateVariantStock(
                                        prod.id,
                                        variant.size,
                                        count + 1
                                      )
                                    }
                                    className="px-1 font-bold hover:text-[var(--accent-primary)] cursor-pointer"
                                    aria-label={`${variant.size} stok artır`}
                                  >
                                    +
                                  </button>
                                </div>
                                {variant.barcode && (
                                  <span className="text-[9px] font-mono text-[var(--text-secondary)]">
                                    {variant.barcode}
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </td>

                      <td className="p-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingProduct(prod)}
                            className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] text-[var(--text-primary)] font-semibold flex items-center gap-1 cursor-pointer"
                            title="Ürün Bilgilerini, Fiyatı ve Fotoğrafları Düzenle"
                          >
                            <Pencil className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                            <span>Düzenle</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (
                                confirm(
                                  `"${prod.name}" ürününü silmek istediğinize emin misiniz?`
                                )
                              ) {
                                deleteProduct(prod.id);
                              }
                            }}
                            className="p-1.5 rounded-lg text-[var(--text-secondary)] hover:text-red-500 hover:bg-red-500/10 cursor-pointer"
                            title="Ürünü Koleksiyondan Kaldır"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: ADD NEW PRODUCT (MULTI-IMAGE + VIDEO UPLOAD) */}
      {activeTab === 'add-product' && (
        <form
          onSubmit={handleCreateProduct}
          className="max-w-4xl p-4 sm:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-6 text-xs"
        >
          <div className="border-b border-[var(--border-subtle)] pb-4">
            <h2 className="font-serif-editorial text-2xl font-semibold">
              Koleksiyona Yeni Ürün Ekle
            </h2>
            <p className="text-[var(--text-secondary)] mt-0.5">
              Bilgisayarınızdan 3-4 fotoğraf ve video yükleyerek veya mevcut görsel yollarını kullanarak yeni ürün oluşturun.
            </p>
          </div>

          {productAddedSuccess && (
            <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {productStatus === 'draft'
                  ? 'Yeni ürün taslak olarak kaydedildi (müşterilere gizli).'
                  : 'Yeni ürün kaydedildi ve vitrinde yayına alındı!'}
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-1">Ürün Adı *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Örn: Bella Siyah Fransız Dantelli Büstiyer"
                className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Kısa Alt Başlık</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Örn: Balenli İtalyan Tülü 2 Parça Set"
                className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Kategori</label>
              <LuxurySelect
                value={category}
                onChange={(val) => setCategory(val as CategorySlug)}
                options={CATEGORIES.map((c) => ({
                  value: c.slug,
                  label: c.name,
                  badge: c.badge,
                }))}
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">
                Koleksiyon Stili
              </label>
              <LuxurySelect
                value={spiceLevel}
                onChange={(val) => setSpiceLevel(val as SpiceLevel)}
                options={[
                  { value: 'romantic', label: '🌸 Romantik & Zarif' },
                  { value: 'seductive', label: '✨ Çekici & İddialı' },
                  { value: 'daring', label: '🖤 Gece Koleksiyonu (Özel Seri)' },
                ]}
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Satış Fiyatı (TL) *</label>
              <input
                type="number"
                required
                min={1}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Örn: 1790"
                className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">
                İndirim Öncesi Üstü Çizili Fiyat (TL)
              </label>
              <input
                type="number"
                min={0}
                value={compareAtPrice}
                onChange={(e) => setCompareAtPrice(e.target.value)}
                placeholder="Opsiyonel (Örn: 2250)"
                className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </div>

            <div className="sm:col-span-2 p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={freeShipping}
                  onChange={(e) => setFreeShipping(e.target.checked)}
                  className="w-4 h-4 accent-[var(--accent-primary)]"
                />
                <div>
                  <span className="font-semibold block text-xs">
                    Bu Üründe Ücretsiz Kargo Tanımla
                  </span>
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    İşaretlenirse sepet tutarına bakılmaksızın kargo 0 TL olur.
                  </span>
                </div>
              </label>

              {!freeShipping && (
                <div className="flex items-center gap-2">
                  <label className="font-semibold text-xs whitespace-nowrap">
                    Kargo Ücreti (TL):
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={shippingCostInput}
                    onChange={(e) => setShippingCostInput(e.target.value)}
                    className="w-28 p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-bold text-center"
                  />
                </div>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold mb-1">Ürün Açıklaması</label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ürünün kumaş, kesim, balen ve tasarım detaylarını yazın..."
                className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              />
            </div>

            {/* Multi-Photo & Video Upload Section */}
            <div className="sm:col-span-2 p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-semibold block text-sm">
                    Ürün Fotoğrafları & Video Loop Galerisi ({newProductMedia.length} Medya)
                  </span>
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    Bilgisayarınızdan birden fazla fotoğraf (`.jpg`, `.png`) veya video (`.mp4`) seçip yükleyebilirsiniz.
                  </span>
                </div>

                <label className="px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white font-semibold flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>
                    {uploadingFiles
                      ? 'Yükleniyor...'
                      : 'Bilgisayardan Fotoğraf/Video Seç'}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUpload(e.target.files, name || 'yeni-urun', (uploaded) =>
                        setNewProductMedia((prev) => [...prev, ...uploaded])
                      )
                    }
                  />
                </label>
              </div>

              {uploadError && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-500 font-medium">
                  {uploadError}
                </div>
              )}

              {/* Current Media Thumbnails */}
              {newProductMedia.length === 0 ? (
                <p className="text-[11px] text-[var(--text-secondary)] italic">
                  Henüz medya eklenmedi. Bilgisayardan yükleyebilir veya aşağıdan görsel/video URL&apos;si ekleyebilirsiniz.
                </p>
              ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {newProductMedia.map((med, idx) => (
                  <div
                    key={med.id || idx}
                    className="relative rounded-xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 space-y-1.5"
                  >
                    <div className="aspect-[4/5] rounded-lg overflow-hidden bg-black/10 relative">
                      {med.type === 'video' ? (
                        <video
                          src={med.url}
                          className="w-full h-full object-cover"
                          muted
                          loop
                          autoPlay
                          playsInline
                        />
                      ) : (
                        <img
                          src={med.url}
                          alt={med.alt}
                          className="w-full h-full object-cover"
                        />
                      )}
                      {idx === 0 && (
                        <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-[var(--accent-primary)] text-white text-[10px] font-bold">
                          Kapak
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] truncate max-w-[100px]">
                        {med.type === 'video' ? '🎬 Video' : `📷 Fotoğraf #${idx + 1}`}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setNewProductMedia((prev) =>
                            prev.filter((_, i) => i !== idx)
                          )
                        }
                        className="text-red-500 hover:underline text-[10px] cursor-pointer"
                      >
                        Kaldır
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              )}

              {/* Optional manual URL add */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <LuxurySelect
                  value={newMediaTypeInput}
                  onChange={(val) =>
                    setNewMediaTypeInput(val as 'image' | 'video')
                  }
                  className="w-full sm:w-auto sm:min-w-[160px]"
                  options={[
                    { value: 'image', label: 'Fotoğraf URL' },
                    { value: 'video', label: 'Video (MP4) URL' },
                  ]}
                />
                <input
                  type="text"
                  value={newMediaUrlInput}
                  onChange={(e) => setNewMediaUrlInput(e.target.value)}
                  placeholder="/images/products/... veya https://..."
                  className="w-full sm:flex-1 p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newMediaUrlInput.trim()) return;
                    setNewProductMedia((prev) => [
                      ...prev,
                      {
                        id: `m-${Date.now()}`,
                        type: newMediaTypeInput,
                        url: newMediaUrlInput.trim(),
                        alt: name || 'Ürün Görseli',
                      },
                    ]);
                    setNewMediaUrlInput('');
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-semibold cursor-pointer"
                >
                  + Listeye Ekle
                </button>
              </div>
            </div>

            <div className="sm:col-span-2 p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <label className="block font-semibold text-sm">
                    Beden Şablonu, SKU, Barkod &amp; Başlangıç Stokları
                  </label>
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    Trendyol ve depo eşleştirmesi için her bedene özel SKU ve Barkod (EAN/GTIN) girebilirsiniz.
                  </span>
                </div>
                <LuxurySelect
                  value={sizeTemplate}
                  onChange={handleSizeTemplateChange}
                  className="w-full sm:w-auto sm:min-w-[230px]"
                  options={Object.entries(SIZE_TEMPLATES).map(([k, v]) => ({
                    value: k,
                    label: v.label,
                  }))}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {newVariants.map((v, idx) => (
                  <div
                    key={`${v.size}-${idx}`}
                    className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <input
                        type="text"
                        value={v.size}
                        onChange={(e) => {
                          const next = [...newVariants];
                          next[idx] = { ...v, size: e.target.value };
                          setNewVariants(next);
                        }}
                        placeholder="Beden (Örn: S)"
                        className="w-24 p-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-bold text-xs"
                      />
                      {newVariants.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setNewVariants(newVariants.filter((_, i) => i !== idx))
                          }
                          className="text-[11px] text-red-500 hover:underline cursor-pointer"
                        >
                          Kaldır
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="block text-[10px] text-[var(--text-secondary)] mb-0.5">
                          SKU Kodu
                        </span>
                        <input
                          type="text"
                          value={v.sku}
                          onChange={(e) => {
                            const next = [...newVariants];
                            next[idx] = { ...v, sku: e.target.value };
                            setNewVariants(next);
                          }}
                          placeholder="Otomatik"
                          className="w-full p-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-[11px]"
                        />
                      </div>
                      <div>
                        <span className="block text-[10px] text-[var(--text-secondary)] mb-0.5">
                          Stok Adedi
                        </span>
                        <input
                          type="number"
                          min={0}
                          value={v.stock}
                          onChange={(e) => {
                            const next = [...newVariants];
                            next[idx] = {
                              ...v,
                              stock: Math.max(0, Number(e.target.value) || 0),
                            };
                            setNewVariants(next);
                          }}
                          className="w-full p-1.5 text-center rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-bold"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="block text-[10px] text-[var(--text-secondary)] mb-0.5">
                          Barkod (EAN/GTIN)
                        </span>
                        <input
                          type="text"
                          value={v.barcode || ''}
                          onChange={(e) => {
                            const next = [...newVariants];
                            next[idx] = { ...v, barcode: e.target.value };
                            setNewVariants(next);
                          }}
                          placeholder="869..."
                          className="w-full p-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-[11px]"
                        />
                      </div>
                      <div>
                        <span className="block text-[10px] text-[var(--text-secondary)] mb-0.5">
                          Renk (Opsiyonel)
                        </span>
                        <input
                          type="text"
                          value={v.color || ''}
                          onChange={(e) => {
                            const next = [...newVariants];
                            next[idx] = { ...v, color: e.target.value };
                            setNewVariants(next);
                          }}
                          placeholder="Siyah"
                          className="w-full p-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[11px]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  setNewVariants((prev) => [
                    ...prev,
                    { size: 'Yeni Beden', sku: '', barcode: '', color: '', stock: 0 },
                  ])
                }
                className="px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold hover:border-[var(--accent-primary)] cursor-pointer"
              >
                + Özel Beden / Renk Satırı Ekle
              </button>
            </div>
            <div className="sm:col-span-2">
              <label className="block font-semibold mb-1.5">Yayın Durumu</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setProductStatus('draft')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                    productStatus === 'draft'
                      ? 'border-amber-500 bg-amber-500/10 text-amber-400'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  <EyeOff className="w-4 h-4 shrink-0" />
                  <div>
                    <span className="font-semibold block">Taslak (Vitrine Gizli)</span>
                    <span className="text-[11px] opacity-80">
                      Fotoğraf ve stokları tamamlayana kadar müşteriler görmez.
                    </span>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setProductStatus('published')}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                    productStatus === 'published'
                      ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  <Eye className="w-4 h-4 shrink-0" />
                  <div>
                    <span className="font-semibold block">Yayında (Satışa Açık)</span>
                    <span className="text-[11px] opacity-80">
                      Kaydettiğiniz anda ana sayfa vitrininde listelenir.
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {formError && (
            <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-500 font-medium">
              {formError}
            </div>
          )}

          <button
            type="submit"
            className="px-7 py-3.5 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm cursor-pointer"
          >
            {productStatus === 'draft'
              ? 'Taslak Olarak Kaydet'
              : 'Kaydet ve Vitrine Çıkar'}
          </button>
        </form>
      )}

      {/* TAB 3: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          {orders.map((order) => {
            const st = ORDER_STATUS_LABELS[order.status];
            const draftShipping = shippingDrafts[order.id] ?? {
              carrier: order.carrier || CARRIER_OPTIONS[0],
              trackingCode: order.trackingCode || '',
            };
            const formattedDate = order.createdAt
              ? new Date(order.createdAt).toLocaleString('tr-TR', {
                  dateStyle: 'short',
                  timeStyle: 'short',
                })
              : '';
            return (
              <div
                key={order.id}
                className="p-4 sm:p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm font-bold px-3 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                      #{order.orderNumber}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${st.badgeClass}`}
                    >
                      {st.label}
                    </span>
                    <span className="text-xs text-[var(--text-secondary)]">
                      {order.customer.isGuest ? 'Üyeliksiz Müşteri' : 'Kayıtlı Üye'}
                    </span>
                    {formattedDate && (
                      <span className="text-xs text-[var(--text-secondary)]">
                        • {formattedDate}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="px-2.5 py-1 rounded bg-[var(--bg-surface)] font-semibold uppercase">
                      {order.paymentProvider} • {order.installmentCount} Taksit
                    </span>
                    <span className="text-base font-bold">
                      {order.totalAmount.toLocaleString('tr-TR')} TL
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
                  <div className="lg:col-span-5 space-y-2.5">
                    <span className="font-semibold text-[var(--text-secondary)] uppercase tracking-wider block">
                      Sipariş Edilen Ürünler
                    </span>
                    {order.items.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-3 p-2.5 rounded-xl bg-[var(--bg-surface)]"
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-11 h-14 object-cover rounded-lg shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold">{item.name}</p>
                          <p className="text-[var(--text-secondary)]">
                            Beden: <strong>{item.size}</strong> • Adet:{' '}
                            <strong>{item.quantity}</strong> •{' '}
                            {item.price.toLocaleString('tr-TR')} TL
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="lg:col-span-4 space-y-1.5">
                    <span className="font-semibold text-[var(--text-secondary)] uppercase tracking-wider block">
                      Teslimat & Gizli Kutu Bilgisi
                    </span>
                    <p className="font-semibold text-sm">{order.customer.fullName}</p>
                    <p className="text-[var(--text-secondary)] break-words">
                      Tel: {order.customer.phone} • {order.customer.email}
                    </p>
                    <p className="text-[var(--text-primary)] break-words">
                      {order.customer.addressLine} ({order.customer.district} /{' '}
                      {order.customer.city})
                    </p>
                    {order.customer.giftMysteryNote && (
                      <div className="mt-2 p-2.5 rounded-xl bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/30 text-[var(--accent-primary)]">
                        <span className="font-semibold flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          Mühürlü Zarf Notu:
                        </span>
                        <p className="italic mt-0.5">
                          &ldquo;{order.customer.giftMysteryNote}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-3 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-[var(--text-secondary)] uppercase tracking-wider block">
                        Sipariş Durumunu Güncelle
                      </label>
                      <LuxurySelect
                        value={order.status}
                        onChange={(val) =>
                          updateOrderStatus(
                            order.id,
                            val as OrderStatus,
                            draftShipping.trackingCode || order.trackingCode,
                            draftShipping.carrier || order.carrier
                          )
                        }
                        options={[
                          { value: 'paid', label: 'Ödeme Alındı (Yeni)' },
                          {
                            value: 'preparing',
                            label: 'Gizli Kutuda Hazırlanıyor',
                          },
                          {
                            value: 'shipped_discreet',
                            label: 'Gizli Kargoya Verildi',
                          },
                          { value: 'delivered', label: 'Teslim Edildi' },
                          {
                            value: 'cancelled',
                            label: 'İptal Edildi (Stok İade)',
                          },
                        ]}
                      />
                    </div>

                    <div className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-2">
                      <span className="font-semibold text-[10px] uppercase tracking-wider text-[var(--text-secondary)] block">
                        Kargo Firması &amp; Takip No
                      </span>
                      <LuxurySelect
                        value={draftShipping.carrier}
                        onChange={(val) =>
                          setShippingDrafts((prev) => ({
                            ...prev,
                            [order.id]: { ...draftShipping, carrier: val },
                          }))
                        }
                        options={CARRIER_OPTIONS.map((c) => ({
                          value: c,
                          label: c,
                        }))}
                      />
                      <input
                        type="text"
                        value={draftShipping.trackingCode}
                        onChange={(e) =>
                          setShippingDrafts((prev) => ({
                            ...prev,
                            [order.id]: {
                              ...draftShipping,
                              trackingCode: e.target.value,
                            },
                          }))
                        }
                        placeholder="Takip Kodu (Örn: 123456789)"
                        className="w-full p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          updateOrderStatus(
                            order.id,
                            order.status,
                            draftShipping.trackingCode.trim(),
                            draftShipping.carrier
                          );
                          setSavedShippingOrderId(order.id);
                          setTimeout(() => setSavedShippingOrderId(null), 2000);
                        }}
                        className="w-full py-1.5 px-3 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white font-semibold text-xs cursor-pointer transition-colors"
                      >
                        {savedShippingOrderId === order.id
                          ? '✓ Kargo Bilgisi Kaydedildi'
                          : 'Kargo Bilgisini Kaydet'}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLabelPreviewOrder(order)}
                      className="w-full py-2.5 px-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>Gizli Kargo Fişi Yazdır</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (
                          confirm(
                            `#${order.orderNumber} numaralı siparişi kalıcı olarak silmek istiyor musunuz?`
                          )
                        ) {
                          deleteOrder(order.id);
                        }
                      }}
                      className="w-full py-2 px-4 rounded-xl border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 text-red-500 font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Siparişi Sil</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* FULL PRODUCT EDIT MODAL (FOR ALL 17 IMPORTED + MANUAL LISTINGS) */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-2 sm:p-4 overflow-y-auto">
          <form
            onSubmit={handleSaveEditProduct}
            className="max-w-4xl w-full max-h-[92vh] overflow-y-auto rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 sm:p-8 space-y-6 text-xs shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                  ÜRÜN KAYDI DÜZENLEME (ID: {editingProduct.id})
                </span>
                <h2 className="font-serif-editorial text-2xl sm:text-3xl font-semibold break-words">
                  {editingProduct.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="p-2 rounded-full hover:bg-[var(--bg-surface)] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {editSavedBanner && (
              <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Değişiklikler kaydedildi!</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block font-semibold mb-1">Yayın Durumu</label>
                <LuxurySelect
                  value={editingProduct.status || 'published'}
                  onChange={(val) =>
                    setEditingProduct({
                      ...editingProduct,
                      status: val as 'published' | 'draft',
                    })
                  }
                  options={[
                    { value: 'published', label: 'Yayında (Vitrine Açık)' },
                    { value: 'draft', label: 'Taslak (Müşterilere Gizli)' },
                  ]}
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Ürün Adı *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, name: e.target.value })
                  }
                  className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Alt Başlık</label>
                <input
                  type="text"
                  value={editingProduct.subtitle}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      subtitle: e.target.value,
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Kategori</label>
                <LuxurySelect
                  value={editingProduct.category}
                  onChange={(val) =>
                    setEditingProduct({
                      ...editingProduct,
                      category: val as CategorySlug,
                    })
                  }
                  options={CATEGORIES.map((c) => ({
                    value: c.slug,
                    label: c.name,
                    badge: c.badge,
                  }))}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">
                  Koleksiyon Stili
                </label>
                <LuxurySelect
                  value={editingProduct.spiceLevel}
                  onChange={(val) =>
                    setEditingProduct({
                      ...editingProduct,
                      spiceLevel: val as SpiceLevel,
                    })
                  }
                  options={[
                    { value: 'romantic', label: '🌸 Romantik & Zarif' },
                    { value: 'seductive', label: '✨ Çekici & İddialı' },
                    {
                      value: 'daring',
                      label: '🖤 Gece Koleksiyonu (Özel Seri)',
                    },
                  ]}
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Satış Fiyatı (TL)</label>
                <input
                  type="number"
                  required
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      price: Number(e.target.value),
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-bold"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">
                  İndirim Öncesi Fiyat (TL)
                </label>
                <input
                  type="number"
                  value={editingProduct.compareAtPrice || ''}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      compareAtPrice: e.target.value
                        ? Number(e.target.value)
                        : undefined,
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                />
              </div>

              <div className="sm:col-span-2 p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(
                      editingProduct.freeShipping ||
                        editingProduct.shippingCost === 0
                    )}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        freeShipping: e.target.checked,
                        shippingCost: e.target.checked
                          ? 0
                          : editingProduct.shippingCost || 89,
                      })
                    }
                    className="w-4 h-4 accent-[var(--accent-primary)]"
                  />
                  <div>
                    <span className="font-semibold block text-xs">
                      Ücretsiz Kargo Tanımla
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)]">
                      Bu ürün için kargo ücreti alınmasın (Ücretsiz Kargo).
                    </span>
                  </div>
                </label>

                {!(
                  editingProduct.freeShipping ||
                  editingProduct.shippingCost === 0
                ) && (
                  <div className="flex items-center gap-2">
                    <label className="font-semibold text-xs whitespace-nowrap">
                      Kargo Maliyeti / Ücreti (TL):
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={editingProduct.shippingCost ?? 89}
                      onChange={(e) =>
                        setEditingProduct({
                          ...editingProduct,
                          freeShipping: Number(e.target.value) === 0,
                          shippingCost: Math.max(0, Number(e.target.value)),
                        })
                      }
                      className="w-28 p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-bold text-center"
                    />
                  </div>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold mb-1">Ürün Açıklaması</label>
                <textarea
                  rows={3}
                  value={editingProduct.description}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      description: e.target.value,
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold mb-1">
                  Doku &amp; Kumaş Özellikleri (Her satıra 1 madde)
                </label>
                <textarea
                  rows={3}
                  value={editingProduct.fabricDetails.join('\n')}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      fabricDetails: e.target.value.split('\n'),
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold mb-1">Model Ölçüleri</label>
                <input
                  type="text"
                  value={editingProduct.modelMeasurements}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      modelMeasurements: e.target.value,
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                />
              </div>
            </div>

            {/* Media Gallery Manager inside Edit Modal */}
            <div className="p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-4">
              {uploadError && (
                <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-500 font-medium">
                  {uploadError}
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-semibold text-sm block">
                    Ürün Görsel & Video Galerisi ({editingProduct.media.length} Adet)
                  </span>
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    İstediğiniz fotoğrafı &ldquo;Kapak Yap&rdquo; ile vitrin ana görseli yapabilir, silebilir veya yeni fotoğraf/video yükleyebilirsiniz.
                  </span>
                </div>

                <label className="px-4 py-2 rounded-xl bg-[var(--accent-primary)] text-white font-semibold flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>
                    {uploadingFiles ? 'Yükleniyor...' : '+ Yeni Fotoğraf/Video Yükle'}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={(e) =>
                      handleFileUpload(
                        e.target.files,
                        editingProduct.slug,
                        (uploaded) =>
                          setEditingProduct({
                            ...editingProduct,
                            media: [...editingProduct.media, ...uploaded],
                          })
                      )
                    }
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {editingProduct.media.map((med, idx) => (
                  <div
                    key={med.id || idx}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 space-y-2"
                  >
                    <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-black/10">
                      {med.type === 'video' ? (
                        <video
                          src={med.url}
                          poster={med.posterUrl}
                          className="w-full h-full object-cover"
                          muted
                          loop
                          autoPlay
                          playsInline
                        />
                      ) : (
                        <img
                          src={med.url}
                          alt={med.alt}
                          className="w-full h-full object-cover"
                        />
                      )}
                      {idx === 0 && (
                        <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-[var(--accent-primary)] text-white text-[10px] font-bold">
                          Ana Kapak
                        </span>
                      )}
                      {med.type === 'video' && (
                        <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] flex items-center gap-1">
                          <Play className="w-2.5 h-2.5 fill-white" /> Video
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-1 text-[10px]">
                      {idx !== 0 ? (
                        <button
                          type="button"
                          onClick={() => {
                            const list = [...editingProduct.media];
                            const [picked] = list.splice(idx, 1);
                            list.unshift(picked);
                            setEditingProduct({ ...editingProduct, media: list });
                          }}
                          className="font-semibold text-[var(--accent-primary)] hover:underline flex items-center gap-0.5 cursor-pointer"
                        >
                          <Star className="w-3 h-3" /> Kapak Yap
                        </button>
                      ) : (
                        <span className="text-emerald-500 font-semibold">
                          ✓ 1. Sıra
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          setEditingProduct({
                            ...editingProduct,
                            media: editingProduct.media.filter((_, i) => i !== idx),
                          })
                        }
                        className="text-red-500 hover:underline cursor-pointer"
                      >
                        Sil
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add by URL */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <LuxurySelect
                  value={customMediaType}
                  onChange={(val) =>
                    setCustomMediaType(val as 'image' | 'video')
                  }
                  className="w-full sm:w-auto sm:min-w-[175px]"
                  options={[
                    { value: 'image', label: 'Fotoğraf Yolu/URL' },
                    { value: 'video', label: 'Video Yolu/URL' },
                  ]}
                />
                <input
                  type="text"
                  value={customMediaUrl}
                  onChange={(e) => setCustomMediaUrl(e.target.value)}
                  placeholder="/images/products/... veya https://..."
                  className="w-full sm:flex-1 p-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!customMediaUrl.trim()) return;
                    setEditingProduct({
                      ...editingProduct,
                      media: [
                        ...editingProduct.media,
                        {
                          id: `med-${Date.now()}`,
                          type: customMediaType,
                          url: customMediaUrl.trim(),
                          alt: editingProduct.name,
                        },
                      ],
                    });
                    setCustomMediaUrl('');
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-semibold cursor-pointer"
                >
                  + Galeriye Ekle
                </button>
              </div>
            </div>

            {/* Variants & Stock inside Edit Modal */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block font-semibold">
                  Beden, SKU, Barkod (EAN/GTIN), Renk &amp; Stoklar
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setEditingProduct({
                      ...editingProduct,
                      variants: [
                        ...editingProduct.variants,
                        {
                          size: 'Yeni Beden',
                          sku: `${editingProduct.variants[0]?.sku.split('-').slice(0, 2).join('-') || 'VSP-URN'}-NEW`,
                          barcode: '',
                          color: '',
                          stock: 0,
                        },
                      ],
                    })
                  }
                  className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-primary)] font-semibold text-xs cursor-pointer"
                >
                  + Beden / Renk Varyantı Ekle
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {editingProduct.variants.map((v, idx) => (
                  <div
                    key={`${v.size}-${idx}`}
                    className="p-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] space-y-2"
                  >
                    <div className="flex justify-between items-center gap-2">
                      <input
                        type="text"
                        value={v.size}
                        onChange={(e) => {
                          const updated = [...editingProduct.variants];
                          updated[idx] = { ...v, size: e.target.value };
                          setEditingProduct({
                            ...editingProduct,
                            variants: updated,
                          });
                        }}
                        className="w-24 p-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-bold text-xs"
                      />
                      {editingProduct.variants.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setEditingProduct({
                              ...editingProduct,
                              variants: editingProduct.variants.filter(
                                (_, i) => i !== idx
                              ),
                            })
                          }
                          className="text-[11px] text-red-500 hover:underline cursor-pointer"
                        >
                          Sil
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="block text-[10px] text-[var(--text-secondary)]">
                          SKU
                        </span>
                        <input
                          type="text"
                          value={v.sku}
                          onChange={(e) => {
                            const updated = [...editingProduct.variants];
                            updated[idx] = { ...v, sku: e.target.value };
                            setEditingProduct({
                              ...editingProduct,
                              variants: updated,
                            });
                          }}
                          className="w-full p-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-[10px]"
                        />
                      </div>
                      <div>
                        <span className="block text-[10px] text-[var(--text-secondary)]">
                          Stok
                        </span>
                        <input
                          type="number"
                          min={0}
                          value={v.stock}
                          onChange={(e) => {
                            const updated = [...editingProduct.variants];
                            updated[idx] = {
                              ...v,
                              stock: Math.max(0, Number(e.target.value)),
                            };
                            setEditingProduct({
                              ...editingProduct,
                              variants: updated,
                            });
                          }}
                          className="w-full p-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-bold text-center"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="block text-[10px] text-[var(--text-secondary)]">
                          Barkod (EAN/GTIN)
                        </span>
                        <input
                          type="text"
                          value={v.barcode || ''}
                          onChange={(e) => {
                            const updated = [...editingProduct.variants];
                            updated[idx] = { ...v, barcode: e.target.value };
                            setEditingProduct({
                              ...editingProduct,
                              variants: updated,
                            });
                          }}
                          placeholder="869..."
                          className="w-full p-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] font-mono text-[10px]"
                        />
                      </div>
                      <div>
                        <span className="block text-[10px] text-[var(--text-secondary)]">
                          Renk
                        </span>
                        <input
                          type="text"
                          value={v.color || ''}
                          onChange={(e) => {
                            const updated = [...editingProduct.variants];
                            updated[idx] = { ...v, color: e.target.value };
                            setEditingProduct({
                              ...editingProduct,
                              variants: updated,
                            });
                          }}
                          placeholder="Siyah"
                          className="w-full p-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[10px]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2.5 pt-4 border-t border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-5 py-2.5 rounded-full border border-[var(--border-subtle)] font-semibold cursor-pointer"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                className="px-7 py-2.5 rounded-full bg-[var(--accent-primary)] hover:bg-[var(--accent-hover)] text-white font-semibold cursor-pointer"
              >
                Değişiklikleri Kaydet
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Discreet Shipping Label Modal Preview */}
      {labelPreviewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="max-w-md w-full rounded-2xl bg-white text-black p-6 space-y-4 shadow-2xl">
            <div className="border-b-2 border-black pb-3 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-mono uppercase">
                  GİZLİ PAKETLEME KARGO BARKODU
                </p>
                <h3 className="text-base font-bold">
                  GÖNDERİCİ: VSP LOJİSTİK TEKSTİL DEPO
                </h3>
              </div>
              <span className="px-2 py-1 bg-black text-white text-xs font-mono font-bold">
                #{labelPreviewOrder.orderNumber}
              </span>
            </div>

            <div className="text-xs space-y-1.5">
              <p>
                <strong>ALICI:</strong> {labelPreviewOrder.customer.fullName}
              </p>
              <p>
                <strong>TELEFON:</strong> {labelPreviewOrder.customer.phone}
              </p>
              <p>
                <strong>ADRES:</strong> {labelPreviewOrder.customer.addressLine}{' '}
                — {labelPreviewOrder.customer.district} /{' '}
                {labelPreviewOrder.customer.city}
              </p>
              <p className="pt-2 text-[11px] text-gray-600 border-t">
                * Gizlilik İlkesi Gereği Paket Üzerinde Ürün İçeriği veya Mağaza Adı Yer Almaz.
              </p>
            </div>

            <div className="py-3 bg-gray-100 text-center font-mono text-sm tracking-[0.3em] border">
              ||| |||| || ||||| |||| |||
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 rounded-lg bg-black text-white text-xs font-semibold cursor-pointer"
              >
                Yazdır
              </button>
              <button
                type="button"
                onClick={() => setLabelPreviewOrder(null)}
                className="px-4 py-2 rounded-lg border text-xs font-semibold cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
