import { useRef, useEffect } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { RealEstateNavbar } from "@/components/real-estate/navbar";

import { RealEstateHeroSection } from "@/components/real-estate/hero-section";
import { RealEstateStatsSection } from "@/components/real-estate/stats-section";
import { RealEstateProblemSection } from "@/components/real-estate/problem-section";
import { RealEstateHowItWorksSection } from "@/components/real-estate/how-it-works-section";
import { RealEstateConsolePlaygroundSection } from "@/components/real-estate/console-playground-section";
import { RealEstateLiveChatPreview } from "@/components/real-estate/live-chat-preview";

import { RealEstateDemoInterface } from "@/components/real-estate/demo-interface";

import { RealEstateBenefitsSection } from "@/components/real-estate/benefits-section";
import { RealEstateTestimonialsSection } from "@/components/real-estate/testimonials-section";
import { RealEstateROICalculator } from "@/components/real-estate/roi-calculator";
import RealEstatePricingSection from "@/components/real-estate/pricing-section";
import { RealEstateFAQSection } from "@/components/real-estate/faq-section";

import { RealEstateFooter } from "@/components/real-estate/footer";
import { RealEstateConsultationModal } from "@/components/real-estate/consultation-modal";

export default function RealEstate() {
  const { t } = useLanguage();
  const demoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "SalesAgent AI for Real Estate | Win More Commission With AI";
  }, []);
  const integrationsRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToIntegrations = () => {
    integrationsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPricing = () => {
    pricingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTestimonials = () => {
    testimonialsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToFAQ = () => {
    const faqSection = document.getElementById('faq-section');
    faqSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <RealEstateNavbar onScrollToDemo={scrollToDemo} />

      <RealEstateHeroSection onScrollToDemo={scrollToDemo} onScrollToPricing={scrollToPricing} />
      <RealEstateStatsSection />
      <RealEstateProblemSection />
      <RealEstateHowItWorksSection />
      <RealEstateConsolePlaygroundSection />
      <RealEstateLiveChatPreview onScrollToDemo={scrollToDemo} />

      {/* Multi-Platform Support Section */}
      <section ref={integrationsRef} className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-4 sm:px-0">
              {t("platform-title")}
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              {t("platform-subtitle")}
            </p>
          </div>
          
          {/* Platform Icons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8 items-center justify-center max-w-6xl mx-auto w-full">
            {/* WhatsApp */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.109"/>
                </svg>
              </div>
              <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 text-center">WhatsApp</h3>
            </div>
            
            {/* Telegram */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-blue-50 hover:bg-blue-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.820 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </div>
              <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 text-center">Telegram</h3>
            </div>
            
            {/* Instagram */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 transition-all duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 text-center">Instagram</h3>
            </div>
            
            {/* Facebook Messenger */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-blue-50 hover:bg-blue-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.975 18.627 0 12 0zm1.193 14.963l-3.056-3.259-5.963 3.259L10.733 8l3.13 3.259L19.764 8l-6.571 6.963z"/>
                </svg>
              </div>
              <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 text-center">Messenger</h3>
            </div>
            
            {/* SMS */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 text-center">SMS</h3>
            </div>
            
            {/* Website Widget */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gray-700 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h3 className="text-xs sm:text-sm lg:text-base font-semibold text-gray-900 text-center">Website</h3>
            </div>
          </div>
          
          {/* Call to Action Section */}
          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 mb-6">
              Ready to close deals while you sleep?
            </p>
            <Button
              onClick={scrollToDemo}
              size="lg"
              className="bg-blue-600 text-white px-8 py-4 font-semibold text-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg"
            >
              See It In Action Below ↓
            </Button>
          </div>
        </div>
      </section>

      <div ref={demoRef}>
        <RealEstateDemoInterface />
      </div>

      <RealEstateBenefitsSection />
      
      <div ref={testimonialsRef}>
        <RealEstateTestimonialsSection />
      </div>

      <RealEstateROICalculator />

      <div ref={pricingRef}>
        <RealEstatePricingSection />
      </div>

      <RealEstateFAQSection />

      <RealEstateFooter onScrollToDemo={scrollToDemo} onScrollToIntegrations={scrollToIntegrations} onScrollToPricing={scrollToPricing} onScrollToTestimonials={scrollToTestimonials} onScrollToFAQ={scrollToFAQ} />

      <RealEstateConsultationModal />
    </div>
  );
}