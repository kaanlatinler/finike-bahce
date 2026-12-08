import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { HomeHero } from "@/components/shop/HomeHero";
import { ProductCard } from "@/components/shop/ProductCard";
import { PackageCheck, Sprout, Award } from "lucide-react";



export default async function HomePage() {
  const featuredProducts = await prisma.product.findMany({
    where: { inStock: true },
    include: { variants: true },
    take: 4,
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="overflow-x-hidden">
      <HomeHero />

      {/* GÜVEN & STANDART ŞERİDİ */}
      <section className="border-y border-[#14281D]/15 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-[#14281D]/15">
          <div className="flex items-start gap-4 pt-4 md:pt-0">
            <Sprout className="w-6 h-6 text-[#E85D04] shrink-0 mt-1" />
            <div>
              <h3 className="font-serif text-lg">Sipariş Üzerine Kesim</h3>
              <p className="text-xs text-[#14281D]/70 mt-1 leading-relaxed">
                Depoda bekletmiyoruz. Siz sipariş verdiğinizde sabah hal ve
                bahçeden seçilip sandıklanır.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 pt-6 md:pt-0 md:pl-8">
            <PackageCheck className="w-6 h-6 text-[#E85D04] shrink-0 mt-1" />
            <div>
              <h3 className="font-serif text-lg">Darbe Emici Viyollü Kasa</h3>
              <p className="text-xs text-[#14281D]/70 mt-1 leading-relaxed">
                Hafta sonu depoda beklememesi için yalnızca Pazartesi ve
                Çarşamba günleri kargo çıkışı yapılır.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 pt-6 md:pt-0 md:pl-8">
            <Award className="w-6 h-6 text-[#E85D04] shrink-0 mt-1" />
            <div>
              <h3 className="font-serif text-lg">Mumsuz & Kalıntısız</h3>
              <p className="text-xs text-[#14281D]/70 mt-1 leading-relaxed">
                Parlatıcı kimyasal kaplama uygulanmaz; kabuğunu güvenle
                rendeleyebilirsiniz.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HAFTANIN TAZE SEÇKİSİ (MYSQL CANLI VERİ) */}
      <section className="max-w-7xl mx-auto px-6 py-20 lg:py-28 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#14281D]/15 pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#E85D04] font-semibold">
              Doğrudan Üreticiden
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl mt-2">
              Haftanın Taze Seçkisi
            </h2>
          </div>
          <Link
            href="/urunler"
            className="text-xs uppercase tracking-[0.2em] font-semibold underline underline-offset-8 hover:text-[#E85D04] transition-colors"
          >
            Tüm Kataloğu Görüntüle
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
