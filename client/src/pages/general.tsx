import { useRef, useEffect } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";

import { HeroSectionGeneral } from "@/components/hero-section-general";
import { StatsSection } from "@/components/stats-section";
import { ProblemSectionGeneral } from "@/components/problem-section-general";
import { LiveChatPreview } from "@/components/live-chat-preview";

import { DemoInterface } from "@/components/demo-interface";

import { BenefitsSectionGeneral } from "@/components/benefits-section-general";
import { TestimonialsSectionGeneral } from "@/components/testimonials-section-general";
import ROICalculator from "@/components/roi-calculator";
import { PricingSectionGeneral } from "@/components/pricing-section-general";
import { FAQSectionGeneral } from "@/components/faq-section-general";

import { FooterGeneral } from "@/components/footer-general";
import { ConsultationModal } from "@/components/consultation-modal";

export default function General() {
  const { t } = useLanguage();
  const demoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "WhatsApp AI Agent for Any Business | Sales AI by Grunt";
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

      <HeroSectionGeneral onScrollToDemo={scrollToDemo} onScrollToPricing={scrollToPricing} />
      <StatsSection />
      <ProblemSectionGeneral />

      {/* Industries Section */}
      <section ref={integrationsRef} className="py-20 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Industries</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight">
              Built for your business
            </h2>
          </div>

          {/* Health Care */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-20 items-center">
            {/* Mockup UI */}
            <div className="order-2 lg:order-1">
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-medium text-emerald-600">SM</div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Sarah M.</p>
                        <p className="text-xs text-gray-500">Teeth cleaning follow-up</p>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 bg-emerald-50 text-emerald-600 rounded-full">Scheduled</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-medium text-blue-600">JK</div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">James K.</p>
                        <p className="text-xs text-gray-500">Implant consultation</p>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 bg-yellow-50 text-yellow-600 rounded-full">Pending</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-xs font-medium text-purple-600">RL</div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Rachel L.</p>
                        <p className="text-xs text-gray-500">Treatment plan sent</p>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 bg-emerald-50 text-emerald-600 rounded-full">Confirmed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Health Care</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Automate patient follow-ups, reduce no-shows, and fill your schedule with qualified appointments. 
                SalesAgent handles treatment plan follow-ups, appointment reminders, and re-engagement—so your 
                front desk can focus on patients, not phones.
              </p>
              <a href="/health-care">
                <Button variant="outline" className="group" data-testid="button-healthcare-cta">
                  Learn more
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              </a>
            </div>
          </div>

          {/* Real Estate */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Real Estate</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Pre-qualify every lead before you pick up the phone. SalesAgent verifies pre-approval status, 
                BRA status, timeline, and budget—so you only spend time with buyers who are ready to move forward.
              </p>
              <a href="/real-estate">
                <Button variant="outline" className="group" data-testid="button-realestate-cta">
                  Learn more
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Button>
              </a>
            </div>

            {/* Mockup UI */}
            <div>
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-medium text-blue-600">JD</div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">James D.</p>
                        <p className="text-xs text-gray-500">142 Oak Street</p>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 bg-emerald-50 text-emerald-600 rounded-full">Pre-approved</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-xs font-medium text-orange-600">SK</div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Sarah K.</p>
                        <p className="text-xs text-gray-500">88 Pine Avenue</p>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 bg-red-50 text-red-600 rounded-full">Has BRA</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-xs font-medium text-emerald-600">MR</div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">Mike R.</p>
                        <p className="text-xs text-gray-500">25 Elm Drive</p>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full">Viewing booked</span>
                  </div>
                </div>
              </div>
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