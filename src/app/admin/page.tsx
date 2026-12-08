"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import {
  PackageCheck,
  Snowflake,
  TrendingUp,
  PlusCircle,
  Search,
} from "lucide-react";

interface AdminOrder {
  id: string;
  orderNumber: string;
  customerName: string;
  city: string;
  shippingMethod: "cold" | "standard";
  totalAmount: number;
  status: string;
  itemsSummary: string;
  createdAt: string;
}

const INITIAL_ORDERS: AdminOrder[] = [
  {
    id: "ord-1",
    orderNumber: "HST-492810",
    customerName: "Ahmet Yılmaz",
    city: "İstanbul / Kadıköy",
    shippingMethod: "cold",
    totalAmount: 1065,
    status: "HAZIRLANIYOR",
    itemsSummary:
      "Finike Washington Portakalı (5 kg Sandık) × 2, Alanya Hass Avokado × 1",
    createdAt: "Bugün, 10:24",
  },
  {
    id: "ord-2",
    orderNumber: "HST-492799",
    customerName: "Zeynep Demir",
    city: "Ankara / Çankaya",
    shippingMethod: "standard",
    totalAmount: 499,
    status: "YOLA_CIKTI",
    itemsSummary: "Anamur Yerli Muz (5 kg Kasa) × 1",
    createdAt: "Dün, 16:45",
  },
];

export default function AdminDashboardPage() {
  const [orders, setOrders] = useState<AdminOrder[]>(INITIAL_ORDERS);
  const [search, setSearch] = useState("");

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
    );

    try {
      await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      toast.success("Sipariş durumu güncellendi.");
    } catch {
      toast.info("Yerel önizlemede durum güncellendi.");
    }
  };

  const filteredOrders = orders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()),
  );

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);
  const coldChainCount = orders.filter(
    (o) => o.shippingMethod === "cold",
  ).length;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      {/* Üst Başlık */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#14281D]/15 pb-6">
        <div>
          <span className="text-xs uppercase tracking-[0.22em] text-[#E85D04] font-semibold">
            HASAT Operasyon Merkezi
          </span>
          <h1 className="font-serif text-4xl mt-1">Sipariş & Kasa Yönetimi</h1>
        </div>
        <Button className="rounded-none bg-[#14281D] hover:bg-[#E85D04] text-white h-11 px-6 gap-2">
          <PlusCircle className="w-4 h-4" /> Yeni Hasat Ürünü Ekle
        </Button>
      </div>

      {/* İstatistik Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#14281D]/15 p-6 space-y-2">
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#14281D]/60">
            <span>Toplam Hasat Cirosu</span>
            <TrendingUp className="w-4 h-4 text-[#E85D04]" />
          </div>
          <p className="font-serif text-3xl font-semibold">
            {totalRevenue.toLocaleString("tr-TR")} ₺
          </p>
        </div>

        <div className="bg-white border border-[#14281D]/15 p-6 space-y-2">
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#14281D]/60">
            <span>Aktif Siparişler</span>
            <PackageCheck className="w-4 h-4 text-[#14281D]" />
          </div>
          <p className="font-serif text-3xl font-semibold">
            {orders.length} Kasa
          </p>
        </div>

        <div className="bg-white border border-[#14281D]/15 p-6 space-y-2">
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#14281D]/60">
            <span>Soğuk Zincir Sevkiyat</span>
            <Snowflake className="w-4 h-4 text-[#E85D04]" />
          </div>
          <p className="font-serif text-3xl font-semibold">
            {coldChainCount} VIP Paket
          </p>
        </div>
      </div>

      {/* Sipariş Tablosu */}
      <div className="bg-white border border-[#14281D]/15">
        <div className="p-6 border-b border-[#14281D]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-serif text-2xl">Gelen Siparişler</h2>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-3 text-[#14281D]/40" />
            <Input
              placeholder="Sipariş no veya müşteri ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-none border-[#14281D]/20 h-10"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#14281D]/15 bg-[#FAF8F5] text-[11px] uppercase tracking-widest text-[#14281D]/65">
                <th className="py-4 px-6">Sipariş No</th>
                <th className="py-4 px-6">Müşteri & Bölge</th>
                <th className="py-4 px-6">Kasa İçeriği</th>
                <th className="py-4 px-6">Lojistik</th>
                <th className="py-4 px-6">Tutar</th>
                <th className="py-4 px-6">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#14281D]/10 text-sm">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#FAF8F5]/60">
                  <td className="py-4 px-6 font-mono font-medium">
                    {order.orderNumber}
                    <span className="block text-[11px] text-[#14281D]/50 font-sans">
                      {order.createdAt}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-xs text-[#14281D]/60">{order.city}</p>
                  </td>
                  <td className="py-4 px-6 max-w-xs text-xs text-[#14281D]/80 leading-relaxed">
                    {order.itemsSummary}
                  </td>
                  <td className="py-4 px-6">
                    {order.shippingMethod === "cold" ? (
                      <Badge className="rounded-none bg-[#E85D04]/10 text-[#E85D04] hover:bg-[#E85D04]/15 border border-[#E85D04]/30 font-normal">
                        +4°C Soğuk Zincir
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="rounded-none font-normal"
                      >
                        Hava Kanallı Kasa
                      </Badge>
                    )}
                  </td>
                  <td className="py-4 px-6 font-serif font-semibold text-base">
                    {order.totalAmount.toLocaleString("tr-TR")} ₺
                  </td>
                  <td className="py-4 px-6">
                    <Select
                      value={order.status}
                      onValueChange={(val) =>
                        val && handleStatusChange(order.id, val)
                      }
                    >
                      <SelectTrigger className="w-40 rounded-none border-[#14281D]/25 h-9 text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-none">
                        <SelectItem value="HAZIRLANIYOR">
                          Hazırlanıyor
                        </SelectItem>
                        <SelectItem value="YOLA_CIKTI">Yola Çıktı</SelectItem>
                        <SelectItem value="TESLIM_EDILDI">
                          Teslim Edildi
                        </SelectItem>
                        <SelectItem value="IPTAL">İptal Edildi</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
