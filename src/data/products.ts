import catalog from "./catalog.json";

export type ProductCategory = "agriculture" | "esp" | "gas-monitoring" | "embedded";

export type ProductSpecFile = {
  name: string;
  url: string;
};

export type Product = {
  id: number;
  slug: string;
  name: string;
  category: ProductCategory;
  department: string;
  shortDescription: string;
  descriptionHtml: string;
  image: string;
  images: string[];
  specs: string[];
  specFiles: ProductSpecFile[];
};

export const categoryLabels: Record<ProductCategory, string> = {
  agriculture: "Agriculture Automation",
  esp: "ESP HVR Controller",
  "gas-monitoring": "Gas Monitoring",
  embedded: "Embedded Solutions",
};

export const categories = catalog.categories as {
  id: ProductCategory;
  label: string;
  description: string;
  image: string;
}[];

export const products = catalog.products as Product[];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory | "all"): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export const heroSlides = [
  {
    title: "Electronics & IoT That Power Industry",
    subtitle: "From VLSI design to embedded systems — engineered for reliability.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600&q=80",
    cta: { label: "Explore Products", href: "/products" },
  },
  {
    title: "Smart Agriculture Solutions",
    subtitle: "IoT automation for precision farming and sustainable crop management.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1600&q=80",
    cta: { label: "View Agriculture Line", href: "/products?category=agriculture" },
  },
  {
    title: "Industrial Gas & Power Control",
    subtitle: "EasyMon and EasyCon — built for safety, compliance, and 24/7 operation.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1600&q=80",
    cta: { label: "Get a Quote", href: "/contact" },
  },
];

export const features = [
  {
    title: "Performance & Reliability",
    description:
      "Every EasyGo product is engineered for continuous operation in demanding industrial environments. Rigorous testing and quality assurance ensure consistent performance over years of deployment.",
    icon: "gauge" as const,
  },
  {
    title: "Best Quality",
    description:
      "We exceed industry standards in electronic product design and manufacturing. Each board is meticulously crafted for safety, efficiency, and durability in commercial and residential applications.",
    icon: "award" as const,
  },
  {
    title: "Technological Innovation",
    description:
      "Our R&D in VLSI and embedded systems drives transformative solutions — from IoT agriculture to gas monitoring — helping businesses streamline operations and reduce costs.",
    icon: "cpu" as const,
  },
];