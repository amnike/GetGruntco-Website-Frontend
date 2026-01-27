import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";
import { motion } from "framer-motion";
import { Megaphone, ShoppingBag, Rocket, RefreshCw, Target, Sparkles, ArrowRight, CheckCircle, AlertTriangle, Lightbulb, TrendingUp, Zap } from "lucide-react";

function UseCaseCard({ 
  icon: Icon, 
  iconColor,
  title, 
  frustration,
  reality,
  withGrunt,
  result 
}: { 
  icon: any;
  iconColor: string;
  title: string;
  frustration: string;
  reality: string;
  withGrunt: string;
  result: string;
}) {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
      layout
    >
      <div 
        className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${iconColor}`}>
            <Icon className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="font-serif text-xl text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{frustration}</p>
          </div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`}>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>
      
      {expanded && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-6 pb-6 pt-2 border-t border-gray-100"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 rounded-xl p-5 border border-red-100">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span className="text-sm font-semibold text-red-800">The Reality</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{reality}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-5 border border-green-100">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-green-600" />
                <span className="text-sm font-semibold text-green-800">With Grunt</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{withGrunt}</p>
            </div>
          </div>
          <div className="mt-4 bg-purple-50 rounded-xl p-4 border border-purple-100">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-800"><strong>The Result:</strong> {result}</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function FounderStory() {
  return (
    <div className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-3xl p-8 md:p-12 text-white mb-16">
      <div className="max-w-3xl">
        <p className="text-purple-300 text-sm mb-4">This probably sounds familiar...</p>
        <blockquote className="font-serif text-2xl md:text-3xl leading-relaxed mb-6">
          "I started selling honey because I loved it. But I had no idea what customers actually wanted. I tried 'organic,' I tried 'raw,' I tried 'local.' Nothing stuck. I was about to give up when I finally just... asked them. Turns out they wanted to know the actual beekeeper's name. Who knew?"
        </blockquote>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
            <span className="text-lg font-bold">🍯</span>
          </div>
          <div>
            <p className="font-medium">Small Business Founder</p>
            <p className="text-purple-300 text-sm">Discovered positioning through customer conversations</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InsightExample() {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
      <h3 className="font-semibold text-gray-900 mb-4">What customers actually said</h3>
      <div className="space-y-4">
        <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
          <p className="text-sm text-gray-700 italic">"I don't care about organic. I want to know where it actually comes from."</p>
          <p className="text-xs text-purple-600 mt-2">→ Transparency beats certifications</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
          <p className="text-sm text-gray-700 italic">"I'd pay more if I knew the farmer's story."</p>
          <p className="text-xs text-purple-600 mt-2">→ Story creates value</p>
        </div>
        <div className="bg-purple-50 rounded-lg p-4 border-l-4 border-purple-500">
          <p className="text-sm text-gray-700 italic">"Every honey says 'pure.' It means nothing anymore."</p>
          <p className="text-xs text-purple-600 mt-2">→ Avoid commodity language</p>
        </div>
      </div>
    </div>
  );
}

export default function MarketingUseCases() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Megaphone className="w-4 h-4" />
              For Marketing Teams & Founders
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              The pain of not knowing<br />what customers want
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              You're not stupid. You're not lazy. You just don't have time to talk to 500 customers. So you guess. And sometimes guessing costs you everything.
            </p>
          </section>

          <FounderStory />

          <section className="mb-16">
            <h2 className="font-serif text-2xl text-gray-900 mb-2 text-center">Every founder and marketer faces this</h2>
            <p className="text-gray-600 text-center mb-8">Click each scenario to see how it plays out</p>
            
            <div className="space-y-4">
              <UseCaseCard 
                icon={ShoppingBag}
                iconColor="bg-amber-100 text-amber-600"
                title="The Product That Should Be Selling (But Isn't)"
                frustration="You know your product is good. Customers who buy it love it. But you can't seem to get new people to care. Your ads get clicks but no conversions."
                reality="You're probably saying the wrong thing. Not because your product is bad, but because you're emphasizing features customers don't actually care about. Your 'organic certification' might matter way less than knowing where it comes from."
                withGrunt="Talk to your existing customers and learn WHY they bought. What words do they use? What did they care about? What would make them recommend you? You'll discover the messaging that actually works."
                result="You stop guessing and start using the exact language that resonated with people who already bought. New ads convert because they hit the real pain point."
              />
              
              <UseCaseCard 
                icon={Rocket}
                iconColor="bg-blue-100 text-blue-600"
                title="Launching Something New (With No Idea If It'll Work)"
                frustration="You're about to launch a new product or feature. You've done the research. You've built what you think people want. But you have no idea if anyone will actually buy it."
                reality="Most product launches fail because they solve problems people don't have, or solve them in ways people don't want. You won't know until you've spent the money and time."
                withGrunt="Before you launch, Grunt talks to your target audience. It finds out if they actually have the problem you're solving, what they've tried before, and what would make them switch."
                result="You launch with confidence because you've already validated demand. Or you pivot before wasting months on something nobody wants."
              />
              
              <UseCaseCard 
                icon={Target}
                iconColor="bg-green-100 text-green-600"
                title="Positioning That Doesn't Land"
                frustration="You've tried every angle. Premium. Budget-friendly. Eco-conscious. Fast. Easy. Nothing seems to resonate. You keep changing your messaging hoping something sticks."
                reality="You're throwing darts blindfolded. Each new positioning attempt costs time and money. And you still don't know what customers actually care about."
                withGrunt="Grunt interviews your customers and prospects. It uncovers what they actually value, what language they use, and what competitors they considered. You get a positioning strategy built on evidence."
                result="You stop the positioning carousel. Your messaging lands because it's built on what customers told you, not what you assumed."
              />
              
              <UseCaseCard 
                icon={RefreshCw}
                iconColor="bg-red-100 text-red-600"
                title="Customers Leaving and You Don't Know Why"
                frustration="People are churning. Exit surveys say 'price' or 'found something better' but that's not helpful. You don't know what's actually wrong."
                reality="Churned customers won't fill out forms honestly. They don't want to hurt your feelings. Or they're just too busy to explain. So you're left guessing at what went wrong."
                withGrunt="Grunt has real conversations with churned customers. It asks what they were trying to accomplish, where things fell short, and what would have made them stay. It gets honest answers because it's a conversation, not a survey."
                result="You discover the real reasons people leave. Usually it's something fixable that you didn't know about. Churn drops because you address actual problems."
              />
              
              <UseCaseCard 
                icon={Sparkles}
                iconColor="bg-pink-100 text-pink-600"
                title="The 'We Need to Talk to Customers' Guilt"
                frustration="Every business book says 'talk to your customers.' You know you should. But between running the business, managing the team, and trying to grow - who has time for 50 customer interviews?"
                reality="Customer research gets pushed to 'later.' Later never comes. So you make decisions based on gut feel, competitor research, and hope. Sometimes it works. Often it doesn't."
                withGrunt="Grunt does the customer interviews for you. It has 200 conversations in the time it would take you to schedule 5. You get the insights without the time commitment."
                result="You finally have the customer intelligence you always knew you needed. Decisions get easier because they're based on data, not guesses."
              />
            </div>
          </section>

          <section className="mb-16 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl text-gray-900 mb-6">The pattern is always the same</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-lg font-bold text-red-600">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">You assume you know</h3>
                    <p className="text-gray-600 text-sm">Based on research, intuition, and what worked before.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-lg font-bold text-yellow-600">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">It doesn't work</h3>
                    <p className="text-gray-600 text-sm">Campaigns underperform. Products don't sell. You're not sure why.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-lg font-bold text-green-600">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Grunt reveals the truth</h3>
                    <p className="text-gray-600 text-sm">Actual customer conversations show you what you missed.</p>
                  </div>
                </div>
              </div>
            </div>
            <InsightExample />
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-8 md:p-12 text-white text-center">
              <h2 className="font-serif text-3xl mb-4">The best marketing doesn't come from creativity</h2>
              <p className="text-purple-100 max-w-2xl mx-auto mb-8">
                It comes from understanding. When you know what customers actually want - in their own words - the marketing writes itself. The product decisions become obvious. The positioning clicks into place.
              </p>
              <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                <div className="bg-white/10 rounded-xl p-6">
                  <Lightbulb className="w-8 h-8 mx-auto mb-3 text-purple-200" />
                  <p className="text-sm">Stop guessing what they want</p>
                </div>
                <div className="bg-white/10 rounded-xl p-6">
                  <Target className="w-8 h-8 mx-auto mb-3 text-purple-200" />
                  <p className="text-sm">Use their exact words</p>
                </div>
                <div className="bg-white/10 rounded-xl p-6">
                  <TrendingUp className="w-8 h-8 mx-auto mb-3 text-purple-200" />
                  <p className="text-sm">Build what they'll buy</p>
                </div>
              </div>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-serif text-2xl text-gray-900 mb-4">Ready to know instead of guess?</h2>
            <p className="text-gray-600 mb-8">See how Grunt can help you understand your customers.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/marketing">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-8">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/marketing/how-it-works">
                <Button size="lg" variant="outline" className="rounded-xl px-8">
                  See How It Works
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <FooterGeneral />
    </div>
  );
}
