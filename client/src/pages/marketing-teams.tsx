import { Navbar } from "@/components/navbar-general";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, TrendingUp, Lightbulb, Target, Users, Zap } from "lucide-react";
import { MarketingConversationDemo } from "@/components/marketing-conversation-demo";
import { MarketingCampaignMockup } from "@/components/marketing-campaign-mockup";
import { Link } from "wouter";

export default function MarketingTeams() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }}>
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">For Marketing Teams</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            Stop guessing
            <span className="block text-gray-400 italic">what your customers want</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Traditional marketing is trial and error. Run a campaign, hope it lands. Build a feature, hope people use it. What if you could just... ask everyone?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link href="/checkout">
              <Button 
                size="lg" 
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Start talking to customers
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
          
          {/* Trust Bar */}
          <div className="pt-6 border-t border-gray-200">
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-4">Trusted by Caribbean manufacturing companies</p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 opacity-60">
              <span className="text-gray-500 font-medium">Carib Brewery</span>
              <span className="text-gray-500 font-medium">Grace Kennedy</span>
              <span className="text-gray-500 font-medium">Angostura</span>
              <span className="text-gray-500 font-medium">WIBISCO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section with Explanation */}
      <section className="py-12 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="h-[380px] md:h-[360px] overflow-hidden">
              <MarketingConversationDemo />
            </div>
            <div className="space-y-5">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  Real conversations, real insights
                </h2>
                <p className="text-gray-600">
                  Our AI reaches out via the channels your customers already use. No surveys. No forms. Just natural conversation.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Deep qualitative insights at scale</p>
                    <p className="text-gray-600 text-sm">Talk to 10,000 customers with the same depth as a 1-on-1 interview.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Automatic insight extraction</p>
                    <p className="text-gray-600 text-sm">The AI logs signals like willingness to pay, feature requests, and pain points.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">WhatsApp, SMS, Instagram</p>
                    <p className="text-gray-600 text-sm">90%+ open rates because it's a real conversation, not another email.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Setup Section */}
      <section className="py-12 px-8 overflow-hidden" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-[1fr,1.4fr] gap-10 items-center overflow-hidden">
            <div className="space-y-5 lg:order-1">
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-gray-900 mb-2">
                  Set up a campaign in minutes
                </h2>
                <p className="text-gray-600">
                  Tell the AI what you want to learn. It handles the rest—reaching thousands of consumers and synthesizing their responses.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">1</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Define your research question</p>
                    <p className="text-gray-600 text-sm">What do you need to understand? Just describe it in plain language.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">2</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Select your audience</p>
                    <p className="text-gray-600 text-sm">Target by demographics, interests, or use your own customer list.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">3</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">Get actionable insights</p>
                    <p className="text-gray-600 text-sm">Synthesized findings with key themes, quotes, and quantified sentiment.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:order-2 min-w-0 overflow-hidden h-[560px] md:h-[480px]">
              <MarketingCampaignMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
            The old way doesn't work anymore
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            Marketing teams spend months on campaigns that miss the mark. Product teams build features nobody asked for. The feedback loop is broken.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="font-semibold text-gray-900 mb-2">Surveys get 2% response</h3>
              <p className="text-gray-600 text-sm">And those who respond aren't your best customers</p>
            </div>
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-semibold text-gray-900 mb-2">Focus groups are tiny</h3>
              <p className="text-gray-600 text-sm">8 people don't represent your 10,000 customers</p>
            </div>
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="text-4xl mb-4">🔮</div>
              <h3 className="font-semibold text-gray-900 mb-2">Analytics show what, not why</h3>
              <p className="text-gray-600 text-sm">You see drop-offs but don't know the reason</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              What if you could talk to every customer?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our AI agents reach out via WhatsApp, SMS, or Instagram—the channels your customers actually use—and have real conversations that uncover deep insights.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Natural conversations, not surveys</h3>
                  <p className="text-gray-600">The AI asks follow-up questions based on responses. It probes deeper when something interesting comes up.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Scale without losing depth</h3>
                  <p className="text-gray-600">Talk to 10,000 customers with the same quality as a 1-on-1 interview. Every conversation is personalized.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-amber-700" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Insights, not transcripts</h3>
                  <p className="text-gray-600">Get synthesized themes, pain points, and opportunities—not thousands of messages to read through.</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 border border-gray-200">
              <h4 className="font-semibold text-gray-900 mb-6">What you'll discover</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900">Why customers choose you over competitors</p>
                    <p className="text-sm text-gray-500">Real positioning insights from real conversations</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900">Features they'd pay more for</p>
                    <p className="text-sm text-gray-500">Prioritize your roadmap based on willingness to pay</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-amber-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900">The words they use to describe you</p>
                    <p className="text-sm text-gray-500">Write copy that resonates because it's their language</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900">Learn what to build</p>
                    <p className="text-sm text-gray-500">Talk to customers before you invest—validate ideas fast</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              Two questions marketing teams need answered
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* What to build */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center mb-6">
                <Lightbulb className="w-7 h-7 text-blue-700" />
              </div>
              <h3 className="font-serif text-2xl text-gray-900 mb-4">What should we build?</h3>
              <p className="text-gray-600 mb-6">
                Stop building features based on hunches. Ask your customers what problems they need solved, what they'd pay for, and what's missing from your product.
              </p>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3 text-sm text-gray-700">
                  "What's the one thing that would make you use us more?"
                </div>
                <div className="bg-white rounded-lg p-3 text-sm text-gray-700">
                  "What feature would you pay 20% more for?"
                </div>
                <div className="bg-white rounded-lg p-3 text-sm text-gray-700">
                  "What's frustrating about our current product?"
                </div>
              </div>
            </div>

            {/* How to market */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-emerald-700" />
              </div>
              <h3 className="font-serif text-2xl text-gray-900 mb-4">How should we market it?</h3>
              <p className="text-gray-600 mb-6">
                Discover the exact language your customers use, the problems they're trying to solve, and the alternatives they considered. Write copy that converts.
              </p>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3 text-sm text-gray-700">
                  "What made you choose us over alternatives?"
                </div>
                <div className="bg-white rounded-lg p-3 text-sm text-gray-700">
                  "How would you describe us to a friend?"
                </div>
                <div className="bg-white rounded-lg p-3 text-sm text-gray-700">
                  "What problem were you trying to solve?"
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
              From questions to insights in days, not months
            </h2>
          </div>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">1</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Tell us what you want to learn</h3>
                <p className="text-gray-600">Share your marketing questions, product hypotheses, or customer segments you want to understand better.</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">2</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">We design the conversation</h3>
                <p className="text-gray-600">Our team crafts an interview flow that feels natural and gets to the insights you need—including follow-up logic.</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">3</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">AI reaches out on your behalf</h3>
                <p className="text-gray-600">Customers get a message on WhatsApp, SMS, or Instagram. The AI has a real conversation—asking follow-ups, probing deeper.</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold">4</div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Get synthesized insights</h3>
                <p className="text-gray-600">We analyze every conversation and deliver clear themes, pain points, opportunities, and direct quotes you can use in marketing.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">47%</p>
              <p className="text-gray-400">average response rate<br /><span className="text-sm">(vs 2% for surveys)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">3 days</p>
              <p className="text-gray-400">to actionable insights<br /><span className="text-sm">(vs months for focus groups)</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-serif mb-2">10,000+</p>
              <p className="text-gray-400">conversations at once<br /><span className="text-sm">(without hiring anyone)</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-6">
            Stop guessing. Start knowing.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Your customers have the answers. You just need to ask them—all of them.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/checkout">
              <Button 
                size="lg" 
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                Start talking to customers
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
