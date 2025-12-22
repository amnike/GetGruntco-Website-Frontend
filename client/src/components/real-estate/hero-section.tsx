import { Button } from "@/components/ui/button";
import { Check, ArrowRight, Mail, FileCheck, Calendar, UserCheck } from "lucide-react";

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
        
        {/* Workflow UI - shows the automated pipeline */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden shadow-lg">
            {/* Header */}
            <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-medium">AI</span>
                </div>
                <span className="font-medium text-gray-900">Lead Workflow</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">Automated</span>
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              </div>
            </div>
            
            {/* Active lead workflow */}
            <div className="p-6">
              {/* Lead info */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-base font-medium text-green-700">JD</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">James Davis</p>
                  <p className="text-sm text-gray-400">Inquiry: 142 Oak Street</p>
                </div>
              </div>
              
              {/* Workflow steps */}
              <div className="space-y-4">
                {/* Step 1 - Inquiry received */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-4 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Mail className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">Inquiry received</span>
                      </div>
                      <span className="text-xs text-gray-400">2 min ago</span>
                    </div>
                  </div>
                </div>
                
                {/* Connector line */}
                <div className="flex items-center gap-4">
                  <div className="w-10 flex justify-center">
                    <div className="w-0.5 h-4 bg-green-200"></div>
                  </div>
                </div>
                
                {/* Step 2 - Verification sent */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-4 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <UserCheck className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">Verification link sent → Lead verified</span>
                      </div>
                      <span className="text-xs text-green-600">Verified</span>
                    </div>
                  </div>
                </div>
                
                {/* Connector line */}
                <div className="flex items-center gap-4">
                  <div className="w-10 flex justify-center">
                    <div className="w-0.5 h-4 bg-green-200"></div>
                  </div>
                </div>
                
                {/* Step 3 - Documents signed */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-4 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileCheck className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">Buyer agreement sent → Signed</span>
                      </div>
                      <span className="text-xs text-green-600">Signed</span>
                    </div>
                  </div>
                </div>
                
                {/* Connector line */}
                <div className="flex items-center gap-4">
                  <div className="w-10 flex justify-center">
                    <div className="w-0.5 h-4 bg-green-200"></div>
                  </div>
                </div>
                
                {/* Step 4 - Viewing scheduled */}
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 bg-white rounded-xl p-4 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm font-medium text-gray-900">Calendar sent → Viewing booked</span>
                      </div>
                      <span className="text-xs text-green-600">Sat, 11 AM</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Result */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">Ready for you</p>
                    <p className="text-lg font-medium text-gray-900">Verified buyer with signed docs</p>
                  </div>
                  <span className="text-sm text-gray-400">Total time: 4 min</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
