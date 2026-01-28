import { useEffect } from "react";
import { Link } from "wouter";
import { MessageSquare, Stethoscope, AlertTriangle, Users, ArrowLeft, Lightbulb, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ConsultationModal } from "@/components/consultation-modal";

export default function CaseStudyMapleDental() {
  useEffect(() => {
    document.title = "Grunt AI - Case Study: Maple Leaf Dental Group";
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
            Maple Leaf Dental Group
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a Toronto dental group discovered that their own dentists were accidentally telling patients to skip half the treatment plan.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-teal-100 via-cyan-50 to-sky-100 flex items-center justify-center">
            <div className="text-center px-8">
              <Stethoscope className="w-20 h-20 text-teal-600 mx-auto mb-4" />
              <p className="text-2xl font-semibold text-teal-800" style={{ fontFamily: 'Georgia, serif' }}>Maple Leaf Dental Group</p>
              <p className="text-teal-600 text-sm">Toronto, Ontario • 3 Locations</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Dr. Sarah Chen owns Maple Leaf Dental Group — three clinics across the GTA with 
              12 associate dentists. Her treatment acceptance rate looked healthy at 73%, but 
              her <strong>treatment completion rate was stuck at 41%</strong>. Patients were saying yes 
              to treatment plans, starting them, then never coming back to finish.
            </p>
            <p className="text-gray-600 leading-relaxed">
              She assumed it was the usual suspects: insurance running out, patients moving, 
              life getting busy. Her office managers were trained to follow up, but patients 
              would say "I'll call back to schedule" and never did. The incomplete treatments 
              represented over $180,000 in unfinished work across her three locations.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            As a Grunt design partner, Dr. Chen let us reach out to 64 patients with incomplete 
            treatment plans. The AI's job: understand why they started treatment but didn't finish.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-teal-600" />
                </div>
                <h3 className="font-medium text-gray-900">Patient Conversations</h3>
              </div>
              <p className="text-sm text-gray-500">
                64 text conversations over 4 weeks with patients who had incomplete treatment plans.
              </p>
            </div>

            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-cyan-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-cyan-600" />
                </div>
                <h3 className="font-medium text-gray-900">Open Discovery</h3>
              </div>
              <p className="text-sm text-gray-500">
                No scripts about scheduling — just genuine questions about their dental experience and understanding.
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
                  "The dentist said the crown was the priority, so I figured the other stuff could wait."
                </p>
                <p className="text-sm text-gray-500">— A pattern that appeared in 27 of 64 conversations</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed mb-4">
              The conversations revealed something Dr. Chen never expected: <strong>her associate dentists 
              were using language that accidentally told patients to skip half the treatment</strong>.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              When presenting treatment plans, dentists would say things like "the most important thing 
              is this crown" or "let's prioritize the root canal first." Clinically accurate — but 
              patients heard: <em>"The crown is urgent. The rest is optional."</em>
            </p>
            <p className="text-gray-600 leading-relaxed">
              Patients would complete the "priority" item and assume they were done. The filling that 
              was "less urgent"? They'd get to it someday. The deep cleaning that "could wait"? 
              Still waiting two years later.
            </p>
          </div>
          
          <div className="mt-8 bg-red-50 rounded-xl p-6 border border-red-100">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-medium text-gray-900 mb-2">The Hidden Problem</h3>
                <p className="text-sm text-gray-600">
                  Associate dentists — who don't own the practice — had no visibility into treatment 
                  completion rates. They weren't being negligent; they just had no reason to track 
                  whether patients finished plans. From their perspective, patients were accepting 
                  treatment and showing up. The incomplete cases were invisible to them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Fix</h2>
          <div className="prose prose-gray max-w-none mb-8">
            <p className="text-gray-600 leading-relaxed">
              The solution wasn't more follow-up calls — it was changing how treatment plans were presented. 
              Dr. Chen implemented two simple changes:
            </p>
          </div>
          
          <div className="space-y-4 mb-8">
            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">1. "Complete treatment" language training</h3>
              <p className="text-sm text-gray-600">
                Instead of "the crown is the priority," dentists now say: "This is a complete treatment 
                plan — all three parts work together. We'll start with the crown, but the filling and 
                cleaning are equally important for the long-term result."
              </p>
            </div>
            
            <div className="bg-[#f8f6f1] rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">2. Completion rate visibility for associates</h3>
              <p className="text-sm text-gray-600">
                Associates now see their own treatment completion rates alongside acceptance rates. 
                When they can see "73% accept, but only 38% complete," it changes how they present plans.
              </p>
            </div>
          </div>

          <div className="bg-gray-900 rounded-xl p-6">
            <p className="text-white text-sm mb-3 font-medium">What patients hear now:</p>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-4 h-4 text-white" />
              </div>
              <div className="bg-gray-800 rounded-lg px-4 py-3 max-w-md">
                <p className="text-white text-sm">
                  "You've got three things we need to address — they're all connected. We'll spread 
                  them across a few visits, but think of it as one complete treatment, not three 
                  separate things. Sound good?"
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#f8f6f1]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>The Results</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-4xl font-bold text-teal-600 mb-2">27 of 64</div>
              <div className="text-sm text-gray-500">cited "priority" language as reason</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-4xl font-bold text-teal-600 mb-2">11</div>
              <div className="text-sm text-gray-500">rebooked to complete treatment</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl border border-gray-200">
              <div className="text-4xl font-bold text-teal-600 mb-2">$14,200</div>
              <div className="text-sm text-gray-500">recovered from incomplete plans</div>
            </div>
          </div>
          <p className="text-gray-600 leading-relaxed mb-4">
            These numbers are from our design partnership — a small pilot. But the insight 
            reshaped how Dr. Chen thinks about her entire operation.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Three months after implementing the language changes and visibility dashboards, 
            treatment completion rates across all three locations increased from 41% to 58%. 
            That represents approximately $47,000 in additional completed treatment per quarter — 
            without adding a single new patient.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>Why This Matters</h2>
          <div className="bg-[#f8f6f1] rounded-2xl p-8">
            <div className="flex items-start gap-4">
              <TrendingDown className="w-8 h-8 text-gray-400 flex-shrink-0 mt-1" />
              <div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  This is a problem hiding in plain sight at dental practices everywhere. Associate 
                  dentists aren't incentivized to track completion rates — they're measured on 
                  production and acceptance. Owners see the unfinished treatments in their 
                  practice management software, but assume it's patient choice.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  No one thinks to ask: <strong>"What exactly did the dentist say when presenting 
                  the treatment plan?"</strong> That's a question that requires real conversation with 
                  patients — not a satisfaction survey.
                </p>
                <p className="text-gray-700 font-medium">
                  Sometimes the revenue leak isn't in your systems or your follow-up process — 
                  it's in the words your team uses without realizing it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Georgia, serif' }}>What are your patients not telling you?</h2>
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
