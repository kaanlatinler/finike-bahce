// src/app/(shop)/hesabim/page.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Package, Search } from "lucide-react";

export default function AccountOrdersPage() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 space-y-10">
      <div className="border-b border-[#14281D]/15 pb-6">
        <span className="text-xs uppercase tracking-[0.22em] text-[#E85D04] font-semibold">
          Müşteri Paneli
        </span>
        <h1 className="font-serif text-4xl mt-1">
          Siparişlerim & Kargo Takibi
        </h1>
      </div>

      {/* Sipariş Sorgulama Kutusu */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSearched(true);
        }}
        className="bg-white border border-[#14281D]/15 p-6 flex flex-col sm:flex-row gap-3"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-[#14281D]/40" />
          <Input
            required
            placeholder="Sipariş No (Örn: HST-492810) veya E-posta adresiniz..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 rounded-none border-[#14281D]/25 h-11"
          />
        </div>
        <Button
          type="submit"
          className="h-11 px-8 rounded-none bg-[#14281D] hover:bg-[#E85D04] text-white uppercase tracking-widest text-xs"
        >
          Siparişi Sorgula
        </Button>
      </form>

      {searched && (
        <div className="bg-white border border-[#14281D]/15 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#14281D]/10 pb-4">
            <div className="flex items-center gap-3">
              <Package className="w-5 h-5 text-[#E85D04]" />
              <div>
                <p className="font-mono font-semibold text-sm">
                  {query.toUpperCase()}
                </p>
                <p className="text-xs text-[#14281D]/60">
                  Hasat ve paketleme sırasına alındı
                </p>
              </div>
            </div>
            <Badge className="rounded-none bg-[#14281D] text-[#FAF8F5]">
              HAZIRLANIYOR
            </Badge>
          </div>
          <p className="text-xs text-[#14281D]/75 leading-relaxed">
            Siparişiniz seçtiğiniz hasat sabahında bahçe/hal seçimi yapılarak
            darbe emici viyollü kasaya yerleştirilecek ve kargo takip numaranız
            SMS ile paylaşılacaktır.
          </p>
        </div>
      )}
    </div>
  );
}
