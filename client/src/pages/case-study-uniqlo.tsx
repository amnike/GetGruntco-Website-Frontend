import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Search, Eye, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import uniqloLogo from "@assets/306-3062269_uniqlo-logo_1771390300984.png";
import uniqcloBefore from "../assets/images/case-study-uniqlo-before.png";
import uniqcloAfter from "../assets/images/case-study-uniqlo-after.png";

export default function CaseStudyUniqlo() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Uniqlo";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="pt-28 pb-12 lg:pt-32 lg:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/case-studies" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Case Studies</span>
          </Link>
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="text-sm text-gray-400 uppercase tracking-widest">Case Study</span>
            <span className="text-xs px-3 py-1 bg-red-50 text-red-700 rounded-full">Apparel & Basics</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Uniqlo
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            Shoppers were hesitating on Uniqlo's fabric technology pages. Grunt discovered they didn't understand what "AIRism" or "HeatTech" actually meant — and rewrote the copy.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 rounded-2xl p-12 flex items-center justify-center">
            <img src={uniqloLogo} alt="Uniqlo logo" className="h-16 object-contain" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Problem</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Uniqlo's proprietary fabric lines — AIRism, HeatTech, Ultra Light Down — are core to their brand. But product pages for these items had an add-to-cart rate 22% lower than their basic cotton and denim products.
            </p>
            <p className="text-gray-600 leading-relaxed">
              The team assumed it was a price sensitivity issue. The tech fabrics cost $5–$10 more than basics. They considered running a promotion, but wanted to understand the real problem first.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>What Grunt Found</h2>

          <div className="space-y-6 mb-10">
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                  <Search className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Primary Finding</h3>
                  <p className="text-gray-600">
                    73% of visitors on AIRism product pages scrolled past the fabric technology section in under 2 seconds. Grunt's diagnosis: <strong>they didn't understand the terminology.</strong> Words like "micro-mesh ventilation" and "cupro fibers" meant nothing to the average shopper. They skipped it entirely and only saw the price — which now looked high for "just a t-shirt."
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Secondary Finding</h3>
                  <p className="text-gray-600">
                    Visitors who did slow down on the tech section spent most of their time on the one line that said "stays cool in summer" — the only part written in plain language. <strong>Simple, benefit-driven copy worked. Technical specs didn't.</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>What Grunt Fixed</h2>

          <div className="space-y-4 mb-10">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Rewrote the AIRism description from "micro-mesh ventilation with cupro fibers" to "Feels like you're wearing nothing — stays dry and cool even on the hottest days"</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Added a "vs. regular cotton" comparison — showing sweat absorption, drying time, and comfort in plain numbers</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Moved the "best for" use cases above the fold — gym, commuting, travel, everyday — so visitors immediately saw the relevance</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6 mt-12" style={{ fontFamily: 'Georgia, serif' }}>Before & After</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-sm font-medium text-red-600 mb-2 uppercase tracking-wide">Before</div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <img src={uniqcloBefore} alt="Uniqlo AIRism page before — technical jargon nobody understands" className="w-full" />
              </div>
              <p className="text-xs text-gray-400 mt-2">Technical jargon like "micro-mesh ventilation" — visitors scrolled right past</p>
            </div>
            <div>
              <div className="text-sm font-medium text-emerald-600 mb-2 uppercase tracking-wide">After</div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <img src={uniqcloAfter} alt="Uniqlo AIRism page after — plain language with comparison table" className="w-full" />
              </div>
              <p className="text-xs text-gray-400 mt-2">Plain language copy with "vs. regular cotton" comparison</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8" style={{ fontFamily: 'Georgia, serif' }}>Results</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-emerald-600 mb-2">+18%</p>
              <p className="text-sm text-gray-500">Add-to-cart rate on tech fabric products</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-gray-900 mb-2">3.2x</p>
              <p className="text-sm text-gray-500">More time spent reading fabric descriptions</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-gray-900 mb-2">$0</p>
              <p className="text-sm text-gray-500">Spent on discounts — the price wasn't the problem</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 leading-relaxed italic">
              "We were about to run a 15% off promotion. Grunt saved us from discounting a product that wasn't overpriced — it was just poorly explained."
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            Want results like this?
          </h2>
          <p className="text-gray-500 mb-8">Grunt finds the problems your visitors won't tell you about — and fixes them automatically.</p>
          <Button
            onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
            className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            size="lg"
          >
            Try FREE
          </Button>
        </div>
      </section>

      <FooterGeneral
        onScrollToIntegrations={() => {}}
        onScrollToPricing={() => {}}
        onScrollToDemo={() => {}}
        onScrollToTestimonials={() => {}}
        onScrollToFAQ={() => {}}
      />
    </div>
  );
}
