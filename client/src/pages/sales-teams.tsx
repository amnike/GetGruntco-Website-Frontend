import { Navbar } from "@/components/navbar-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, Upload, MessageSquare, CheckCircle2, DollarSign, Users, Zap, Send } from "lucide-react";
import { SalesAgentDemo } from "@/components/sales-agent-demo";
import { SalesActionPanel } from "@/components/sales-action-panel";
import { Link } from "wouter";

export default function SalesTeams() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }}>
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">For Sales Teams</p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
                An AI that sells for you, then asks for your approval
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Upload a product. Upload your contacts. The AI has real sales conversations with each person—building interest, handling objections, and coming back with deals ready to close.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                You approve. They pay. In the same chat.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/checkout">
                  <Button 
                    size="lg" 
                    className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
                  >
                    Start selling with AI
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
            <div className="lg:pl-8">
              <SalesAgentDemo />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              Tell it what to sell. It handles the rest.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">1. Give it a mission</h3>
              <p className="text-gray-600 text-sm">
                "Sell this product to my contact list" — paste a link, upload an image, or describe what you're selling.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">2. It has real conversations</h3>
              <p className="text-gray-600 text-sm">
                The AI reaches out like a friend, builds interest, answers questions, handles objections—all naturally.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-amber-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">3. You approve the deals</h3>
              <p className="text-gray-600 text-sm">
                It comes back with warm leads ready to buy. You approve, it sends the payment link. Done.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Action Panel Demo */}
      <section className="py-20 px-6" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              It reports back. You make the call.
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The AI doesn't just collect data—it comes back with actionable recommendations and waits for your go-ahead.
            </p>
          </div>

          <SalesActionPanel />
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              More than a sales assistant
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Selling */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
                <DollarSign className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="font-serif text-xl text-gray-900 mb-3">Active selling</h3>
              <p className="text-gray-600 mb-4">
                Not just research. The AI pitches, handles objections, creates urgency, and moves conversations toward a close.
              </p>
              <div className="space-y-2 text-sm text-gray-700">
                <p>• "12 users expressed buying interest — send payment links?"</p>
                <p>• "Sarah wants to buy but needs approval from her boss"</p>
                <p>• "Mike is comparing us to competitors — should I highlight X?"</p>
              </div>
            </div>

            {/* Negotiating */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="font-serif text-xl text-gray-900 mb-3">Smart negotiation</h3>
              <p className="text-gray-600 mb-4">
                When deals stall, it knows how to unstick them. It comes to you with a plan before offering discounts.
              </p>
              <div className="space-y-2 text-sm text-gray-700">
                <p>• "20 users are stalled — offer up to 5% discount?"</p>
                <p>• "I'll start at 2% and only go higher if needed"</p>
                <p>• "3 users said price is too high — should I offer a payment plan?"</p>
              </div>
            </div>

            {/* Research */}
            <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl p-8 border border-purple-100">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-700" />
              </div>
              <h3 className="font-serif text-xl text-gray-900 mb-3">Deep research</h3>
              <p className="text-gray-600 mb-4">
                Understands who wants what. Segments your list by product interest, buying timeline, and budget.
              </p>
              <div className="space-y-2 text-sm text-gray-700">
                <p>• "47 users prefer Product A, 23 want Product B"</p>
                <p>• "15 are ready to buy this week"</p>
                <p>• "8 have budget constraints — best for your entry tier"</p>
              </div>
            </div>

            {/* Human handoff */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-100">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-4">
                <Send className="w-6 h-6 text-amber-700" />
              </div>
              <h3 className="font-serif text-xl text-gray-900 mb-3">Seamless handoff</h3>
              <p className="text-gray-600 mb-4">
                When a deal needs a human touch, it flags it and gives you everything you need to close.
              </p>
              <div className="space-y-2 text-sm text-gray-700">
                <p>• "High-value lead wants a call — here's what we discussed"</p>
                <p>• "Enterprise deal needs custom pricing — take over?"</p>
                <p>• "Customer has a complex question about X"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Flow */}
      <section className="py-20 px-6" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              You stay in control
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The AI does the legwork. You make the decisions that matter.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold flex-shrink-0">1</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">You set the campaign</h3>
                <p className="text-gray-600">"Sell this new product to my list of 5,000 contacts. Budget-conscious messaging. Max 10% discount if needed."</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border border-gray-200 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold flex-shrink-0">2</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">AI runs thousands of conversations</h3>
                <p className="text-gray-600">Each one personalized. Builds interest, handles questions, gauges intent. All via WhatsApp, SMS, or Instagram.</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border border-gray-200 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold flex-shrink-0">3</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">It reports back with opportunities</h3>
                <p className="text-gray-600">"142 interested. 38 ready to buy now. 24 need a small nudge. 12 want to talk to a human."</p>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border border-gray-200 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold flex-shrink-0">4</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">You approve, it closes</h3>
                <p className="text-gray-600">One click to send payment links. One click to approve discounts. Or take over any conversation yourself.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">5,000+</p>
              <p className="text-gray-400">conversations at once<br /><span className="text-sm">(one AI, infinite reach)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">24/7</p>
              <p className="text-gray-400">always selling<br /><span className="text-sm">(across time zones)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">You</p>
              <p className="text-gray-400">approve every deal<br /><span className="text-sm">(AI proposes, you decide)</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
            Let your AI sell while you sleep
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Wake up to deals ready to close. Approve with one click.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/checkout">
              <Button 
                size="lg" 
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Start selling with AI
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-semibold text-gray-900">Grunt</span>
          </div>
          <div className="flex gap-8 text-sm text-gray-500">
            <Link href="/privacy" className="hover:text-gray-900">Privacy</Link>
            <Link href="/terms" className="hover:text-gray-900">Terms</Link>
            <Link href="/old-home" className="hover:text-gray-900">All Products</Link>
          </div>
          <p className="text-sm text-gray-400">© 2025 Move Technologies Inc.</p>
        </div>
      </footer>
    </div>
  );
}
