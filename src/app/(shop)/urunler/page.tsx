// src/app/(shop)/urunler/page.tsx
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/shop/ProductCard";



export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const { kategori } = await searchParams;

  const products = await prisma.product.findMany({
    where: {
      inStock: true,
      ...(kategori && kategori !== "hepsi" ? { category: kategori } : {}),
    },
    include: { variants: true },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-14 lg:py-20 space-y-12">
      <div className="border-b border-[#14281D]/15 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs uppercase tracking-[0.22em] text-[#E85D04] font-semibold">
            Canlı Hasat Kataloğu
          </span>
          <h1 className="font-serif text-4xl lg:text-5xl mt-2">
            Dalından Seçki
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "hepsi", label: "Tüm Hasatlar" },
            { id: "karisik", label: "Karışık Kasalar" },
            { id: "narenciye", label: "Finike Narenciye" },
            { id: "tropikal", label: "Tropikal Bahçe" },
          ].map((cat) => {
            const active = (kategori || "hepsi") === cat.id;
            return (
              <a
                key={cat.id}
                href={
                  cat.id === "hepsi"
                    ? "/urunler"
                    : `/urunler?kategori=${cat.id}`
                }
                className={`px-4 py-2 text-xs uppercase tracking-widest border transition-colors ${
                  active
                    ? "bg-[#14281D] text-[#FAF8F5] border-[#14281D]"
                    : "bg-white text-[#14281D] border-[#14281D]/20 hover:border-[#14281D]"
                }`}
              >
                {cat.label}
              </a>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
