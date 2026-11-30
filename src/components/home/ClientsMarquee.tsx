const placeholderClients = Array.from({ length: 8 }, (_, i) => `Client ${i + 1}`);

export function ClientsMarquee() {
  const items = [...placeholderClients, ...placeholderClients];

  return (
    <section className="py-16 md:py-20 overflow-hidden">
      <div className="container mb-8 text-center">
        <h2 className="font-heading text-3xl font-bold md:text-4xl">Our Satisfied Clients</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Trusted by industry leaders — client logos coming soon.
        </p>
      </div>

      <div className="relative">
        <div className="flex animate-marquee gap-6 w-max">
          {items.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex h-20 w-40 shrink-0 items-center justify-center rounded-lg border bg-muted/50 text-sm font-medium text-muted-foreground"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}