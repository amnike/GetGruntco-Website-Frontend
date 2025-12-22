import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { ArrowRight } from "lucide-react";

import { HeroSectionGeneral } from "@/components/hero-section-general";
import { IndustriesHealthPreview } from "@/components/industries-health-preview";
import { IndustriesRealEstatePreview } from "@/components/industries-realestate-preview";

import { FooterGeneral } from "@/components/footer-general";

export default function General() {
  const integrationsRef = useRef<HTMLDivElement>(null);
  const [healthHovered, setHealthHovered] = useState(false);
  const [realEstateHovered, setRealEstateHovered] = useState(false);

  useEffect(() => {
    document.title = "WhatsApp AI Agent for Any Business | Sales AI by Grunt";
  }, []);

  const scrollToIndustries = () => {
    integrationsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      <Navbar onScrollToDemo={scrollToIndustries} onScrollToPricing={scrollToIndustries} onScrollToIntegrations={scrollToIndustries} />

      <HeroSectionGeneral onScrollToDemo={scrollToIndustries} onScrollToPricing={scrollToIndustries} />

      {/* Products Section - Intercom Style */}
      <section ref={integrationsRef} className="py-20 lg:py-28 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Products</p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              Built for your industry
            </h2>
          </div>

          {/* Product Cards - Side by Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Health Care Card */}
            <div 
              className="bg-white rounded-2xl p-8 transition-all duration-300 hover:shadow-2xl cursor-pointer"
              onMouseEnter={() => setHealthHovered(true)}
              onMouseLeave={() => setHealthHovered(false)}
              data-testid="card-healthcare"
            >
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Health Care</h3>
                <p className="text-sm text-gray-500 mb-4">Patient follow-up automation</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Automate patient follow-ups, reduce no-shows, and fill your schedule with qualified appointments. 
                  Handle treatment plan follow-ups, appointment reminders, and re-engagement automatically.
                </p>
                <a 
                  href="/health-care" 
                  className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-gray-600 group"
                  data-testid="link-explore-healthcare"
                >
                  Explore Health Care
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
              <IndustriesHealthPreview isHovered={healthHovered} />
            </div>

            {/* Real Estate Card */}
            <div 
              className="bg-white rounded-2xl p-8 transition-all duration-300 hover:shadow-2xl cursor-pointer"
              onMouseEnter={() => setRealEstateHovered(true)}
              onMouseLeave={() => setRealEstateHovered(false)}
              data-testid="card-realestate"
            >
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Real Estate</h3>
                <p className="text-sm text-gray-500 mb-4">Lead qualification automation</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  Pre-qualify every lead before you pick up the phone. Verify pre-approval status, 
                  BRA status, timeline, and budget—so you only spend time with buyers who are ready.
                </p>
                <a 
                  href="/real-estate" 
                  className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-gray-600 group"
                  data-testid="link-explore-realestate"
                >
                  Explore Real Estate
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
              <IndustriesRealEstatePreview isHovered={realEstateHovered} />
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
  );
}
