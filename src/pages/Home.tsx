import { PageMeta } from "@/components/PageMeta";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { NewsSection } from "@/components/home/NewsSection";
import { ClientsMarquee } from "@/components/home/ClientsMarquee";
import { CtaBand } from "@/components/home/CtaBand";

export default function Home() {
  return (
    <>
      <PageMeta
        title="Home"
        description="EasyGo Technologies — electronics and IoT product design and manufacturing in Pune, India."
      />
      <HeroCarousel />
      <AboutTeaser />
      <FeatureGrid />
      <ProductShowcase />
      <NewsSection />
      <ClientsMarquee />
      <CtaBand />
    </>
  );
}