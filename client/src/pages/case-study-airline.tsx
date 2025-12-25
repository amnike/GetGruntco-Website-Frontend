import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ConsultationModal } from "@/components/consultation-modal";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Plane, Clock, AlertTriangle, Users, DollarSign, Scale, CheckCircle2, XCircle, Building2 } from "lucide-react";

export default function CaseStudyAirline() {
  useEffect(() => {
    document.title = "The Boarding Gate Incident | Why We Built This";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f5f5f5] relative">
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />
      <div className="relative z-10">
        <Navbar />

        {/* Back Navigation */}
        <div className="pt-24 pb-4">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/assistant" className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Internal Assistant
            </Link>
          </div>
        </div>

        {/* Hero */}
        <section className="pt-8 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full border border-red-200 mb-8">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <span className="text-sm font-medium text-red-700">The Story Behind Everything</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight leading-tight mb-6">
              December 23, 2024.
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              This is the true story of how fragmented information cost one family their Christmas vacation — and why we built what we built.
            </p>
          </div>
        </section>

        {/* The Story Timeline */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Scene 1 */}
            <div className="mb-20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold">1</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">The Setup</div>
              </div>
              
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <div className="flex items-start gap-6">
                  <div className="hidden sm:block">
                    <Plane className="w-10 h-10 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                      Our CTO and his family stood at the boarding gate. Bags checked. Passports ready. His wife, a legal Canadian permanent resident, held her boarding pass for a long-haul flight to visit family.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      They'd done this trip before. No issues.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scene 2 */}
            <div className="mb-20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white font-bold">2</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">The Denial</div>
              </div>
              
              <div className="bg-red-50 rounded-2xl p-8 border border-red-200">
                <div className="flex items-start gap-6">
                  <div className="hidden sm:block">
                    <XCircle className="w-10 h-10 text-red-500" />
                  </div>
                  <div>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                      <span className="font-semibold text-red-700">"I'm sorry, ma'am. You can't board."</span>
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                      The gate agent's system showed outdated visa requirements for the destination country. According to their screen, passengers with her nationality couldn't enter.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Except that wasn't true. The destination country's immigration authority had updated their policy months ago. Canadian permanent residents with her nationality were allowed entry.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scene 3 */}
            <div className="mb-20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center text-white font-bold">3</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">The Information Gap</div>
              </div>
              
              <div className="bg-amber-50 rounded-2xl p-8 border border-amber-200">
                <div className="flex items-start gap-6">
                  <div className="hidden sm:block">
                    <AlertTriangle className="w-10 h-10 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                      The correct information existed. It sat in an internal memo. Sent to regional managers three months prior.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                      But it was Christmas week. The manager who knew? Off duty. The gate agent? No access to that memo. The system she used? Never updated.
                    </p>
                    <p className="text-lg text-gray-900 font-semibold">
                      The answer existed. It just lived in the wrong inbox.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scene 4 */}
            <div className="mb-20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center text-white font-bold">4</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">The Investigation</div>
              </div>
              
              <div className="bg-gray-900 rounded-2xl p-8">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  After the holidays, we couldn't let it go. We started investigating. We interviewed passengers. We analyzed data from multiple airlines across long-haul routes.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-white/10 rounded-xl p-6">
                    <div className="text-4xl font-bold text-white mb-2">3 in 10</div>
                    <p className="text-gray-400">Passengers on long-haul flights had encountered similar boarding issues due to outdated or inaccessible information.</p>
                  </div>
                  <div className="bg-white/10 rounded-xl p-6">
                    <div className="text-4xl font-bold text-white mb-2">$1,200</div>
                    <p className="text-gray-400">Average ticket price. Each wrongful denial costs the airline the ticket plus compensation.</p>
                  </div>
                </div>

                <p className="text-gray-400 text-sm">
                  Data collected over 3 months across 12 major carriers.
                </p>
              </div>
            </div>

            {/* Scene 5 */}
            <div className="mb-20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white font-bold">5</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">The Real Cost</div>
              </div>
              
              <div className="bg-white rounded-2xl p-8 border-2 border-red-200">
                <div className="flex items-start gap-6 mb-8">
                  <div className="hidden sm:block">
                    <Scale className="w-10 h-10 text-red-600" />
                  </div>
                  <div>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                      We tracked passengers who were wrongfully denied boarding. Many were taking legal action.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-red-50 rounded-xl">
                    <div className="text-3xl font-bold text-red-600 mb-2">$5.2M</div>
                    <p className="text-gray-600 text-sm">Pending legal claims within 3 months from wrongful boarding denials</p>
                  </div>
                  <div className="text-center p-6 bg-red-50 rounded-xl">
                    <div className="text-3xl font-bold text-red-600 mb-2">$3,400</div>
                    <p className="text-gray-600 text-sm">Daily operational cost per carrier from outdated passenger policies</p>
                  </div>
                  <div className="text-center p-6 bg-red-50 rounded-xl">
                    <div className="text-3xl font-bold text-red-600 mb-2">89%</div>
                    <p className="text-gray-600 text-sm">Of denied passengers said correct info existed — just not accessible to staff</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Scene 6 - The Revelation */}
            <div className="mb-20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">6</div>
                <div className="text-sm text-gray-400 uppercase tracking-wider">The Revelation</div>
              </div>
              
              <div className="bg-emerald-50 rounded-2xl p-8 border border-emerald-200">
                <div className="flex items-start gap-6">
                  <div className="hidden sm:block">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xl text-gray-900 font-semibold mb-4">
                      This wasn't a data problem. The data existed.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                      It was an access problem. Information trapped in silos. Memos buried in inboxes. Policies updated in one system but not another. Knowledge locked in the heads of people who happened to be off that day.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      If that gate agent could have simply asked: <span className="italic">"What are the current entry requirements for Canadian permanent residents traveling to [destination]?"</span> — and gotten the right answer in seconds — that family would have made their flight.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* The Decision */}
            <div className="text-center py-12 border-t border-gray-200">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-full mb-8">
                <Building2 className="w-4 h-4 text-white" />
                <span className="text-sm font-medium text-white">What We Built</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-6">
                One question. Every answer.
                <br />
                <span className="text-gray-400">Across every department.</span>
              </h2>
              
              <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
                We built an Internal Assistant that integrates directly into an organization's data layers — HR systems, policy documents, immigration databases, operational memos — giving frontline staff instant access to verified answers. No more hunting. No more "I'll have to check with my manager." No more wrongful denials.
              </p>

              {/* Chatbot UI Demo - Platform Style */}
              <div className="max-w-2xl mx-auto mb-12">
                <div className="bg-[#f8fafb] rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
                  {/* macOS Window Header */}
                  <div className="px-5 py-4 flex items-center gap-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-gray-700 font-medium ml-2">Internal Assistant</span>
                  </div>
                  
                  {/* Chat Messages */}
                  <div className="p-6 space-y-6 min-h-[320px]">
                    {/* User Message */}
                    <div className="flex justify-end">
                      <div className="bg-gray-900 text-white px-5 py-3 rounded-2xl rounded-br-sm max-w-[85%] text-base">
                        Can a Canadian PR with an Iranian passport board a flight to Dubai without a pre-approved visa?
                      </div>
                    </div>
                    
                    {/* AI Response */}
                    <div className="flex justify-start">
                      <div className="bg-white border border-gray-200 px-5 py-4 rounded-2xl rounded-bl-sm max-w-[90%] text-left shadow-sm">
                        <span className="inline-block px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded mb-3">Immigration Policy</span>
                        <p className="text-base text-gray-800 leading-relaxed">
                          <span className="font-semibold">Yes.</span> As of October 2024, Canadian Permanent Residents holding Iranian passports are eligible for visa-on-arrival in the UAE for up to 30 days. This policy update supersedes the previous requirement for pre-approved visas.
                        </p>
                        <p className="text-sm text-gray-500 mt-3">
                          Source: UAE Immigration Authority Memo #2024-1847 • Updated: Oct 15, 2024
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Input Area */}
                  <div className="px-5 py-4 border-t border-gray-100 bg-white">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-100 rounded-xl px-4 py-3 text-gray-500 text-base">
                        What documents does she need at the gate?
                      </div>
                      <button className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center hover:bg-gray-800 transition-colors">
                        <Plane className="w-5 h-5 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <ConsultationModal>
                <Button 
                  size="lg"
                  className="bg-gray-900 hover:bg-gray-800 text-white font-semibold px-8 py-6 text-lg rounded-xl"
                >
                  See How It Works
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </ConsultationModal>
            </div>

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
    </div>
  );
}
