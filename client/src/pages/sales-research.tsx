import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ConsultationModal } from "@/components/consultation-modal";
import { AgentConversationDemo } from "@/components/agent-conversation-demo";
import { MarketingCampaignMockup } from "@/components/marketing-campaign-mockup";
import { SDRSimpleMockup } from "@/components/sdr-simple-mockup";
import { ArrowRight, MessageSquare, ShoppingCart, Users, Lightbulb, Send } from "lucide-react";
import decathlonLogo from "@assets/logo-decathlon_1769455711249.png";
import femsaLogo from "@assets/logo-femsa_1769455714789.png";
import clinicaAlemanaLogo from "@assets/logo-clinica-alemana_1769455707713.png";
import cencosudLogo from "@assets/logo-cencosud_1769455703982.png";

export default function SalesResearch() {
  const demoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Grunt AI - Agentic Sales & Marketing Research";
    window.scrollTo(0, 0);
  }, []);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f6f1]" dir="ltr">
      <Navbar />

      {/* Hero Section - Clay inspired */}
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-normal text-gray-900 tracking-tight leading-[1.15] mb-6">
            Talking to customers is hard
            <br />
            <span className="text-gray-400">— we made it effortless</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
            Run agentic sales and marketing research at scale with real customer conversations. Turn insights into action.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg"
              onClick={() => window.location.href = 'https://app.getgrunt.co/'}
              className="bg-gray-900 hover:bg-gray-800 text-white font-medium px-8 py-6 text-base rounded-full inline-flex items-center gap-2"
            >
              Start building for free
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={scrollToDemo}
              className="bg-white hover:bg-gray-100 text-gray-900 hover:text-gray-900 border-gray-300 font-medium px-8 py-6 text-base rounded-full"
            >
              See it in action
            </Button>
          </div>
        </div>

        {/* Trust Section */}
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-8 mt-20 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-8">
            Trusted by leading sales and marketing teams
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            <img loading="lazy" decoding="async" src={decathlonLogo} alt="Decathlon" className="h-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img loading="lazy" decoding="async" src={femsaLogo} alt="FEMSA" className="h-7 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img loading="lazy" decoding="async" src={clinicaAlemanaLogo} alt="Clinica Alemana" className="h-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img loading="lazy" decoding="async" src={cencosudLogo} alt="Cencosud" className="h-10 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
          </div>
        </div>
      </section>

      {/* Did You Know Section */}
      <section className="py-12 sm:py-16 bg-white border-y border-gray-100 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8">
          {/* Mobile: Simple centered layout */}
          <div className="md:hidden text-center">
            <div className="flex justify-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-lg bg-green-500 shadow-md"></div>
              <div className="w-6 h-6 rounded-full bg-yellow-400 shadow-md"></div>
              <div className="w-6 h-6 rounded-lg bg-blue-500 shadow-md"></div>
              <div className="w-6 h-6 rounded-lg bg-pink-400 shadow-md"></div>
              <div className="w-6 h-6 rounded-full bg-purple-500 shadow-md"></div>
            </div>
            <p className="text-base text-gray-600 leading-relaxed">
              <span className="font-semibold text-gray-900">Did you know?</span> 80% of global commerce happens on WhatsApp, SMS, and Instagram.
            </p>
            <p className="text-sm text-gray-500 mt-2">So why is your team still doing sales the old way?</p>
          </div>

          {/* Desktop: Full layout with side icons */}
          <div className="hidden md:flex items-center justify-center gap-8 lg:gap-16">
            {/* Left decorative icons */}
            <div className="flex items-end gap-3">
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-green-500 shadow-lg"></div>
                <div className="w-10 h-10 rounded-lg bg-blue-500 shadow-lg"></div>
                <div className="w-8 h-8 rounded-lg bg-pink-400 shadow-lg"></div>
              </div>
              <div className="flex flex-col items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-yellow-400 shadow-lg"></div>
                <div className="w-8 h-8 rounded-lg bg-purple-500 shadow-lg"></div>
              </div>
            </div>

            {/* Text content */}
            <div className="text-center flex-1">
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                <span className="font-semibold text-gray-900">Did you know?</span> 80% of global commerce happens on WhatsApp, SMS, and Instagram.
                <br />
                <span className="text-gray-500">So why is your team still doing sales the old way?</span>
              </p>
            </div>

            {/* Right decorative icons */}
            <div className="flex items-end gap-3">
              <div className="flex flex-col items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-orange-400 shadow-lg"></div>
                <div className="w-6 h-6 rounded-full bg-cyan-400 shadow-lg"></div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-red-400 shadow-lg"></div>
                <div className="w-10 h-10 rounded-lg bg-indigo-500 shadow-lg"></div>
                <div className="w-8 h-8 rounded-lg bg-emerald-400 shadow-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 1 - Campaign Dashboard */}
      <section ref={demoRef} className="py-20 lg:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
            <div className="order-2 lg:order-1 h-[420px] md:h-[400px] overflow-hidden">
              <AgentConversationDemo />
            </div>
            <div className="order-1 lg:order-2 flex flex-col justify-center">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight font-normal text-gray-900 tracking-tight leading-tight mb-6">
                What's better than talking<br className="hidden sm:block" /> to real customers?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Surveys and polls are misleading. You need real, dynamic conversations where you can dig deeper based on what customers actually say.
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">AI that asks follow-ups:</strong> Our agent digs deeper automatically when something interesting comes up.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">Uncovers the "why" for you:</strong> Goes beyond yes/no to understand what customers really think.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">Hundreds of conversations, zero effort:</strong> Scale your research without lifting a finger.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2 - AI Analyst */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8 overflow-hidden">
          <div className="grid lg:grid-cols-[1fr,1.4fr] gap-10 items-center overflow-hidden">
            <div className="lg:order-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-normal text-gray-900 tracking-tight leading-tight mb-6">
                Get real actionable sales & marketing data.
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Chat with your AI analyst to build campaigns, analyze performance, and create outreach strategies effortlessly.
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">From idea to workflow:</strong> Chat to create campaigns, analyze data, and manage contacts.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">Switch agents:</strong> Move between Analyst and Outreach agents seamlessly.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">Bring your context:</strong> Connect to your CRM, spreadsheets, or any data source.</span>
                </li>
              </ul>
            </div>
            <div className="lg:order-2 min-w-0 overflow-hidden h-[560px] md:h-[480px]">
              <MarketingCampaignMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Feature 3 - Full Platform */}
      <section className="py-12 px-8 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-[1.5fr,1fr] gap-10 items-center overflow-hidden">
            <div className="order-2 lg:order-1 min-w-0 overflow-hidden h-[560px] md:h-[480px]">
              <SDRSimpleMockup />
            </div>
            <div className="order-1 lg:order-2 space-y-5">
              <div>
                <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-2">
                  Run sales and marketing campaigns at scale.
                </h2>
                <p className="text-lg md:text-base text-gray-600">
                  Bring together contacts, conversations, and CRM data. Decide who to reach, and trigger action automatically.
                </p>
              </div>
              
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-medium">•</span>
                  <span className="text-sm"><strong className="text-gray-900">Act on data at scale:</strong> Sync thousands of contacts with signals from real conversations.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-medium">•</span>
                  <span className="text-sm"><strong className="text-gray-900">Build dynamic audiences:</strong> Combine signals and create high-intent buyer segments.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-medium">•</span>
                  <span className="text-sm"><strong className="text-gray-900">Time outreach perfectly:</strong> Alert reps or launch campaigns based on buying signals.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What Grunt Does Section */}
      <section className="py-20 lg:py-28 bg-[#f8f6f1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight font-normal text-gray-900 mb-4">
              What Grunt Does
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Grunt is not another CRM. It works <em>with</em> your CRM.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Marketing Research Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="bg-[#f8f6f1] rounded-xl p-4 mb-6 h-[200px] flex items-center justify-center">
                <div className="space-y-3 w-full">
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MessageSquare className="w-2.5 h-2.5 text-purple-600" />
                    </div>
                    <div className="bg-gray-100 rounded-lg px-3 py-2 text-xs text-gray-700">
                      What's the hardest part of your morning?
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-purple-100 rounded-lg px-3 py-2 text-xs text-purple-800 max-w-[85%]">
                      Getting my kids ready. I never have time to eat.
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-2.5 h-2.5 text-amber-600" />
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 text-[11px] text-amber-800">
                      Potential Idea: → "Breakfast meal plans for busy parents"
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Marketing Research</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Prompt Grunt to automatically talk to your customers or leads and ask the right questions to discover what they actually need — so you can build what sells.
              </p>
              <Link href="/product/research" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background px-3 h-9 hover:bg-gray-100 hover:text-gray-900 transition-colors">
                  See how it works
              </Link>
            </div>

            {/* Helps You Sell Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="bg-[#f8f6f1] rounded-xl p-4 mb-6 h-[200px] flex items-center justify-center">
                <div className="space-y-2.5 w-full">
                  <div className="flex justify-end">
                    <div className="bg-purple-100 rounded-lg px-3 py-2 text-xs text-purple-800 max-w-[85%]">
                      It's too expensive right now.
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ShoppingCart className="w-2.5 h-2.5 text-emerald-600" />
                    </div>
                    <div className="bg-gray-100 rounded-lg px-3 py-2 text-xs text-gray-700">
                      What if we split it into 3 payments?
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-purple-100 rounded-lg px-3 py-2 text-xs text-purple-800 max-w-[85%]">
                      Oh wait, that works. Let's do it.
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <Send className="w-2.5 h-2.5 text-emerald-600" />
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5 text-[11px] text-emerald-700">
                      → AI Sending payment link...
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Helps You Sell</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Works 24/7 while you sleep. Like your best salesperson who understands every customer and doesn't give up until the deal is done.
              </p>
              <Link href="/product/sales" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background px-3 h-9 hover:bg-gray-100 hover:text-gray-900 transition-colors">
                  See how it works
              </Link>
            </div>

            {/* SDR Agents Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="bg-[#f8f6f1] rounded-xl p-4 mb-6 h-[200px] flex items-start justify-center overflow-hidden">
                <div className="space-y-2 w-full">
                  <div className="text-[10px] text-gray-500 mb-1">Grunt AI Qualified 3 Leads Today</div>
                  <div className="space-y-1.5">
                    <div className="bg-white border border-gray-200 rounded-lg px-2.5 py-2">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                            <Users className="w-2.5 h-2.5 text-blue-600" />
                          </div>
                          <span className="text-[11px] font-medium text-gray-800">Sarah M.</span>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded">Hot</span>
                      </div>
                      <div className="text-[9px] text-gray-500 pl-7">Said budget approved • Needs it by Friday</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg px-2.5 py-2">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                            <Users className="w-2.5 h-2.5 text-blue-600" />
                          </div>
                          <span className="text-[11px] font-medium text-gray-800">James K.</span>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded">Warm</span>
                      </div>
                      <div className="text-[9px] text-gray-500 pl-7">Comparing 3 vendors • Decision next week</div>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg px-2.5 py-2">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                            <Users className="w-2.5 h-2.5 text-blue-600" />
                          </div>
                          <span className="text-[11px] font-medium text-gray-800">Maria L.</span>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded">Hot</span>
                      </div>
                      <div className="text-[9px] text-gray-500 pl-7">Asked for pricing • Team of 50+</div>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">SDR Agents</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Finds and qualifies potential customers for your sales team by talking directly to them — so your closers only spend time on people who are ready.
              </p>
              <Link href="/product/sdr" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background px-3 h-9 hover:bg-gray-100 hover:text-gray-900 transition-colors">
                  See how it works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Two Column Features */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-8 lg:p-10">
              <div className="bg-white rounded-2xl p-4 shadow-lg mb-8">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-blue-500"></div>
                    <span>Identify decision makers</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-purple-500"></div>
                    <span>Qualify buying intent</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-green-500"></div>
                    <span>Route to sales team</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Sales Research</p>
              <h3 className="text-2xl lg:text-3xl font-bold tracking-tight font-normal text-gray-900 mb-4">
                Qualify leads with<br />AI in seconds
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Use AI to identify decision makers, understand pain points, and route high-intent leads to your team automatically.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 lg:p-10">
              <div className="bg-white rounded-2xl p-4 shadow-lg mb-8">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-orange-500"></div>
                    <span>Run conditional workflows</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-red-500"></div>
                    <span>No engineering needed</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-yellow-500"></div>
                    <span>Built-in fallbacks</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">AI Automation</p>
              <h3 className="text-2xl lg:text-3xl font-bold tracking-tight font-normal text-gray-900 mb-4">
                Run action steps conditionally —<br />no engineering needed
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Conditionally run workflows based on any logic. Use different strategies for different companies, with built-in fallbacks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-gray-900">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-normal text-white tracking-tight leading-tight mb-6">
            Stop guessing.<br />Start knowing.
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
            Join the teams using Grunt to unlock customer insights at scale.
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = 'https://app.getgrunt.co/'}
            className="bg-white hover:bg-gray-100 text-gray-900 font-medium px-10 py-6 text-lg rounded-full"
          >
            Start building for free
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      <FooterGeneral 
        onScrollToIntegrations={() => {}}
        onScrollToPricing={() => {}}
        onScrollToDemo={scrollToDemo}
        onScrollToTestimonials={() => {}}
        onScrollToFAQ={() => {}}
      />
    </div>
  );
}
