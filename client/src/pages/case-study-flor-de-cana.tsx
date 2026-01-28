import { useEffect } from "react";
import { Link } from "wouter";
import { MessageSquare, Leaf, Heart, Users, ArrowLeft, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ConsultationModal } from "@/components/consultation-modal";

export default function CaseStudyFlorDeCana() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Flor de Caña Nursery";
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
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Case Study • Customer Retention</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Flor de Caña Nursery
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a small plant nursery discovered customers weren't coming back because they felt like failures — and won them back with a single WhatsApp message.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-emerald-100 via-green-50 to-lime-100 flex items-center justify-center">
            <div className="text-center px-8">
              <Leaf className="w-20 h-20 text-emerald-600 mx-auto mb-4" />
              <p className="text-2xl font-semibold text-emerald-800" style={{ fontFamily: 'Georgia, serif' }}>Flor de Caña Nursery</p>
              <p className="text-emerald-600 text-sm">Managua, Nicaragua</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Flor de Caña is a family-run plant nursery in Managua that's been selling houseplants, succulents, 
              and garden supplies for 15 years. Owner Mariana noticed something strange: first-time customers 
              rarely came back. The nursery had great reviews, reasonable prices, and healthy plants. 
              So why weren't people returning?
            </p>
            <p className="text-gray-600 leading-relaxed">
              She assumed it was competition from big-box stores or online sellers. She'd tried loyalty 
              cards, email newsletters, and social media posts about new arrivals. Nothing worked. 
              Repeat customer rate stayed stuck at 12% — far below the 40%+ she'd heard was normal for 
              specialty retail.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            As one of Grunt's first design partners, Mariana agreed to let us reach out to 52 past customers 
            who hadn't returned in 6+ months. The AI had one job: understand why they stopped coming.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-medium text-gray-900">Small Sample, Deep Conversations</h3>
              </div>
              <p className="text-sm text-gray-500">
                52 WhatsApp conversations over 3 weeks. Not a survey — real back-and-forth dialogue.
              </p>
            </div>

            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="font-medium text-gray-900">Emotional Discovery</h3>
              </div>
              <p className="text-sm text-gray-500">
                The AI asked open-ended questions about their experience — not just with the nursery, but with plants in general.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Insight</h2>
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                <Lightbulb className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p className="text-lg font-medium text-gray-900 mb-2">
                  "I killed the plant and felt too embarrassed to go back."
                </p>
                <p className="text-sm text-gray-500">— Repeated in different words by 23 of 52 respondents</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              The conversations revealed something no survey would have uncovered: <strong>customers weren't avoiding 
              the nursery — they were avoiding their own guilt</strong>. When the fern died or the succulent rotted, 
              they felt like failures. Going back meant facing the staff who'd helped them, admitting they'd 
              "killed" their plant.
            </p>
            <p className="text-gray-600 leading-relaxed">
              One customer put it perfectly: "I wanted to go back, but I kept imagining them asking 'how's that 
              monstera doing?' and having to say I murdered it." The shame was irrational, but real.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Fix</h2>
          <div className="prose prose-gray max-w-none mb-8">
            <p className="text-gray-600 leading-relaxed">
              The solution wasn't a marketing campaign — it was <strong>permission to fail</strong>. Mariana started 
              sending follow-up WhatsApp messages 2 weeks after purchase:
            </p>
          </div>
          
          <div className="bg-gray-900 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                <Leaf className="w-4 h-4 text-white" />
              </div>
              <div className="bg-gray-800 rounded-lg px-4 py-3 max-w-sm">
                <p className="text-white text-sm">
                  Hi! Just checking in from Flor de Caña 🌱 How's your new plant doing? 
                  BTW — if it's struggling, that's totally normal! Most of us kill a few before we figure it out. 
                  Want some tips?
                </p>
              </div>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed">
            The message normalized failure. It said "we've all been there" before the customer could feel 
            judged. Response rate was 68% — customers wanted to talk about their plants, even the dead ones.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-4xl font-bold text-emerald-600 mb-2">52</div>
              <div className="text-sm text-gray-500">conversations in 3 weeks</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-4xl font-bold text-emerald-600 mb-2">9</div>
              <div className="text-sm text-gray-500">lapsed customers returned</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-4xl font-bold text-emerald-600 mb-2">$2,400</div>
              <div className="text-sm text-gray-500">from reactivated customers</div>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            The numbers are small — this was a design partnership, not an enterprise rollout. But the 
            insight was worth more than the revenue: Mariana now trains her staff to say "plants are 
            tricky — come back and we'll help you pick a tougher one" at checkout.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Six months later, repeat customer rate has climbed from 12% to 31%. Not from discounts 
            or loyalty programs — from understanding what was actually keeping people away.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>Why This Matters</h2>
          <div className="bg-[#f8f6f1] rounded-2xl p-8">
            <div className="flex items-start gap-4">
              <Users className="w-8 h-8 text-gray-400 flex-shrink-0 mt-1" />
              <div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  This wasn't a problem Mariana would ever have found through traditional research. 
                  Who puts "I'm embarrassed I killed my plant" on a customer satisfaction survey? 
                  The insight required the kind of open, judgment-free conversation that AI can 
                  facilitate at scale — conversations people would never have with a staff member 
                  or focus group moderator.
                </p>
                <p className="text-gray-700 font-medium">
                  Sometimes the biggest barriers to repeat business aren't about your product at all — 
                  they're about how your customers feel about themselves.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Georgia, serif' }}>What are your customers not telling you?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            The most valuable insights often come from the questions nobody thinks to ask.
          </p>
          <ConsultationModal>
            <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
              Start a Conversation
            </Button>
          </ConsultationModal>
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
