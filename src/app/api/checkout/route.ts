import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkoutSchema } from "@/lib/validation";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = checkoutSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ message: parsed.error.issues[0].message }, { status: 400 });
    }

    const { items, customer, harvestDate } = parsed.data;

    // Gerçek fiyatları DB'den çekip doğrula
    let calculatedSubtotal = 0;
    const verifiedItems: {
      productName: string;
      weightLabel: string;
      price: number;
      quantity: number;
      variantId?: string;
    }[] = [];

    for (const item of items) {
      if (item.variantId) {
        const dbVariant = await prisma.productVariant.findUnique({
          where: { id: item.variantId },
          include: { product: true },
        });
        if (!dbVariant || dbVariant.stock < item.quantity) {
          return NextResponse.json(
            { message: `${item.name} (${item.weightLabel}) için yeterli stok kalmadı.` },
            { status: 400 }
          );
        }
        calculatedSubtotal += dbVariant.price * item.quantity;
        verifiedItems.push({
          productName: dbVariant.product.name,
          weightLabel: dbVariant.label,
          price: dbVariant.price,
          quantity: item.quantity,
          variantId: dbVariant.id,
        });
      } else {
        calculatedSubtotal += item.price * item.quantity;
        verifiedItems.push({
          productName: item.name,
          weightLabel: item.weightLabel,
          price: item.price,
          quantity: item.quantity,
        });
      }
    }

    const shippingCost = calculatedSubtotal >= 750 ? 0 : 65;
    const grandTotal = calculatedSubtotal + shippingCost;
    const orderNumber = `HST-${Math.floor(100000 + Math.random() * 900000)}`;

    const order = await prisma.$transaction(async (tx) => {
      for (const vItem of verifiedItems) {
        if (vItem.variantId) {
          await tx.productVariant.update({
            where: { id: vItem.variantId },
            data: { stock: { decrement: vItem.quantity } },
          });
        }
      }

      return tx.order.create({
        data: {
          orderNumber,
          customerName: customer.fullName,
          customerEmail: customer.email,
          customerPhone: customer.phone,
          city: customer.city,
          district: customer.district,
          address: customer.address,
          harvestDate,
          totalAmount: grandTotal,
          items: {
            create: verifiedItems.map(({ productName, weightLabel, price, quantity }) => ({
              productName,
              weightLabel,
              price,
              quantity,
            })),
          },
        },
      });
    });

    return NextResponse.json({ success: true, orderNumber: order.orderNumber }, { status: 201 });
  } catch (error) {
    console.error("Checkout Error:", error);
    return NextResponse.json({ message: "Sipariş oluşturulamadı." }, { status: 500 });
  }
}