// src/app/not-found.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-6 text-center space-y-6">
      <span className="font-serif text-8xl md:text-9xl text-[#14281D]/15 select-none">
        404
      </span>
      <h1 className="font-serif text-3xl md:text-5xl max-w-lg leading-tight">
        Aradığınız ürünün henüz hasat mevsimi gelmemiş.
      </h1>
      <p className="text-sm text-[#14281D]/70 max-w-md">
        Ulaşmaya çalıştığınız sayfa kaldırılmış, adı değişmiş veya bu sezonun
        koleksiyonunda yer almıyor olabilir.
      </p>
      <div className="flex gap-4 pt-2">
        <Button className="rounded-none bg-[#14281D] text-[#FAF8F5] h-12 px-8">
          <Link href="/">Ana Sayfaya Dön</Link>
        </Button>
        <Button
          variant="outline"
          className="rounded-none border-[#14281D] h-12 px-8"
        >
          <Link href="/urunler">Tüm Hasadı Gör</Link>
        </Button>
      </div>
    </div>
  );
}
