import { useEffect, useRef } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ConsultationModal } from "@/components/consultation-modal";
import { 
  ArrowRight, 
  MessageSquare, 
  Users, 
  BarChart3, 
  Zap,
  CheckCircle,
  Play
} from "lucide-react";
import { Link } from "wouter";
import platformImage1 from "@assets/image_1769379550641.png";
import platformImage2 from "@assets/image_1769379713753.png";
import platformImage3 from "@assets/image_1769379725393.png";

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
    <div className="min-h-screen w-full overflow-x-hidden bg-[#fafafa]">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 rounded-full border border-emerald-200 mb-8">
            <Zap className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-700">AI-Powered Research</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900 tracking-tight leading-[1.1] mb-6">
            Talking to customers<br />
            <span className="text-gray-400">is hard.</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mb-10">
            Grunt lets you run agentic sales and marketing research at scale with real customer conversations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <ConsultationModal>
              <Button 
                size="lg"
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-8 py-6 text-base rounded-full inline-flex items-center gap-2"
              >
                Get Early Access
                <ArrowRight className="w-4 h-4" />
              </Button>
            </ConsultationModal>
            <Button
              onClick={scrollToDemo}
              variant="outline"
              size="lg"
              className="border border-gray-300 bg-white text-gray-700 px-8 py-6 font-medium text-base hover:bg-gray-100 hover:text-gray-900 hover:border-gray-400 transition-colors rounded-full inline-flex items-center gap-2"
            >
              <Play className="w-4 h-4" />
              See How It Works
            </Button>
          </div>

          <p className="text-sm text-gray-400 mt-8">
            Trusted by 10,000+ businesses worldwide
          </p>
        </div>
      </section>

      {/* Platform Preview */}
      <section ref={demoRef} className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl shadow-gray-200/50 overflow-hidden border border-gray-100">
            <img 
              src={platformImage1} 
              alt="Grunt AI Platform" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">
              Research at scale, insights in minutes
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Stop spending weeks on customer interviews. Get actionable insights from real conversations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <MessageSquare className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Real Conversations</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                AI agents conduct natural conversations with your prospects via WhatsApp, email, or phone.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Users className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Scale Effortlessly</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Reach thousands of contacts simultaneously. No more one-by-one outreach.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <BarChart3 className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Actionable Insights</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                AI analyzes responses and surfaces patterns, pain points, and opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Management */}
      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-6">
                Manage campaigns<br />with ease
              </h2>
              <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                Create, launch, and monitor research campaigns from a single dashboard. Track progress, responses, and conversions in real-time.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-700">Multi-channel outreach (WhatsApp, Email, SMS)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-700">Real-time campaign analytics</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-700">Automated follow-ups and reminders</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100">
              <img 
                src={platformImage2} 
                alt="Campaign Management Dashboard" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* AI Analyst */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-gray-50 rounded-2xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100">
              <img 
                src={platformImage3} 
                alt="AI Analyst Interface" 
                className="w-full h-auto"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-6">
                Your AI analyst,<br />always ready
              </h2>
              <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                Chat with your AI analyst to build campaigns, analyze performance, and create outreach strategies. It learns from every conversation.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-700">Natural language campaign building</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-700">Intelligent contact management</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                  <span className="text-gray-700">Switch between Analyst and Outreach agents</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight mb-4">
              Built for research that matters
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Sales Research</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Understand why prospects aren't converting. Identify objections, pain points, and buying signals at scale.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Market Research</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Validate product ideas, test messaging, and gather competitive intelligence through real conversations.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Customer Discovery</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Find out what customers really want. Uncover hidden needs and opportunities others miss.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Win/Loss Analysis</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Understand why you win or lose deals. Get honest feedback from prospects automatically.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-gray-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-6">
            Stop guessing. Start knowing.
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
            Join the companies using Grunt to unlock customer insights at scale.
          </p>
          <ConsultationModal>
            <Button 
              size="lg"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-medium px-10 py-6 text-lg rounded-full"
            >
              Get Early Access
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </ConsultationModal>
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
