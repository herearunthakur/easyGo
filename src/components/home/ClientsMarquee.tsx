import { useEffect, useState } from "react";
import { fetchClientLogos } from "@/lib/api/services";

export function ClientsMarquee() {
  const [logos, setLogos] = useState<string[]>([]);

  useEffect(() => {
    fetchClientLogos().then(setLogos);
  }, []);

  const items = logos.length > 0 ? [...logos, ...logos] : [];

  return (
    <section className="py-16 md:py-20 overflow-hidden">
      <div className="container mb-8 text-center">
        <h2 className="font-heading text-3xl font-bold md:text-4xl">Our Satisfied Clients</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Trusted by industry leaders across India.
        </p>
      </div>

      {logos.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground">Client logos loading…</p>
      ) : (
        <div className="relative">
          <div className="flex animate-marquee gap-8 w-max items-center">
            {items.map((src, i) => (
              <div
                key={`${src}-${i}`}
                className="flex h-20 w-40 shrink-0 items-center justify-center rounded-lg border bg-white px-4"
              >
                <img src={src} alt="" className="max-h-14 max-w-full object-contain" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}