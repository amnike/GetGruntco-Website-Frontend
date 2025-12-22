import { useRef, useEffect, useState } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/navbar-general";
import { ArrowRight, HeartPulse, Home, Building2 } from "lucide-react";

import { HeroSectionGeneral } from "@/components/hero-section-general";
import { IndustriesHealthPreview } from "@/components/industries-health-preview";
import { IndustriesRealEstatePreview } from "@/components/industries-realestate-preview";
import { UnifiedServicePreview } from "@/components/unified-service-preview";

import { FooterGeneral } from "@/components/footer-general";

export default function General() {
  const integrationsRef = useRef<HTMLDivElement>(null);
  const [healthHovered, setHealthHovered] = useState(false);
  const [realEstateHovered, setRealEstateHovered] = useState(false);
  const [unifiedHovered, setUnifiedHovered] = useState(false);

  useEffect(() => {
    document.title = "WhatsApp AI Agent for Any Business | Sales AI by Grunt";
  }, []);

  const scrollToIndustries = () => {
    integrationsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f5f5f5] relative">
      {/* Subtle grid pattern overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="relative z-10">
      <Navbar onScrollToDemo={scrollToIndustries} onScrollToPricing={scrollToIndustries} onScrollToIntegrations={scrollToIndustries} />

      <HeroSectionGeneral onScrollToDemo={scrollToIndustries} onScrollToPricing={scrollToIndustries} />

      {/* Products Section */}
      <section ref={integrationsRef} className="pb-24 lg:pb-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Product Cards - Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Health Care Card */}
            <div 
              className="bg-white rounded-2xl p-8 transition-all duration-300 hover:shadow-xl cursor-pointer"
              onMouseEnter={() => setHealthHovered(true)}
              onMouseLeave={() => setHealthHovered(false)}
              data-testid="card-healthcare"
            >
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                    <HeartPulse className="w-5 h-5 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Health Care</h3>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="text-xs px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full">Patient Reactivation</span>
                  <span className="text-xs px-3 py-1 bg-blue-50 text-blue-700 rounded-full">No Show Detection</span>
                  <span className="text-xs px-3 py-1 bg-purple-50 text-purple-700 rounded-full">Unscheduled Treatments</span>
                  <span className="text-xs px-3 py-1 bg-orange-50 text-orange-700 rounded-full">Unfinished Treatments</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Platform to help teams at hospitals and dental clinics struggling with patient churn, low case acceptance, no shows, high unscheduled and unfinished treatments.
                </p>
                <Link 
                  href="/health-care" 
                  className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-gray-600 group"
                  data-testid="link-explore-healthcare"
                >
                  See How It Works
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <IndustriesHealthPreview isHovered={healthHovered} />
            </div>

            {/* Real Estate Card */}
            <div 
              className="bg-white rounded-2xl p-8 transition-all duration-300 hover:shadow-xl cursor-pointer"
              onMouseEnter={() => setRealEstateHovered(true)}
              onMouseLeave={() => setRealEstateHovered(false)}
              data-testid="card-realestate"
            >
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                    <Home className="w-5 h-5 text-green-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Real Estate</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">Lead qualification automation</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Pre-qualify every lead before you pick up the phone. Verify pre-approval status, 
                  BRA status, timeline, and budget—so you only spend time with buyers who are ready.
                </p>
                <Link 
                  href="/real-estate" 
                  className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-gray-600 group"
                  data-testid="link-explore-realestate"
                >
                  Try For Free
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <IndustriesRealEstatePreview isHovered={realEstateHovered} />
            </div>
          </div>

          {/* Unified Internal Assistant - Full Width */}
          <div 
            className="mt-6 lg:mt-8 bg-white rounded-2xl p-8 transition-all duration-300 hover:shadow-xl cursor-pointer"
            onMouseEnter={() => setUnifiedHovered(true)}
            onMouseLeave={() => setUnifiedHovered(false)}
            data-testid="card-unified-service"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-purple-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Unified Internal Assistant</h3>
                </div>
                <p className="text-base font-medium text-gray-700 mb-4">Built for internal teams and customer service teams to access fragmented data in departmentalized organizations in minutes.</p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Your team wastes hours hunting down answers scattered across HR, Finance, IT, and Facilities. One question means three emails and two days waiting. Our AI connects to all your internal systems—so employees get instant answers without the runaround.
                </p>
                <div className="flex items-center gap-4">
                  <Link 
                    href="/unified-demo" 
                    className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-gray-600 group"
                    data-testid="link-try-demo-unified"
                  >
                    Try Demo
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link 
                    href="/unified-service" 
                    className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-gray-600 group"
                    data-testid="link-learn-more-unified"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
              <UnifiedServicePreview isHovered={unifiedHovered} />
            </div>
          </div>
        </div>
      </section>

      <FooterGeneral 
        onScrollToIntegrations={scrollToIndustries}
        onScrollToPricing={scrollToIndustries}
        onScrollToDemo={scrollToIndustries}
        onScrollToTestimonials={scrollToIndustries}
        onScrollToFAQ={scrollToIndustries}
      />
      </div>
    </div>
  );
}
