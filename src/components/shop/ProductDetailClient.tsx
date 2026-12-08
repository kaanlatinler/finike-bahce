"use client";

import { useState } from "react";
import { useCart } from "@/store/use-cart";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Check, Sparkles, Thermometer, Plus, Minus } from "lucide-react";

interface Variant {
  id: string;
  label: string;
  price: number;
  stock: number;
}

interface ProductWithVariants {
  id: string;
  slug: string;
  name: string;
  origin: string;
  harvestNote: string;
  description: string;
  brix: string;
  storageTip: string;
  image: string;
  variants: Variant[];
}

export function ProductDetailClient({
  product,
}: {
  product: ProductWithVariants;
}) {
  const [selectedVariant, setSelectedVariant] = useState<Variant>(
    product.variants[0],
  );
  const [quantity, setQuantity] = useState(1);
  const { addItem } = useCart();

  const handleAdd = () => {
    if (!selectedVariant || selectedVariant.stock < quantity) {
      toast.error("Seçilen kasa için yeterli stok bulunmuyor.");
      return;
    }

    addItem({
      productId: product.id,
      name: product.name,
      slug: product.slug,
      image: product.image,
      weightLabel: selectedVariant.label,
      price: selectedVariant.price,
      quantity,
    });
    toast.success(
      `${quantity} × ${product.name} (${selectedVariant.label}) sepete eklendi.`,
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      <div className="lg:col-span-6 aspect-[4/5] bg-white border border-[#14281D]/15 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="lg:col-span-6 space-y-8">
        <div className="space-y-3 border-b border-[#14281D]/15 pb-6">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E85D04] font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> {product.origin}
          </div>
          <h1 className="font-serif text-4xl lg:text-5xl leading-tight">
            {product.name}
          </h1>
          <p className="font-serif text-3xl font-semibold pt-2">
            {(selectedVariant.price * quantity).toLocaleString("tr-TR")} ₺
          </p>
        </div>

        <p className="text-sm sm:text-base text-[#14281D]/80 leading-relaxed">
          {product.description}
        </p>

        <div className="space-y-3">
          <span className="text-xs uppercase tracking-widest font-semibold block">
            Kasa / Sandık Boyutu Seçin
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {product.variants.map((variant) => {
              const active = variant.id === selectedVariant.id;
              return (
                <button
                  key={variant.id}
                  type="button"
                  disabled={variant.stock <= 0}
                  onClick={() => {
                    setSelectedVariant(variant);
                    setQuantity(1);
                  }}
                  className={`p-4 border text-left transition-colors flex justify-between items-center ${
                    active
                      ? "border-[#14281D] bg-[#14281D] text-[#FAF8F5]"
                      : "border-[#14281D]/20 bg-white hover:border-[#14281D]"
                  } ${variant.stock <= 0 ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <div>
                    <span className="text-sm font-medium block">
                      {variant.label}
                    </span>
                    <span className="text-[11px] opacity-70">
                      {variant.stock > 0
                        ? `Stok: ${variant.stock} kasa`
                        : "Tükendi"}
                    </span>
                  </div>
                  <span className="font-serif text-base">
                    {variant.price.toLocaleString("tr-TR")} ₺
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <div className="flex items-center border border-[#14281D]/25 bg-white h-14">
            <button
              type="button"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="px-4 h-full hover:bg-[#14281D]/5"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="px-5 font-medium">{quantity}</span>
            <button
              type="button"
              onClick={() =>
                setQuantity(Math.min(selectedVariant.stock, quantity + 1))
              }
              className="px-4 h-full hover:bg-[#14281D]/5"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <Button
            onClick={handleAdd}
            disabled={selectedVariant.stock <= 0}
            className="flex-1 h-14 rounded-none bg-[#E85D04] hover:bg-[#14281D] text-white uppercase tracking-widest text-xs font-semibold"
          >
            Sepete Ekle —{" "}
            {(selectedVariant.price * quantity).toLocaleString("tr-TR")} ₺
          </Button>
        </div>

        <div className="bg-white border border-[#14281D]/15 p-6 space-y-4 text-xs">
          <div className="flex items-center gap-3">
            <Check className="w-4 h-4 text-[#E85D04] shrink-0" />
            <span>
              <strong>Kalite Değeri:</strong> {product.brix}
            </span>
          </div>
          <div className="flex items-start gap-3">
            <Thermometer className="w-4 h-4 text-[#E85D04] shrink-0 mt-0.5" />
            <span>
              <strong>Saklama Önerisi:</strong> {product.storageTip}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
