import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Search, Eye, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import lululemonLogo from "@assets/Lululemon-Logo-PNG-Clipart_1771390492347.png";
import lululemonBefore from "../assets/images/case-study-lululemon-before.png";
import lululemonAfter from "../assets/images/case-study-lululemon-after.png";

export default function CaseStudyLululemon() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Lululemon";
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
            <span className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full">Athletic Apparel</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Lululemon
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            Visitors were comparing leggings but couldn't figure out the difference between fabrics. Grunt added a plain-language comparison and cut bounce rate in half.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-100 rounded-2xl p-12 flex items-center justify-center">
            <img src={lululemonLogo} alt="Lululemon logo" className="h-12 object-contain" />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Problem</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Lululemon has over 15 different legging styles with different fabrics — Nulu, Everlux, Luxtreme, Wunder Train, Align, Swift Speed. For loyal customers, the differences are obvious. For new customers clicking in from an ad, it's overwhelming.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Product pages for the Align leggings were seeing a 58% bounce rate from paid traffic — significantly higher than organic traffic (34%). The team assumed ad targeting was off. Grunt found something else entirely.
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
                    61% of new visitors from ads clicked on "Nulu™ fabric" expecting an explanation — and got a trademark page with technical specs. <strong>They bounced within 4 seconds of clicking.</strong> They wanted to know "is this soft? Will it hold up in the wash?" and instead got fiber composition percentages.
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
                    38% of visitors who stayed past the first scroll opened a new tab — Grunt detected they were comparison shopping. <strong>They were going to competitors to understand what makes Align leggings different</strong> because the product page didn't answer that question.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>What Grunt Fixed</h2>

          <div className="space-y-4 mb-10">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Added an inline "What is Nulu?" tooltip that says "Buttery-soft, lightweight fabric that feels like a second skin. Best for: yoga, pilates, low-impact workouts"</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Added a "How this compares" section — Align vs. Wunder Train vs. Swift Speed in 3 simple rows: feel, best for, hold level</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-gray-600">Replaced the fabric trademark link with an expandable section that stays on the same page</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-6 mt-12" style={{ fontFamily: 'Georgia, serif' }}>Before & After</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-sm font-medium text-red-600 mb-2 uppercase tracking-wide">Before</div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <img src={lululemonBefore} alt="Lululemon Align page before — Nulu trademark link with no explanation" className="w-full" />
              </div>
              <p className="text-xs text-gray-400 mt-2">"Nulu™" as a link — visitors clicked and bounced to a specs page</p>
            </div>
            <div>
              <div className="text-sm font-medium text-emerald-600 mb-2 uppercase tracking-wide">After</div>
              <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <img src={lululemonAfter} alt="Lululemon Align page after — inline tooltip and fabric comparison" className="w-full" />
              </div>
              <p className="text-xs text-gray-400 mt-2">Inline tooltip + "How this compares" table right on the page</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8" style={{ fontFamily: 'Georgia, serif' }}>Results</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-emerald-600 mb-2">+31%</p>
              <p className="text-sm text-gray-500">Product page conversions from paid traffic</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-gray-900 mb-2">29%</p>
              <p className="text-sm text-gray-500">Bounce rate (down from 58%)</p>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-gray-200">
              <p className="text-4xl font-bold text-gray-900 mb-2">-52%</p>
              <p className="text-sm text-gray-500">Fewer visitors leaving to competitor sites</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 leading-relaxed italic">
              "Our loyal customers know the difference between Align and Wunder Train. But we were spending millions on ads bringing in people who don't. Grunt showed us we were assuming knowledge that new customers simply didn't have."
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
