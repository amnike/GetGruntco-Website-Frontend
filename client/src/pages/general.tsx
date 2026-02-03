import { useRef, useEffect, useState } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/navbar-general";
import { ArrowRight, HeartPulse, Home, Building2, MessageSquare, ShoppingCart, Users, Lightbulb, TrendingUp, Target } from "lucide-react";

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
    document.title = "Grunt AI - Conversational AI tools for your team to grow your business";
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

      {/* What Grunt Does Section */}
      <section className="py-20 lg:py-28 bg-[#f8f6f1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              What Grunt Does
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Grunt is not another CRM. It works <em>with</em> your CRM.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Marketing Research Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="bg-[#f8f6f1] rounded-xl p-6 mb-6 min-h-[180px] flex items-center justify-center">
                <div className="space-y-3 w-full">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center">
                      <MessageSquare className="w-3 h-3 text-purple-600" />
                    </div>
                    <div className="bg-gray-100 rounded-lg px-3 py-1.5 text-xs text-gray-700">
                      "What's your biggest frustration with...?"
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-8">
                    <div className="bg-purple-100 rounded-lg px-3 py-1.5 text-xs text-purple-800">
                      "I wish there was a way to..."
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-amber-100 flex items-center justify-center">
                      <Lightbulb className="w-3 h-3 text-amber-600" />
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 text-xs text-amber-800">
                      → Product idea discovered
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Marketing Research</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Talk to your customers and ask the right questions to discover what they actually need — so you can build what sells.
              </p>
            </div>

            {/* Helps You Sell Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="bg-[#f8f6f1] rounded-xl p-6 mb-6 min-h-[180px] flex items-center justify-center">
                <div className="space-y-3 w-full">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-500">3:42 AM</span>
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full">Deal closed</span>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <ShoppingCart className="w-4 h-4 text-emerald-600" />
                      <span className="text-sm font-medium text-gray-900">New Sale</span>
                    </div>
                    <p className="text-xs text-gray-600">Customer converted after 4 follow-ups</p>
                    <p className="text-lg font-semibold text-emerald-600 mt-1">$2,400</p>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] text-gray-400">While you were sleeping</span>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Helps You Sell</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Works 24/7 while you sleep. Like your best salesperson who understands every customer and doesn't give up until the deal is done.
              </p>
            </div>

            {/* SDR Agents Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="bg-[#f8f6f1] rounded-xl p-6 mb-6 min-h-[180px] flex items-center justify-center">
                <div className="space-y-2 w-full">
                  <div className="text-[10px] text-gray-500 mb-2">Qualified Leads Today</div>
                  <div className="space-y-2">
                    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                          <Users className="w-3 h-3 text-blue-600" />
                        </div>
                        <span className="text-xs text-gray-700">Sarah M.</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded">Ready to buy</span>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                          <Users className="w-3 h-3 text-blue-600" />
                        </div>
                        <span className="text-xs text-gray-700">James K.</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-amber-100 text-amber-700 rounded">High interest</span>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg px-3 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center">
                          <Users className="w-3 h-3 text-blue-600" />
                        </div>
                        <span className="text-xs text-gray-700">Maria L.</span>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded">Ready to buy</span>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">SDR Agents</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Finds and qualifies potential customers for your sales team by talking directly to them — so your closers only spend time on people who are ready.
              </p>
            </div>
          </div>
        </div>
      </section>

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
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                    <HeartPulse className="w-5 h-5 text-red-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Health Care</h3>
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
                <Link 
                  href="/assistant" 
                  className="inline-flex items-center text-sm font-medium text-gray-900 hover:text-gray-600 group"
                  data-testid="link-learn-more-unified"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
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
