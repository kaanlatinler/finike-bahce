"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function HomeHero() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-10 pb-20 lg:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="inline-flex items-center gap-3 border border-[#14281D]/20 px-4 py-1.5 text-xs uppercase tracking-[0.22em]">
            <span className="w-2 h-2 rounded-full bg-[#E85D04] animate-pulse" />
            Kış 2026 Hasat Takvimi Yayında
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-[74px] leading-[1.03] tracking-tight">
            Soğuk hava deposunda değil,{" "}
            <span className="italic font-normal text-[#E85D04]">dün sabah</span>{" "}
            dalındaydı.
          </h1>

          <p className="text-base sm:text-lg text-[#14281D]/75 max-w-xl leading-relaxed">
            Finike’nin narenciye bahçelerinden ve Akdeniz’in butik
            üreticilerinden sipariş üzerine hasat edilen, mumsuz ve ilaç
            kalıntısız seçkin meyveler.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href="/urunler"
              className="h-14 px-8 bg-[#14281D] hover:bg-[#E85D04] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-semibold inline-flex items-center gap-3 transition-colors"
            >
              Haftanın Hasadını İncele <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/kurumsal"
              className="h-14 px-8 border border-[#14281D]/30 hover:border-[#14281D] text-xs uppercase tracking-[0.2em] font-semibold inline-flex items-center transition-colors"
            >
              B2B / Kafe Tedariki
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative"
        >
          <div className="aspect-[4/5] overflow-hidden border border-[#14281D]/20 bg-[#E9E4DC]">
            <img
              src="https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&w=1000&q=85"
              alt="Taze kesilmiş Finike portakalları"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-[#14281D] text-[#FAF8F5] p-6 max-w-xs -mt-14 ml-auto mr-4 relative z-10 border border-[#FAF8F5]/15">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#E85D04]">
              Hasat Notu #042
            </p>
            <p className="font-serif text-lg mt-1">
              Pazartesi ve Çarşamba sabah 06:30’da seçilen kasalar, aynı gün
              15:30’da kargoya teslim edilir.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
