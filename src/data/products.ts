export type ProductCategory = "agriculture" | "esp" | "gas-monitoring" | "embedded" | "security";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  image: string;
  specs: string[];
  applications: string[];
};

export const categoryLabels: Record<ProductCategory, string> = {
  agriculture: "Agriculture Automation",
  esp: "ESP HVR Controller",
  "gas-monitoring": "Gas Monitoring",
  embedded: "Embedded Solutions",
  security: "Security & Monitoring",
};

export const categories: { id: ProductCategory; label: string; description: string; image: string }[] = [
  {
    id: "agriculture",
    label: "Agriculture Automation",
    description: "Smart IoT solutions for precision farming, irrigation control, and crop monitoring.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
  },
  {
    id: "esp",
    label: "ESP HVR Controller",
    description: "Precision power control for pollution control systems and industrial ESP applications.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
  },
  {
    id: "gas-monitoring",
    label: "Gas Monitoring",
    description: "Reliable gas detection systems for industrial safety and regulatory compliance.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80",
  },
  {
    id: "embedded",
    label: "Embedded Solutions",
    description: "Custom VLSI and embedded system design for mission-critical applications.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
  },
];

export const products: Product[] = [
  {
    slug: "easycon-esp",
    name: "EasyCon — ESP Controller",
    category: "esp",
    shortDescription: "Precise power control for pollution control systems.",
    description:
      "EasyCon is an ESP controller offering precise power control for pollution control systems, ensuring efficient operation and regulatory compliance. Built for 24/7 industrial environments.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    specs: ["Multi-phase SCR control", "Real-time power monitoring", "Industrial-grade enclosure", "RS-485 / Modbus support"],
    applications: ["Cement plants", "Steel mills", "Power plants", "Chemical processing"],
  },
  {
    slug: "easymon-gas",
    name: "EasyMon — Gas Monitoring System",
    category: "gas-monitoring",
    shortDescription: "Industrial gas detection with real-time alerts.",
    description:
      "EasyMon is a gas monitoring system designed for reliable and efficient gas detection in industrial environments, ensuring safety and compliance with regulations.",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80",
    specs: ["Multi-sensor support", "Configurable alarm thresholds", "Data logging", "Wireless connectivity options"],
    applications: ["Manufacturing floors", "Warehouses", "Laboratories", "Mining operations"],
  },
  {
    slug: "easypulse-scr",
    name: "EasyPulse — SCR Firing Card",
    category: "esp",
    shortDescription: "Precision SCR firing control for power management.",
    description:
      "EasyPulse enhances industrial power management by precisely controlling SCR firing for optimal performance and energy efficiency.",
    image: "https://images.unsplash.com/photo-1558449028-b514a8d6a967?w=800&q=80",
    specs: ["Phase-angle firing control", "Overcurrent protection", "Diagnostic LED indicators", "Compact PCB design"],
    applications: ["Heating systems", "Motor drives", "Power supplies", "Industrial furnaces"],
  },
  {
    slug: "agri-smart-irrigation",
    name: "Agriculture Smart Irrigation Controller",
    category: "agriculture",
    shortDescription: "Automated irrigation based on soil and weather data.",
    description:
      "IoT-enabled irrigation controller that optimizes water usage using soil moisture sensors, weather forecasts, and remote scheduling via mobile app.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
    specs: ["Soil moisture integration", "Remote scheduling", "SMS/WhatsApp alerts", "Solar power option"],
    applications: ["Farms", "Greenhouses", "Orchards", "Hydroponic systems"],
  },
  {
    slug: "motion-detector",
    name: "Motion Detector",
    category: "security",
    shortDescription: "PIR-based motion detection for security systems.",
    description:
      "An essential security tool that detects movement within its range, ensuring enhanced safety and surveillance for residential and commercial premises.",
    image: "https://images.unsplash.com/photo-1558002038-105d7a7a8c2f?w=800&q=80",
    specs: ["Wide detection angle", "Adjustable sensitivity", "Low power consumption", "Easy wall mounting"],
    applications: ["Home security", "Office surveillance", "Warehouse monitoring", "Perimeter detection"],
  },
  {
    slug: "auto-power-switch",
    name: "Auto Power Switch",
    category: "embedded",
    shortDescription: "Energy-efficient automatic lighting control.",
    description:
      "An innovative solution for energy-efficient lighting control. Enhance convenience and save energy with our automatic light switch for commercial and residential use.",
    image: "https://images.unsplash.com/photo-1558449028-b514a8d6a967?w=800&q=80",
    specs: ["Ambient light sensing", "Timer override", "Universal voltage range", "Compact form factor"],
    applications: ["Corridors", "Parking areas", "Outdoor lighting", "Commercial buildings"],
  },
  {
    slug: "ftc-card",
    name: "Feed Through Capacitor (FTC) Card",
    category: "embedded",
    shortDescription: "EMI suppression for sensitive electronic equipment.",
    description:
      "FTC cards mitigate high-frequency electromagnetic interference in circuits, crucial for ensuring optimal performance of sensitive equipment across industries.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    specs: ["Wide frequency attenuation", "High current rating", "Shielded enclosure", "Custom configuration available"],
    applications: ["Medical devices", "Telecom equipment", "Military electronics", "Test & measurement"],
  },
  {
    slug: "cctv-cables",
    name: "EasyGo CCTV Wires & Cables",
    category: "security",
    shortDescription: "99.99% pure copper surveillance cabling.",
    description:
      "Our CCTV wires and cables are manufactured using the purest form of copper with 99.99% purity, ensuring reliable signal transmission for surveillance systems.",
    image: "https://images.unsplash.com/photo-1558002038-105d7a7a8c2f?w=800&q=80",
    specs: ["99.99% pure copper", "Multiple gauge options", "UV-resistant jacket", "Long-distance capable"],
    applications: ["CCTV installations", "Security systems", "Data centers", "Industrial monitoring"],
  },
];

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

export const careerPositions = [
  {
    id: "embedded-engineer",
    title: "Embedded Systems Engineer",
    department: "R&D",
    type: "Full-time",
    location: "Pune, India",
  },
  {
    id: "hardware-designer",
    title: "Hardware Design Engineer",
    department: "Product Engineering",
    type: "Full-time",
    location: "Pune, India",
  },
  {
    id: "qa-engineer",
    title: "Quality Assurance Engineer",
    department: "Operations",
    type: "Full-time",
    location: "Pune, India",
  },
];