import { useEffect } from "react";
import { Link } from "wouter";
import { MessageSquare, Building, TrendingUp, DollarSign, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";

export default function CaseStudyAzureBay() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Azure Bay Developments";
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
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Case Study • Sales</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Azure Bay Developments
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a Barbados luxury real estate developer re-engaged 2 years of cold leads and closed $8.2M in 90 days.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-violet-100 to-purple-50 flex items-center justify-center">
            <div className="text-center">
              <Building className="w-20 h-20 text-violet-600 mx-auto mb-4" />
              <p className="text-violet-700 font-medium text-lg">Azure Bay Developments</p>
              <p className="text-violet-600 text-sm">Luxury Caribbean Real Estate</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Azure Bay Developments had built a stunning oceanfront community in Barbados — 24 luxury villas 
              priced from $1.2M to $4.5M. After 18 months of marketing, they had sold 8 units but had 3,200 
              leads sitting cold in their CRM.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Their sales team of three couldn't possibly re-engage thousands of leads manually. Most had 
              shown initial interest — downloaded brochures, attended virtual tours — but never scheduled 
              a call. The team assumed they weren't serious buyers.
            </p>
            <p className="text-gray-600 leading-relaxed">
              "We had two years of leads we'd given up on," said Richard Alleyne, Director of Sales. 
              "Calling 3,000 people to find out if they're still interested? We didn't have the bandwidth. 
              We were focused on new leads that felt warmer."
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Azure Bay deployed Grunt to reach their entire cold lead database via WhatsApp. The AI 
            initiated personalized conversations based on each lead's original inquiry — which property 
            they viewed, what questions they'd asked, and how far they'd progressed.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-violet-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-violet-600" />
                </div>
                <h3 className="font-medium text-gray-900">Personalized Outreach</h3>
              </div>
              <p className="text-sm text-gray-500">
                Each conversation referenced the specific property and past interactions.
              </p>
            </div>

            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-medium text-gray-900">Intent Qualification</h3>
              </div>
              <p className="text-sm text-gray-500">
                AI identified buyers ready to move forward vs. those still browsing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Conversation</h2>
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <p className="text-gray-600 leading-relaxed mb-4">
              The AI re-engaged leads with a simple, personal message: "Hi [Name], last year you looked 
              at Villa Coral at Azure Bay. Just wanted you to know construction finished last month — 
              the sunrise views from the master suite are even better than the renderings. Still dreaming 
              of the Caribbean?"
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Leads who responded were guided through a natural conversation that uncovered their current 
              situation: had their finances changed? Were they still considering Barbados? What was 
              holding them back?
            </p>
            <blockquote className="border-l-4 border-violet-500 pl-4 italic text-gray-700 my-6">
              "Actually yes — we were waiting for construction to complete. We've been burned before 
              buying off-plan. Can we schedule a visit in March?"
              <span className="block text-sm text-gray-500 mt-2 not-italic">— Lead response, eventually closed at $2.4M</span>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-violet-600 mb-2">$8.2M</div>
              <div className="text-sm text-gray-500">Qualified pipeline generated</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-violet-600 mb-2">3</div>
              <div className="text-sm text-gray-500">Properties closed in 90 days</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-violet-600 mb-2">47</div>
              <div className="text-sm text-gray-500">Site visits scheduled</div>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            Of 3,200 leads contacted, 892 responded (28% response rate). 47 scheduled property visits, 
            and 3 closed within 90 days for a combined $8.2M. Another 12 are in active negotiation.
          </p>
          <p className="text-gray-600 leading-relaxed">
            "These weren't dead leads — they were waiting leads," said Alleyne. "They were waiting for 
            construction to finish, waiting for interest rates to drop, waiting for someone to follow up. 
            We just never did. Grunt did it for us at scale."
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Georgia, serif' }}>Ready to re-engage your pipeline?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            See how Grunt can help you convert cold leads into closed deals.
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
