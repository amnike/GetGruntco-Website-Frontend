import { useEffect } from "react";
import { Link } from "wouter";
import { MessageSquare, Landmark, TrendingUp, CreditCard, ArrowLeft, Users, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import sagicorImage from "@assets/image_1769554875635.png";

export default function CaseStudySagicor() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Sagicor Bank";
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
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Case Study • Sales Team</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Sagicor Bank
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a Caribbean bank converted pre-approved credit offers into $6.8M in new activations using AI-powered conversations.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden">
            <img loading="lazy" decoding="async" 
              src={sagicorImage} 
              alt="Sagicor Bank" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Sagicor Bank, a leading financial institution with operations across Jamaica, Trinidad, Barbados, and the Eastern 
              Caribbean, had a problem every bank wishes they had: too many pre-approved customers not taking their offers.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Their data science team had identified 12,000 existing customers pre-approved for personal loans, credit 
              cards, or credit line increases. The offers were sitting in customer portals, sent via email, even mailed 
              physically. Conversion rate: 2.8%.
            </p>
            <p className="text-gray-600 leading-relaxed">
              The challenge wasn't qualification — these customers were already approved. The challenge was activation. 
              Their call center couldn't handle 12,000 outbound calls, customers weren't answering unknown numbers, 
              and email open rates sat at just 11%. They were leaving millions on the table.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Sagicor deployed Grunt to reach pre-approved customers via WhatsApp — the dominant messaging 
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
            <p className="text-gray-600 leading-relaxed">
              When the AI asked why they hadn't activated their pre-approved loan, response after response 
              revealed the same pattern: skepticism. Customers assumed the offers were too good to be true, or simply 
              didn't realize they'd been approved. A conversational approach cut through the noise where emails and 
              letters had failed.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-amber-600 mb-2">$6.8M</div>
              <div className="text-sm text-gray-500">New credit activated</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-amber-600 mb-2">26%</div>
              <div className="text-sm text-gray-500">Conversion rate (vs 2.8%)</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-amber-600 mb-2">12,000</div>
              <div className="text-sm text-gray-500">Customers reached</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-amber-600 mb-2">8 weeks</div>
              <div className="text-sm text-gray-500">Campaign duration</div>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            Over eight weeks, Grunt reached all 12,000 pre-approved customers. 52% responded to the WhatsApp outreach — 
            4x higher than email. 3,120 customers activated their offers, generating $6.8M in new credit activations 
            with an average offer value of $2,500.
          </p>
          <p className="text-gray-600 leading-relaxed">
            The key insight: customers trusted a conversation more than a letter. Many simply hadn't realized they 
            were pre-approved, or assumed the offers weren't meant for them. A personal touch made all the difference.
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
