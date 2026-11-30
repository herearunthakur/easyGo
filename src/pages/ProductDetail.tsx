import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { PageMeta } from "@/components/PageMeta";
import { getProductBySlug, products, categoryLabels } from "@/data/products";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/products/ProductCard";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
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
        <div className="aspect-[21/9] max-h-[400px] overflow-hidden">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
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
            <div>
              <h2 className="font-heading text-xl font-semibold">Overview</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold">Specifications</h2>
              <ul className="mt-4 space-y-2">
                {product.specs.map((spec) => (
                  <li key={spec} className="flex items-start gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold">Applications</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {product.applications.map((app) => (
                  <Badge key={app} variant="secondary">
                    {app}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <aside className="rounded-lg border bg-card p-6 h-fit shadow-card">
            <h3 className="font-heading font-semibold">Request a Quote</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Interested in {product.name}? Contact our team for pricing and custom configurations.
            </p>
            <Button asChild variant="hero" className="w-full mt-6">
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
