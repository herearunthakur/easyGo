import { API_BASE_URL } from "@/config/api";
import type { CareerPosition } from "@/data/careers";
import type { NewsItem } from "@/data/news";
import type { Product, ProductCategory } from "@/data/products";
import type { ApiRawProduct, ApiVacancy, ApiValueItem } from "./types";

const deptMap: Record<string, ProductCategory> = {
  agriculture: "agriculture",
  espcontroller: "esp",
  gasmonitor: "gas-monitoring",
  embeddedsystem: "embedded",
};

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}

function stripHtml(html: string): string {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return text.length > 200 ? `${text.slice(0, 200)}...` : text;
}

const uploadsUrl = (filename: string) => `${API_BASE_URL}/uploads/${filename}`;

export function mapApiProducts(raw: ApiRawProduct[]): Product[] {
  const usedSlugs = new Set<string>();

  return raw.map((p) => {
    let slug = slugify(p.name);
    if (usedSlugs.has(slug)) slug = `${slug}-${p.id}`;
    usedSlugs.add(slug);

    const category = deptMap[p.department] ?? "embedded";
    const images = (p.photo ?? []).map(uploadsUrl);
    const image = images[0] ?? "";
    const specFiles = (p.specification ?? [])
      .filter((s) => s.filename)
      .map((s) => ({ name: s.name, url: uploadsUrl(s.filename) }));

    return {
      id: p.id,
      slug,
      name: p.name,
      category,
      department: p.department,
      shortDescription: stripHtml(p.description || ""),
      descriptionHtml: p.description || "",
      image,
      images,
      specs: specFiles.map((s) => s.name),
      specFiles,
    };
  });
}

export function mapVacancyToCareer(v: ApiVacancy, index: number): CareerPosition {
  const id = slugify(v.jobRole) || `vacancy-${index}`;
  const desc = v.jobDescription?.trim() ?? "";
  const asHtml = desc.includes("<") ? desc : `<p>${desc.replace(/\n/g, "</p><p>")}</p>`;

  return {
    id,
    title: v.jobRole,
    department: "Open role",
    type: "Full-time",
    location: "Pune, India",
    summary: stripHtml(asHtml),
    descriptionHtml: asHtml,
  };
}

export function mapValueToNews(v: ApiValueItem): NewsItem {
  const excerpt = v.description.replace(/\r\n/g, "\n").split("\n").find(Boolean)?.trim() ?? "";
  return {
    id: String(v.id),
    title: v.title,
    excerpt: excerpt.length > 220 ? `${excerpt.slice(0, 220)}...` : excerpt,
    date: "2025-07-08",
    category: "News",
  };
}

export type EventItem = {
  id: string;
  title: string;
  excerpt: string;
  body: string;
  image: string;
  date: string;
  category: string;
};

export function mapValueToEvent(v: ApiValueItem): EventItem {
  const news = mapValueToNews(v);
  return {
    ...news,
    body: v.description,
    image: assetUrl(v.image),
  };
}

export function assetUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}