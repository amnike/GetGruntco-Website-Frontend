import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, Shield, FileSignature, CalendarCheck, Bell } from "lucide-react";
import { Link } from "wouter";

interface HeroSectionProps {
  onScrollToDemo: () => void;
  onScrollToPricing: () => void;
}

export function RealEstateHeroSection({ onScrollToDemo, onScrollToPricing }: HeroSectionProps) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <Link href="/real-estate/signup">
              <Button
                size="lg"
                className="bg-gray-900 text-white px-8 py-6 font-medium text-base hover:bg-gray-800 transition-colors rounded-full inline-flex items-center gap-2"
                data-testid="button-start-trial"
              >
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button
              onClick={onScrollToDemo}
              variant="outline"
              size="lg"
              className="border border-gray-300 bg-white text-gray-700 px-8 py-6 font-medium text-base hover:bg-gray-100 hover:text-gray-900 hover:border-gray-400 transition-colors rounded-full inline-flex items-center gap-2"
              data-testid="button-see-demo"
            >
              See In Action
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        {/* Dual-lane visual storyboard */}
        <div className="max-w-5xl mx-auto">
          {/* Journey visualization */}
          <div className="relative">
            {/* Horizontal flow with 4 steps */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
              
              {/* Step 1: Inquiry */}
              <div className="relative">
                <div className="bg-gradient-to-b from-gray-50 to-white rounded-2xl border border-gray-200 p-5 h-full">
                  {/* Step indicator */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-6 h-6 rounded-full bg-gray-900 text-white text-xs flex items-center justify-center font-medium">1</span>
                    <span className="text-xs text-gray-400 uppercase tracking-wide">Inquiry</span>
                  </div>
                  
                  {/* Lead side - phone mock */}
                  <div className="bg-white rounded-xl border border-gray-100 p-3 shadow-sm mb-3">
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs text-blue-600">J</span>
                      </div>
                      <div className="bg-gray-100 rounded-lg rounded-tl-none px-3 py-2 text-xs text-gray-700">
                        "Hi, I'm interested in 142 Oak Street"
                      </div>
                    </div>
                  </div>
                  
                  {/* System side */}
                  <div className="bg-green-50 rounded-lg px-3 py-2 flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5 text-green-600" />
                    <span className="text-xs text-green-700">Lead captured</span>
                  </div>
                </div>
                
                {/* Arrow connector (hidden on mobile) */}
                <div className="hidden md:block absolute top-1/2 -right-5 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-4 h-4 text-gray-300" />
                </div>
              </div>
              
              {/* Step 2: Verification */}
              <div className="relative">
                <div className="bg-gradient-to-b from-gray-50 to-white rounded-2xl border border-gray-200 p-5 h-full">
                  {/* Step indicator */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-6 h-6 rounded-full bg-gray-900 text-white text-xs flex items-center justify-center font-medium">2</span>
                    <span className="text-xs text-gray-400 uppercase tracking-wide">Verify</span>
                  </div>
                  
                  {/* Lead side - verification screen */}
                  <div className="bg-white rounded-xl border border-gray-100 p-3 shadow-sm mb-3">
                    <div className="text-center">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-2">
                        <Shield className="w-4 h-4 text-blue-600" />
                      </div>
                      <p className="text-xs text-gray-700 font-medium mb-1">Verify your identity</p>
                      <div className="bg-blue-600 text-white text-xs rounded-full px-3 py-1 inline-block">
                        Tap to verify →
                      </div>
                    </div>
                  </div>
                  
                  {/* System side */}
                  <div className="bg-green-50 rounded-lg px-3 py-2 flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5 text-green-600" />
                    <span className="text-xs text-green-700">Identity confirmed</span>
                  </div>
                </div>
                
                {/* Arrow connector */}
                <div className="hidden md:block absolute top-1/2 -right-5 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-4 h-4 text-gray-300" />
                </div>
              </div>
              
              {/* Step 3: Documents */}
              <div className="relative">
                <div className="bg-gradient-to-b from-gray-50 to-white rounded-2xl border border-gray-200 p-5 h-full">
                  {/* Step indicator */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-6 h-6 rounded-full bg-gray-900 text-white text-xs flex items-center justify-center font-medium">3</span>
                    <span className="text-xs text-gray-400 uppercase tracking-wide">Sign</span>
                  </div>
                  
                  {/* Lead side - document signing */}
                  <div className="bg-white rounded-xl border border-gray-100 p-3 shadow-sm mb-3">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-10 bg-gray-100 rounded flex items-center justify-center">
                        <FileSignature className="w-4 h-4 text-gray-400" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-800">Buyer Agreement</p>
                        <p className="text-[10px] text-gray-400">Sign to continue</p>
                      </div>
                    </div>
                    <div className="border-t border-gray-100 pt-2 mt-2">
                      <div className="text-xs text-gray-400 italic">James Davis</div>
                      <div className="h-0.5 bg-gray-200 mt-1 w-20"></div>
                    </div>
                  </div>
                  
                  {/* System side */}
                  <div className="bg-green-50 rounded-lg px-3 py-2 flex items-center gap-2">
                    <FileSignature className="w-3.5 h-3.5 text-green-600" />
                    <span className="text-xs text-green-700">Docs signed</span>
                  </div>
                </div>
                
                {/* Arrow connector */}
                <div className="hidden md:block absolute top-1/2 -right-5 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-4 h-4 text-gray-300" />
                </div>
              </div>
              
              {/* Step 4: Schedule */}
              <div className="relative">
                <div className="bg-gradient-to-b from-green-50 to-white rounded-2xl border border-green-200 p-5 h-full">
                  {/* Step indicator */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-6 h-6 rounded-full bg-green-600 text-white text-xs flex items-center justify-center font-medium">4</span>
                    <span className="text-xs text-green-600 uppercase tracking-wide">Booked</span>
                  </div>
                  
                  {/* Lead side - calendar booking */}
                  <div className="bg-white rounded-xl border border-gray-100 p-3 shadow-sm mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <CalendarCheck className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-800">Viewing confirmed</p>
                        <p className="text-xs text-green-600">Sat, Dec 28 · 11 AM</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Agent notification */}
                  <div className="bg-green-100 rounded-lg px-3 py-2 flex items-center gap-2">
                    <Bell className="w-3.5 h-3.5 text-green-700" />
                    <span className="text-xs text-green-800 font-medium">Agent notified</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Bottom summary bar */}
            <div className="mt-6 bg-gray-900 rounded-xl px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white text-sm font-medium">JD</span>
                </div>
                <div>
                  <p className="text-white font-medium">James Davis is ready</p>
                  <p className="text-gray-400 text-sm">Verified • Docs signed • Viewing booked</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-xs">Total time</p>
                <p className="text-white font-medium">4 minutes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
