import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import CharactersGallerySection from "@/components/landing/CharactersGallerySection";
import FeaturedCompanionSection from "@/components/landing/FeaturedCompanionSection";
import PromisedParadiseSection from "@/components/landing/PromisedParadiseSection";
import TimelineSection from "@/components/landing/TimelineSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import QuotesMarqueeSection from "@/components/landing/QuotesMarqueeSection";
import QuoteSection from "@/components/landing/QuoteSection";
import FooterSection from "@/components/landing/FooterSection";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <HeroSection />
      <AboutSection />
      <CharactersGallerySection />
      <FeaturedCompanionSection />
      <PromisedParadiseSection />
      <TimelineSection />
      <FeaturesSection />
      <QuotesMarqueeSection />
      <QuoteSection />
      <FooterSection />
    </main>
  );
}
