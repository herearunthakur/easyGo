import { useCallback } from "react";
import { Link } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/data/products";
import { Button } from "@/components/ui/button";

export function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="relative overflow-hidden bg-surface-dark">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {heroSlides.map((slide, i) => (
            <div key={i} className="relative min-w-0 flex-[0_0_100%]">
              <div className="relative aspect-[16/7] md:aspect-[21/8] max-h-[560px] w-full">
                <img
                  src={slide.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                <div className="absolute inset-0 flex items-center">
                  <div className="container">
                    <div className="max-w-xl text-white animate-fade-in">
                      <h1 className="font-heading text-3xl md:text-5xl font-bold leading-tight">
                        {slide.title}
                      </h1>
                      <p className="mt-4 text-lg text-white/80">{slide.subtitle}</p>
                      <Button asChild variant="hero" size="lg" className="mt-8">
                        <Link to={slide.cta.href}>{slide.cta.label}</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 right-6 flex gap-2">
        <Button variant="outline" size="icon" onClick={scrollPrev} className="bg-white/10 border-white/30 text-white hover:bg-white/20">
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={scrollNext} className="bg-white/10 border-white/30 text-white hover:bg-white/20">
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </section>
  );
}
