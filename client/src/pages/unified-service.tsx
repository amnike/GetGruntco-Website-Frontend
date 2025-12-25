import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { UnifiedServicePreview } from "@/components/unified-service-preview";
import { ConsultationModal } from "@/components/consultation-modal";
import { ArrowRight, Database, MessageSquare, Zap, Shield, Clock, Users, CheckCircle2, Building2, TrendingUp, AlertTriangle, Phone, Mail, X, Check } from "lucide-react";
import digicelImage from "@assets/image_1766438429879.png";
import interCaribbeanLogo from "@assets/InterCaribbean_Airways_Logo.svg_(1)_1766440128863.png";
import massyLogo from "@assets/Massy_Distribution_CMYK_1766440133373.png";
import caribbeanAirlinesLogo from "@assets/Caribbean_Airlines_Logo_1766440141001.png";
import barbadosLogo from "@assets/Barbados-Logo_Main-blue-1_1766440148146.webp";
import digicelBusinessLogo from "@assets/1672707123-digicel-2520business-logo-horizontal-red_1766440253467.png";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function UnifiedService() {
  useEffect(() => {
    document.title = "Unified Internal Assistant | One AI for All Your Company Data";
  }, []);

  const scrollToDemo = () => {
    document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f5f5f5] relative">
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
        <Navbar onScrollToDemo={scrollToDemo} onScrollToPricing={scrollToDemo} onScrollToIntegrations={scrollToDemo} />

        {/* Hero Section - The Story */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-gray-200 mb-8">
              <Building2 className="w-4 h-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-600">Enterprise Solution</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-6">
              Stop hunting for answers.{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Ask once.</span>
                <svg 
                  className="absolute -bottom-2 left-0 w-full h-4 z-0" 
                  viewBox="0 0 200 12" 
                  preserveAspectRatio="none"
                >
                  <path 
                    d="M2 8 Q 50 2, 100 7 T 198 8" 
                    stroke="#fbbf24" 
                    strokeWidth="6" 
                    strokeLinecap="round"
                    fill="none"
                    opacity="0.7"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10">
              Your entire organization's knowledge — HR, Sales, Finance, Operations — accessible through one intelligent assistant.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ConsultationModal>
                <Button 
                  size="lg"
                  className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-6 text-lg rounded-xl"
                  data-testid="button-schedule-demo"
                >
                  Schedule a Demo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </ConsultationModal>
              <Button 
                onClick={scrollToDemo}
                variant="outline"
                size="lg"
                className="border-gray-300 text-gray-700 font-semibold px-8 py-6 text-lg rounded-xl hover:bg-gray-50 hover:text-gray-700"
                data-testid="button-see-it-work"
              >
                See It in Action
              </Button>
            </div>

            {/* Trusted By Logo Slider - Inside Hero */}
            <div className="mt-16">
              <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-6">
                Trusted by leading enterprises
              </p>
              <div className="max-w-2xl mx-auto relative overflow-hidden">
                <div className="flex animate-continuous-scroll">
                  {[
                    { name: "Digicel Business", image: digicelBusinessLogo },
                    { name: "InterCaribbean Airways", image: interCaribbeanLogo },
                    { name: "Massy Distribution", image: massyLogo },
                    { name: "Caribbean Airlines", image: caribbeanAirlinesLogo },
                    { name: "Barbados Tourism", image: barbadosLogo },
                  ].map((logo, index) => (
                    <div 
                      key={index}
                      className="flex-shrink-0 flex items-center justify-center opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 mx-6"
                    >
                      <img
                        src={logo.image}
                        alt={logo.name}
                        className="h-6 sm:h-7 w-auto object-contain"
                      />
                    </div>
                  ))}
                  {[
                    { name: "Digicel Business", image: digicelBusinessLogo },
                    { name: "InterCaribbean Airways", image: interCaribbeanLogo },
                    { name: "Massy Distribution", image: massyLogo },
                    { name: "Caribbean Airlines", image: caribbeanAirlinesLogo },
                    { name: "Barbados Tourism", image: barbadosLogo },
                  ].map((logo, index) => (
                    <div 
                      key={`duplicate-${index}`}
                      className="flex-shrink-0 flex items-center justify-center opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 mx-6"
                    >
                      <img
                        src={logo.image}
                        alt={logo.name}
                        className="h-6 sm:h-7 w-auto object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why We Built This - Story Trailer */}
        <section className="py-20 lg:py-28 bg-white border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full border border-red-200 mb-6">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <span className="text-sm font-medium text-red-700">Why We Built This</span>
              </div>
            </div>

            <div className="bg-gradient-to-b from-gray-50 to-white rounded-3xl border border-gray-200 overflow-hidden">
              {/* The Scene */}
              <div className="p-8 sm:p-12">
                <p className="text-2xl sm:text-3xl font-light text-gray-400 mb-6 italic">
                  "Picture this..."
                </p>
                
                <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                  <p>
                    <span className="font-semibold text-gray-900">December 23, 2024. Gate B47. 6:42 AM.</span>
                  </p>
                  
                  <p>
                    Our CTO stood at the boarding gate with his family. Bags checked. Passports ready. His wife — a legal Canadian permanent resident — held her boarding pass for a holiday flight to visit family abroad.
                  </p>
                  
                  <div className="bg-red-50 rounded-xl p-6 border-l-4 border-red-500">
                    <p className="font-semibold text-red-800 mb-2">
                      "I'm sorry, ma'am. You can't board."
                    </p>
                    <p className="text-gray-600">
                      The airline's system showed outdated visa requirements. According to their screen, she couldn't enter the destination country. Except — the destination's immigration authority had updated that policy <span className="font-medium">months ago</span>.
                    </p>
                  </div>

                  <p>
                    The correct information existed. In an internal memo. Sent to regional managers. But it was Christmas week. That manager? <span className="font-medium text-gray-900">Off duty.</span> The gate agent? <span className="font-medium text-gray-900">No access.</span>
                  </p>

                  <p className="text-xl font-medium text-gray-900">
                    The answer existed. It just lived in the wrong inbox.
                  </p>
                </div>

                {/* The Investigation Stats */}
                <div className="mt-10 pt-8 border-t border-gray-200">
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-6">What we found investigating</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-600 mb-1">3 in 10</div>
                      <p className="text-sm text-gray-500">Long-haul passengers face similar issues</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-600 mb-1">$5.2M</div>
                      <p className="text-sm text-gray-500">Legal claims in just 3 months</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-red-600 mb-1">89%</div>
                      <p className="text-sm text-gray-500">Said correct info existed — but was inaccessible</p>
                    </div>
                  </div>
                </div>

                {/* CTA to Full Story */}
                <div className="mt-10 text-center">
                  <Link href="/case-study/airline-boarding">
                    <Button 
                      variant="outline"
                      className="border-gray-300 text-gray-700 font-semibold px-6 py-5 text-base rounded-xl hover:bg-gray-50 group"
                    >
                      Read the Full Investigation
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Problem Section */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
                The hidden cost of fragmented information
              </h2>
              <p className="text-lg text-gray-500 leading-relaxed">
                Every day, your team wastes hours chasing answers across departments. The right data exists — it's just scattered in 47 different places.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6">
                <div className="text-4xl font-bold text-red-500 mb-3">3.5 hrs</div>
                <p className="text-gray-600">Average time employees spend daily searching for information</p>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl font-bold text-red-500 mb-3">67%</div>
                <p className="text-gray-600">Of employees say they can't find the data they need to do their job</p>
              </div>
              <div className="text-center p-6">
                <div className="text-4xl font-bold text-red-500 mb-3">$2.5M</div>
                <p className="text-gray-600">Lost annually per 1,000 employees due to information silos</p>
              </div>
            </div>
          </div>
        </section>

        {/* Speed Urgency Badge Section */}
        <section className="py-16 lg:py-20 bg-gray-900">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 rounded-full mb-6">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span className="text-sm font-medium text-amber-400">The New Reality</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4">
                Legacy organizations are being left behind.
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                While you're sending emails and waiting days for HR, Finance, or Sales to respond — modern companies are getting answers in seconds and moving faster than ever.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-500/20 rounded-xl flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-400" />
                  </div>
                  <span className="text-3xl font-bold text-white">$12.9M</span>
                </div>
                <p className="text-gray-300 text-sm">
                  Average annual cost to enterprises from siloed, inaccessible information — <span className="text-white font-medium">money lost waiting</span> for answers that exist but can't be found.
                </p>
                <p className="text-gray-500 text-xs mt-2">Source: Gartner Research</p>
              </div>

              <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
                    <Clock className="w-5 h-5 text-amber-400" />
                  </div>
                  <span className="text-3xl font-bold text-white">12 hrs</span>
                </div>
                <p className="text-gray-300 text-sm">
                  Per week employees spend <span className="text-white font-medium">just looking for information</span> — hunting through systems and chasing colleagues for answers.
                </p>
                <p className="text-gray-500 text-xs mt-2">Source: Forrester Research</p>
              </div>

              <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  </div>
                  <span className="text-3xl font-bold text-white">$65M</span>
                </div>
                <p className="text-gray-300 text-sm">
                  Net income increase for Fortune 1000 companies from just a <span className="text-white font-medium">10% improvement</span> in data accessibility.
                </p>
                <p className="text-gray-500 text-xs mt-2">Source: Forrester Research</p>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur rounded-2xl p-6 border border-white/10 mt-8">
              <p className="text-center text-gray-300">
                <span className="text-white font-medium">The difference:</span> Your competitor's sales rep closes the deal in one call because they instantly know the margin, inventory, and credit status. Your rep says "let me get back to you" — and the customer moves on.
              </p>
            </div>
          </div>
        </section>

        {/* Why We Built It - Visual Story */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-amber-600 uppercase tracking-wider mb-4 block">Why We Built This</span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
                A $50,000 deal. Lost in 48 hours.
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                This happens every day. Here's how it unfolds.
              </p>
            </div>

            {/* Visual Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {/* Without Unified Assistant */}
              <div className="bg-white rounded-3xl p-8 border-2 border-red-100">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-sm font-semibold text-red-600 uppercase tracking-wider">Without Unified Assistant</span>
                </div>

                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Phone className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                    </div>
                    <div className="pb-6">
                      <div className="text-xs text-gray-400 mb-1">10:00 AM</div>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Sales rep on call</span> with $50k/year prospect
                      </p>
                      <div className="mt-2 bg-gray-50 rounded-lg p-3 text-sm italic text-gray-600">
                        "Does your logistics meet ISO 27001 for our region?"
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                        <Mail className="w-5 h-5 text-amber-600" />
                      </div>
                      <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                    </div>
                    <div className="pb-6">
                      <div className="text-xs text-gray-400 mb-1">10:05 AM</div>
                      <p className="text-sm text-gray-700">
                        Rep doesn't know. <span className="font-medium">Emails Legal team.</span>
                      </p>
                      <div className="mt-2 bg-gray-50 rounded-lg p-3 text-sm italic text-gray-600">
                        "Let me check and get back to you..."
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <Clock className="w-5 h-5 text-gray-500" />
                      </div>
                      <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                    </div>
                    <div className="pb-6">
                      <div className="text-xs text-gray-400 mb-1">48 hours later...</div>
                      <p className="text-sm text-gray-700">
                        Legal is swamped. <span className="font-medium">Still no response.</span>
                      </p>
                    </div>
                  </div>

                  {/* Step 4 - Lost */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                        <X className="w-5 h-5 text-red-600" />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-red-500 font-medium mb-1">DEAL LOST</div>
                      <p className="text-sm text-gray-700">
                        Prospect signed with competitor who <span className="font-medium">answered instantly.</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="text-center">
                    <span className="text-2xl font-bold text-red-500">-$50,000</span>
                    <p className="text-sm text-gray-500 mt-1">Annual revenue lost</p>
                  </div>
                </div>
              </div>

              {/* With Unified Assistant */}
              <div className="bg-white rounded-3xl p-8 border-2 border-emerald-200">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">With Unified Assistant</span>
                </div>

                <div className="space-y-4">
                  {/* Step 1 */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <Phone className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                    </div>
                    <div className="pb-6">
                      <div className="text-xs text-gray-400 mb-1">10:00 AM</div>
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Sales rep on call</span> with $50k/year prospect
                      </p>
                      <div className="mt-2 bg-gray-50 rounded-lg p-3 text-sm italic text-gray-600">
                        "Does your logistics meet ISO 27001 for our region?"
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                        <MessageSquare className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                    </div>
                    <div className="pb-6">
                      <div className="text-xs text-gray-400 mb-1">10:00 AM</div>
                      <p className="text-sm text-gray-700">
                        Rep asks <span className="font-medium">Unified Assistant</span> while on call
                      </p>
                      <div className="mt-2 bg-purple-50 rounded-lg p-3 text-sm text-purple-700">
                        "ISO 27001 compliance for EMEA region?"
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                        <Zap className="w-5 h-5 text-emerald-600" />
                      </div>
                      <div className="w-0.5 h-full bg-gray-200 mt-2"></div>
                    </div>
                    <div className="pb-6">
                      <div className="text-xs text-emerald-500 font-medium mb-1">3 SECONDS LATER</div>
                      <p className="text-sm text-gray-700">
                        AI pulls from Legal's compliance docs instantly
                      </p>
                      <div className="mt-2 bg-emerald-50 rounded-lg p-3 text-sm text-emerald-700">
                        "Yes, certified. Here's the certificate link."
                      </div>
                    </div>
                  </div>

                  {/* Step 4 - Won */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                        <Check className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-emerald-600 font-medium mb-1">DEAL CLOSED</div>
                      <p className="text-sm text-gray-700">
                        Prospect impressed. <span className="font-medium">Signs on the call.</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="text-center">
                    <span className="text-2xl font-bold text-emerald-500">+$50,000</span>
                    <p className="text-sm text-gray-500 mt-1">Annual revenue secured</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom statement */}
            <div className="text-center">
              <p className="text-xl font-medium text-gray-900">
                We built the Unified Assistant to end this chaos.<br />
                <span className="text-gray-500">One question. One answer. From anywhere in your organization.</span>
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Demo */}
        <section id="demo-section" className="py-20 lg:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
                  One interface. Every department.
                </h2>
                <p className="text-lg text-gray-500 leading-relaxed mb-8">
                  Watch how your team can pull insights from HR, Finance, Sales, and Operations — all in a single conversation. No switching apps. No waiting for responses.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">Answers from Sales, HR, Finance, Ops in seconds</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">Context-aware responses with source attribution</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">Works in your existing tools — Slack, Teams, WhatsApp</span>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-200">
                <UnifiedServicePreview />
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
                Up and running in minutes, not months
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                No complex integrations. No IT projects. Just connect your tools and start asking questions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Database className="w-8 h-8 text-gray-700" />
                </div>
                <div className="text-sm font-medium text-amber-600 mb-2">Step 1</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Connect your data sources</h3>
                <p className="text-gray-500">
                  One-click integrations with your CRM, HR system, project management tools, and more.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-gray-700" />
                </div>
                <div className="text-sm font-medium text-amber-600 mb-2">Step 2</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Set access controls</h3>
                <p className="text-gray-500">
                  Define who can access what. The AI respects your existing permission structure.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="w-8 h-8 text-gray-700" />
                </div>
                <div className="text-sm font-medium text-amber-600 mb-2">Step 3</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Start asking questions</h3>
                <p className="text-gray-500">
                  Deploy via Slack, Teams, WhatsApp, or web. Your team gets answers instantly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
                Enterprise-ready from day one
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                Built for organizations that take security and compliance seriously.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  <Shield className="w-6 h-6 text-gray-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Role-based access</h3>
                <p className="text-sm text-gray-500">Employees only see data they're authorized to access. Period.</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  <Database className="w-6 h-6 text-gray-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">50+ integrations</h3>
                <p className="text-sm text-gray-500">Salesforce, HubSpot, Workday, SAP, Oracle, and more out of the box.</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  <Zap className="w-6 h-6 text-gray-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time sync</h3>
                <p className="text-sm text-gray-500">Data updates propagate instantly. No stale information.</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  <Clock className="w-6 h-6 text-gray-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Audit trail</h3>
                <p className="text-sm text-gray-500">Complete visibility into who asked what and when. Compliance-ready.</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  <Users className="w-6 h-6 text-gray-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Team analytics</h3>
                <p className="text-sm text-gray-500">See what questions teams ask most. Identify knowledge gaps.</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 shadow-sm">
                  <MessageSquare className="w-6 h-6 text-gray-700" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Multi-channel</h3>
                <p className="text-sm text-gray-500">Deploy where your team works — Slack, Teams, WhatsApp, or web.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Case Study Teaser */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-sm font-medium text-amber-600 uppercase tracking-wider">Case Study</span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4">
                Real results from real enterprises
              </h2>
            </div>

            <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Image/Visual Side */}
                <div className="relative">
                  <img 
                    src={digicelImage} 
                    alt="Digicel Business team" 
                    className="w-full h-full object-cover min-h-[400px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="text-2xl font-bold text-white mb-1">Digicel Caribbean</div>
                    <div className="text-gray-300 mb-6">Telecommunications • 2,500+ employees</div>
                    
                    <div className="grid grid-cols-3 gap-3">
                      <div className="bg-white/10 backdrop-blur rounded-xl p-3">
                        <div className="text-2xl font-bold text-white">67%</div>
                        <div className="text-xs text-gray-200">Faster answers</div>
                      </div>
                      <div className="bg-white/10 backdrop-blur rounded-xl p-3">
                        <div className="text-2xl font-bold text-white">$2.3M</div>
                        <div className="text-xs text-gray-200">Annual savings</div>
                      </div>
                      <div className="bg-white/10 backdrop-blur rounded-xl p-3">
                        <div className="text-2xl font-bold text-white">41%</div>
                        <div className="text-xs text-gray-200">Faster onboarding</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">The Challenge</h3>
                    <p className="text-gray-600">
                      2,500+ employees across 25 Caribbean markets, each with siloed knowledge trapped in local SharePoint sites, outdated wikis, and departmental drives.
                    </p>
                  </div>
                  
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">The Solution</h3>
                    <p className="text-gray-600">
                      Unified Assistant connected to all internal systems — giving employees instant answers with sources they can verify, across all departments.
                    </p>
                  </div>

                  <blockquote className="border-l-4 border-amber-500 pl-4 py-2 mb-8">
                    <p className="text-lg text-gray-700 italic">
                      "Before, finding the right information was like archaeology. Now our people ask a question and get an answer in seconds—with sources they can verify."
                    </p>
                    <cite className="text-sm text-gray-500 mt-2 block">— Carlos Mendez, VP of Digital Transformation, Digicel Group</cite>
                  </blockquote>

                  <Link 
                    href="/case-study/digicel" 
                    className="inline-flex items-center text-gray-900 font-medium hover:text-gray-600 group"
                    data-testid="link-read-case-study"
                  >
                    Read the full case study
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
              Ready to unlock your organization's knowledge?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
              See how the Unified Internal Assistant can transform how your team accesses information. Book a personalized demo with our team.
            </p>
            <ConsultationModal>
              <Button 
                size="lg"
                className="bg-gray-900 text-white hover:bg-gray-800 font-semibold px-8 py-6 text-lg rounded-xl"
                data-testid="button-book-demo"
              >
                Book Your Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </ConsultationModal>
          </div>
        </section>

        <FooterGeneral 
          onScrollToIntegrations={scrollToDemo}
          onScrollToPricing={scrollToDemo}
          onScrollToDemo={scrollToDemo}
          onScrollToTestimonials={scrollToDemo}
          onScrollToFAQ={scrollToDemo}
        />
      </div>

    </div>
  );
}
