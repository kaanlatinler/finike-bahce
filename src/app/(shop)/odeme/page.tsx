// src/app/(shop)/odeme/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/store/use-cart";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { ShieldCheck, Snowflake, Lock, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<"cold" | "standard">(
    "cold",
  );

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "Antalya",
    district: "",
    address: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const subtotal = totalPrice();
  const shippingCost =
    subtotal >= 750 ? 0 : shippingMethod === "cold" ? 89 : 49;
  const grandTotal = subtotal + shippingCost;

  const formatCardNumber = (val: string) =>
    val
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(\d{4})(?=\d)/g, "$1 ");

  const formatExpiry = (val: string) =>
    val
      .replace(/\D/g, "")
      .slice(0, 4)
      .replace(/(\d{2})(?=\d)/, "$1/");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      toast.error("Sepetiniz boş.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items,
          customer: form,
          shippingMethod,
          grandTotal,
        }),
      });

      if (!res.ok) throw new Error("Ödeme işlemi sırasında bir hata oluştu.");

      clearCart();
      toast.success("Siparişiniz alındı! Hasat hazırlığı başladı.");
      router.push("/hesabim?siparis=basarili");
    } catch {
      toast.error("Ödeme doğrulanamadı. Kart bilgilerinizi kontrol edin.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto py-32 px-6 text-center space-y-6">
        <h1 className="font-serif text-4xl">Sepetinizde henüz ürün yok.</h1>
        <p className="text-[#14281D]/70">
          Mevsimin en taze hasatlarını inceleyerek sepetinizi
          oluşturabilirsiniz.
        </p>
        <Button className="bg-[#14281D] text-[#FAF8F5] rounded-none px-8 h-12">
          <Link href="/urunler">Hasat Kataloğuna Dön</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
      <Link
        href="/urunler"
        className="inline-flex items-center gap-2 text-sm text-[#14281D]/70 hover:text-[#14281D] mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Alışverişe Devam Et
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* SOL KOLON: Teslimat ve Ödeme Formu */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-10">
          <section className="space-y-6">
            <div className="border-b border-[#14281D]/15 pb-3">
              <span className="text-xs uppercase tracking-widest text-[#E85D04] font-semibold">
                Adım 01
              </span>
              <h2 className="font-serif text-2xl mt-1">Teslimat Bilgileri</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Ad Soyad</Label>
                <Input
                  required
                  placeholder="Örn: Kaan Latinler"
                  className="rounded-none border-[#14281D]/25 bg-white h-11"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Telefon</Label>
                <Input
                  required
                  type="tel"
                  placeholder="05XX XXX XX XX"
                  className="rounded-none border-[#14281D]/25 bg-white h-11"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>E-posta (Fatura & Takip)</Label>
                <Input
                  required
                  type="email"
                  placeholder="ornek@alanadi.com"
                  className="rounded-none border-[#14281D]/25 bg-white h-11"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>İl</Label>
                <Input
                  required
                  className="rounded-none border-[#14281D]/25 bg-white h-11"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>İlçe</Label>
                <Input
                  required
                  placeholder="Örn: Finike"
                  className="rounded-none border-[#14281D]/25 bg-white h-11"
                  value={form.district}
                  onChange={(e) =>
                    setForm({ ...form, district: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Açık Adres</Label>
                <Input
                  required
                  placeholder="Mahalle, sokak, bina no, daire..."
                  className="rounded-none border-[#14281D]/25 bg-white h-11"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                />
              </div>
            </div>
          </section>

          {/* Gönderim Yöntemi */}
          <section className="space-y-4">
            <div className="border-b border-[#14281D]/15 pb-3">
              <span className="text-xs uppercase tracking-widest text-[#E85D04] font-semibold">
                Adım 02
              </span>
              <h2 className="font-serif text-2xl mt-1">Lojistik Seçimi</h2>
            </div>

            <RadioGroup
              value={shippingMethod}
              onValueChange={(v: "cold" | "standard") => setShippingMethod(v)}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <label className="flex items-start gap-3 p-4 border border-[#14281D]/20 bg-white cursor-pointer has-[:checked]:border-[#14281D] has-[:checked]:bg-[#14281D]/[0.03]">
                <RadioGroupItem value="cold" className="mt-1" />
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-medium text-sm">
                    <Snowflake className="w-4 h-4 text-[#E85D04]" />
                    Soğuk Zincir VIP Teslimat
                  </div>
                  <p className="text-xs text-[#14281D]/70">
                    +4°C ısı kontrollü araçlarla 24 saatte kapıda.
                  </p>
                </div>
              </label>

              <label className="flex items-start gap-3 p-4 border border-[#14281D]/20 bg-white cursor-pointer has-[:checked]:border-[#14281D] has-[:checked]:bg-[#14281D]/[0.03]">
                <RadioGroupItem value="standard" className="mt-1" />
                <div className="space-y-1">
                  <div className="font-medium text-sm">
                    Özel Hava Kanallı Kasa
                  </div>
                  <p className="text-xs text-[#14281D]/70">
                    Darbe emici viyol paketleme ile 1-2 iş günü.
                  </p>
                </div>
              </label>
            </RadioGroup>
          </section>

          {/* Kart Bilgileri */}
          <section className="space-y-6">
            <div className="border-b border-[#14281D]/15 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#E85D04] font-semibold">
                  Adım 03
                </span>
                <h2 className="font-serif text-2xl mt-1">
                  Kart ile Güvenli Ödeme
                </h2>
              </div>
              <Lock className="w-5 h-5 text-[#14281D]/50" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 md:col-span-2">
                <Label>Kart Üzerindeki İsim</Label>
                <Input
                  required
                  placeholder="AD SOYAD"
                  className="rounded-none border-[#14281D]/25 bg-white h-11 uppercase"
                  value={form.cardName}
                  onChange={(e) =>
                    setForm({ ...form, cardName: e.target.value })
                  }
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Kart Numarası</Label>
                <Input
                  required
                  placeholder="0000 0000 0000 0000"
                  className="rounded-none border-[#14281D]/25 bg-white h-11 font-mono"
                  value={form.cardNumber}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      cardNumber: formatCardNumber(e.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Son Kullanma (AA/YY)</Label>
                <Input
                  required
                  placeholder="09/29"
                  className="rounded-none border-[#14281D]/25 bg-white h-11 font-mono"
                  value={form.expiry}
                  onChange={(e) =>
                    setForm({ ...form, expiry: formatExpiry(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>CVC / CVV</Label>
                <Input
                  required
                  maxLength={3}
                  placeholder="000"
                  className="rounded-none border-[#14281D]/25 bg-white h-11 font-mono"
                  value={form.cvc}
                  onChange={(e) =>
                    setForm({ ...form, cvc: e.target.value.replace(/\D/g, "") })
                  }
                />
              </div>
            </div>
          </section>

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-14 rounded-none bg-[#E85D04] hover:bg-[#d15203] text-white text-base font-medium tracking-wide transition-colors"
          >
            {loading
              ? "Ödeme Onaylanıyor..."
              : `${grandTotal.toLocaleString("tr-TR")} ₺ — Siparişi Tamamla`}
          </Button>
        </form>

        {/* SAĞ KOLON: Yapışkan (Sticky) Sipariş Özeti */}
        <aside className="lg:col-span-5 lg:sticky lg:top-28 bg-white border border-[#14281D]/15 p-8 space-y-6">
          <h3 className="font-serif text-xl">Hasat Sepetiniz</h3>
          <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center text-sm"
              >
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-xs text-[#14281D]/60">
                    {item.weightLabel} × {item.quantity}
                  </p>
                </div>
                <span className="font-medium">
                  {(item.price * item.quantity).toLocaleString("tr-TR")} ₺
                </span>
              </div>
            ))}
          </div>

          <Separator className="bg-[#14281D]/10" />

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#14281D]/70">
              <span>Ara Toplam</span>
              <span>{subtotal.toLocaleString("tr-TR")} ₺</span>
            </div>
            <div className="flex justify-between text-[#14281D]/70">
              <span>Lojistik & Paketleme</span>
              <span>
                {shippingCost === 0 ? "Ücretsiz" : `${shippingCost} ₺`}
              </span>
            </div>
          </div>

          <Separator className="bg-[#14281D]/10" />

          <div className="flex justify-between items-baseline">
            <span className="font-medium">Genel Toplam</span>
            <span className="font-serif text-2xl font-semibold">
              {grandTotal.toLocaleString("tr-TR")} ₺
            </span>
          </div>

          <div className="bg-[#FAF8F5] p-4 flex items-center gap-3 text-xs text-[#14281D]/80">
            <ShieldCheck className="w-5 h-5 text-[#14281D] shrink-0" />
            <span>
              Tazelik Garantisi: Dalından koparıldıktan sonra beğenmediğiniz her
              ürün koşulsuz iade kapsamındadır.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
