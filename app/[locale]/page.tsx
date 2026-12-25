import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/hero-section";
import { MetricsStripSection } from "@/components/metrics-strip-section";
import AboutSection from "@/components/about-section";
import { FeaturedChampionVideoSection } from "@/components/featured-champion-video-section";
import TournamentWinnersCarousel from "@/components/tournament-winners-carousel";
import WhyChooseUsSection from "@/components/why-choose-us";
import PartiesSection from "@/components/parties-section";
import ActivitiesSection from "@/components/activities-section";
import GallerySection from "@/components/gallery-section";
import VideoTestimonialsSection from "@/components/video-testimonials-section";
import TestimonialsSection from "@/components/testimonials-section";
import FaqSection from "@/components/faq-section";
import CtaSection from "@/components/cta-section";
import FestiveHomepageBanner from "@/components/festive/festive-homepage-banner";
import FestiveDecemberSection from "@/components/festive/festive-december-section";
import NewYearChallengeSection from "@/components/festive/new-year-challenge-section";

type Props = {
  params: {
    locale: string;
  };
};

export default function HomePage({ params }: Props) {
  const { locale } = params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen">
      <FestiveHomepageBanner />
      <HeroSection />
      <MetricsStripSection />
      <AboutSection />
      {/* Featured Champion Video: Atharva Kudva 🇺🇸 Tournament Winner */}
      <FeaturedChampionVideoSection />
      {/* Tournament Winners Scrolling Carousel */}
      <TournamentWinnersCarousel />
      {/* Temporary Christmas & New Year 2027 Makeover Sections */}
      <FestiveDecemberSection />
      <NewYearChallengeSection />
      <WhyChooseUsSection />
      <PartiesSection />
      <ActivitiesSection />
      <GallerySection />
      <VideoTestimonialsSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
    </div>
  );
}
