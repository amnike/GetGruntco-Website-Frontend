import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Search, Eye, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import aritziaLogo from "@assets/aritzia-logo-2017-_1771390520617.png";
import aritziaBefore from "../assets/images/case-study-aritzia-before.png";
import aritziaAfter from "../assets/images/case-study-aritzia-after.png";

export default function CaseStudyAritzia() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Aritzia";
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
            <span className="text-xs px-3 py-1 bg-amber-50 text-amber-700 rounded-full">Women's Fashion</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Aritzia
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            Shoppers were adding items to cart but abandoning at checkout. Grunt found they were unsure about fit and returns — and surfaced the return policy at the right moment.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-amber-50 rounded-2xl p-12 flex items-center justify-center">
            <img src={aritziaLogo} alt="Aritzia logo" className="h-12 object-contain" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Problem</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Aritzia's add-to-cart rate was healthy — 8.2% across their top product pages. But their checkout completion rate was only 41%. Nearly 6 out of 10 shoppers who added something to their cart walked away before paying.
            </p>
            <p className="text-gray-600 leading-relaxed">
              The team tested faster checkout flows, guest checkout options, and even free shipping thresholds. Nothing moved the needle significantly. The cart-to-checkout drop was the single biggest revenue leak.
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
                    54% of visitors who abandoned checkout had previously scrolled to the footer of the product page — looking for the return policy. Many spent 10+ seconds on the footer. <strong>They were worried about ordering the wrong size online and being stuck with it.</strong> Aritzia's return policy is generous, but it was buried 3 clicks deep.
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
                    Visitors on items priced $100+ were 3x more likely to abandon checkout than those buying under $100. Grunt's diagnosis: <strong>the higher the price, the more they needed reassurance they could return it.</strong> Same product, same checkout — but the perceived risk changed with price.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>What Grunt Fixed</h2>

          <div className="space-y-4 mb-10">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Added a "Free returns within 30 days" badge directly below the Add to Cart button on all product pages</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">On items over $100, added an extra line: "Not sure about the size? Order two, keep the one that fits, return the other free"</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Added a one-line return policy reminder on the checkout page itself, right above the payment button</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6 mt-12" style={{ fontFamily: 'Georgia, serif' }}>Before & After</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-sm font-medium text-red-600 mb-2 uppercase tracking-wide">Before</div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <img src={aritziaBefore} alt="Aritzia checkout before — no return policy visible" className="w-full" />
              </div>
              <p className="text-xs text-gray-400 mt-2">Checkout page with no return policy visible — felt risky at $148</p>
            </div>
            <div>
              <div className="text-sm font-medium text-emerald-600 mb-2 uppercase tracking-wide">After</div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <img src={aritziaAfter} alt="Aritzia checkout after — return policy badge and reassurance" className="w-full" />
              </div>
              <p className="text-xs text-gray-400 mt-2">Return policy badge + "order two, keep the one that fits" reassurance</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8" style={{ fontFamily: 'Georgia, serif' }}>Results</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-emerald-600 mb-2">+27%</p>
              <p className="text-sm text-gray-500">Checkout completion rate</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-gray-900 mb-2">52%</p>
              <p className="text-sm text-gray-500">Cart-to-purchase (up from 41%)</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-gray-900 mb-2">+19%</p>
              <p className="text-sm text-gray-500">Revenue on items over $100</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 leading-relaxed italic">
              "We have a great return policy. We just never thought to tell people about it at the moment they needed to hear it most — right before they pay."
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
