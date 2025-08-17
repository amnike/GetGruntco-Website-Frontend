import { useRef } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

import { HeroSection } from "@/components/hero-section";
import { StatsSection } from "@/components/stats-section";
import { ProblemSection } from "@/components/problem-section";
import { LiveChatPreview } from "@/components/live-chat-preview";

import { DemoInterface } from "@/components/demo-interface";

import { BenefitsSection } from "@/components/benefits-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { PricingSection } from "@/components/pricing-section";
import { FAQSection } from "@/components/faq-section";

import { Footer } from "@/components/footer";
import { ConsultationModal } from "@/components/consultation-modal";

export default function Landing() {
  const { t, language, setLanguage } = useLanguage();
  const demoRef = useRef<HTMLDivElement>(null);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full">

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <span className="text-lg sm:text-xl font-bold text-gray-900">{t("brand")}</span>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="hidden sm:flex items-center space-x-2 text-sm font-medium">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-2 py-1 ${language === 'en' ? 'text-primary font-bold' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  EN
                </button>
                <span className="text-gray-400">|</span>
                <button
                  onClick={() => setLanguage('ar')}
                  className={`px-2 py-1 ${language === 'ar' ? 'text-primary font-bold' : 'text-gray-600 hover:text-gray-900'}`}
                >
                  AR
                </button>
              </div>
              <div className="flex sm:hidden items-center space-x-1 text-xs font-medium">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-1 py-1 ${language === 'en' ? 'text-primary font-bold' : 'text-gray-600'}`}
                >
                  EN
                </button>
                <span className="text-gray-400">|</span>
                <button
                  onClick={() => setLanguage('ar')}
                  className={`px-1 py-1 ${language === 'ar' ? 'text-primary font-bold' : 'text-gray-600'}`}
                >
                  AR
                </button>
              </div>
              <Button 
                onClick={scrollToDemo}
                size="sm"
                className="bg-primary text-white hover:bg-primary-dark text-xs sm:text-sm px-3 sm:px-4 py-2"
              >
                {t("cta-header")}
              </Button>
            </div>
          </div>
        </div>
      </header>

      <HeroSection onScrollToDemo={scrollToDemo} />
      <StatsSection />
      <ProblemSection />
      <LiveChatPreview />

      
      <div ref={demoRef}>
        <DemoInterface />
      </div>
      

      <BenefitsSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />

      {/* Final CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t("final-cta-title")}
          </h2>
          <p className="text-xl mb-8 text-green-100">
            {t("final-cta-subtitle")}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button className="bg-white text-primary px-8 py-4 font-semibold text-lg hover:bg-gray-100 shadow-lg">
              {t("final-cta-primary")}
            </Button>
            <ConsultationModal>
              <Button 
                variant="outline"
                className="border-2 border-white text-blue-500 px-8 py-4 font-semibold text-lg hover:bg-white hover:text-primary"
              >
                {t("final-cta-secondary")}
              </Button>
            </ConsultationModal>
          </div>
          
          <div className="flex justify-center items-center space-x-4 sm:space-x-8 text-green-200 flex-wrap gap-2 sm:gap-4">
            <div className="flex items-center space-x-2 text-sm sm:text-base">
              <span>✓</span>
              <span>{t("final-guarantee-1")}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm sm:text-base">
              <span>✓</span>
              <span>{t("final-guarantee-2")}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm sm:text-base">
              <span>✓</span>
              <span>{t("final-guarantee-3")}</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
