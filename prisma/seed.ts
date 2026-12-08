// prisma/seed.ts
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

async function main() {
  const adminPassword = await bcrypt.hash("Hasat2026!", 12);

  await prisma.user.upsert({
    where: { email: "admin@hasat.com.tr" },
    update: {},
    create: {
      name: "Kaan Latinler",
      email: "admin@hasat.com.tr",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  const products = [
    {
      slug: "finike-washington-portakali",
      category: "narenciye",
      name: "Finike Washington Portakalı",
      origin: "Finike Ovası / Antalya",
      harvestNote: "Coğrafi İşaretli • Dalından",
      description:
        "Finike’nin alüvyonlu topraklarında yetişen, ince kabuklu, çekirdeksiz ve yüksek aromalı tescilli Washington portakalı. Mumlama uygulanmadan sabah hasat edilip aynı gün kasalanır.",
      brix: "%12.5 Doğal Şeker Oranı",
      storageTip: "Serin ve hava alan ortamda (+6°C / +10°C) 3 haftaya kadar tazeliğini korur.",
      image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=900&q=85",
      variants: [
        { label: "5 kg Ahşap Sandık", price: 395, stock: 80 },
        { label: "10 kg Aile Kasası", price: 690, stock: 45 },
      ],
    },
    {
      slug: "alanya-hass-avokado",
      category: "tropikal",
      name: "Alanya Hass Avokado",
      origin: "Alanya Yamaç Bahçeleri",
      harvestNote: "Yüksek Kuru Madde & Yağ Oranı",
      description:
        "Dalında yeterli kuru madde oranına ulaştıktan sonra hasat edilen, kremsi dokulu Hass avokado. Kargoda ezilmemesi için sert gönderilir; oda sıcaklığında 2-3 günde olgunlaşır.",
      brix: "%24 Kuru Madde Oranı",
      storageTip: "Olgunlaşana kadar oda sıcaklığında elma veya muz ile yan yana bekletin.",
      image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=900&q=85",
      variants: [
        { label: "6 Adet Viyollü Kutu", price: 495, stock: 60 },
        { label: "12 Adet Gurme Kasa", price: 890, stock: 30 },
      ],
    },
    {
      slug: "anamur-yerli-muz",
      category: "tropikal",
      name: "Anamur Dalında Olgunlaşmış Yerli Muz",
      origin: "Anamur / Mersin",
      harvestNote: "Karpitsiz Doğal Sarartma",
      description:
        "Kimyasal karpit gazı kullanılmadan kendi doğal sürecinde tatlanan, yoğun kokulu hakiki Anamur muzu.",
      brix: "%19 Doğal Tatlılık",
      storageTip: "Buzdolabına koymayın; 14-18°C oda sıcaklığında muhafaza edin.",
      image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=85",
      variants: [
        { label: "3 kg Hava Kanallı Kasa", price: 385, stock: 50 },
        { label: "5 kg Sandık", price: 575, stock: 35 },
      ],
    },
    {
      slug: "kumluca-hicaz-nari",
      category: "narenciye",
      name: "Kumluca İri Taneli Hicaz Narı",
      origin: "Kumluca / Antalya",
      harvestNote: "Koyu Yakut Taneli",
      description:
        "İnce kabuklu, bol sulu ve mayhoş-tatlı dengesi kusursuz iri boy Kumluca Hicaz narı.",
      brix: "%15 Antioksidan Yoğunluğu",
      storageTip: "Buzdolabında 1 aya kadar su kaybetmeden saklanabilir.",
      image: "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=900&q=85",
      variants: [
        { label: "4 kg Viyollü Kasa", price: 375, stock: 55 },
        { label: "8 kg Aile Sandığı", price: 680, stock: 25 },
      ],
    },
    {
      slug: "karisik-akdeniz-vitamin-kasasi",
      category: "karisik",
      name: "Karışık Akdeniz Vitamin Kasası",
      origin: "Finike & Alanya Karma Seçki",
      harvestNote: "En Çok Tercih Edilen Kasa",
      description:
        "3 kg Finike Washington Portakalı, 3 adet Alanya Hass Avokado, 1 kg Yediveren Limon ve 1 kg Hicaz Narı.",
      brix: "Haftalık Tam Vitamin Seçkisi",
      storageTip: "Avokadoları oda sıcaklığında, narenciyeleri serin ortamda saklayın.",
      image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=85",
      variants: [
        { label: "Standart Aile Kasası (~6 kg)", price: 525, stock: 70 },
        { label: "Büyük Gurme Sandık (~11 kg)", price: 890, stock: 40 },
      ],
    },
  ];

  for (const item of products) {
    const { variants, ...productData } = item;
    await prisma.product.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        ...productData,
        variants: {
          create: variants,
        },
      },
    });
  }

  console.log("Seed tamamlandı: Admin hesabı ve ürünler MySQL veritabanına eklendi.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });