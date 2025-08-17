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
import ROICalculator from "@/components/roi-calculator";
import { PricingSection } from "@/components/pricing-section";
import { FAQSection } from "@/components/faq-section";

import { Footer } from "@/components/footer";
import { ConsultationModal } from "@/components/consultation-modal";

export default function Landing() {
  const { t, language, setLanguage } = useLanguage();
  const demoRef = useRef<HTMLDivElement>(null);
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

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2 sm:space-x-3" dir="ltr">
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

      <HeroSection onScrollToDemo={scrollToDemo} onScrollToPricing={scrollToPricing} />
      <StatsSection />
      <ProblemSection />
      <LiveChatPreview />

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
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.89 3.403"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">{t("platform-whatsapp")}</span>
            </div>

            {/* Facebook Messenger */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-blue-50 hover:bg-blue-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.974 18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8.1l3.13 3.26L19.752 8.1l-6.561 6.863z"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">{t("platform-messenger")}</span>
            </div>

            {/* Instagram */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-purple-50 hover:bg-purple-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.40s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">{t("platform-instagram")}</span>
            </div>

            {/* iMessage */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gray-600 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169-.469-.474-.813-.913-1.026-.439-.213-.92-.267-1.414-.162-.494.105-.94.334-1.286.675L12 9.847l-1.955-2.2c-.346-.341-.792-.57-1.286-.675-.494-.105-.975-.051-1.414.162-.439.213-.744.557-.913 1.026-.169.469-.169.982 0 1.451.169.469.474.813.913 1.026.439.213.92.267 1.414.162.494-.105.94-.334 1.286-.675l1.955 2.2 1.955-2.2c.346.341.792.57 1.286.675.494.105.975.051 1.414-.162.439-.213.744-.557.913-1.026.169-.469.169-.982 0-1.451z"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">{t("platform-imessage")}</span>
            </div>

            {/* SMS */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">{t("platform-sms")}</span>
            </div>

            {/* Website Chat */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-indigo-50 hover:bg-indigo-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 2.98.97 4.29L1 23l6.71-1.97C9.02 21.64 10.46 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm-1 15l-4-4h3V9h2v4h3l-4 4z"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">{t("platform-webchat")}</span>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-8 sm:mt-12 px-4 sm:px-0">
            <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
{t("ready-to-capture")}
            </p>
            <Button 
              onClick={scrollToDemo} 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
{t("see-action-below")}
            </Button>
          </div>
        </div>
      </section>
      
      <div ref={demoRef}>
        <DemoInterface />
      </div>
      

      <BenefitsSection />
      <div ref={testimonialsRef}>
        <TestimonialsSection />
      </div>
      <div ref={pricingRef}>
        <PricingSection />
      </div>
      <ROICalculator />
      <div id="faq-section">
        <FAQSection />
      </div>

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
            <Button 
              onClick={scrollToPricing}
              className="bg-white text-primary px-8 py-4 font-semibold text-lg hover:bg-gray-100 shadow-lg"
            >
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

      <Footer 
        onScrollToIntegrations={scrollToIntegrations}
        onScrollToPricing={scrollToPricing}
        onScrollToDemo={scrollToDemo}
        onScrollToTestimonials={scrollToTestimonials}
        onScrollToFAQ={scrollToFAQ}
      />
    </div>
  );
}
