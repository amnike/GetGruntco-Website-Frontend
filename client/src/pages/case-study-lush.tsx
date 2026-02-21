import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, TrendingUp, Search, Eye, ShoppingBag, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import lushLogo from "@assets/Lush_logo_logotype_1771390160886.png";
import lushBefore from "../assets/images/case-study-lush-before.png";
import lushAfter from "../assets/images/case-study-lush-after.png";

export default function CaseStudyLush() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Lush";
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
            <span className="text-xs px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full">DTC Beauty & Bath</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Lush
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            Visitors were browsing Lush's gift sets but leaving without buying. Grunt found they couldn't tell what was actually inside each set — and fixed it.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-emerald-50 rounded-2xl p-12 flex items-center justify-center">
            <img src={lushLogo} alt="Lush logo" className="h-16 object-contain opacity-80" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Problem</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Lush's holiday gift set pages were getting strong traffic from paid ads and email campaigns, but the conversion rate was sitting at 2.1% — well below their site average of 3.8%. The team had looked at heatmaps and session recordings but couldn't pinpoint why visitors were leaving.
            </p>
            <p className="text-gray-600 leading-relaxed">
              They knew visitors were interested — average time on page was over 90 seconds. But something was stopping them from clicking "Add to Cart."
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
                    68% of visitors on gift set pages scrolled up and down repeatedly between the product image and the description. Grunt's diagnosis: <strong>they couldn't figure out what was inside the gift set from the photos alone.</strong> The images showed a wrapped box — not the actual products inside.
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
                    42% of visitors who reached the description section hovered on the product list for 6+ seconds — reading each item carefully — but many left after. Grunt's diagnosis: <strong>they didn't recognize the individual product names</strong> (like "Sleepy" or "Ro's Argan") and couldn't tell if the set was worth the price.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>What Grunt Fixed</h2>

          <div className="space-y-4 mb-10">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Added an "unwrapped" product image showing all items laid out individually</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Added a one-line description next to each product name in the contents list (e.g., "Sleepy — lavender body lotion for bedtime")</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Added individual prices of each item with "value: $78 worth of products for $55" framing</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6 mt-12" style={{ fontFamily: 'Georgia, serif' }}>Before & After</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-sm font-medium text-red-600 mb-2 uppercase tracking-wide">Before</div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <img src={lushBefore} alt="Lush gift set page before — wrapped box with no product details" className="w-full" />
              </div>
              <p className="text-xs text-gray-400 mt-2">Wrapped box photo — visitors couldn't see what was inside</p>
            </div>
            <div>
              <div className="text-sm font-medium text-emerald-600 mb-2 uppercase tracking-wide">After</div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <img src={lushAfter} alt="Lush gift set page after — items laid out with descriptions and value framing" className="w-full" />
              </div>
              <p className="text-xs text-gray-400 mt-2">Items laid out individually with descriptions and value framing</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8" style={{ fontFamily: 'Georgia, serif' }}>Results</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-emerald-600 mb-2">+23%</p>
              <p className="text-sm text-gray-500">Revenue per session on gift set pages</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-gray-900 mb-2">3.4%</p>
              <p className="text-sm text-gray-500">Conversion rate (up from 2.1%)</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-gray-900 mb-2">-41%</p>
              <p className="text-sm text-gray-500">Bounce rate reduction</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 leading-relaxed italic">
              "We had 50 session recordings of people bouncing and we still couldn't figure out why. Grunt told us in 48 hours: people just couldn't see what was in the box. It was that simple."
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
