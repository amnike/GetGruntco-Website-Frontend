import { useRef, useEffect } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";

import { HeroSectionHealthcare } from "@/components/hero-section-healthcare";
import { StatsSection } from "@/components/stats-section";
import { ProblemSectionHealthcare } from "@/components/problem-section-healthcare";
import { FeaturesSectionHealthcare } from "@/components/features-section-healthcare";
import { LiveChatPreview } from "@/components/live-chat-preview";
import heartlandImage from "@assets/image_1766270171947.png";

import { DemoInterface } from "@/components/demo-interface";

import { BenefitsSectionGeneral } from "@/components/benefits-section-general";
import { TestimonialsSectionGeneral } from "@/components/testimonials-section-general";
import ROICalculator from "@/components/roi-calculator";
import { PricingSectionGeneral } from "@/components/pricing-section-general";
import { FAQSectionGeneral } from "@/components/faq-section-general";

import { FooterGeneral } from "@/components/footer-general";
import { ConsultationModal } from "@/components/consultation-modal";

export default function HealthCare() {
  const { t } = useLanguage();
  const demoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "AI Agent for Healthcare | Sales AI by Grunt";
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
      <Navbar onScrollToDemo={scrollToDemo} onScrollToPricing={scrollToPricing} onScrollToIntegrations={scrollToIntegrations} />

      <HeroSectionHealthcare onScrollToDemo={scrollToDemo} onScrollToPricing={scrollToPricing} />
      <StatsSection />
      <ProblemSectionHealthcare />
      <FeaturesSectionHealthcare />

      {/* Heartland Dental Case Study Section */}
      <section ref={integrationsRef} className="py-20 sm:py-28 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full uppercase tracking-wide mb-4">
              Case Study
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 px-4 sm:px-0">
              How America's Largest DSO Recovers<br className="hidden sm:block" /> Millions in Lost Revenue
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-3xl blur-3xl -z-10"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src={heartlandImage} 
                  alt="Heartland Dental Practice Location" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
                  <div className="flex items-center gap-2">
                    <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                    </svg>
                    <span className="font-bold text-gray-900">Heartland Dental</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Dental Support Organization</p>
                  <p className="font-bold text-gray-900">1,800+ Locations Across 39 States</p>
                </div>
              </div>
              
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight">
                "We were sitting on millions in unscheduled treatments. Grunt found it and helped us recover it."
              </h3>
              
              <p className="text-gray-600 text-lg leading-relaxed">
                Heartland Dental, the largest dental support organization in the U.S., partnered with Grunt to tackle their biggest revenue leak: patients with unfinished treatment plans and overdue hygiene appointments across their network.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-xl p-5 border border-green-100">
                  <p className="text-3xl sm:text-4xl font-bold text-green-600">$2.3M</p>
                  <p className="text-sm text-gray-600 mt-1">Recovered per quarter</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                  <p className="text-3xl sm:text-4xl font-bold text-blue-600">34%</p>
                  <p className="text-sm text-gray-600 mt-1">Reactivation rate</p>
                </div>
                <div className="bg-purple-50 rounded-xl p-5 border border-purple-100">
                  <p className="text-3xl sm:text-4xl font-bold text-purple-600">89,000+</p>
                  <p className="text-sm text-gray-600 mt-1">Patients re-engaged</p>
                </div>
                <div className="bg-orange-50 rounded-xl p-5 border border-orange-100">
                  <p className="text-3xl sm:text-4xl font-bold text-orange-600">67%</p>
                  <p className="text-sm text-gray-600 mt-1">No-show reduction</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">The Challenge</p>
                    <p className="text-sm text-gray-600 mt-1">
                      With 1,800+ locations, Heartland had over 2.1 million patients with incomplete treatment plans sitting in their PMS. Manual outreach was impossible at scale.
                    </p>
                  </div>
                </div>
              </div>

              <ConsultationModal>
                <Button 
                  size="lg" 
                  className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  See How We Can Help Your Practice
                </Button>
              </ConsultationModal>
            </div>
          </div>
        </div>
      </section>
      
      <div ref={demoRef}>
        <DemoInterface />
      </div>
      

      <BenefitsSectionGeneral />
      <div ref={testimonialsRef}>
        <TestimonialsSectionGeneral />
      </div>
      <div ref={pricingRef}>
        <PricingSectionGeneral />
      </div>
      <ROICalculator />
      <div id="faq-section">
        <FAQSectionGeneral />
      </div>

      {/* Final CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Join thousands of businesses using AI to never miss a customer again
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              onClick={scrollToPricing}
              className="bg-white text-primary px-8 py-4 font-semibold text-lg hover:bg-gray-100 shadow-lg"
            >
              Get Started Today
            </Button>
            <ConsultationModal>
              <Button 
                variant="outline"
                className="border-2 border-white text-blue-500 px-8 py-4 font-semibold text-lg hover:bg-white hover:text-primary"
              >
                Schedule Free Consultation
              </Button>
            </ConsultationModal>
          </div>
          
          <div className="flex justify-center items-center space-x-4 sm:space-x-8 text-green-200 flex-wrap gap-2 sm:gap-4">
            <div className="flex items-center space-x-2 text-sm sm:text-base">
              <span>✓</span>
              <span>No setup fees</span>
            </div>
            <div className="flex items-center space-x-2 text-sm sm:text-base">
              <span>✓</span>
              <span>Free trial</span>
            </div>
            <div className="flex items-center space-x-2 text-sm sm:text-base">
              <span>✓</span>
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      <FooterGeneral 
        onScrollToIntegrations={scrollToIntegrations}
        onScrollToPricing={scrollToPricing}
        onScrollToDemo={scrollToDemo}
        onScrollToTestimonials={scrollToTestimonials}
        onScrollToFAQ={scrollToFAQ}
      />
    </div>
  );
}