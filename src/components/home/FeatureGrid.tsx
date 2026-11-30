import { Gauge, Award, Cpu } from "lucide-react";
import { features } from "@/data/products";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const icons = {
  gauge: Gauge,
  award: Award,
  cpu: Cpu,
};

export function FeatureGrid() {
  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading text-3xl font-bold md:text-4xl">Our Features</h2>
          <p className="mt-3 text-muted-foreground">
            Engineering excellence across every product we design and manufacture.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = icons[feature.icon];
            return (
              <Card key={feature.title} className="border-t-4 border-t-primary">
                <CardHeader>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}