import type { CareerPosition } from "@/data/careers";
import { careerPositions } from "@/data/careers";
import type { NewsItem } from "@/data/news";
import { newsItems as fallbackNews } from "@/data/news";
import type { Product } from "@/data/products";
import { products as fallbackProducts } from "@/data/products";
import { apiUrl } from "@/config/api";
import { getJson, postFormData, postJson } from "./client";
import {
  assetUrl,
  mapApiProducts,
  mapVacancyToCareer,
  mapValueToEvent,
  mapValueToNews,
  type EventItem,
} from "./transform";
import type {
  ApiClientLogo,
  ApiDirector,
  ApiHomeImage,
  ApiRawProduct,
  ApiVacancy,
  ApiValueItem,
  ContactPayload,
  ContactResponse,
  VisitorsResponse,
  WarrantySearchResult,
} from "./types";

export async function fetchProducts(): Promise<Product[]> {
  try {
    const raw = await getJson<ApiRawProduct[]>("/api/products.php");
    if (!Array.isArray(raw) || raw.length === 0) return fallbackProducts;
    return mapApiProducts(raw);
  } catch {
    return fallbackProducts;
  }
}

export async function fetchVacancies(): Promise<{
  positions: CareerPosition[];
  fromApi: boolean;
}> {
  try {
    const raw = await getJson<ApiVacancy[]>("/api/vacancies.php");
    if (!Array.isArray(raw) || raw.length === 0) {
      return { positions: careerPositions, fromApi: false };
    }
    return { positions: raw.map(mapVacancyToCareer), fromApi: true };
  } catch {
    return { positions: careerPositions, fromApi: false };
  }
}

export async function fetchNewsItems(): Promise<NewsItem[]> {
  try {
    const raw = await getJson<ApiValueItem[]>("/api/values.php");
    if (!Array.isArray(raw) || raw.length === 0) return fallbackNews;
    return raw.map(mapValueToNews);
  } catch {
    return fallbackNews;
  }
}

export async function fetchEvents(): Promise<EventItem[]> {
  try {
    const raw = await getJson<ApiValueItem[]>("/api/values.php");
    if (!Array.isArray(raw) || raw.length === 0) {
      return fallbackNews.map((n) => ({
        ...n,
        body: n.excerpt,
        image: "",
      }));
    }
    return raw.map(mapValueToEvent);
  } catch {
    return fallbackNews.map((n) => ({
      ...n,
      body: n.excerpt,
      image: "",
    }));
  }
}

export async function fetchClientLogos(): Promise<string[]> {
  try {
    const raw = await getJson<ApiClientLogo[]>("/api/clients.php");
    if (!Array.isArray(raw)) return [];
    return raw.map((c) => assetUrl(`/uploads/${c.image_name}`));
  } catch {
    return [];
  }
}

export async function fetchHomeImages(): Promise<string[]> {
  try {
    const raw = await getJson<ApiHomeImage[]>("/api/images.php");
    if (!Array.isArray(raw)) return [];
    return raw.map((i) => i.imageUrl).filter(Boolean);
  } catch {
    return [];
  }
}

export async function fetchDirectors(): Promise<ApiDirector[]> {
  try {
    return await getJson<ApiDirector[]>("/api/directors.php");
  } catch {
    return [];
  }
}

export function submitContact(payload: ContactPayload) {
  return postJson<ContactResponse>("/api/contactus.php", payload);
}

export function registerWarranty(form: FormData) {
  return postFormData<{ message?: string }>("/api/warranty.php/register", form);
}

export async function searchWarranty(query: string): Promise<WarrantySearchResult | null> {
  const res = await fetch(`${apiUrl("/api/warranty.php/search")}?query=${encodeURIComponent(query)}`);
  const data = (await res.json().catch(() => null)) as WarrantySearchResult | { error?: string } | null;
  if (!res.ok || !data || typeof data !== "object" || "error" in data) return null;
  return data as WarrantySearchResult;
}

export function submitJobApplication(form: FormData) {
  return postFormData<{ message?: string }>("/api/applynow.php", form);
}

export async function fetchVisitorCount(): Promise<number | null> {
  try {
    await fetch(apiUrl("/api/visitors.php/increment"), { method: "POST" });
    const after = await getJson<VisitorsResponse>("/api/visitors.php");
    return after.count;
  } catch {
    try {
      const data = await getJson<VisitorsResponse>("/api/visitors.php");
      return data.count;
    } catch {
      return null;
    }
  }
}