import image0 from "../assets/product-00.jpeg.asset.json";
import image1 from "../assets/product-01.jpeg.asset.json";
import image2 from "../assets/product-02.jpeg.asset.json";
import image3 from "../assets/product-03.jpeg.asset.json";
import image4 from "../assets/product-04.jpeg.asset.json";
import image5 from "../assets/product-05.jpeg.asset.json";
import image6 from "../assets/product-06.jpeg.asset.json";
import image7 from "../assets/product-07.jpeg.asset.json";
import image8 from "../assets/product-08.jpeg.asset.json";
import image9 from "../assets/product-09.jpeg.asset.json";
import image10 from "../assets/product-10.jpeg.asset.json";
import image11 from "../assets/product-11.jpeg.asset.json";
import image12 from "../assets/product-12.jpeg.asset.json";
import image13 from "../assets/product-13.jpeg.asset.json";
import image14 from "../assets/product-14.jpeg.asset.json";
import image15 from "../assets/product-15.jpeg.asset.json";
import image16 from "../assets/product-16.jpeg.asset.json";
import image17 from "../assets/product-17.jpeg.asset.json";
import image18 from "../assets/product-18.jpeg.asset.json";
import image19 from "../assets/product-19.jpeg.asset.json";
import image20 from "../assets/product-20.jpeg.asset.json";
import image21 from "../assets/product-21.jpeg.asset.json";
import image22 from "../assets/product-22.jpeg.asset.json";
import image23 from "../assets/product-23.jpeg.asset.json";
import image24 from "../assets/product-24.jpeg.asset.json";
import image25 from "../assets/product-25.jpeg.asset.json";
import image26 from "../assets/product-26.jpeg.asset.json";
import image27 from "../assets/product-27.jpeg.asset.json";
import image28 from "../assets/product-28.jpeg.asset.json";
import image29 from "../assets/product-29.jpeg.asset.json";
import image30 from "../assets/product-30.jpeg.asset.json";

