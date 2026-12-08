# HASAT. — Doğrudan Üreticiden Tüketiciye & B2B Taze Meyve E-Ticaret Platformu

**Next.js 16 (App Router)**, **TypeScript**, **Prisma 7**, **MySQL/MariaDB**, **Tailwind CSS** ve **shadcn/ui** ile geliştirilmiş tam kapsamlı e-ticaret ve hasat lojistiği platformu. Akdeniz bölgesi taze meyveleri (Finike narenciyesi, Alanya avokadosu, Anamur muzu, Kumluca narı) için **Sıfır Stok (Just-in-Time) Hasat Modeli** üzerine kurgulanmıştır; siparişler hafta sonu kargo aktarma merkezlerinde bekleyip bozulmaması için yalnızca Pazartesi ve Çarşamba sabahları hasat edilip aynı gün kargoya verilir.

---

## 1. Sistem Mimarisi ve Teknoloji Yığını

| Katman                 | Teknoloji                                | Uygulama Detayları                                                                                                                                            |
| :--------------------- | :--------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Framework**          | Next.js 16 (App Router)                  | Canlı veritabanı rotalarındaki `export const dynamic = "force-dynamic"` yapısını desteklemek için `next.config.ts` içinde `cacheComponents: false` ayarlıdır. |
| **Dil**                | TypeScript (Strict)                      | Prisma modelleri, Zod şemaları ve React bileşenleri arasında uçtan uca tip güvenliği sağlar.                                                                  |
| **Veritabanı & ORM**   | MySQL / MariaDB + Prisma 7.9.1           | `@prisma/adapter-mariadb` sürücü adaptörünü (`src/lib/prisma.ts`) ve `src/generated/prisma` özel çıktı yolunu kullanır.                                       |
| **Durum Yönetimi**     | Zustand (`persist`)                      | `productId-weightLabel` anahtarıyla çalışan tarayıcı tabanlı kalıcı sepet (`hasat-cart-storage`).                                                             |
| **Validasyon**         | Zod                                      | `src/lib/validations.ts` altında istemci ve sunucu tarafında ortak kullanılan şemalar (`registerSchema`, `loginSchema`, `checkoutSchema`).                    |
| **Kimlik Doğrulama**   | HTTP-Only Cookie + `bcryptjs`            | `src/proxy.ts` üzerinden korunan rol tabanlı (`CUSTOMER` / `ADMIN`) oturum çerezi (`hasat_session`).                                                          |
| **Arayüz & Animasyon** | Tailwind CSS + shadcn/ui + Framer Motion | Editorial lüks tasarım dili (`#FAF8F5` sıcak kırık beyaz, `#14281D` derin orman yeşili, `#E85D04` narenciye turuncusu; `Fraunces` + `Plus Jakarta Sans`).     |

---

## 2. Klasör Yapısı

```text
finike-bahce/
├── prisma/
│   ├── schema.prisma                     # MySQL şeması (User, Product, ProductVariant, Order, OrderItem)
│   └── seed.ts                           # Veritabanı başlangıç verisi (Admin hesabı + ürün kataloğu)
├── src/
│   ├── generated/prisma/                 # Üretilen Prisma 7 istemcisi ve tipleri (.gitignore'da)
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── giris/page.tsx            # Giriş sayfası (ADMIN -> /admin, CUSTOMER -> /hesabim yönlendirmesi)
│   │   │   └── kayit/page.tsx            # Bölünmüş ekran kullanıcı kayıt sayfası
│   │   ├── (shop)/
│   │   │   ├── page.tsx                  # Dinamik Editorial Ana Sayfa (MySQL'den öne çıkan 4 ürünü çeker)
│   │   │   ├── urunler/
│   │   │   │   ├── page.tsx              # Filtrelenebilir ürün kataloğu (?kategori=narenciye|tropikal|karisik)
│   │   │   │   └── [slug]/page.tsx       # Varyant seçicili, Brix ve saklama bilgili ürün detay sayfası
│   │   │   ├── odeme/page.tsx            # 3 adımlı ödeme (Hasat günü, teslimat adresi, kart formu, yasal onay)
│   │   │   ├── hesabim/page.tsx          # Sipariş no / e-posta ile kargo takip portalı
│   │   │   └── kurumsal/page.tsx         # B2B / HORECA toptan tedarik teklif sayfası
│   │   ├── admin/
│   │   │   └── page.tsx                  # Canlı Admin Paneli + "Sabah Hal / Bahçe Alış Listesi"
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/route.ts        # POST: Şifre doğrulama ve HTTP-only `hasat_session` çerezi oluşturma
│   │   │   │   └── register/route.ts     # POST: Şifreyi hash'leme (bcrypt 12) ve User kaydı
│   │   │   ├── checkout/route.ts         # POST: Fiyatları DB'den yeniden hesaplar, $transaction içinde stok düşer
│   │   │   └── admin/orders/[id]/route.ts # PATCH: Sipariş durumunu günceller
│   │   ├── layout.tsx                    # Kök yerleşim (Fraunces + Plus Jakarta Sans, Navbar, CartDrawer, Footer)
│   │   ├── not-found.tsx                 # Özel editorial 404 sayfası
│   │   └── error.tsx                     # Global istemci hata yakalayıcı
│   ├── components/
│   │   ├── admin/AdminDashboardClient.tsx # Sipariş durumu yönetim tablosu ve sabah hal alış özeti
│   │   ├── layout/                       # Navbar.tsx, CartDrawer.tsx, Footer.tsx
│   │   └── shop/                         # HomeHero.tsx, ProductCard.tsx, ProductDetailClient.tsx
│   ├── lib/
│   │   ├── prisma.ts                     # PrismaMariaDb adaptörlü Prisma 7 singleton bağlantısı
│   │   ├── harvest-schedule.ts           # Kesim saati algoritması (Pzt/Çar 06:30 hasadı; 14:00 günlük kapanış)
│   │   └── validations.ts                # Zod doğrulama şemaları
│   ├── store/
│   │   └── use-cart.ts                   # Zustand sepet deposu (Ücretsiz kargo barajı: 750 ₺)
│   └── proxy.ts                          # Next.js 16 /admin/* rota koruma katmanı
├── next.config.ts
└── package.json
```

