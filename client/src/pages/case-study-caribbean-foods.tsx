import { useEffect } from "react";
import { Link } from "wouter";
import { MessageSquare, Flame, TrendingUp, Package, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";

export default function CaseStudyCaribbeanFoods() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Caribbean Foods Co.";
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
            Caribbean Foods Co.
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a CPG brand discovered why their new hot sauce wasn't selling in Trinidad — and pivoted before losing the market.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-orange-100 to-amber-50 flex items-center justify-center">
            <div className="text-center">
              <Flame className="w-20 h-20 text-orange-600 mx-auto mb-4" />
              <p className="text-orange-700 font-medium text-lg">Caribbean Foods Co.</p>
              <p className="text-orange-600 text-sm">Premium Caribbean Condiments</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Caribbean Foods Co., a Trinidad-based CPG company, had spent 18 months developing "Trini Fire" — 
              a premium hot sauce targeting the growing foodie market in the Caribbean. They'd done extensive 
              taste testing, hired a top packaging agency, and secured distribution across major retailers.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Three months after launch, sales were 70% below projections. Competitors with inferior products 
              were outselling them 3-to-1. The team was baffled — their sauce had won blind taste tests consistently.
            </p>
            <p className="text-gray-600 leading-relaxed">
              "We had six months of runway left," said Jerome Baptiste, founder. "Traditional research would 
              take months we didn't have. We needed to understand what was happening before we ran out of money."
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Caribbean Foods deployed Grunt to reach customers who had purchased competitor products. 
            Through WhatsApp conversations, the AI explored purchasing decisions, brand perceptions, 
            and — critically — in-store behavior.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="font-medium text-gray-900">Rapid Research</h3>
              </div>
              <p className="text-sm text-gray-500">
                2,400 conversations completed in 3 weeks — faster than recruiting for a single focus group.
              </p>
            </div>

            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                  <Package className="w-5 h-5 text-red-600" />
                </div>
                <h3 className="font-medium text-gray-900">Purchase Journey Mapping</h3>
              </div>
              <p className="text-sm text-gray-500">
                Explored the entire decision process from shelf to checkout to kitchen.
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
              The conversations revealed something shocking: <strong>customers loved the product but couldn't find it</strong>. 
              Trini Fire's elegant amber bottle was beautiful — but invisible on the shelf.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              In the Caribbean, shoppers scan for bright colors: red, green, yellow. The premium amber packaging 
              that tested well with focus groups in air-conditioned offices failed completely in the fluorescent-lit 
              chaos of actual grocery aisles.
            </p>
            <blockquote className="border-l-4 border-orange-500 pl-4 italic text-gray-700 my-6">
              "I saw it once in Hi-Lo but couldn't find it again. The other sauces just jump out at you. This one... 
              it blends into the shelf."
              <span className="block text-sm text-gray-500 mt-2 not-italic">— Customer response, Port of Spain</span>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-orange-600 mb-2">3 weeks</div>
              <div className="text-sm text-gray-500">vs 6 months traditional</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-orange-600 mb-2">$14K</div>
              <div className="text-sm text-gray-500">Total research cost</div>
            </div>
            <div className="text-center p-6 bg-[#f8f6f1] rounded-xl">
              <div className="text-4xl font-bold text-orange-600 mb-2">4.2x</div>
              <div className="text-sm text-gray-500">Sales increase after pivot</div>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed">
            Caribbean Foods rushed a new label design — bright red with their amber bottle — and deployed it within 
            six weeks. The same product in more visible packaging increased velocity 4.2x. The company is now expanding 
            to Jamaica and Barbados with the updated branding.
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
