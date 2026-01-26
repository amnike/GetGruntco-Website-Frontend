import { Navbar } from "@/components/navbar-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Target, Zap, CheckCircle2, TrendingUp, MessageSquare } from "lucide-react";
import { SalesLeadOrganizer } from "@/components/sales-lead-organizer";
import { SalesConversationDemo } from "@/components/sales-conversation-demo";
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
                Know who's ready to buy before you call
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                You have 10,000 leads and 3 products. Who wants what? Instead of guessing, let our AI agent talk to each lead like a friend and tell you exactly who's ready to buy—and what they want.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/checkout">
                  <Button 
                    size="lg" 
                    className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
                  >
                    Start qualifying leads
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
              <SalesConversationDemo />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
            Your lead list is a mess
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            You're calling leads blind. Some aren't interested. Some want Product A when you're pitching Product B. You're wasting hours on dead ends.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="font-semibold text-gray-900 mb-2">Cold calls go nowhere</h3>
              <p className="text-gray-600 text-sm">90% of calls are to people who aren't ready</p>
            </div>
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-semibold text-gray-900 mb-2">Wrong product, wrong pitch</h3>
              <p className="text-gray-600 text-sm">You don't know what each lead actually needs</p>
            </div>
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="text-4xl mb-4">⏰</div>
              <h3 className="font-semibold text-gray-900 mb-2">Hours wasted daily</h3>
              <p className="text-gray-600 text-sm">Your best closers are stuck qualifying</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution - Lead Organization */}
      <section className="py-20 px-6" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              From chaos to clarity
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Upload your leads. Our AI reaches out to each one via WhatsApp, SMS, or Instagram. 48 hours later, you get organized lists of who wants what.
            </p>
          </div>

          <SalesLeadOrganizer />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              How the magic happens
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">1</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Upload your lead list</h3>
                  <p className="text-gray-600">10, 1,000, or 100,000 contacts. Just names and phone numbers.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">2</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">AI has real conversations</h3>
                  <p className="text-gray-600">Not a survey. A friendly chat that uncovers what they need, their timeline, and budget.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">3</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Get organized lists</h3>
                  <p className="text-gray-600">Each product gets its own list of ready-to-buy leads. No more guessing.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">4</div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Close more deals</h3>
                  <p className="text-gray-600">Your team calls people who actually want to buy. Conversion rates go through the roof.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100">
              <h4 className="font-semibold text-gray-900 mb-6">What you'll know about each lead</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Which product they want</p>
                    <p className="text-sm text-gray-500">Matched to your offerings based on their needs</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Their buying timeline</p>
                    <p className="text-sm text-gray-500">"Ready now" vs "exploring" vs "not interested"</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Budget range</p>
                    <p className="text-sm text-gray-500">Know if they can afford your solution</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-gray-900">Key pain points</p>
                    <p className="text-sm text-gray-500">Exactly what problem they're trying to solve</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Before/After */}
      <section className="py-20 px-6" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              Before and after
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Before */}
            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <div className="text-red-500 font-semibold text-sm uppercase tracking-wider mb-4">Before Grunt</div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-red-400">✗</span>
                  <p className="text-gray-600">Call 100 leads to find 5 interested buyers</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-400">✗</span>
                  <p className="text-gray-600">Pitch Product A to someone who needs Product C</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-400">✗</span>
                  <p className="text-gray-600">SDRs spend 4 hours/day just qualifying</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-400">✗</span>
                  <p className="text-gray-600">No idea who's ready to buy vs just browsing</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-red-400">✗</span>
                  <p className="text-gray-600">Miss hot leads because they're buried in the list</p>
                </div>
              </div>
            </div>

            {/* After */}
            <div className="bg-white rounded-2xl p-8 border border-emerald-200">
              <div className="text-emerald-600 font-semibold text-sm uppercase tracking-wider mb-4">After Grunt</div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="text-emerald-500">✓</span>
                  <p className="text-gray-600">Call 20 leads, close 10+ deals</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-emerald-500">✓</span>
                  <p className="text-gray-600">Know exactly which product each person wants</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-emerald-500">✓</span>
                  <p className="text-gray-600">SDRs spend time closing, not qualifying</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-emerald-500">✓</span>
                  <p className="text-gray-600">Prioritized lists: hot leads at the top</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-emerald-500">✓</span>
                  <p className="text-gray-600">Never miss a ready buyer again</p>
                </div>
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
              <p className="text-4xl md:text-5xl font-serif mb-2">3x</p>
              <p className="text-gray-400">higher close rate<br /><span className="text-sm">(calling qualified leads only)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">80%</p>
              <p className="text-gray-400">less time qualifying<br /><span className="text-sm">(AI does it for you)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">48 hrs</p>
              <p className="text-gray-400">to qualified lists<br /><span className="text-sm">(from raw leads)</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
            Stop calling blind. Start closing deals.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Upload your leads. Get organized lists of who wants what. Close more deals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/checkout">
              <Button 
                size="lg" 
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Start qualifying leads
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
