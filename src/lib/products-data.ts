// src/lib/products-data.ts
export interface ProductVariant {
  id: string;
  label: string;
  price: number;
}

export interface ProductItem {
  id: string;
  slug: string;
  category: "narenciye" | "tropikal" | "karisik";
  name: string;
  origin: string;
  harvestNote: string;
  description: string;
  brix: string; // Şeker / Aroma oranı
  storageTip: string;
  image: string;
  variants: ProductVariant[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "prod-1",
    slug: "finike-washington-portakali",
    category: "narenciye",
    name: "Finike Washington Portakalı",
    origin: "Finike Ovası / Antalya",
    harvestNote: "Coğrafi İşaretli • Dalından",
    description:
      "Finike’nin alüvyonlu topraklarında yetişen, ince kabuklu, çekirdeksiz ve yüksek aromalı tescilli Washington portakalı. Mumlama ve sarartma gazı uygulanmadan sabah hasat edilip aynı gün kasalanır.",
    brix: "%12.5 Doğal Şeker Oranı",
    storageTip: "Serin ve hava alan ortamda (+6°C / +10°C) 3 haftaya kadar tazeliğini korur.",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=900&q=85",
    variants: [
      { id: "v1", label: "5 kg Ahşap Sandık", price: 395 },
      { id: "v2", label: "10 kg Aile Kasası", price: 690 },
    ],
  },
  {
    id: "prod-2",
    slug: "alanya-hass-avokado",
    category: "tropikal",
    name: "Alanya Hass Avokado",
    origin: "Alanya Yamaç Bahçeleri",
    harvestNote: "Yüksek Kuru Madde & Yağ Oranı",
    description:
      "Dalında yeterli kuru madde oranına ulaştıktan sonra hasat edilen, kremsi dokulu ve fındıksı aromaya sahip Hass avokado. Kargoda ezilmemesi için sert gönderilir; oda sıcaklığında 2-3 günde yenmeye hazır hale gelir.",
    brix: "%24 Kuru Madde Oranı",
    storageTip: "Olgunlaşana kadar oda sıcaklığında elma veya muz ile yan yana bekletin; yumuşayınca buzdolabına alın.",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=900&q=85",
    variants: [
      { id: "v3", label: "6 Adet Viyollü Kutu", price: 495 },
      { id: "v4", label: "12 Adet Gurme Kasa", price: 890 },
    ],
  },
  {
    id: "prod-3",
    slug: "anamur-yerli-muz",
    category: "tropikal",
    name: "Anamur Dalında Olgunlaşmış Yerli Muz",
    origin: "Anamur / Mersin",
    harvestNote: "Karpitsiz Doğal Sarartma",
    description:
      "İthal muzların aksine kimyasal karpit gazı kullanılmadan kendi doğal sürecinde tatlanan, yoğun kokulu ve yüksek lifli hakiki Anamur muzu.",
    brix: "%19 Doğal Tatlılık",
    storageTip: "Buzdolabına koymayın; 14-18°C oda sıcaklığında hevenk halinde muhafaza edin.",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=900&q=85",
    variants: [
      { id: "v5", label: "3 kg Hava Kanallı Kasa", price: 385 },
      { id: "v6", label: "5 kg Sandık", price: 575 },
    ],
  },
  {
    id: "prod-4",
    slug: "kumluca-hicaz-nari",
    category: "narenciye",
    name: "Kumluca İri Taneli Hicaz Narı",
    origin: "Kumluca / Antalya",
    harvestNote: "Koyu Yakut Taneli",
    description:
      "İnce kabuklu, bol sulu ve mayhoş-tatlı dengesi kusursuz iri boy Kumluca Hicaz narı. Tek tek darbe emici koruyucu filelerle paketlenir.",
    brix: "%15 Antioksidan Yoğunluğu",
    storageTip: "Buzdolabında 1 aya kadar su kaybetmeden saklanabilir.",
    image: "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=900&q=85",
    variants: [
      { id: "v7", label: "4 kg Viyollü Kasa", price: 375 },
      { id: "v8", label: "8 kg Aile Sandığı", price: 680 },
    ],
  },
  {
    id: "prod-5",
    slug: "yediveren-limon",
    category: "narenciye",
    name: "Finike Mumsuz Yediveren Limon",
    origin: "Turunçova / Finike",
    harvestNote: "Kabuğu Yenilebilir • İlaçsız",
    description:
      "Üzerinde hiçbir kimyasal cila veya koruyucu kaplama bulunmayan, kabuğunu güvenle tatlılarda ve çaylarda kullanabileceğiniz bol sulu Finike limonu.",
    brix: "%7.5 Sitrik Asit Dengesi",
    storageTip: "Serin ortamda file içinde muhafaza edin.",
    image: "https://images.unsplash.com/photo-1590502593747-42a996133562?auto=format&fit=crop&w=900&q=85",
    variants: [
      { id: "v9", label: "3 kg Kasa", price: 275 },
      { id: "v10", label: "5 kg Kasa", price: 420 },
    ],
  },
  {
    id: "prod-6",
    slug: "karisik-akdeniz-vitamin-kasasi",
    category: "karisik",
    name: "Karışık Akdeniz Vitamin Kasası",
    origin: "Finike & Alanya Karma Seçki",
    harvestNote: "En Çok Tercih Edilen Kasa",
    description:
      "Tek kasada haftalık tüm taze meyve ihtiyacınız: 3 kg Finike Washington Portakalı, 3 adet Alanya Hass Avokado, 1 kg Yediveren Limon ve 1 kg Hicaz Narı.",
    brix: "Haftalık Tam Vitamin Seçkisi",
    storageTip: "Avokadoları oda sıcaklığında, narenciyeleri serin ortamda saklayın.",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=900&q=85",
    variants: [
      { id: "v11", label: "Standart Aile Kasası (~6 kg)", price: 525 },
      { id: "v12", label: "Büyük Gurme Sandık (~11 kg)", price: 890 },
    ],
  },
];