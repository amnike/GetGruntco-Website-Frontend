import { useRef, useEffect } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { ArrowRight } from "lucide-react";

import { HeroSectionHealthcare } from "@/components/hero-section-healthcare";
import { StatsSection } from "@/components/stats-section";
import { ProblemSectionHealthcare } from "@/components/problem-section-healthcare";
import { FeaturesSectionHealthcare } from "@/components/features-section-healthcare";
import { TrustSectionHealthcare } from "@/components/trust-section-healthcare";
import { UrgencySectionHealthcare } from "@/components/urgency-section-healthcare";
import { SecondOpinionUrgency } from "@/components/second-opinion-urgency";
import { FollowupAdvantageSection } from "@/components/followup-advantage-section";
import heartlandImage from "@assets/image_1766270171947.png";

import { DemoInterface } from "@/components/demo-interface";

import { PersonaSectionHealthcare } from "@/components/persona-section-healthcare";
import { TransformationSectionHealthcare } from "@/components/transformation-section-healthcare";
import ROICalculator from "@/components/roi-calculator";
import { PricingSectionGeneral } from "@/components/pricing-section-general";
import { FAQSectionGeneral } from "@/components/faq-section-general";

import { FooterGeneral } from "@/components/footer-general";
import { ConsultationModal } from "@/components/consultation-modal";

export default function HealthCare() {
  const { t } = useLanguage();
  const demoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Grunt AI - Reactivate Patients, Detect No Shows, Recover Abandoned Treatments & Boost Case Acceptance";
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
      
      {/* CTA after Problem Section */}
      <div className="py-8 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Button size="lg" onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=signup'} className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold">
            Get Started Today
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
      <SecondOpinionUrgency />
      <FollowupAdvantageSection />
      <FeaturesSectionHealthcare />
      
      {/* CTA after Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-lg text-gray-600 mb-6">Ready to see these features in action?</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ConsultationModal>
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold">
                Schedule a Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </ConsultationModal>
            <Button size="lg" variant="outline" onClick={scrollToDemo} className="border-2 border-gray-300 px-8 py-4 text-lg font-semibold">
              Watch Demo First
            </Button>
          </div>
        </div>
      </div>
      
      <TrustSectionHealthcare />

      {/* Heartland Dental Case Study Teaser */}
      <section ref={integrationsRef} className="py-16 sm:py-20 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="grid lg:grid-cols-5 gap-0">
              <div className="lg:col-span-2 relative">
                <img 
                  src={heartlandImage} 
                  alt="Heartland Dental Location" 
                  className="w-full h-full object-cover min-h-[250px] lg:min-h-full"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-lg">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide">Case Study</span>
                </div>
              </div>
              
              <div className="lg:col-span-3 p-8 sm:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm text-gray-500">Heartland Dental</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-sm text-gray-500">1,800+ Locations</span>
                </div>
                
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 leading-tight">
                  How America's Largest DSO Recovers $2.3M Per Quarter
                </h3>
                
                <p className="text-gray-600 mb-6">
                  See how Heartland Dental transformed their patient reactivation process and recovered millions in unscheduled treatments across their entire network.
                </p>

                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">$2.3M/quarter recovered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">67% fewer no-shows</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm font-medium text-gray-700">89K+ patients re-engaged</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-6">
                  <Link href="/case-study/heartland-dental" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all group">
                    <span>Read the Full Case Study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                <div className="mt-6">
                  <ConsultationModal>
                    <Button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 font-semibold">
                      Get Results Like This
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </ConsultationModal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <div ref={demoRef}>
        <DemoInterface />
      </div>
      

      <PersonaSectionHealthcare />
      
      {/* CTA after Persona Section */}
      <div className="py-10 bg-gradient-to-r from-primary/5 to-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xl font-semibold text-gray-900 mb-4">See how Grunt AI works for your practice</p>
          <Button size="lg" onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=signup'} className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold">
            Book Your Free Demo
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
      
      <div ref={testimonialsRef}>
        <TransformationSectionHealthcare />
      </div>
      <UrgencySectionHealthcare />
      {/* Pricing section hidden for now */}
      <ROICalculator />
      
      {/* CTA after ROI Calculator */}
      <div className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xl font-semibold text-gray-900 mb-2">Like what you see?</p>
          <p className="text-gray-600 mb-6">Get a personalized ROI projection for your practice</p>
          <ConsultationModal>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold">
              Talk to Our Team
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </ConsultationModal>
        </div>
      </div>
      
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
            Join thousands of businesses that never miss a customer
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=signup'}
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