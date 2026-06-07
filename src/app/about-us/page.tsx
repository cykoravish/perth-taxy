import AboutContentSection from "@/components/about/AboutContentSection";
import CTABanner from "@/components/about/CTABanner";
import FeaturesGrid from "@/components/about/FeaturesGrid";
import HappyCustomers from "@/components/about/HappyCustomers";
import IntroSection from "@/components/about/IntroSection";
import PageHero from "@/components/about/PageHero";
import StatsBar from "@/components/about/StatsBar";
import Footer from "@/components/home/Footer";

export default function AboutPage() {
  return (
    <>
      <PageHero />
      <IntroSection />
      <AboutContentSection />
      <FeaturesGrid />
      <CTABanner />
      <StatsBar />
      <HappyCustomers />
      <Footer />
    </>
  );
}