export const categories = [
  {
    id: "filters",
    name: "Filters & Filtration",
    description: "Cleaner systems. Better performance.",
    image: image0.url,
  },
  {
    id: "engine",
    name: "Engine Components",
    description: "At the heart of every power system.",
    image: image27.url,
  },
  {
    id: "electrical",
    name: "Electrical Components",
    description: "Control, protection and generation.",
    image: image15.url,
  },
  {
    id: "cooling",
    name: "Cooling Systems",
    description: "Manage heat. Maintain performance.",
    image: null,
  },
  {
    id: "fuel",
    name: "Fuel Systems",
    description: "Supporting efficient fuel delivery.",
    image: image7.url,
  },
  {
    id: "lubrication",
    name: "Lubrication Systems",
    description: "Protecting the moving parts.",
    image: image9.url,
  },
  {
    id: "starting",
    name: "Batteries & Starting",
    description: "A dependable start to every cycle.",
    image: image26.url,
  },
  {
    id: "belts",
    name: "Belts, Hoses & Seals",
    description: "Small components. Essential connections.",
    image: image2.url,
  },
];
export type Product = {
  id: string;
  name: string;
  category: string;
  brand: string;
  part: string;
  image: string;
  source: string;
  provisional: boolean;
  priceRWF: number;
};
const suppliedProducts: Omit<Product, "priceRWF">[] = [
  {
    id: "part-00",
    name: "Donaldson Fuel Filter",
    category: "filters",
    brand: "Donaldson",
    part: "P555095",
    image: image0.url,
    source:
      "P555095 Donaldson Filter _ Replacement fuel filter for applications calling for Donaldson P555095, with 9 micron media and M16 x 1_5 spin-on thread.jpeg",
    provisional: false,
  },
  {
    id: "part-01",
    name: "Air Filter Element",
    category: "filters",
    brand: "",
    part: "",
    image: image1.url,
    source: "images (2).jpeg",
    provisional: true,
  },
  {
    id: "part-02",
    name: "Drive Belts",
    category: "belts",
    brand: "",
    part: "",
    image: image2.url,
    source: "images (14).jpeg",
    provisional: true,
  },
  {
    id: "part-03",
    name: "Fuel Filter Element",
    category: "filters",
    brand: "",
    part: "",
    image: image3.url,
    source: "images (4).jpeg",
    provisional: true,
  },
  {
    id: "part-04",
    name: "STC / ST Alternator",
    category: "electrical",
    brand: "",
    part: "",
    image: image4.url,
    source:
      "STC_ST 2kw 3kw 5kw Single Three Phase 100\u2229\u2510\u255c_Copper\u0393\u00c7\u00aa.jpeg",
    provisional: false,
  },
  {
    id: "part-05",
    name: "Spin-on Oil Filter",
    category: "lubrication",
    brand: "",
    part: "",
    image: image5.url,
    source: "images.jpeg",
    provisional: true,
  },
  {
    id: "part-06",
    name: "Engine Gear Assembly",
    category: "engine",
    brand: "",
    part: "",
    image: image6.url,
    source: "images (12).jpeg",
    provisional: true,
  },
  {
    id: "part-07",
    name: "Fuel Water Separator",
    category: "fuel",
    brand: "",
    part: "",
    image: image7.url,
    source: "images (10).jpeg",
    provisional: true,
  },
  {
    id: "part-08",
    name: "Fleetguard Filter",
    category: "filters",
    brand: "Fleetguard",
    part: "",
    image: image8.url,
    source: "images (6).jpeg",
    provisional: true,
  },
  {
    id: "part-09",
    name: "Diesel Engine Oil Filter",
    category: "lubrication",
    brand: "",
    part: "JX0604",
    image: image9.url,
    source:
      "Oil Filter for Diesel Engine 2V80 KD2V80 Generator 10KW 12KW KDE12 KDF12000 Oil Filter KM376 JX0604.jpeg",
    provisional: false,
  },
  {
    id: "part-10",
    name: "Oil Filter Cartridge",
    category: "lubrication",
    brand: "",
    part: "",
    image: image10.url,
    source:
      "\u2568\u00a3\u2568\u00c9\u2568\u00ed\u2568\u00a2\u2568\u00bb\u2568\u00a5\u2568\u00bd\u2568\u00ff\u2560\u00e5 \u2568\u00f1\u2568\u00ff\u2568\u00a2\u2568\u00bc\u2568\u00f3\u2568\u00e1.jpeg",
    provisional: true,
  },
  {
    id: "part-11",
    name: "Spin-on Filter Set",
    category: "filters",
    brand: "",
    part: "",
    image: image11.url,
    source: "images (1).jpeg",
    provisional: true,
  },
  {
    id: "part-12",
    name: "Lubricating Oil Filter",
    category: "lubrication",
    brand: "",
    part: "",
    image: image12.url,
    source: "images (3).jpeg",
    provisional: true,
  },
  {
    id: "part-13",
    name: "Type B Circuit Breaker",
    category: "electrical",
    brand: "",
    part: "",
    image: image13.url,
    source:
      "Fu\u2560\u00ear Typ B Erdschluss Fu\u2560\u00ear Stromkreisunterbrecher 63a 30ma Fu\u2560\u00ear Ev-ladesysteme.jpeg",
    provisional: false,
  },
  {
    id: "part-14",
    name: "Oil Filter",
    category: "lubrication",
    brand: "",
    part: "",
    image: image14.url,
    source: "images (11).jpeg",
    provisional: true,
  },
  {
    id: "part-15",
    name: "12V 120A Alternator",
    category: "electrical",
    brand: "",
    part: "3730027010",
    image: image15.url,
    source:
      "12V 120A Car Alternator for Hyundai Lester 23098 3730027010, Silent Generator, Diesel Generator Set.jpeg",
    provisional: false,
  },
  {
    id: "part-16",
    name: "Moulded Case Circuit Breaker",
    category: "electrical",
    brand: "",
    part: "",
    image: image16.url,
    source: "Disjuntor de Caixa Moldada - 80A Func\u2560\u00baa\u2560\u00e2o Break.jpeg",
    provisional: false,
  },
  {
    id: "part-17",
    name: "Hager RCCB",
    category: "electrical",
    brand: "Hager",
    part: "CDA240J",
    image: image17.url,
    source:
      "2x Hager Rccb Wy\u253c\u00e9a\u2560\u00bfcznik ro\u2560\u00fcz\u2560\u00e7nicowopra\u2560\u00bfdowy 1P+N 40A 30mA 6kA A CDA240J.jpeg",
    provisional: false,
  },
  {
    id: "part-18",
    name: "12V 80A Alternator",
    category: "electrical",
    brand: "",
    part: "",
    image: image18.url,
    source: "12v 80a Alternator Fits 1994-2007 Hino H06cti H06c-ti Industrial Diesel Engine.jpeg",
    provisional: false,
  },
  {
    id: "part-19",
    name: "Air Filter Cartridge",
    category: "filters",
    brand: "",
    part: "",
    image: image19.url,
    source: "images (7).jpeg",
    provisional: true,
  },
  {
    id: "part-20",
    name: "Filter Canister",
    category: "filters",
    brand: "",
    part: "",
    image: image20.url,
    source: "images (5).jpeg",
    provisional: true,
  },
  {
    id: "part-21",
    name: "Engine Gear Set",
    category: "engine",
    brand: "",
    part: "",
    image: image21.url,
    source: "images (13).jpeg",
    provisional: true,
  },
  {
    id: "part-22",
    name: "Industrial Air Filter",
    category: "filters",
    brand: "",
    part: "",
    image: image22.url,
    source: "Industrial Air Filter Cartridges.jpeg",
    provisional: false,
  },
  {
    id: "part-23",
    name: "Crankshaft",
    category: "engine",
    brand: "",
    part: "",
    image: image23.url,
    source: "Crankshaft.jpeg",
    provisional: false,
  },
  {
    id: "part-24",
    name: "Fuel Filter Set",
    category: "fuel",
    brand: "",
    part: "",
    image: image24.url,
    source: "images (9).jpeg",
    provisional: true,
  },
  {
    id: "part-25",
    name: "130A Alternator",
    category: "electrical",
    brand: "",
    part: "",
    image: image25.url,
    source:
      "1x Lichtmaschine Generator 130a Fu\u2560\u00ear Toyota Corolla Hiace Iv H1 H2 Previa Rav 4.jpeg",
    provisional: false,
  },
  {
    id: "part-26",
    name: "YONHAN Battery Charger",
    category: "starting",
    brand: "YONHAN",
    part: "",
    image: image26.url,
    source: "Amazon_com_ YONHAN Battery Charger 10-Amp 12V and\u0393\u00c7\u00aa.jpeg",
    provisional: false,
  },
  {
    id: "part-27",
    name: "Engine Piston Assembly",
    category: "engine",
    brand: "",
    part: "1G486-21777",
    image: image27.url,
    source: "Engine Piston Assembly 1G486-21777 For Kubota V2403 Diesel Engine Parts.jpeg",
    provisional: false,
  },
  {
    id: "part-28",
    name: "Air Filter Element",
    category: "filters",
    brand: "",
    part: "",
    image: image28.url,
    source: "images (8).jpeg",
    provisional: true,
  },
  {
    id: "part-29",
    name: "CHINT Miniature Circuit Breaker",
    category: "electrical",
    brand: "CHINT",
    part: "NXB-63",
    image: image29.url,
    source:
      "CHNT CHINT MCB NXB-63 2P AC MCB C courbe 400V 10A 16A 20A 25A 32A 40A 63A Mini disjoncteur DZ47 Rail.jpeg",
    provisional: false,
  },
  {
    id: "part-30",
    name: "Oil Filter 070185ES",
    category: "lubrication",
    brand: "",
    part: "070185ES",
    image: image30.url,
    source:
      "070185ES Oil Filter Compatible with Generac Guardian 8-24kw Series Air-Cooled Home Standby Generators & Portable Outdoor Generators Replace# 070185E.jpeg",
    provisional: false,
  },
];

