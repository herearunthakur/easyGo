import { Link, useParams } from "react-router-dom";
import { ArrowLeft, FileText } from "lucide-react";
import { PageMeta } from "@/components/PageMeta";
import { useCatalog } from "@/context/CatalogContext";
import { categoryLabels } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/products/ProductCard";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { getProductBySlug, products } = useCatalog();
  const product = slug ? getProductBySlug(slug) : undefined;

  if (!product) {
    return (
      <div className="container py-24 text-center">
        <h1 className="font-heading text-2xl font-bold">Product not found</h1>
        <Button asChild className="mt-4">
          <Link to="/products">Back to Products</Link>
        </Button>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  return (
    <>
      <PageMeta title={product.name} description={product.shortDescription} />

      <section className="relative">
        <div className="aspect-[21/9] max-h-[400px] overflow-hidden bg-muted">
          <img src={product.image} alt={product.name} className="h-full w-full object-contain bg-white" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
        </div>
        <div className="container relative -mt-20 pb-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-1 text-sm text-white/90 hover:text-white mb-4"
          >
            <ArrowLeft className="h-4 w-4" /> Back to products
          </Link>
          <Badge className="mb-3">{categoryLabels[product.category]}</Badge>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-white">{product.name}</h1>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            {product.images.length > 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {product.images.map((src) => (
                  <div key={src} className="aspect-square rounded-lg border overflow-hidden bg-white">
                    <img src={src} alt="" className="h-full w-full object-contain" loading="lazy" />
                  </div>
                ))}
              </div>
            )}

            <div>
              <h2 className="font-heading text-xl font-semibold mb-4">Product Details</h2>
              <div
                className="product-content"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
            </div>

            {product.specFiles.length > 0 && (
              <div>
                <h2 className="font-heading text-xl font-semibold mb-4">Downloads</h2>
                <ul className="space-y-2">
                  {product.specFiles
                    .filter((f) => f.url)
                    .map((file) => (
                      <li key={file.url}>
                        <a
                          href={file.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                        >
                          <FileText className="h-4 w-4" />
                          {file.name}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="rounded-lg border bg-card p-6 h-fit shadow-card space-y-4">
            <h3 className="font-heading font-semibold">Request a Quote</h3>
            <p className="text-sm text-muted-foreground">
              Interested in {product.name}? Contact our team for pricing and custom configurations.
            </p>
            <Button asChild variant="hero" className="w-full">
              <Link to="/contact">Get a Quote</Link>
            </Button>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-muted/50 py-12 md:py-16">
          <div className="container">
            <h2 className="font-heading text-2xl font-bold mb-8">Related Products</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}