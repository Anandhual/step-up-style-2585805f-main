import shoe1 from "@/assets/shoe-1.jpg";
import shoe1Alt1 from "@/assets/shoe-1-alt1.jpg";
import shoe1Alt2 from "@/assets/shoe-1-alt2.jpg";
import shoe2 from "@/assets/shoe-2.jpg";
import shoe2Alt1 from "@/assets/shoe-2-alt1.jpg";
import shoe3 from "@/assets/shoe-3.jpg";
import shoe3Alt1 from "@/assets/shoe-3-alt1.jpg";
import shoe4 from "@/assets/shoe-4.jpg";
import sandal1 from "@/assets/sandal-1.jpg";
import sandal2 from "@/assets/sandal-2.jpg";
import sandal3 from "@/assets/sandal-3.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: "shoes" | "sandals";
  badge?: string;
  rating: number;
  reviews: number;
  sizes: string[];
  description: string;
  details: string[];
};

export const products: Product[] = [
  {
    id: "1",
    name: "Classic Oxford",
    price: 189,
    originalPrice: 229,
    image: shoe1,
    images: [shoe1, shoe1Alt1, shoe1Alt2],
    category: "shoes",
    badge: "Sale",
    rating: 4.8,
    reviews: 124,
    sizes: ["7", "8", "8.5", "9", "9.5", "10", "11", "12"],
    description:
      "A timeless classic reimagined with modern comfort. Our Oxford is crafted from full-grain Italian leather with a Goodyear-welted sole that ages beautifully. The cushioned insole provides all-day support whether you're in the boardroom or at an evening event.",
    details: [
      "Full-grain Italian leather upper",
      "Goodyear-welted construction",
      "Leather-lined interior",
      "Cushioned memory-foam insole",
      "Rubber heel for durability",
    ],
  },
  {
    id: "2",
    name: "Urban Sneaker",
    price: 129,
    image: shoe2,
    images: [shoe2, shoe2Alt1],
    category: "shoes",
    rating: 4.6,
    reviews: 89,
    sizes: ["7", "7.5", "8", "9", "10", "10.5", "11", "12", "13"],
    description:
      "Clean lines meet cloud-like comfort. The Urban Sneaker features a minimalist white leather upper on a lightweight EVA sole, making it the perfect everyday shoe that pairs with anything from jeans to chinos.",
    details: [
      "Premium smooth leather upper",
      "Lightweight EVA cushion sole",
      "Breathable textile lining",
      "Removable OrthoLite insole",
      "Flat waxed cotton laces",
    ],
  },
  {
    id: "3",
    name: "Suede Loafer",
    price: 159,
    image: shoe3,
    images: [shoe3, shoe3Alt1],
    category: "shoes",
    badge: "New",
    rating: 4.9,
    reviews: 56,
    sizes: ["8", "8.5", "9", "9.5", "10", "11"],
    description:
      "Effortless sophistication in every step. Our Suede Loafer is handcrafted from buttery-soft Italian suede with a hand-stitched penny slot and a flexible Blake-stitched sole. Slip on, step out, stand out.",
    details: [
      "Italian suede upper",
      "Blake-stitched sole construction",
      "Hand-stitched penny slot detail",
      "Leather-lined interior",
      "Stacked leather heel",
    ],
  },
  {
    id: "4",
    name: "Sport Runner",
    price: 145,
    originalPrice: 175,
    image: shoe4,
    images: [shoe4],
    category: "shoes",
    badge: "Sale",
    rating: 4.7,
    reviews: 203,
    sizes: ["7", "8", "9", "9.5", "10", "11", "12", "13"],
    description:
      "Engineered for performance, styled for the street. The Sport Runner combines a responsive foam midsole with a breathable knit upper for a shoe that moves with you, mile after mile.",
    details: [
      "Engineered knit upper",
      "Responsive foam midsole",
      "Rubber outsole with flex grooves",
      "Padded collar and tongue",
      "Reflective heel detail",
    ],
  },
  {
    id: "5",
    name: "Leather T-Strap",
    price: 99,
    image: sandal1,
    images: [sandal1],
    category: "sandals",
    rating: 4.5,
    reviews: 67,
    sizes: ["6", "7", "8", "9", "10"],
    description:
      "A refined take on the classic T-strap silhouette. Crafted from vegetable-tanned leather that develops a rich patina over time, with a contoured cork footbed for natural arch support.",
    details: [
      "Vegetable-tanned leather straps",
      "Contoured cork footbed",
      "Adjustable buckle closure",
      "Rubber outsole",
      "Natural arch support",
    ],
  },
  {
    id: "6",
    name: "Sport Sandal",
    price: 79,
    image: sandal2,
    images: [sandal2],
    category: "sandals",
    badge: "Popular",
    rating: 4.4,
    reviews: 142,
    sizes: ["7", "8", "9", "10", "11", "12"],
    description:
      "Adventure-ready comfort for trails, beaches, and everything in between. The Sport Sandal features quick-dry webbing, a grippy rubber outsole, and an EVA midsole that cushions every step.",
    details: [
      "Quick-dry synthetic webbing",
      "EVA cushion midsole",
      "High-traction rubber outsole",
      "Adjustable hook-and-loop straps",
      "Toe protection bumper",
    ],
  },
  {
    id: "7",
    name: "Boho Strappy",
    price: 89,
    originalPrice: 119,
    image: sandal3,
    images: [sandal3],
    category: "sandals",
    badge: "Sale",
    rating: 4.7,
    reviews: 98,
    sizes: ["5", "6", "7", "8", "9", "10"],
    description:
      "Free-spirited style meets everyday wearability. Delicate leather straps are hand-woven into an intricate pattern atop a cushioned footbed, perfect for warm-weather dressing from brunch to sunset.",
    details: [
      "Hand-woven leather straps",
      "Cushioned leather footbed",
      "Adjustable ankle buckle",
      "Leather-wrapped midsole",
      "Non-slip rubber outsole",
    ],
  },
];
