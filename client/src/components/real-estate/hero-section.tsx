import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";

interface HeroSectionProps {
  onScrollToDemo: () => void;
  onScrollToPricing: () => void;
}

export function RealEstateHeroSection({ onScrollToDemo, onScrollToPricing }: HeroSectionProps) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered hero content */}
        <div className="text-center mb-12 lg:mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold mb-6 leading-[1.1] text-gray-900 tracking-tight">
            Know who's serious<br />
            <span className="text-gray-400">before you call.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-500 mb-10 leading-relaxed max-w-2xl mx-auto">
            Close more deals and win more commission by filtering out unserious leads, verifying lead identity, and get documents signed in minutes.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onScrollToPricing}
              size="lg"
              className="bg-gray-900 text-white px-8 py-6 font-medium text-base hover:bg-gray-800 transition-colors rounded-full inline-flex items-center gap-2"
              data-testid="button-start-trial"
            >
              Start Free Trial
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              onClick={onScrollToDemo}
              variant="outline"
              size="lg"
              className="border border-gray-300 text-gray-700 px-8 py-6 font-medium text-base hover:bg-gray-50 transition-colors rounded-full inline-flex items-center gap-2"
              data-testid="button-see-demo"
            >
              See In Action
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        {/* Dashboard UI below - full width */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden shadow-lg">
            {/* Dashboard header */}
            <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-medium">AI</span>
                </div>
                <span className="font-medium text-gray-900">Lead Dashboard</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">Live</span>
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              </div>
            </div>
            
            {/* Stats row */}
            <div className="grid grid-cols-3 border-b border-gray-100 bg-white">
              <div className="p-6 text-center border-r border-gray-100">
                <p className="text-3xl font-semibold text-gray-900">12</p>
                <p className="text-sm text-gray-400 mt-1">New Leads</p>
              </div>
              <div className="p-6 text-center border-r border-gray-100">
                <p className="text-3xl font-semibold text-green-600">4</p>
                <p className="text-sm text-gray-400 mt-1">Verified Buyers</p>
              </div>
              <div className="p-6 text-center">
                <p className="text-3xl font-semibold text-gray-300">8</p>
                <p className="text-sm text-gray-400 mt-1">Filtered Out</p>
              </div>
            </div>
            
            {/* Lead list */}
            <div className="p-4 space-y-3">
              {/* Verified lead 1 */}
              <div className="bg-white rounded-xl p-4 flex items-center justify-between border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-green-700">JD</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">James Davis</p>
                    <p className="text-sm text-gray-400">142 Oak St · Ready in 60 days · Docs signed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Verified</span>
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
              
              {/* Verified lead 2 */}
              <div className="bg-white rounded-xl p-4 flex items-center justify-between border border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-green-700">SM</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Sarah Miller</p>
                    <p className="text-sm text-gray-400">78 Pine Ave · Ready in 30 days · Docs signed</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Verified</span>
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
              
              {/* Filtered lead (dimmed) */}
              <div className="bg-white rounded-xl p-4 flex items-center justify-between border border-gray-100 opacity-40">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-400">MK</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-500">Mike Kim</p>
                    <p className="text-sm text-gray-300">Just browsing · No timeline</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 bg-gray-100 text-gray-400 text-xs font-medium rounded-full">Filtered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
