import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { categoryLabels } from "@/data/products";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="group overflow-hidden flex flex-col h-full hover:shadow-card transition-all hover:-translate-y-1">
      <div className="aspect-[4/3] overflow-hidden border-b">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <CardContent className="flex-1 p-4">
        <Badge variant="outline" className="mb-2 text-xs">
          {categoryLabels[product.category]}
        </Badge>
        <h3 className="font-heading font-semibold group-hover:text-primary transition-colors">{product.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{product.shortDescription}</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button asChild variant="outline" size="sm" className="w-full">
          <Link to={`/products/${product.slug}`}>Learn More</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}