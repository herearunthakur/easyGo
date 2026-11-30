import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="bg-gradient-cta py-14 md:py-16">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="text-primary-foreground">
          <h2 className="font-heading text-2xl md:text-3xl font-bold">
            Ready to discuss your project?
          </h2>
          <p className="mt-2 text-primary-foreground/90">
            Get in touch for custom solutions, quotes, or technical consultations.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 justify-center">
          <Button asChild size="lg" variant="secondary">
            <Link to="/contact">Get a Quote</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-white/10 border-white/40 text-white hover:bg-white/20">
            <Link to="/products">Browse Products</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}