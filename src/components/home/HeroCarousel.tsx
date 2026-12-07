import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides } from "@/data/products";
import { fetchHomeImages } from "@/lib/api/services";
import { Button } from "@/components/ui/button";

export function HeroCarousel() {
  const [homeImages, setHomeImages] = useState<string[]>([]);

  useEffect(() => {
    fetchHomeImages().then(setHomeImages);
  }, []);

  const slides = useMemo(
    () =>
      heroSlides.map((slide, i) => ({
        ...slide,
        image: homeImages[i % homeImages.length] || slide.image,
      })),
    [homeImages],
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="relative overflow-hidden bg-surface-dark">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {slides.map((slide, i) => (
            <div key={i} className="relative min-w-0 flex-[0_0_100%]">
              <div
                className="
                  relative w-full
                  h-[min(52vh,22rem)]
                  sm:h-[min(50vh,26rem)]
                  md:h-auto md:aspect-[21/8] md:max-h-[min(56vh,560px)]
                "
              >
                <img
                  src={slide.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25 md:via-black/50 md:to-transparent" />
                <div className="absolute inset-0 flex items-end pb-8 pt-12 sm:items-center sm:pb-0 sm:pt-0">
                  <div className="container px-4 sm:px-6">
                    <div className="max-w-xl text-white animate-fade-in pr-12 sm:pr-0">
                      <h2 className="font-heading text-xl font-bold leading-snug sm:text-3xl md:text-5xl md:leading-tight">
                        {slide.title}
                      </h2>
                      <p className="mt-2 text-sm text-white/85 sm:mt-4 sm:text-lg">{slide.subtitle}</p>
                      <Button asChild variant="hero" size="sm" className="mt-4 sm:mt-8 md:h-11 md:px-8 md:text-base">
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

      <div className="absolute bottom-3 right-3 flex gap-1.5 sm:bottom-6 sm:right-6 sm:gap-2">
        <Button
          variant="outline"
          size="icon"
          onClick={scrollPrev}
          className="h-8 w-8 sm:h-10 sm:w-10 bg-white/10 border-white/30 text-white hover:bg-white/20"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={scrollNext}
          className="h-8 w-8 sm:h-10 sm:w-10 bg-white/10 border-white/30 text-white hover:bg-white/20"
          aria-label="Next slide"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </section>
  );
}