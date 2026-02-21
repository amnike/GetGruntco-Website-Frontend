import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Search, Eye, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import lusetaLogo from "@assets/Luseta-logo_1771390523863.png";
import lusetaBefore from "../assets/images/case-study-luseta-before.png";
import lusetaAfter from "../assets/images/case-study-luseta-after.png";

export default function CaseStudyLuseta() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Luseta Beauty";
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
            <span className="text-xs px-3 py-1 bg-purple-50 text-purple-700 rounded-full">Haircare DTC</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Luseta Beauty
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            Luseta's best-selling shampoo page had a 71% bounce rate. Grunt discovered visitors wanted to see results on their hair type — and deployed before-and-after photos by hair type.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-purple-50 rounded-2xl p-12 flex items-center justify-center">
            <img src={lusetaLogo} alt="Luseta Beauty logo" className="h-14 object-contain" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Problem</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Luseta Beauty's Biotin & Collagen Shampoo was their #1 product by traffic — driven by TikTok reviews and influencer mentions. But the product page had a 71% bounce rate, meaning nearly 3 out of 4 visitors left without even scrolling past the first screen.
            </p>
            <p className="text-gray-600 leading-relaxed">
              The team had tried everything: better product photos, updated copy, customer reviews front and center. The bounce rate barely moved. They were spending $12k/month on ads driving traffic to a page that was leaking.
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
                    77% of visitors scrolled directly to the reviews section and spent an average of 14 seconds there. Grunt analyzed the scroll patterns more closely: <strong>they were scanning reviews for people with their hair type.</strong> Visitors with curly hair were looking for "curly" in reviews. Visitors with fine hair were looking for "thin" or "fine." Most didn't find what they were looking for and left.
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
                    The product description said "works for all hair types" — but Grunt found this actually hurt conversions. <strong>Visitors didn't trust a product that claimed to work for everyone.</strong> They wanted specific proof it would work for them specifically.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>What Grunt Fixed</h2>

          <div className="space-y-4 mb-10">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Added a "Results by hair type" section with before-and-after photos organized by: straight/fine, wavy, curly, and coily</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Added hair type filter buttons to the reviews section so visitors can instantly see reviews from people like them</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Replaced "works for all hair types" with "See how it works on your hair type" — same message, but invites the visitor to find their match</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6 mt-12" style={{ fontFamily: 'Georgia, serif' }}>Before & After</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-sm font-medium text-red-600 mb-2 uppercase tracking-wide">Before</div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <img src={lusetaBefore} alt="Luseta page before — generic 'works for all hair types' with no filters" className="w-full" />
              </div>
              <p className="text-xs text-gray-400 mt-2">Generic "works for all hair types" — visitors couldn't find proof for their hair</p>
            </div>
            <div>
              <div className="text-sm font-medium text-emerald-600 mb-2 uppercase tracking-wide">After</div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <img src={lusetaAfter} alt="Luseta page after — hair type filters and personalized results" className="w-full" />
              </div>
              <p className="text-xs text-gray-400 mt-2">Hair type filters + before-and-after photos organized by hair type</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8" style={{ fontFamily: 'Georgia, serif' }}>Results</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-emerald-600 mb-2">+34%</p>
              <p className="text-sm text-gray-500">Revenue uplift on the product page</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-gray-900 mb-2">44%</p>
              <p className="text-sm text-gray-500">Bounce rate (down from 71%)</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-gray-900 mb-2">2.8x</p>
              <p className="text-sm text-gray-500">More time spent on reviews</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 leading-relaxed italic">
              "We thought 'works for all hair types' was inclusive. Grunt showed us it was actually the reason people were leaving — they didn't believe a product could work for everyone, so they assumed it wouldn't work for them."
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
