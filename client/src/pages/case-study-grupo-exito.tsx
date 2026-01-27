import { useEffect } from "react";
import { Link } from "wouter";
import { MessageSquare, Users, TrendingUp, ShoppingCart, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";

export default function CaseStudyGrupoExito() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Grupo Éxito";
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
            Grupo Éxito
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How Colombia's largest grocery retailer used AI conversations to understand why shoppers were switching to discount stores — and won them back.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center">
            <div className="text-center">
              <ShoppingCart className="w-20 h-20 text-emerald-600 mx-auto mb-4" />
              <p className="text-emerald-700 font-medium text-lg">Grupo Éxito</p>
              <p className="text-emerald-600 text-sm">Colombia's Leading Retailer</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Grupo Éxito, Colombia's largest retail conglomerate with over 500 stores across South America, was losing 
              market share to hard discount chains like D1 and Ara. Traditional surveys showed "price" as the main driver, 
              but pricing adjustments weren't moving the needle.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              The marketing team suspected there was more to the story. Why were customers making 4-5 trips per week to 
              discount stores instead of one big trip to Éxito? What need wasn't being met?
            </p>
            <p className="text-gray-600 leading-relaxed">
              "Our surveys gave us data, but not understanding," explained María Fernanda Gómez, Head of Customer Insights. 
              "We knew what customers were doing, but not why. Focus groups were too slow and too expensive to scale 
              across all our markets."
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            In January 2024, Grupo Éxito deployed Grunt to have real conversations with their loyalty program members 
            via WhatsApp. Unlike surveys, the AI adapted its questions based on each customer's responses, digging 
            deeper into the "why" behind their shopping behavior.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-medium text-gray-900">Conversational Research</h3>
              </div>
              <p className="text-sm text-gray-500">
                12,000+ personalized WhatsApp conversations across Bogotá, Medellín, and Cali markets.
              </p>
            </div>

            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900">Segmented Insights</h3>
              </div>
              <p className="text-sm text-gray-500">
                Different conversation flows for lapsed customers, frequent shoppers, and new members.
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
              Through thousands of conversations, a pattern emerged that surveys had missed: <strong>it wasn't about price — it was about freshness</strong>. 
              Customers believed that discount stores had fresher produce because they turned over inventory faster.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              The real problem? Éxito's stores were too large. Customers couldn't see the produce turnover happening. 
              They assumed items sat on shelves longer, even when they didn't.
            </p>
            <blockquote className="border-l-4 border-emerald-500 pl-4 italic text-gray-700 my-6">
              "At D1, I see the boxes in the aisle. It feels like everything just arrived. At Éxito, it's too organized — 
              like it's been sitting there."
              <span className="block text-sm text-gray-500 mt-2 not-italic">— Customer response, Medellín</span>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-emerald-600 mb-2">12,000+</div>
              <div className="text-sm text-gray-500">Customer conversations</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-emerald-600 mb-2">18 days</div>
              <div className="text-sm text-gray-500">Time to actionable insight</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-emerald-600 mb-2">$2.1M</div>
              <div className="text-sm text-gray-500">Research cost avoided</div>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed">
            Armed with this insight, Grupo Éxito piloted a "Fresh Today" initiative — visible restocking during peak 
            hours, smaller produce displays with more frequent replenishment, and signage showing when items arrived. 
            Early results show a 12% increase in produce sales at pilot stores.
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
