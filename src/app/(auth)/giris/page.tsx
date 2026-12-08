// src/app/(auth)/giris/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Giriş başarısız.");

      toast.success("Tekrar hoş geldiniz!");
      router.push(data.role === "ADMIN" ? "/admin" : "/hesabim");
    } catch (err: unknown) {
      toast.error(
        err instanceof Error ? err.message : "E-posta veya şifre hatalı.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md bg-white border border-[#14281D]/15 p-8 lg:p-10 space-y-8">
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-[0.2em] text-[#E85D04] font-semibold">
            Hasat Hesabı
          </span>
          <h1 className="font-serif text-3xl">Giriş Yap</h1>
          <p className="text-xs text-[#14281D]/65">
            Siparişlerinizi ve kargo durumunuzu görüntülemek için giriş yapın.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-2">
            <Label>E-posta Adresi</Label>
            <Input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-none border-[#14281D]/25 h-11"
            />
          </div>
          <div className="space-y-2">
            <Label>Şifre</Label>
            <Input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="rounded-none border-[#14281D]/25 h-11"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-none bg-[#14281D] hover:bg-[#E85D04] text-white uppercase tracking-widest text-xs font-semibold"
          >
            {loading ? "Giriş Yapılıyor..." : "Oturum Aç"}
          </Button>
        </form>

        <p className="text-xs text-center text-[#14281D]/70">
          Henüz hesabınız yok mu?{" "}
          <Link
            href="/kayit"
            className="underline font-semibold text-[#E85D04]"
          >
            Üye Olun
          </Link>
        </p>
      </div>
    </div>
  );
}
