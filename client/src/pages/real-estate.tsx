import { useRef, useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { RealEstateHeroSection } from "@/components/real-estate/hero-section";
import { RealEstateProblemSection } from "@/components/real-estate/problem-section";
import { RealEstatePainPointBadge } from "@/components/real-estate/pain-point-badge";
import { RealEstateHowItWorksSection } from "@/components/real-estate/how-it-works-section";
import { RealEstateConsolePlaygroundSection } from "@/components/real-estate/console-playground-section";
import { RealEstateROICalculator } from "@/components/real-estate/roi-calculator";
import { RealEstateFAQSection } from "@/components/real-estate/faq-section";
import { FooterGeneral } from "@/components/footer-general";
import { RealEstateConsultationModal } from "@/components/real-estate/consultation-modal";
import { RealEstateExitIntentPopup } from "@/components/real-estate/exit-intent-popup";

export default function RealEstate() {
  const demoRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Grunt AI - Find, Separate, Serious. Win more commissions";
  }, []);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPricing = () => {
    pricingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToFAQ = () => {
    const faqSection = document.getElementById('faq-section');
    faqSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Navbar onScrollToDemo={scrollToDemo} onScrollToPricing={scrollToPricing} />

      <RealEstateHeroSection onScrollToDemo={scrollToDemo} onScrollToPricing={scrollToPricing} />
      <RealEstateProblemSection />
      <RealEstateHowItWorksSection />

      <div ref={demoRef}>
        <RealEstateConsolePlaygroundSection />
      </div>

      <RealEstateROICalculator />

      <RealEstatePainPointBadge />

      <div ref={pricingRef}>
        <RealEstateFAQSection />
      </div>

      <FooterGeneral 
        onScrollToDemo={scrollToDemo} 
        onScrollToPricing={scrollToPricing} 
        onScrollToIntegrations={scrollToDemo}
        onScrollToTestimonials={scrollToDemo}
        onScrollToFAQ={scrollToFAQ} 
      />

      <RealEstateConsultationModal />
      <RealEstateExitIntentPopup />
    </div>
  );
}
