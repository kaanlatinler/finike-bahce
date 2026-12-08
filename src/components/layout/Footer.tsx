import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#14281D] text-[#FAF8F5] border-t border-[#FAF8F5]/10">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5 space-y-4">
          <span className="font-serif text-3xl font-semibold">
            HASAT<span className="text-[#E85D04]">.</span>
          </span>
          <p className="text-sm text-[#FAF8F5]/70 max-w-sm leading-relaxed">
            Finike ve Akdeniz kıyılarındaki seçkin üreticilerden, aracısız ve
            mumsuz olarak doğrudan sofranıza uzanan taze meyve kolektifi.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3 text-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-[#E85D04]">
            Koleksiyon
          </p>
          <ul className="space-y-2 text-[#FAF8F5]/75">
            <li>
              <Link href="/urunler">Tüm Hasatlar</Link>
            </li>
            <li>
              <Link href="/urunler?kategori=narenciye">Finike Narenciye</Link>
            </li>
            <li>
              <Link href="/urunler?kategori=tropikal">Tropikal Seçki</Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3 text-sm">
          <p className="text-xs uppercase tracking-[0.2em] text-[#E85D04]">
            Müşteri & Hesap
          </p>
          <ul className="space-y-2 text-[#FAF8F5]/75">
            <li>
              <Link href="/hesabim">Sipariş Takibi</Link>
            </li>
            <li>
              <Link href="/kayit">Hasat Kulübü Üyeliği</Link>
            </li>
            <li>
              <Link href="/admin">Yönetim Paneli</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#FAF8F5]/10 py-6 px-6 text-center text-xs text-[#FAF8F5]/45">
        © 2026 HASAT Tarım & Gıda A.Ş. — Tüm Hakları Saklıdır.
      </div>
    </footer>
  );
}
