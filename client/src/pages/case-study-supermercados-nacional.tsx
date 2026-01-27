import { useEffect } from "react";
import { Link } from "wouter";
import { MessageSquare, CreditCard, TrendingUp, Users, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";

export default function CaseStudySupermercadosNacional() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Supermercados Nacional";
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
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Case Study • Market Research</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Supermercados Nacional
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a Dominican grocery chain used AI conversations to understand why customers abandoned their loyalty program — and redesigned it in weeks.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-sky-50 flex items-center justify-center">
            <div className="text-center">
              <CreditCard className="w-20 h-20 text-blue-600 mx-auto mb-4" />
              <p className="text-blue-700 font-medium text-lg">Supermercados Nacional</p>
              <p className="text-blue-600 text-sm">Dominican Republic's Premium Grocer</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Supermercados Nacional, with 85 stores across the Dominican Republic, had invested RD$45 million in 
              their "Nacional Plus" loyalty program. After two years, only 23% of members were active — and the 
              number was declining monthly.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Exit surveys gave predictable answers: "forgot to use it" or "not enough rewards." But these 
              surface-level responses didn't explain why Nacional Plus was underperforming compared to competitors' 
              programs with similar benefits.
            </p>
            <p className="text-gray-600 leading-relaxed">
              "We could have hired a consulting firm for a 6-month study," said Ana Lucia Pérez, VP of Marketing. 
              "But by then, we'd have lost another 100,000 members. We needed answers in weeks, not months."
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Nacional deployed Grunt to have conversations with three groups: active members, lapsed members, 
            and customers who never enrolled. Each group received different conversation flows designed to 
            uncover the emotional and practical barriers to engagement.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900">Multi-Segment Research</h3>
              </div>
              <p className="text-sm text-gray-500">
                8,500 conversations across active, lapsed, and non-member segments.
              </p>
            </div>

            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-medium text-gray-900">Behavioral Deep-Dives</h3>
              </div>
              <p className="text-sm text-gray-500">
                AI adapted questions based on responses, following interesting threads.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Insight</h2>
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <p className="text-gray-600 leading-relaxed mb-4">
              The conversations uncovered a surprising culprit: <strong>the cashier interaction</strong>. 
              Nacional Plus required customers to provide their ID number at checkout. Many customers 
              felt embarrassed reciting numbers in front of other shoppers — especially in express lanes.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Customers weren't forgetting to use the program. They were choosing not to use it because 
              the enrollment moment felt socially awkward. Competitors had solved this with phone-linked 
              accounts or app-based scanning.
            </p>
            <blockquote className="border-l-4 border-blue-500 pl-4 italic text-gray-700 my-6">
              "I know my cédula number but I don't want to say it out loud. The person behind me is waiting. 
              It's faster to just pay and go."
              <span className="block text-sm text-gray-500 mt-2 not-italic">— Customer response, Santo Domingo</span>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-blue-600 mb-2">340%</div>
              <div className="text-sm text-gray-500">More insights per dollar</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-blue-600 mb-2">4 weeks</div>
              <div className="text-sm text-gray-500">Research to redesign</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-blue-600 mb-2">+67%</div>
              <div className="text-sm text-gray-500">Active member increase</div>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed">
            Nacional fast-tracked a phone-number lookup system and launched a QR-code option through their 
            app. Within 90 days, active member usage increased 67%. The insight that saved the program 
            cost less than a single focus group session.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Georgia, serif' }}>Ready to understand your customers?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            See how Grunt can help you have thousands of research conversations at scale.
          </p>
          <Link href="/marketing-how-it-works">
            <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
              See How It Works
            </Button>
          </Link>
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
