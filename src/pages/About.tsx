import { Leaf, Zap, Wind, Cpu } from "lucide-react";
import { PageMeta } from "@/components/PageMeta";
import { categories } from "@/data/products";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CtaBand } from "@/components/home/CtaBand";

const verticalIcons = {
  agriculture: Leaf,
  esp: Zap,
  "gas-monitoring": Wind,
  embedded: Cpu,
};

export default function About() {
  return (
    <>
      <PageMeta
        title="About Us"
        description="Learn about EasyGo Technologies — Pune-based electronics and IoT manufacturer."
      />

      <section className="bg-secondary text-secondary-foreground py-16 md:py-20">
        <div className="container max-w-3xl">
          <h1 className="font-heading text-3xl md:text-4xl font-bold">About EasyGo Technologies</h1>
          <p className="mt-4 text-secondary-foreground/80 leading-relaxed">
            EasyGo Technologies is a Pune-based company specializing in electronic product design
            and manufacturing. Our expertise spans VLSI, embedded systems, power electronics, IoT,
            and industrial automation — delivering solutions that meet the evolving needs of Indian
            industry.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-center mb-12">What We Do</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {categories.map((cat) => {
              const Icon = verticalIcons[cat.id];
              return (
                <Card key={cat.id}>
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle>{cat.label}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{cat.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-muted/50 py-16">
        <div className="container max-w-3xl text-center">
          <h2 className="font-heading text-2xl font-bold">Our Mission</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            To pioneer reliable, innovative electronic solutions that empower businesses across agriculture,
            industry, and infrastructure — building lasting partnerships founded on trust, quality, and
            technological excellence.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}