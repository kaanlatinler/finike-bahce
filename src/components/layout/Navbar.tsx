"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/store/use-cart";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const { openCart, totalItems } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const count = mounted ? totalItems() : 0;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? "bg-[#FAF8F5]/90 backdrop-blur-md border-[#14281D]/15 py-3.5"
          : "bg-[#FAF8F5] border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Sol Menü */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.2em] font-medium">
          <Link
            href="/urunler"
            className="hover:text-[#E85D04] transition-colors"
          >
            Mevsim Seçkisi
          </Link>
          <Link
            href="/urunler?kategori=narenciye"
            className="hover:text-[#E85D04] transition-colors"
          >
            Finike Narenciye
          </Link>
          <Link
            href="/urunler?kategori=tropikal"
            className="hover:text-[#E85D04] transition-colors"
          >
            Tropikal Bahçe
          </Link>
        </nav>

        {/* Orta Marka Logosu */}
        <Link
          href="/"
          className="font-serif text-3xl tracking-tight font-semibold"
        >
          HASAT<span className="text-[#E85D04]">.</span>
        </Link>

        {/* Sağ Aksiyonlar */}
        <div className="flex items-center gap-6">
          <Link
            href="/hesabim"
            className="hidden sm:flex items-center gap-2 text-xs uppercase tracking-[0.18em] hover:text-[#E85D04] transition-colors"
          >
            <User className="w-4 h-4" />
            <span>Hesabım</span>
          </Link>

          <button
            onClick={openCart}
            className="relative flex items-center gap-2.5 bg-[#14281D] text-[#FAF8F5] px-4 py-2.5 text-xs uppercase tracking-[0.18em] hover:bg-[#E85D04] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Sepet</span>
            {count > 0 && (
              <span className="ml-1 bg-[#FAF8F5] text-[#14281D] px-1.5 py-0.5 text-[10px] font-bold">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden p-1 text-[#14281D]"
            aria-label="Menü"
          >
            {mobileMenu ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobil Açılır Menü */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-[#FAF8F5] border-b border-[#14281D]/15 px-6"
          >
            <div className="py-6 flex flex-col gap-4 text-sm uppercase tracking-widest">
              <Link href="/urunler" onClick={() => setMobileMenu(false)}>
                Tüm Hasat Kataloğu
              </Link>
              <Link href="/hesabim" onClick={() => setMobileMenu(false)}>
                Hesabım & Siparişler
              </Link>
              <Link href="/giris" onClick={() => setMobileMenu(false)}>
                Giriş Yap / Kayıt Ol
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
