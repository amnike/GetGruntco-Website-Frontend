import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface HeroSectionProps {
  onScrollToDemo: () => void;
  onScrollToPricing: () => void;
}

export function RealEstateHeroSection({ onScrollToDemo, onScrollToPricing }: HeroSectionProps) {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: Copy */}
          <div>
            <p className="text-sm text-gray-400 uppercase tracking-widest mb-6">
              For agents who value their time
            </p>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold mb-8 leading-[1.1] text-gray-900 tracking-tight">
              Know who's real<br />
              <span className="text-gray-400">before you call.</span>
            </h1>
            
            <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-lg">
              Your AI filters out tire-kickers, verifies intent, and collects signed documents—so you only spend time on buyers who are ready to move.
            </p>
            
            <div className="space-y-3 mb-10">
              <div className="flex items-center gap-3 text-gray-600">
                <Check className="w-5 h-5 text-green-600" />
                <span>Verify real buyers in 90 seconds</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Check className="w-5 h-5 text-green-600" />
                <span>Get documents signed before the first call</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Check className="w-5 h-5 text-green-600" />
                <span>Focus only on serious inquiries</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={onScrollToPricing}
                size="lg"
                className="bg-gray-900 text-white px-8 py-6 font-medium text-base hover:bg-gray-800 transition-colors"
                data-testid="button-start-trial"
              >
                Start Free Trial
              </Button>
              <Button
                onClick={onScrollToDemo}
                variant="ghost"
                size="lg"
                className="text-gray-600 px-8 py-6 font-medium text-base hover:bg-gray-50"
                data-testid="button-see-demo"
              >
                See how it works
              </Button>
            </div>
          </div>
          
          {/* Right: Minimal visual - Lead verification flow */}
          <div className="relative">
            <div className="bg-gray-50 rounded-3xl p-8 lg:p-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-xs text-gray-400 uppercase tracking-widest">Live verification</span>
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              </div>
              
              {/* Verification steps - minimal timeline */}
              <div className="space-y-6">
                {/* Step 1 - Complete */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-sm font-medium text-gray-900">Identity verified</p>
                    <p className="text-xs text-gray-400 mt-1">Real person, not a bot</p>
                  </div>
                  <span className="text-xs text-gray-300">12s</span>
                </div>
                
                {/* Step 2 - Complete */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-sm font-medium text-gray-900">Intent confirmed</p>
                    <p className="text-xs text-gray-400 mt-1">Ready to buy within 60 days</p>
                  </div>
                  <span className="text-xs text-gray-300">34s</span>
                </div>
                
                {/* Step 3 - Complete */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-sm font-medium text-gray-900">Agreement signed</p>
                    <p className="text-xs text-gray-400 mt-1">Buyer representation form</p>
                  </div>
                  <span className="text-xs text-gray-300">68s</span>
                </div>
                
                {/* Step 4 - Complete */}
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-sm font-medium text-gray-900">Viewing scheduled</p>
                    <p className="text-xs text-gray-400 mt-1">Saturday, 11:00 AM</p>
                  </div>
                  <span className="text-xs text-gray-300">89s</span>
                </div>
              </div>
              
              {/* Result card */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Lead Score</p>
                    <p className="text-2xl font-semibold text-gray-900">Verified Buyer</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-green-500 flex items-center justify-center">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
