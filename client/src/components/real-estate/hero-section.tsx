import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { MessageSquare, Star, Shield, FileCheck, Clock } from "lucide-react";

interface HeroSectionProps {
  onScrollToDemo: () => void;
  onScrollToPricing: () => void;
}

export function RealEstateHeroSection({ onScrollToDemo, onScrollToPricing }: HeroSectionProps) {
  const { t } = useLanguage();

  return (
    <section className="bg-gradient-to-b from-slate-50 to-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Story-driven copy */}
          <div className="text-left">
            {/* Set the Stage */}
            <p className="text-sm sm:text-base text-gray-500 mb-4 uppercase tracking-wide font-medium">
              For Real Estate Agents Who Value Their Time
            </p>
            
            {/* Tension + Hero framing */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 leading-tight text-gray-900">
              Stop Chasing Leads.<br />
              <span className="text-green-600">Start Closing Deals.</span>
            </h1>
            
            {/* Opportunity */}
            <p className="text-lg sm:text-xl mb-8 text-gray-600 leading-relaxed">
              Your AI assistant qualifies leads, gets buyer representation forms signed, and collects documents—all before you pick up the phone. Know exactly who's ready to buy.
            </p>
            
            {/* Key outcomes */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <FileCheck className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-gray-700 font-medium">Forms signed in minutes</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-green-600" />
                </div>
                <span className="text-gray-700 font-medium">24/7 lead qualification</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={onScrollToPricing}
                size="lg"
                className="bg-green-600 text-white px-8 py-4 font-semibold text-lg hover:bg-green-700 transition-colors duration-200 shadow-lg"
                data-testid="button-start-trial"
              >
                Start Free Trial
              </Button>
              <Button
                onClick={onScrollToDemo}
                variant="outline"
                size="lg"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 font-semibold text-lg hover:bg-gray-100 transition-colors duration-200"
                data-testid="button-see-demo"
              >
                See It In Action
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-10 text-gray-500 text-sm">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span>500+ Agencies</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-500" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4" />
                <span>Data Secure</span>
              </div>
            </div>
          </div>
          
          {/* Right: Visual preview - Lead conversation mock */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
              {/* Phone header */}
              <div className="bg-green-600 px-4 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">AI</span>
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Your AI Agent</p>
                  <p className="text-green-100 text-xs">Qualifying lead...</p>
                </div>
              </div>
              
              {/* Chat messages */}
              <div className="p-4 space-y-4 bg-gray-50 min-h-[300px]">
                {/* Lead message */}
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] shadow-sm border border-gray-100">
                    <p className="text-gray-800 text-sm">Hi, I saw your listing on Oak Street. Is it still available?</p>
                  </div>
                </div>
                
                {/* AI response */}
                <div className="flex justify-end">
                  <div className="bg-green-600 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%] text-white">
                    <p className="text-sm">Hi! Yes, 142 Oak Street is available. Are you currently working with a real estate agent?</p>
                  </div>
                </div>
                
                {/* Lead message */}
                <div className="flex justify-start">
                  <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%] shadow-sm border border-gray-100">
                    <p className="text-gray-800 text-sm">No, not yet. I'm pre-approved for $650K</p>
                  </div>
                </div>
                
                {/* AI response with document */}
                <div className="flex justify-end">
                  <div className="bg-green-600 rounded-2xl rounded-tr-sm px-4 py-3 max-w-[85%] text-white">
                    <p className="text-sm mb-2">Perfect! To schedule a viewing, I'll need you to sign our buyer representation agreement. It only takes 2 minutes:</p>
                    <div className="bg-white/20 rounded-lg px-3 py-2 flex items-center gap-2">
                      <FileCheck className="w-4 h-4" />
                      <span className="text-sm underline">Sign Agreement →</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Status badge */}
              <div className="px-4 py-3 bg-white border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-xs text-gray-500">Lead qualified • Pre-approved $650K</span>
                </div>
                <span className="text-xs text-green-600 font-medium">Hot Lead</span>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -z-10 top-8 -right-8 w-72 h-72 bg-green-100 rounded-full blur-3xl opacity-40"></div>
            <div className="absolute -z-10 -bottom-8 -left-8 w-48 h-48 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
