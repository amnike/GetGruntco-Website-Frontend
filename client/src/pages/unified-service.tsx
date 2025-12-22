import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { UnifiedServicePreview } from "@/components/unified-service-preview";
import { ConsultationModal } from "@/components/consultation-modal";
import { ArrowRight, Database, MessageSquare, Zap, Shield, Clock, Users, CheckCircle2, TrendingUp, AlertTriangle, Target, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function UnifiedService() {
  useEffect(() => {
    document.title = "Unified Internal Assistant | Stop Losing Deals to Slow Answers";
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

        {/* Urgency Banner */}
        <div className="bg-amber-50 border-b border-amber-100 py-3 text-center">
          <p className="text-sm text-amber-800 font-medium px-4">
            <span className="font-bold">Digicel cut response time by 87%</span> — Your competitors are already moving faster
          </p>
        </div>

        {/* Hero Section - Emotional Hook */}
        <section className="pt-24 pb-16 lg:pt-32 lg:pb-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-tight mb-6">
              That answer you need?{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Get it now.</span>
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

            <p className="text-xl sm:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-4">
              Stop chasing people. Stop waiting days. Stop losing deals because the right data was stuck in someone else's inbox.
            </p>
            
            <p className="text-lg text-gray-500 max-w-xl mx-auto mb-10">
              One question → instant answer from any department. You look prepared. Your team stays focused. Your customers get faster responses.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <ConsultationModal>
                <Button 
                  size="lg"
                  className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-6 text-lg rounded-xl"
                  data-testid="button-schedule-demo"
                >
                  See How It Changes Your Monday
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </ConsultationModal>
              <Button 
                onClick={scrollToDemo}
                variant="outline"
                size="lg"
                className="border-gray-300 text-gray-700 font-semibold px-8 py-6 text-lg rounded-xl hover:bg-gray-50"
                data-testid="button-see-it-work"
              >
                Watch It Work
              </Button>
            </div>

            <p className="text-sm text-gray-400">Limited pilot slots for Q1 • 15-minute setup</p>
          </div>
        </section>

        {/* The Real Cost - Emotional Pain */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
                Every unanswered question costs you
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <div className="bg-red-50 rounded-2xl p-8 text-center">
                <AlertTriangle className="w-8 h-8 text-red-500 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">Lost deals</div>
                <p className="text-gray-600">The prospect needed an answer in 2 hours. You got back to them in 2 days. They went with someone faster.</p>
              </div>
              <div className="bg-red-50 rounded-2xl p-8 text-center">
                <Clock className="w-8 h-8 text-red-500 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">Wasted hours</div>
                <p className="text-gray-600">Your best people spend 3+ hours daily hunting for answers instead of doing the work that matters.</p>
              </div>
              <div className="bg-red-50 rounded-2xl p-8 text-center">
                <Users className="w-8 h-8 text-red-500 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">Frustrated teams</div>
                <p className="text-gray-600">"Can you check on this for me?" becomes a chain of interruptions that kills everyone's focus.</p>
              </div>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8 lg:p-10 text-center">
              <p className="text-xl text-white mb-2">
                <span className="font-bold">Every week you wait</span> costs your team ~120 hours of productivity and at least 3 opportunities that slip through the cracks.
              </p>
              <p className="text-gray-400">The question isn't whether you can afford this. It's whether you can afford not to have it.</p>
            </div>
          </div>
        </section>

        {/* What Changes For You */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-sm font-medium text-emerald-600 uppercase tracking-wider mb-4 block">What Changes For You</span>
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
                Imagine walking into Monday with answers ready
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                No more "I'll get back to you." No more chasing. Just confidence.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Target className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">You look like a genius in meetings</h3>
                    <p className="text-gray-600 mb-4">
                      "What was our margin on that deal?" — you have the answer before they finish asking. Your CFO notices. Your team respects you more.
                    </p>
                    <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      Instant credibility with leadership
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Your team gets their time back</h3>
                    <p className="text-gray-600 mb-4">
                      No more "quick questions" that derail their morning. No more playing phone tag across departments. They do real work again.
                    </p>
                    <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      3+ hours reclaimed per person daily
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Zap className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">Customers feel the difference</h3>
                    <p className="text-gray-600 mb-4">
                      Fast answers = happy customers = more renewals. When your support team responds in minutes instead of hours, people notice.
                    </p>
                    <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      87% faster customer response times
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">You sleep better</h3>
                    <p className="text-gray-600 mb-4">
                      No more anxiety about what you might have missed. No more staying late to dig through spreadsheets. Everything you need is one question away.
                    </p>
                    <div className="flex items-center gap-2 text-emerald-600 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4" />
                      Peace of mind, finally
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works - Outcome Focused */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
                15 minutes to transform how your team works
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                No 6-month IT project. No consultants. Just connect and go.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Database className="w-8 h-8 text-gray-700" />
                </div>
                <div className="text-sm font-medium text-amber-600 mb-2">5 minutes</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Connect your tools</h3>
                <p className="text-gray-500">
                  One-click for Salesforce, HubSpot, Workday, SAP. Your data stays where it is — we just make it accessible.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-gray-700" />
                </div>
                <div className="text-sm font-medium text-amber-600 mb-2">5 minutes</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Set who sees what</h3>
                <p className="text-gray-500">
                  Sales sees sales data. HR sees HR data. The AI respects your existing permissions automatically.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <MessageSquare className="w-8 h-8 text-gray-700" />
                </div>
                <div className="text-sm font-medium text-amber-600 mb-2">5 minutes</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Start asking</h3>
                <p className="text-gray-500">
                  Works in Slack, Teams, or WhatsApp. Your team starts getting answers immediately. No training needed.
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <p className="text-sm text-gray-500 bg-amber-50 inline-block px-4 py-2 rounded-full">
                Launch before your next board meeting and show immediate results
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Demo */}
        <section id="demo-section" className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
                  Watch what your Monday could look like
                </h2>
                <p className="text-lg text-gray-500 leading-relaxed mb-8">
                  HR, Finance, Sales, Operations — all in one conversation. No app switching. No waiting. Just answers.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">"What was our margin on Apex?" — answered in 3 seconds</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">"How many vacation days does Rachel have?" — instant</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    <span className="text-gray-700">"What claims are pending for this property?" — right there</span>
                  </div>
                </div>
                <ConsultationModal>
                  <Button 
                    size="lg"
                    className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-6 py-5 rounded-xl"
                    data-testid="button-get-demo-access"
                  >
                    Get This For Your Team
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </ConsultationModal>
              </div>
              <div className="bg-white rounded-3xl p-6 shadow-xl">
                <UnifiedServicePreview />
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof - Case Study */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-sm font-medium text-amber-600 uppercase tracking-wider">Real Results</span>
            </div>
            <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 lg:p-12 text-white">
              <blockquote className="text-2xl sm:text-3xl font-medium text-center leading-relaxed mb-8">
                "Our support team went from 15-minute average resolution time to under 2 minutes. The ROI was visible in the first week — not the first quarter."
              </blockquote>
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  D
                </div>
                <div className="text-left">
                  <div className="font-semibold text-lg">Digicel Caribbean</div>
                  <div className="text-gray-400">5,000+ employees • 87% faster responses</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-700">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-400">87%</div>
                  <div className="text-sm text-gray-400">Faster response time</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-400">$2.1M</div>
                  <div className="text-sm text-gray-400">Annual savings</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-400">1 week</div>
                  <div className="text-sm text-gray-400">To see ROI</div>
                </div>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link 
                href="/case-study/digicel" 
                className="inline-flex items-center text-gray-900 font-medium hover:text-gray-600 group"
                data-testid="link-read-case-study"
              >
                Read how they did it
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        {/* Final CTA - Urgency */}
        <section className="py-20 lg:py-28 bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-6">
              Your competitors aren't waiting
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-4">
              The companies that move fast are already closing deals while their competitors are still hunting for answers.
            </p>
            <p className="text-lg text-gray-400 max-w-xl mx-auto mb-10">
              15 minutes to set up. Results visible in your first week. Limited pilot slots available for Q1.
            </p>
            <ConsultationModal>
              <Button 
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-8 py-6 text-lg rounded-xl"
                data-testid="button-book-demo"
              >
                Claim Your Pilot Slot
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </ConsultationModal>
            <p className="text-sm text-gray-500 mt-6">No commitment • 15-minute demo • See results in days, not months</p>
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
