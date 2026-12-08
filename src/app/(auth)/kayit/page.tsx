// src/app/(auth)/kayit/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Kayıt başarısız.");

      toast.success("Hesabınız oluşturuldu! Giriş yapabilirsiniz.");
      router.push("/giris");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Bir hata oluştu.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] grid grid-cols-1 lg:grid-cols-2">
      {/* Sol Görsel / Manifesto Alanı */}
      <div className="hidden lg:flex flex-col justify-between bg-[#14281D] text-[#FAF8F5] p-16">
        <span className="text-xs uppercase tracking-[0.25em] text-[#E85D04]">
          Hasat Kulübü Üyeliği
        </span>
        <div className="space-y-6 max-w-md">
          <h2 className="font-serif text-5xl leading-tight">
            Mevsimin ilk hasadından ilk sizin haberiniz olsun.
          </h2>
          <p className="text-[#FAF8F5]/70 text-sm leading-relaxed">
            Sınırlı sayıda toplanan Finike Washington portakalı, Alanya avokadosu ve özel bahçe mahsulleri önce kayıtlı üyelerimize ayrılır.
          </p>
        </div>
        <p className="text-xs text-[#FAF8F5]/40">
          © 2026 HASAT — Akdeniz Tarım & Seçki Kolektifi
        </p>
      </div>

      {/* Sağ Kayıt Formu */}
      <div className="flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2">
            <h1 className="font-serif text-3xl">Hesap Oluştur</h1>
            <p className="text-sm text-[#14281D]/65">
              Siparişlerinizi takip etmek ve adres defterinizi yönetmek için katılın.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">
            <div className="space-y-2">
              <Label>Ad Soyad</Label>
              <Input
                required
                placeholder="Adınız ve Soyadınız"
                className="rounded-none border-[#14281D]/25 bg-white h-11"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>E-posta Adresi</Label>
              <Input
                required
                type="email"
                placeholder="ornek@alanadi.com"
                className="rounded-none border-[#14281D]/25 bg-white h-11"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Şifre</Label>
              <Input
                required
                type="password"
                minLength={6}
                placeholder="En az 6 karakter"
                className="rounded-none border-[#14281D]/25 bg-white h-11"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-none bg-[#14281D] hover:bg-[#1e3b2b] text-[#FAF8F5]"
            >
              {loading ? "Kaydediliyor..." : "Üyeliği Tamamla"}
            </Button>
          </form>

          <p className="text-sm text-center text-[#14281D]/70">
            Zaten hesabınız var mı?{" "}
            <Link href="/giris" className="underline font-medium text-[#E85D04]">
              Giriş Yapın
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}