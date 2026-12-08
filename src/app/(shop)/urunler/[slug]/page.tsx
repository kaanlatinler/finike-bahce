// src/app/(shop)/urunler/[slug]/page.tsx
import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";
import { ArrowLeft } from "lucide-react";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: { variants: true },
  });

  if (!product) notFound();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
      <Link
        href="/urunler"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#14281D]/70 hover:text-[#14281D] mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Tüm Hasatlara Dön
      </Link>
      <ProductDetailClient product={product} />
    </div>
  );
}
