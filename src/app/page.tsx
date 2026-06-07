import AboutSection from "@/components/home/Aboutsection";
import FAQSection from "@/components/home/Faqsection";
import FleetSection from "@/components/home/Fleetsection";
import Footer from "@/components/home/Footer";
import HeroSection from "@/components/home/HeroSection";
import HowToBookSection from "@/components/home/Howtobooksection";
import ServicesSection from "@/components/home/Servicessection";
import WhyChooseUsSection from "@/components/home/Whychooseussection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection /> 
      <FleetSection />
      <HowToBookSection />
      <WhyChooseUsSection />
      <FAQSection />
      <Footer />
    </>
  );
}
