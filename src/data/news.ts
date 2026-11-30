export type NewsItem = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
};

export const newsItems: NewsItem[] = [
  {
    id: "relocation",
    title: "Relocation to New Office Space",
    excerpt:
      "EasyGo Technologies has moved to our new headquarters at Gera's Imperium Rise, Hinjewadi Phase 2, Pune — expanding our R&D and manufacturing capabilities.",
    date: "2025-07-08",
    category: "Company",
  },
  {
    id: "esp-launch",
    title: "EasyCon ESP Controller — Next Generation Launch",
    excerpt:
      "Our latest ESP controller offers precision power management for pollution control systems with enhanced reliability and compliance monitoring.",
    date: "2025-05-15",
    category: "Products",
  },
  {
    id: "agri-iot",
    title: "Agriculture Automation Solutions Expanded",
    excerpt:
      "New IoT modules for smart irrigation, soil monitoring, and remote crop management — designed for Indian agricultural conditions.",
    date: "2025-03-20",
    category: "Innovation",
  },
];