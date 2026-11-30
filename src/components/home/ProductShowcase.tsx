import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/products";
import { Card, CardContent } from "@/components/ui/card";

export function ProductShowcase() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-heading text-3xl font-bold md:text-4xl">Our Products</h2>
            <p className="mt-2 text-muted-foreground">Solutions across agriculture, industry, and embedded systems.</p>
          </div>
          <Link to="/products" className="text-primary font-medium flex items-center gap-1 hover:underline">
            View all products <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/products?category=${cat.id}`}>
              <Card className="group overflow-hidden h-full hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.label}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-heading font-semibold group-hover:text-primary transition-colors">{cat.label}</h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{cat.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}