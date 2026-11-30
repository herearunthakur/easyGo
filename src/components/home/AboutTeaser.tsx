import { Link } from "react-router-dom";
import { company } from "@/data/company";
import { Button } from "@/components/ui/button";

export function AboutTeaser() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-heading text-3xl font-bold md:text-4xl">Who We Are</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              EasyGo Technologies stands at the forefront of electronic product design and manufacturing.
              With pioneering research in VLSI and embedded systems, we push the boundaries of what's possible
              in IoT, industrial automation, and power electronics.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Every product bearing the EasyGo name is built on a relentless pursuit of quality and reliability —
              engineered to exceed expectations and deliver unparalleled performance for the Indian market and beyond.
            </p>
            <Button asChild variant="outline" className="mt-6">
              <Link to="/about">Learn More About Us</Link>
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {company.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border bg-card p-6 text-center shadow-card hover:border-primary/50 transition-colors"
              >
                <p className="font-heading text-3xl font-bold text-primary">{stat.value}</p>
                <p className="mt-2 text-xs text-muted-foreground uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}