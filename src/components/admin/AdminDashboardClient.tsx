"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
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
  ShoppingBasket,
  TrendingUp,
  Search,
  Calendar,
} from "lucide-react";

interface OrderItemDTO {
  id: string;
  productName: string;
  weightLabel: string;
  price: number;
  quantity: number;
}

export interface OrderDTO {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  city: string;
  district: string;
  address: string;
  harvestDate: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  items: OrderItemDTO[];
}

export function AdminDashboardClient({
  initialOrders,
}: {
  initialOrders: OrderDTO[];
}) {
  const [orders, setOrders] = useState<OrderDTO[]>(initialOrders);
  const [search, setSearch] = useState("");

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
    );

    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error();
      toast.success("Sipariş durumu veritabanında güncellendi.");
    } catch {
      toast.error("Durum güncellenirken hata oluştu.");
    }
  };

  // Sabah Hal Alış Özeti: Sadece "HAZIRLANIYOR" durumundaki siparişleri grupla
  const activeOrders = orders.filter((o) => o.status === "HAZIRLANIYOR");
  const shoppingListMap = new Map<string, number>();

  for (const order of activeOrders) {
    for (const item of order.items) {
      const key = `${item.productName} (${item.weightLabel})`;
      shoppingListMap.set(key, (shoppingListMap.get(key) || 0) + item.quantity);
    }
  }

  const shoppingList = Array.from(shoppingListMap.entries());

  const filteredOrders = orders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(search.toLowerCase()) ||
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.city.toLowerCase().includes(search.toLowerCase()),
  );

  const totalRevenue = orders
    .filter((o) => o.status !== "IPTAL")
    .reduce((acc, o) => acc + o.totalAmount, 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      <div className="border-b border-[#14281D]/15 pb-6">
        <span className="text-xs uppercase tracking-[0.22em] text-[#E85D04] font-semibold">
          HASAT Canlı Operasyon Merkezi
        </span>
        <h1 className="font-serif text-4xl mt-1">
          Sipariş & Sabah Hal Alış Yönetimi
        </h1>
      </div>

      {/* Üst KPI Kartları */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-[#14281D]/15 p-6 space-y-2">
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#14281D]/60">
            <span>Toplam Onaylı Ciro</span>
            <TrendingUp className="w-4 h-4 text-[#E85D04]" />
          </div>
          <p className="font-serif text-3xl font-semibold">
            {totalRevenue.toLocaleString("tr-TR")} ₺
          </p>
        </div>

        <div className="bg-white border border-[#14281D]/15 p-6 space-y-2">
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#14281D]/60">
            <span>Hazırlanacak Sipariş</span>
            <PackageCheck className="w-4 h-4 text-[#14281D]" />
          </div>
          <p className="font-serif text-3xl font-semibold">
            {activeOrders.length} Sipariş
          </p>
        </div>

        <div className="bg-white border border-[#14281D]/15 p-6 space-y-2">
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#14281D]/60">
            <span>Halden Alınacak Toplam Kasa</span>
            <ShoppingBasket className="w-4 h-4 text-[#E85D04]" />
          </div>
          <p className="font-serif text-3xl font-semibold">
            {shoppingList.reduce((acc, [, qty]) => acc + qty, 0)} Kasa
          </p>
        </div>
      </div>

      {/* SABAH HAL / BAHÇE ALIŞ LİSTESİ */}
      <div className="bg-[#14281D] text-[#FAF8F5] p-6 lg:p-8 space-y-4">
        <div className="flex items-center justify-between border-b border-[#FAF8F5]/15 pb-3">
          <div>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#E85D04] font-semibold">
              Operasyon Özeti
            </span>
            <h2 className="font-serif text-2xl mt-0.5">
              Sabah Hal / Bahçe Alış Listesi
            </h2>
          </div>
          <span className="text-xs text-[#FAF8F5]/70">
            Sadece &ldquo;Hazırlanıyor&rdquo; durumundaki siparişler hesaplanır
          </span>
        </div>

        {shoppingList.length === 0 ? (
          <p className="text-sm text-[#FAF8F5]/70">
            Şu an hazırlanmayı bekleyen açık sipariş bulunmuyor.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {shoppingList.map(([label, qty]) => (
              <div
                key={label}
                className="bg-[#FAF8F5]/10 border border-[#FAF8F5]/15 p-4 flex items-center justify-between"
              >
                <span className="text-sm font-medium">{label}</span>
                <span className="font-serif text-xl font-semibold text-[#E85D04]">
                  {qty} Adet
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* GELEN SİPARİŞLER TABLOSU */}
      <div className="bg-white border border-[#14281D]/15">
        <div className="p-6 border-b border-[#14281D]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-serif text-2xl">
            Tüm Siparişler ({orders.length})
          </h2>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-3 text-[#14281D]/40" />
            <Input
              placeholder="Sipariş no, müşteri veya şehir..."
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
                <th className="py-4 px-6">Müşteri & Adres</th>
                <th className="py-4 px-6">Hasat Çıkış Günü</th>
                <th className="py-4 px-6">Kasa İçeriği</th>
                <th className="py-4 px-6">Tutar</th>
                <th className="py-4 px-6">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#14281D]/10 text-sm">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-[#FAF8F5]/60 align-top">
                  <td className="py-4 px-6 font-mono font-medium">
                    {order.orderNumber}
                    <span className="block text-[11px] text-[#14281D]/50 font-sans mt-1">
                      {order.createdAt}
                    </span>
                  </td>
                  <td className="py-4 px-6 max-w-xs">
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-xs text-[#14281D]/70">
                      {order.customerPhone}
                    </p>
                    <p className="text-xs text-[#14281D]/60 mt-1">
                      {order.address} — {order.district}/{order.city}
                    </p>
                  </td>
                  <td className="py-4 px-6">
                    <Badge
                      variant="outline"
                      className="rounded-none border-[#14281D]/25 font-normal flex items-center gap-1.5 w-fit"
                    >
                      <Calendar className="w-3 h-3 text-[#E85D04]" />
                      {order.harvestDate}
                    </Badge>
                  </td>
                  <td className="py-4 px-6 text-xs space-y-1">
                    {order.items.map((item) => (
                      <div key={item.id}>
                        <strong>{item.quantity}×</strong> {item.productName} (
                        {item.weightLabel})
                      </div>
                    ))}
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
