import { Navbar } from "@/components/navbar-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, CheckCircle2, Users, Zap, CreditCard, Percent } from "lucide-react";
import { SalesActionPanel } from "@/components/sales-action-panel";
import { SDRCommandMockup } from "@/components/sdr-command-mockup";
import { Link } from "wouter";
import decathlonLogo from "@assets/logo-decathlon_1769455711249.png";
import femsaLogo from "@assets/logo-femsa_1769455714789.png";
import clinicaAlemanaLogo from "@assets/logo-clinica-alemana_1769455707713.png";
import cencosudLogo from "@assets/logo-cencosud_1769455703982.png";

export default function SalesTeams() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }}>
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Selling is hard
            <span className="block text-gray-400 italic">we've been there</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Run agentic SDR campaigns at scale via WhatsApp, SMS, and Instagram. Find the ready-to-buy customers hiding in your lead list.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/checkout">
              <Button 
                size="lg" 
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Start building for free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Button 
              size="lg" 
              variant="outline"
              className="border-gray-300 text-gray-700 rounded-full px-8 bg-white hover:bg-gray-100"
            >
              See it in action
            </Button>
          </div>
        </div>
      </section>

      {/* SDR Command Demo */}
      <section className="pb-16 px-8 -mt-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-5xl mx-auto h-[600px] md:h-[520px] overflow-hidden">
          <SDRCommandMockup />
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="pt-8 border-t border-gray-300">
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-6">Trusted by leading sales teams</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              <img src={decathlonLogo} alt="Decathlon" className="h-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
              <img src={femsaLogo} alt="FEMSA" className="h-7 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
              <img src={clinicaAlemanaLogo} alt="Clinica Alemana" className="h-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
              <img src={cencosudLogo} alt="Cencosud" className="h-10 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
            AI that finds your ready-to-buy customers
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Our agents have real conversations with your leads—on the channels they already use—to surface who's interested, what they want, and when they're ready to move.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Real conversations</h3>
              <p className="text-gray-600 text-sm">Not surveys. Not blasts. Natural back-and-forth that builds interest and uncovers intent.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">At massive scale</h3>
              <p className="text-gray-600 text-sm">10, 1,000, or 100,000 leads. Each gets a personalized conversation. All at once.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-amber-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Actionable outcomes</h3>
              <p className="text-gray-600 text-sm">Not just data. You get prioritized lists, payment-ready buyers, and deals to close.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Action Panel Demo */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              It comes back with deals, not spreadsheets
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The AI does the work, then reports back with actionable next steps. You approve. It executes.
            </p>
          </div>

          <SalesActionPanel />
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              From lead chaos to closed deals
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-600" />
                Close in-chat
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                When someone's ready, the AI can send a payment link right there in the conversation.
              </p>
              <p className="text-xs text-gray-500 italic">"12 users want to buy — send payment links?"</p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Percent className="w-5 h-5 text-amber-600" />
                Smart negotiation
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                Stalled deals? It asks permission before offering discounts, with your limits.
              </p>
              <p className="text-xs text-gray-500 italic">"Offer up to 5%? I'll start at 2% and only go higher if needed."</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Lead segmentation
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                Different products? It figures out who wants what and organizes your lists.
              </p>
              <p className="text-xs text-gray-500 italic">"47 want Product A, 23 want Product B, 15 are ready now."</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl p-6 border border-purple-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-purple-600" />
                Human handoff
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                Enterprise deal? Complex question? It flags it for you to take over.
              </p>
              <p className="text-xs text-gray-500 italic">"High-value lead wants a call — here's everything we discussed."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Flow */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-12">
            How it works
          </h2>

          <div className="space-y-6 text-left">
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">1</div>
              <p className="text-gray-700">Upload your leads and tell the AI what you're selling</p>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">2</div>
              <p className="text-gray-700">AI reaches out on WhatsApp, SMS, or Instagram and has real sales conversations</p>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">3</div>
              <p className="text-gray-700">You get a list of ready buyers, stalled deals, and recommended next steps</p>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">4</div>
              <p className="text-gray-700">Approve, take over, or let the AI close — your call</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">1000s</p>
              <p className="text-gray-400">of conversations<br /><span className="text-sm">running simultaneously</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">24/7</p>
              <p className="text-gray-400">always on<br /><span className="text-sm">across time zones</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">You</p>
              <p className="text-gray-400">stay in control<br /><span className="text-sm">approve every deal</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
            Stop guessing. Start closing.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Let the AI find your buyers. You focus on closing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/checkout">
              <Button 
                size="lg" 
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Find your buyers
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-semibold text-gray-900">Grunt</span>
          </div>
          <div className="flex gap-8 text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-gray-900">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-900">Terms</Link>
            <Link href="/old-home" className="hover:text-gray-900">All Products</Link>
          </div>
          <p className="text-sm text-gray-400">© {new Date().getFullYear()} Grunt AI.</p>
        </div>
      </footer>
    </div>
  );
}
