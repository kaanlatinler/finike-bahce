"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useCart } from "@/store/use-cart";
import { Plus, Sparkles } from "lucide-react";
import { toast } from "sonner";

export interface ProductVariant {
  id: string;
  label: string; // "1 kg", "3 kg Kasa", "5 kg Sandık"
  price: number;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  origin: string; // Örn: "Finike / Turunçova"
  harvestNote: string; // Örn: "Sabah 06:00 Hasadı"
  image: string;
  variants: ProductVariant[];
}

export function ProductCard({ product }: { product: ProductItem }) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0],
  );
  const { addItem } = useCart();

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.image,
      weightLabel: selectedVariant.label,
      price: selectedVariant.price,
      quantity: 1,
    });
    toast.success(`${product.name} (${selectedVariant.label}) sepete eklendi.`);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col border border-[#14281D]/15 bg-white"
    >
      <Link
        href={`/urunler/${product.slug}`}
        className="relative aspect-[4/5] overflow-hidden bg-[#F2EFE9]"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 bg-[#FAF8F5]/95 backdrop-blur-sm px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] font-semibold flex items-center gap-1.5 border border-[#14281D]/10">
          <Sparkles className="w-3 h-3 text-[#E85D04]" />
          {product.harvestNote}
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
        <div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#14281D]/55">
            {product.origin}
          </span>
          <Link href={`/urunler/${product.slug}`}>
            <h3 className="font-serif text-xl mt-1 group-hover:text-[#E85D04] transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Gramaj / Kasa Seçici */}
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {product.variants.map((variant) => {
              const active = variant.id === selectedVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  onClick={() => setSelectedVariant(variant)}
                  className={`px-2.5 py-1 text-xs border transition-colors ${
                    active
                      ? "bg-[#14281D] text-[#FAF8F5] border-[#14281D]"
                      : "bg-transparent text-[#14281D]/80 border-[#14281D]/20 hover:border-[#14281D]"
                  }`}
                >
                  {variant.label}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-[#14281D]/10 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-[#14281D]/50 block">
                Birim Fiyat
              </span>
              <span className="font-serif text-xl font-semibold">
                {selectedVariant.price.toLocaleString("tr-TR")} ₺
              </span>
            </div>

            <button
              onClick={handleAdd}
              className="h-10 px-4 bg-[#E85D04] hover:bg-[#14281D] text-white text-xs uppercase tracking-wider font-medium flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-4 h-4" /> Ekle
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
