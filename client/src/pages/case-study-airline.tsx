import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ConsultationModal } from "@/components/consultation-modal";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Plane, Clock, AlertTriangle, Users, DollarSign, Scale, CheckCircle2, XCircle, Building2, FileText } from "lucide-react";
import evidenceEmailPath from "@assets/Frame_1_1766708604033.png";
import evidenceEmail2Path from "@assets/Frame_2_1766709339138.png";
import evidenceEmail3Path from "@assets/Frame_4_1766710084989.png";
import evidenceDueDiligencePath from "@assets/image_1766710200433.png";

export default function CaseStudyAirline() {
  useEffect(() => {
    document.title = "Grunt AI - The Boarding Gate Incident | Why We Built This";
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
                      Days before the flight, after tickets were already booked, a family friend who worked in travel reached out with a warning: <span className="font-semibold text-amber-800">"The airline's system has outdated information. You might have a problem at the gate."</span>
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                      They raised the issue directly to the airline. The correct information existed. It sat in an internal memo, sent to regional managers three months prior. But nothing changed before their flight.
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                      It was Christmas week. The manager who knew? Off duty. The gate agent? No access to that memo. The system she used? Never updated.
                    </p>
                    <p className="text-lg text-gray-900 font-semibold">
                      The answer existed. It just lived in the wrong inbox.
                    </p>
                  </div>
                </div>
                
                {/* Evidence Document 1 - Due Diligence */}
                <div className="mt-8">
                  <div className="flex items-start gap-2 mb-4">
                    <FileText className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-amber-800 leading-relaxed">
                      They did their due diligence before booking the ticket to ensure they could travel without issues.
                    </p>
                  </div>
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-amber-200 via-amber-100 to-amber-200 rounded-lg opacity-50 blur-sm"></div>
                    <div className="relative bg-white rounded-lg p-3 border-2 border-amber-300 shadow-lg transform rotate-[0.3deg]">
                      <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                        Exhibit A
                      </div>
                      <img loading="lazy" decoding="async" 
                        src={evidenceDueDiligencePath}
                        alt="Email confirming visa eligibility from Egyptian Consulate"
                        className="w-full rounded opacity-95"
                      />
                      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent"></div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-amber-200/30 rounded-full blur-xl"></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-4 italic text-center">
                    Redacted to protect current client reputation
                  </p>
                </div>

                {/* Evidence Document 2 - Airline Response */}
                <div className="mt-8">
                  <div className="flex items-start gap-2 mb-4">
                    <FileText className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-amber-800 leading-relaxed">
                      They were notified days before the flight after booking the ticket and made aware by a family friend of the airline's outdated information and raised the issue to company responsible for passenger regulation. The airline immediately shifted blame to the third-party vendor for the outdated information.
                    </p>
                  </div>
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-amber-200 via-amber-100 to-amber-200 rounded-lg opacity-50 blur-sm"></div>
                    <div className="relative bg-white rounded-lg p-3 border-2 border-amber-300 shadow-lg transform rotate-[-0.5deg]">
                      <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                        Exhibit B
                      </div>
                      <img loading="lazy" decoding="async" 
                        src={evidenceEmail2Path}
                        alt="Email evidence showing airline's outdated information response"
                        className="w-full rounded opacity-95"
                      />
                      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent"></div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-amber-200/30 rounded-full blur-xl"></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-4 italic text-center">
                    Redacted to protect current client reputation
                  </p>
                </div>

                {/* Evidence Document 3 - Visa Company */}
                <div className="mt-8">
                  <div className="flex items-start gap-2 mb-4">
                    <FileText className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-amber-800 leading-relaxed">
                      So they reached out to the company responsible for the tool that verifies passenger visa regulations.
                    </p>
                  </div>
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-amber-200 via-amber-100 to-amber-200 rounded-lg opacity-50 blur-sm"></div>
                    <div className="relative bg-white rounded-lg p-3 border-2 border-amber-300 shadow-lg transform rotate-[0.5deg]">
                      <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                        Exhibit C
                      </div>
                      <img loading="lazy" decoding="async" 
                        src={evidenceEmailPath}
                        alt="Email response from visa verification company"
                        className="w-full rounded opacity-95"
                      />
                      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent"></div>
                    </div>
                    <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-amber-200/30 rounded-full blur-xl"></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-4 italic text-center">
                    Redacted to protect current client reputation
                  </p>
                </div>

                {/* Evidence Document 4 - Closed Ticket */}
                <div className="mt-8">
                  <div className="flex items-start gap-2 mb-4">
                    <FileText className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-amber-800 leading-relaxed font-semibold">
                      Ticket closed without resolution.
                    </p>
                  </div>
                  <div className="relative">
                    <div className="absolute -inset-1 bg-gradient-to-r from-amber-200 via-amber-100 to-amber-200 rounded-lg opacity-50 blur-sm"></div>
                    <div className="relative bg-white rounded-lg p-3 border-2 border-amber-300 shadow-lg transform rotate-[-0.3deg]">
                      <div className="absolute top-2 right-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                        Exhibit D
                      </div>
                      <img loading="lazy" decoding="async" 
                        src={evidenceEmail3Path}
                        alt="Ticket closed without resolution"
                        className="w-full rounded opacity-95"
                      />
                      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white to-transparent"></div>
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-amber-200/30 rounded-full blur-xl"></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-4 italic text-center">
                    Redacted to protect current client reputation
                  </p>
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
                We built an Internal Assistant that integrated directly into the company organization's data layers from their HR systems, policy documents to operational memos, giving frontline staff instant access to verified answers. No more hunting. No more "I'll have to check with my manager." No more wrongful denials.
              </p>

              {/* Chatbot UI Demo - Platform Style */}
              <div className="max-w-2xl mx-auto mb-12 text-left">
                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200 shadow-xl">
                  {/* macOS Window Header */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    <span className="ml-2 text-sm text-gray-600 font-medium">Internal Assistant</span>
                  </div>
                  
                  {/* Chat Messages */}
                  <div className="space-y-4 mb-6 min-h-[200px] flex flex-col justify-end">
                    {/* User Message */}
                    <div className="flex justify-end">
                      <div className="max-w-[85%] px-4 py-3 rounded-xl bg-gray-900 text-white">
                        <p className="text-sm leading-relaxed">Can a Canadian PR with an Iranian passport board a flight to Dubai without a pre-approved visa?</p>
                      </div>
                    </div>
                    
                    {/* AI Response */}
                    <div className="flex justify-start">
                      <div className="max-w-[88%] px-4 py-3 rounded-xl bg-white border border-gray-200">
                        <span className="text-xs px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full mb-2 inline-block font-medium">Immigration Policy</span>
                        <p className="text-sm leading-relaxed text-gray-800">
                          Yes. As of October 2024, Canadian Permanent Residents holding Iranian passports are eligible for visa-on-arrival in the UAE for up to 30 days. This policy update supersedes the previous requirement for pre-approved visas.
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Input Area */}
                  <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-4 py-3">
                    <input 
                      type="text"
                      placeholder="Ask anything..."
                      className="flex-1 text-sm bg-transparent outline-none text-gray-800 placeholder-gray-400"
                      disabled
                    />
                    <div className="w-8 h-8 bg-gray-900 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 2L11 13M22 2L15 22L11 13M11 13L2 9L22 2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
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
