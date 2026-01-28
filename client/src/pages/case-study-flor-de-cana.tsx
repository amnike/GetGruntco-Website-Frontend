import { useEffect } from "react";
import { Link } from "wouter";
import { MessageSquare, Thermometer, Phone, Users, ArrowLeft, Lightbulb, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ConsultationModal } from "@/components/consultation-modal";

export default function CaseStudyFlorDeCana() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Northstar Heating & Cooling";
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
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Case Study • Service Business</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            Northstar Heating & Cooling
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a Calgary HVAC company discovered that customers with broken furnaces weren't calling — because they were afraid of the answer.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 via-sky-50 to-indigo-100 flex items-center justify-center">
            <div className="text-center px-8">
              <Thermometer className="w-20 h-20 text-blue-600 mx-auto mb-4" />
              <p className="text-2xl font-semibold text-blue-800" style={{ fontFamily: 'Georgia, serif' }}>Northstar Heating & Cooling</p>
              <p className="text-blue-600 text-sm">Calgary, Alberta</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Northstar is a family-owned HVAC company that's served Calgary homeowners for 22 years. 
              They're known for fair pricing and honest work — their Google reviews are stellar. 
              But owner Dave noticed something troubling: customers who used them once rarely called back, 
              even years later when their systems would logically need service.
            </p>
            <p className="text-gray-600 leading-relaxed">
              He assumed customers were going to competitors, or maybe DIY-ing repairs. He'd tried 
              reminder postcards, email campaigns about annual maintenance, even a loyalty discount. 
              Nothing moved the needle. His customer reactivation rate was stuck at 8%.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            As one of Grunt's early design partners, Dave let us reach out to 78 past customers 
            who hadn't called in 2+ years. The AI's job: understand what was really going on with 
            their heating and cooling — and why they hadn't reached out.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900">Conversational Check-ins</h3>
              </div>
              <p className="text-sm text-gray-500">
                78 text conversations over 3 weeks. Casual, helpful tone — not sales pitches.
              </p>
            </div>

            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center">
                  <Thermometer className="w-5 h-5 text-sky-600" />
                </div>
                <h3 className="font-medium text-gray-900">Open-Ended Discovery</h3>
              </div>
              <p className="text-sm text-gray-500">
                "How's your furnace treating you this winter?" — simple questions that opened real conversations.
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
                  "It's been making a weird noise, but I'm scared to find out what it'll cost."
                </p>
                <p className="text-sm text-gray-500">— A pattern that emerged across dozens of conversations</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              The conversations revealed something Dave never expected: <strong>customers with actual problems 
              weren't calling because they were afraid of getting a $5,000 quote</strong>. They'd rather live 
              with a furnace making strange noises than face the potential bad news.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              34 of 78 customers admitted their system had issues — clicking sounds, uneven heating, 
              higher energy bills. But they'd convinced themselves it was "probably fine" because the 
              alternative felt too scary to face.
            </p>
            <p className="text-gray-600 leading-relaxed">
              One customer said: "I know I should call someone, but I keep imagining them telling me 
              I need a whole new system. So I just... don't call."
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Fix</h2>
          <div className="prose prose-gray max-w-none mb-8">
            <p className="text-gray-600 leading-relaxed">
              The solution wasn't a discount — it was <strong>removing the fear of finding out</strong>. 
              Dave started leading with a simple message:
            </p>
          </div>
          
          <div className="bg-gray-900 rounded-xl p-6 mb-8">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                <Thermometer className="w-4 h-4 text-white" />
              </div>
              <div className="bg-gray-800 rounded-lg px-4 py-3 max-w-sm">
                <p className="text-white text-sm">
                  Hey! Just checking in from Northstar. If your furnace is acting up, we do free diagnostics — 
                  no pressure, no surprise quotes. Half the time it's a $150 fix, not a replacement. 
                  Want us to take a look?
                </p>
              </div>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed">
            The message addressed the fear directly: "it's probably not as bad as you think." 
            It gave customers permission to find out without committing to a huge expense.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-4xl font-bold text-blue-600 mb-2">34 of 78</div>
              <div className="text-sm text-gray-500">had issues they hadn't reported</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-4xl font-bold text-blue-600 mb-2">12</div>
              <div className="text-sm text-gray-500">booked the free diagnostic</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-4xl font-bold text-blue-600 mb-2">$8,400</div>
              <div className="text-sm text-gray-500">in repairs from reactivated customers</div>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            These are small numbers — this was a design partnership, not a full rollout. But the 
            insight changed how Dave thinks about his entire business.
          </p>
          <p className="text-gray-600 leading-relaxed">
            He now trains his team to say "it's usually not as expensive as people fear" in every 
            interaction. His website now leads with "Free Diagnostic — No Surprise Quotes." 
            The messaging shift alone increased inbound calls by 23% in the following quarter.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>Why This Matters</h2>
          <div className="bg-[#f8f6f1] rounded-2xl p-8">
            <div className="flex items-start gap-4">
              <DollarSign className="w-8 h-8 text-gray-400 flex-shrink-0 mt-1" />
              <div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  This insight applies to almost every service business: plumbers, mechanics, dentists, 
                  lawyers, accountants. Customers with real problems avoid calling because <strong>the fear 
                  of finding out is worse than living with the problem</strong>.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  No survey would uncover this. Customers don't check a box that says "I'm avoiding 
                  your business because I'm scared of the quote." They just don't call — and you 
                  assume they went somewhere else.
                </p>
                <p className="text-gray-700 font-medium">
                  Sometimes your biggest competitor isn't another company — it's your customer's 
                  fear of the unknown.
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