// Owner-approved display placeholders, not confirmed selling prices.
const indicativePrices: Record<string, number> = {
  "part-00": 45000,
  "part-01": 68000,
  "part-02": 35000,
  "part-03": 42000,
  "part-04": 620000,
  "part-05": 32000,
  "part-06": 185000,
  "part-07": 75000,
  "part-08": 48000,
  "part-09": 36000,
  "part-10": 39000,
  "part-11": 95000,
  "part-12": 34000,
  "part-13": 85000,
  "part-14": 32000,
  "part-15": 285000,
  "part-16": 165000,
  "part-17": 120000,
  "part-18": 240000,
  "part-19": 72000,
  "part-20": 52000,
  "part-21": 195000,
  "part-22": 88000,
  "part-23": 420000,
  "part-24": 110000,
  "part-25": 260000,
  "part-26": 145000,
  "part-27": 210000,
  "part-28": 65000,
  "part-29": 28000,
  "part-30": 38000,
};

export const products: Product[] = suppliedProducts.map((product) => ({
  ...product,
  priceRWF: indicativePrices[product.id] ?? 45000,
}));

export function filterProducts(query: string, category = "", brand = "") {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!brand || p.brand === brand) &&
      words.every((word) =>
        `${p.name} ${p.part} ${p.brand} ${categories.find((c) => c.id === p.category)?.name ?? ""}`
          .toLowerCase()
          .includes(word),
      ),
  );
}
export function categoryName(id: string) {
  return categories.find((c) => c.id === id)?.name ?? id;
}
