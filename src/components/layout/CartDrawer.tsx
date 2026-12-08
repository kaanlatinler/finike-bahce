"use client";

import { useCart } from "@/store/use-cart";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2, ArrowRight, Snowflake } from "lucide-react";
import Link from "next/link";

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, totalPrice } =
    useCart();
  const subtotal = totalPrice();
  const freeShippingThreshold = 750;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);
  const progress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent className="w-full sm:max-w-md bg-[#FAF8F5] border-l border-[#14281D]/15 flex flex-col p-0">
        <SheetHeader className="p-6 border-b border-[#14281D]/15">
          <SheetTitle className="font-serif text-2xl font-normal text-left">
            Hasat Sepeti
          </SheetTitle>
          {/* Ücretsiz Soğuk Zincir Kargo İlerleme Çubuğu */}
          <div className="pt-3 space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#14281D]/80">
              <Snowflake className="w-3.5 h-3.5 text-[#E85D04]" />
              {remaining > 0 ? (
                <span>
                  Ücretsiz soğuk zincir teslimat için{" "}
                  <strong className="text-[#14281D]">
                    {remaining.toLocaleString("tr-TR")} ₺
                  </strong>{" "}
                  daha ekleyin.
                </span>
              ) : (
                <span className="text-[#14281D] font-medium">
                  Tebrikler! Ücretsiz VIP Soğuk Zincir kargo kazandınız.
                </span>
              )}
            </div>
            <div className="w-full h-1 bg-[#14281D]/10 overflow-hidden">
              <div
                className="h-full bg-[#E85D04] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </SheetHeader>

        {/* Sepet Öğeleri */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
              <p className="font-serif text-xl text-[#14281D]/70">
                Sepetiniz şu an boş.
              </p>
              <Button
                onClick={closeCart}

                className="rounded-none bg-[#14281D] text-[#FAF8F5] px-6"
              >
                <Link href="/urunler">Bahçeyi Keşfet</Link>
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 pb-6 border-b border-[#14281D]/10 items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 object-cover bg-white border border-[#14281D]/10"
                />
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-start">
                    <h4 className="font-serif text-base leading-snug">
                      {item.name}
                    </h4>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-[#14281D]/40 hover:text-red-600 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-[#14281D]/60">
                    {item.weightLabel}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center border border-[#14281D]/20 bg-white">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="p-1.5 hover:bg-[#14281D]/5"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="p-1.5 hover:bg-[#14281D]/5"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-medium text-sm">
                      {(item.price * item.quantity).toLocaleString("tr-TR")} ₺
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Alt Ödeme Butonu */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#14281D]/15 bg-white space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-xs uppercase tracking-widest text-[#14281D]/60">
                Ara Toplam
              </span>
              <span className="font-serif text-2xl font-semibold">
                {subtotal.toLocaleString("tr-TR")} ₺
              </span>
            </div>
            <Button
              onClick={closeCart}
              className="w-full h-13 rounded-none bg-[#E85D04] hover:bg-[#cf5102] text-white tracking-wider uppercase text-xs font-semibold"
            >
              <Link
                href="/odeme"
                className="flex items-center justify-center gap-2"
              >
                Ödeme Adımına Geç <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