---

## 3. Temel İş Mantığı ve Mimari Kurallar (Geliştiriciler & Yapay Zeka Modelleri İçin)

Bu kod tabanını geliştirirken veya değiştirirken aşağıdaki kuralların korunması zorunludur:

1. **Sıfır Stok Hasat Kesim Takvimi (`src/lib/harvest-schedule.ts`)**
   - Kasaların hafta sonu kargo aktarma merkezlerinde bekleyip çürümesini önlemek için Perşembe–Pazar günleri kargo çıkışı yapılmaz.
   - `getAvailableHarvestSlots()` fonksiyonu en yakın iki **Pazartesi (`1`)** veya **Çarşamba (`3`)** sabah hasat tarihini dinamik olarak hesaplar.
   - Saat **14:00 ve sonrasında** verilen siparişler bir sonraki günün hasat listesini otomatik olarak atlar.
2. **Sunucu Tarafı Fiyat ve Stok Bütünlüğü (`src/app/api/checkout/route.ts`)**
   - İstemciden (tarayıcıdan) gelen sepet fiyatlarına **asla güvenilmez**. Ödeme API'si her ürün için `variantId` üzerinden `ProductVariant` tablosunu sorgular, gerçek fiyatları veritabanından toplar, **750 ₺ ücretsiz kargo barajını** (`750 ₺` altı `65 ₺`) uygular, stoğu düşer ve siparişi tek bir `prisma.$transaction` içinde oluşturur.
3. **Sabah Hal Alış Listesi Toplayıcısı (`src/components/admin/AdminDashboardClient.tsx`)**
   - Admin Paneli, durumu `HAZIRLANIYOR` olan tüm aktif siparişlerin kalemlerini (`OrderItem`) otomatik gruplayarak **Sabah Hal / Bahçe Alış Listesi** oluşturur; operasyon sorumlusuna Pazartesi/Çarşamba sabahı halden hangi üründen kaç kasa alacağını gösterir.
4. **Prisma 7 + Next.js 16 Teknik Kısıtları**
   - **Driver Adapter Zorunluluğu:** Prisma 7, adaptör verilmeden başlatıldığında `PrismaClientConstructorValidationError` hatası fırlatır. Her zaman `PrismaMariaDb` ile yapılandırılmış `@/lib/prisma` örneğini kullanın.
   - **Client Çıktı Yolu:** Prisma istemcisi `src/generated/prisma` dizinine üretilir. Tipleri ve istemciyi her zaman `@/generated/prisma` üzerinden içe aktarın.
   - **Next.js 16 Yönlendirme:** Eski `middleware.ts` yerine `src/proxy.ts` (`export function proxy`) kullanılır. `next.config.ts` içinde `cacheComponents: false` ve `serverExternalPackages: ["mariadb", "@prisma/adapter-mariadb"]` ayarlarını koruyun.

---

## 4. Veritabanı Şeması Özeti

- **`User`**: `id`, `name`, `email` (unique), `password` (bcrypt hash), `role` (`"CUSTOMER"` | `"ADMIN"`), `orders[]`
- **`Product`**: `id`, `slug` (unique), `category` (`"narenciye"` | `"tropikal"` | `"karisik"`), `name`, `origin`, `harvestNote`, `description`, `brix`, `storageTip`, `image`, `inStock`, `variants[]`
- **`ProductVariant`**: `id`, `label` (Örn: `"5 kg Ahşap Sandık"`), `price` (Float, ₺), `stock` (Int), `productId`
- **`Order`**: `id`, `orderNumber` (`HST-XXXXXX`), `customerName`, `customerEmail`, `customerPhone`, `city`, `district`, `address`, `harvestDate`, `totalAmount`, `status` (`"HAZIRLANIYOR"` | `"YOLA_CIKTI"` | `"TESLIM_EDILDI"` | `"IPTAL"`), `items[]`
- **`OrderItem`**: `id`, `productName`, `weightLabel`, `price`, `quantity`, `orderId`

---

## 5. Kurulum ve Canlıya Alma

### Ortam Değişkenleri (`.env`)

```env
DATABASE_URL="mysql://KULLANICI:SIFRE@SUNUCU:3306/VERITABANI_ADI"
NODE_ENV="development"
```

### Kurulum ve Veritabanı Başlatma

```bash
# 1. Bağımlılıkları yükle
npm install

# 2. Prisma 7 istemcisini src/generated/prisma altına üret
npx prisma generate

# 3. Veritabanı tablolarını MySQL/MariaDB'ye gönder
npx prisma db push

# 4. Varsayılan admin hesabını ve ürünleri ekle
npx prisma db seed

# 5. Geliştirme sunucusunu başlat
npm run dev
```

### Varsayılan Admin Giriş Bilgileri

- **Giriş Adresi:** `/giris`
- **E-posta:** `admin@hasat.com.tr`
- **Şifre:** `Hasat2026!` _(Canlı ortamda mutlaka değiştirin)_

### Production Build (Windows Plesk / Node.js)

```bash
npm run build
npm run start
```

Sunucu üzerinde `src/generated/prisma` klasörünün üretildiğinden (veya `.next` ile birlikte yüklendiğinden) ve `next.config.ts` içindeki `serverExternalPackages` tanımının aktif olduğundan emin olun.
