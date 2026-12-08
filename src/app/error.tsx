// src/app/error.tsx
"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Uygulama Hatası:", error);
  }, [error]);

  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center px-6 text-center space-y-6">
      <span className="text-xs uppercase tracking-[0.25em] text-[#E85D04] font-semibold">
        Sistem Bildirimi
      </span>
      <h2 className="font-serif text-3xl md:text-4xl max-w-md">
        Beklenmedik bir bağlantı kesintisi yaşandı.
      </h2>
      <p className="text-sm text-[#14281D]/70 max-w-md">
        Sepetiniz güvende. İşlemi yeniden denemek için aşağıdaki butonu
        kullanabilirsiniz.
      </p>
      <Button
        onClick={() => reset()}
        className="rounded-none bg-[#14281D] text-[#FAF8F5] h-12 px-8"
      >
        Sayfayı Yeniden Yükle
      </Button>
    </div>
  );
}
