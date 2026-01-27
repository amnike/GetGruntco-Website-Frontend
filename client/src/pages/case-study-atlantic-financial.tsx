import { useEffect } from "react";
import { Link } from "wouter";
import { MessageSquare, Landmark, TrendingUp, CreditCard, ArrowLeft, Users, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";

export default function CaseStudyAtlanticFinancial() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Atlantic Financial Group";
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
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Case Study • Enterprise Sales</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Atlantic Financial Group
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a Caribbean bank converted 23,000 pre-approved credit offers into $47M in new loan originations using AI-powered conversations.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
            <div className="text-center">
              <Landmark className="w-20 h-20 text-amber-400 mx-auto mb-4" />
              <p className="text-white font-medium text-lg">Atlantic Financial Group</p>
              <p className="text-slate-400 text-sm">Regional Banking • 340,000 Customers</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Atlantic Financial Group, a regional bank with operations across Jamaica, Trinidad, Barbados, and the Eastern 
              Caribbean, had a problem every bank wishes they had: too many pre-approved customers not taking their offers.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Their data science team had identified 23,000 existing customers pre-approved for personal loans, credit 
              cards, or credit line increases. The offers were sitting in customer portals, sent via email, even mailed 
              physically. Conversion rate: 2.3%.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              The challenge wasn't qualification — these customers were already approved. The challenge was activation. 
              Why weren't people accepting free money?
            </p>
            <p className="text-gray-600 leading-relaxed">
              "Our call center couldn't handle 23,000 outbound calls," explained Marcia Thompson, VP of Retail Banking. 
              "And customers don't answer calls from unknown numbers anymore. Email open rates were 11%. We were leaving 
              tens of millions on the table."
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Atlantic Financial deployed Grunt to reach pre-approved customers via WhatsApp — the dominant messaging 
            platform across the Caribbean. But instead of broadcasting offers, the AI engaged in genuine conversations 
            to understand each customer's current financial situation and match them with the right product.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="font-medium text-gray-900">Conversational Outreach</h3>
              </div>
              <p className="text-sm text-gray-500">
                Personalized WhatsApp conversations referencing specific pre-approved amounts and terms.
              </p>
            </div>

            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900">Needs Discovery</h3>
              </div>
              <p className="text-sm text-gray-500">
                AI identified why customers hadn't activated — and addressed concerns in real-time.
              </p>
            </div>

            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-medium text-gray-900">Seamless Handoff</h3>
              </div>
              <p className="text-sm text-gray-500">
                Interested customers were warm-transferred to loan officers with full context.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Conversation That Changed Everything</h2>
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <p className="text-gray-600 leading-relaxed mb-4">
              The conversations revealed something the bank hadn't considered: <strong>customers didn't believe the offers were real</strong>. 
              Years of phishing scams had trained them to ignore messages about pre-approved credit.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              When the AI asked why they hadn't activated their $15,000 pre-approved loan, response after response 
              revealed the same pattern: skepticism. "How do I know this is really from Atlantic?" "This sounds like a scam."
            </p>
            <blockquote className="border-l-4 border-amber-500 pl-4 italic text-gray-700 my-6">
              "I got the letter but I thought it was one of those things. You know how much fraud there is. When you 
              messaged me I almost blocked you, but then you knew my account details. You really mean I can get 
              $15,000 at 8.9%? I need that for my daughter's wedding."
              <span className="block text-sm text-gray-500 mt-2 not-italic">— Customer response, Kingston, Jamaica</span>
            </blockquote>
            <p className="text-gray-600 leading-relaxed">
              The AI learned to proactively address trust concerns — referencing the last four digits of account numbers, 
              recent transactions, and inviting customers to verify through the official app before proceeding.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-amber-600 mb-2">$47M</div>
              <div className="text-sm text-gray-500">New loan originations</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-amber-600 mb-2">14.2%</div>
              <div className="text-sm text-gray-500">Conversion rate (vs 2.3%)</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-amber-600 mb-2">23,000</div>
              <div className="text-sm text-gray-500">Customers reached</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-amber-600 mb-2">6 weeks</div>
              <div className="text-sm text-gray-500">Campaign duration</div>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            Over six weeks, Grunt reached all 23,000 pre-approved customers. 67% responded to the WhatsApp outreach — 
            6x higher than email. 3,266 customers activated their offers, generating $47M in new loan originations.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            But the impact went beyond immediate revenue. Atlantic now understood <em>why</em> their offers weren't converting. 
            They redesigned their verification process, added trust signals to their communications, and saw organic 
            conversion rates increase 34% even without AI outreach.
          </p>
          <p className="text-gray-600 leading-relaxed">
            "Grunt didn't just sell for us — it taught us how to sell better," said Thompson. "We learned that our 
            customers trusted a conversation more than a letter. That insight is worth more than the $47 million."
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Georgia, serif' }}>Ready to activate your pipeline?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            See how Grunt can help you convert dormant opportunities into revenue.
          </p>
          <Link href="/sales-how-it-works">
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
