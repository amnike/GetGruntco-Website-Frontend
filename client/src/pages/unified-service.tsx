import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { UnifiedServicePreview } from "@/components/unified-service-preview";
import { ConsultationModal } from "@/components/consultation-modal";
import { ArrowRight, Database, MessageSquare, Zap, Shield, Clock, Users, CheckCircle2, Building2, TrendingUp, AlertTriangle } from "lucide-react";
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
                className="border-gray-300 text-gray-700 font-semibold px-8 py-6 text-lg rounded-xl hover:bg-gray-50"
                data-testid="button-see-it-work"
              >
                See It in Action
              </Button>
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

        {/* Why We Built It - The Story */}
        <section className="py-20 lg:py-28">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div>
                <span className="text-sm font-medium text-amber-600 uppercase tracking-wider mb-4 block">Why We Built This</span>
                <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
                  Born from frustration. Built for freedom.
                </h2>
                <div className="space-y-6 text-gray-600 leading-relaxed">
                  <p>
                    Picture this: Your best sales rep is on the phone with a prospect worth $50k a year. The prospect asks a specific compliance question: "Does your logistics handling meet ISO 27001 standards for our specific region?"
                  </p>
                  <p>
                    Your rep doesn't know. They say, "Let me check with Legal and get back to you."
                  </p>
                  <p>
                    They send an email. Legal is swamped. Two days pass.
                  </p>
                  <p>
                    In those 48 hours, the prospect called your competitor. Your competitor's rep had an AI assistant that pulled the compliance doc instantly. They answered, "Yes, and here is the certificate."
                  </p>
                  <p className="font-medium text-gray-900">
                    We built the Unified Assistant to end this chaos. One question. One answer. From anywhere in your organization.
                  </p>
                </div>
              </div>
              <div className="bg-gray-100 rounded-3xl p-8 lg:p-10">
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Before: The waiting game</h4>
                      <p className="text-sm text-gray-500">"Let me check with HR and get back to you... sometime next week."</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Before: The interruption chain</h4>
                      <p className="text-sm text-gray-500">One question = 5 people interrupted = 2 hours of lost productivity</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-emerald-50 rounded-xl border-2 border-emerald-200">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Zap className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">After: Instant clarity</h4>
                      <p className="text-sm text-gray-500">"Apex Corp Q3: $847K revenue, 23.4% margin. Discount approved by Omar on Sept 12."</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 lg:py-28 bg-white">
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

        {/* Interactive Demo */}
        <section id="demo-section" className="py-20 lg:py-28">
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
              <div className="bg-white rounded-3xl p-6 shadow-xl">
                <UnifiedServicePreview />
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
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-lg">
              <div className="text-center mb-8">
                <span className="text-sm font-medium text-amber-600 uppercase tracking-wider">Case Study</span>
              </div>
              <blockquote className="text-2xl sm:text-3xl font-medium text-gray-900 text-center leading-relaxed mb-8">
                "Our support team went from 15-minute average resolution time to under 2 minutes. The ROI was visible in the first week."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  D
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Digicel Caribbean</div>
                  <div className="text-sm text-gray-500">Enterprise Deployment</div>
                </div>
              </div>
              <div className="text-center mt-8">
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
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-6">
              Ready to unlock your organization's knowledge?
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-10">
              See how the Unified Internal Assistant can transform how your team accesses information. Book a personalized demo with our team.
            </p>
            <ConsultationModal>
              <Button 
                size="lg"
                className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-8 py-6 text-lg rounded-xl"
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
