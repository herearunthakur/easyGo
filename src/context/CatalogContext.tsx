import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { categories as staticCategories, products as staticProducts } from "@/data/products";
import type { Product, ProductCategory } from "@/data/products";
import { fetchProducts } from "@/lib/api/services";

type CatalogContextValue = {
  products: Product[];
  loading: boolean;
  getProductBySlug: (slug: string) => Product | undefined;
  getProductsByCategory: (category: ProductCategory | "all") => Product[];
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(staticProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const next = await fetchProducts();
      if (!cancelled) {
        setProducts(next);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<CatalogContextValue>(
    () => ({
      products,
      loading,
      getProductBySlug: (slug) => products.find((p) => p.slug === slug),
      getProductsByCategory: (category) =>
        category === "all" ? products : products.filter((p) => p.category === category),
    }),
    [products, loading],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) throw new Error("useCatalog must be used within CatalogProvider");
  return ctx;
}

/** Category nav metadata (static labels); product images come from catalog snapshot. */
export function useCategoryNav() {
  return staticCategories;
}