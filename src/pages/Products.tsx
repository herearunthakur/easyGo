import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageMeta } from "@/components/PageMeta";
import { CategoryFilter } from "@/components/products/CategoryFilter";
import { ProductGrid } from "@/components/products/ProductGrid";
import { useCatalog } from "@/context/CatalogContext";
import type { ProductCategory } from "@/data/products";

const validCategories = ["agriculture", "esp", "gas-monitoring", "embedded"] as const;

function parseCategory(param: string | null): ProductCategory | "all" {
  if (param && validCategories.includes(param as ProductCategory)) {
    return param as ProductCategory;
  }
  return "all";
}

export default function Products() {
  const { getProductsByCategory } = useCatalog();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<ProductCategory | "all">(
    parseCategory(searchParams.get("category")),
  );

  useEffect(() => {
    setCategory(parseCategory(searchParams.get("category")));
  }, [searchParams]);

  const handleCategoryChange = (cat: ProductCategory | "all") => {
    setCategory(cat);
    if (cat === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filtered = getProductsByCategory(category);

  return (
    <>
      <PageMeta
        title="Products"
        description="Explore EasyGo's range of ESP controllers, gas monitoring, agriculture automation, and embedded solutions."
      />
      <section className="bg-muted/30 py-12 md:py-16 border-b">
        <div className="container">
          <h1 className="font-heading text-3xl md:text-4xl font-bold">Our Products</h1>
          <p className="mt-2 text-muted-foreground max-w-2xl">
            Precision-engineered electronics for industry, agriculture, and embedded applications.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container space-y-8">
          <CategoryFilter active={category} onChange={handleCategoryChange} />
          <ProductGrid products={filtered} />
        </div>
      </section>
    </>
  );
}