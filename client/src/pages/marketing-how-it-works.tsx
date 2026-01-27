import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Megaphone, MessageSquare, ArrowRight, HelpCircle, DollarSign, Target, TrendingDown, Lightbulb, CheckCircle, XCircle, Sparkles } from "lucide-react";

function PainPointCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-6">
      <Icon className="w-8 h-8 text-red-500 mb-4" />
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function InsightAnimation() {
  const [step, setStep] = useState(0);
  
  const messages = [
    { from: "grunt", text: "What do you mainly use honey for?" },
    { from: "customer", text: "Mostly for my morning tea and sometimes baking" },
    { from: "grunt", text: "Nice! What makes you choose one honey over another when you're buying?" },
    { from: "customer", text: "Honestly I just want to know where it actually comes from. So tired of fake 'organic' labels that don't mean anything" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => (prev + 1) % (messages.length + 2));
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 max-w-md">
      <div className="flex items-center gap-3 mb-4 pb-4 border-b">
        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-purple-600" />
        </div>
        <div>
          <p className="font-medium text-gray-900">Customer Research</p>
          <p className="text-xs text-purple-600">Uncovering insights...</p>
        </div>
      </div>
      <div className="space-y-3 min-h-[200px]">
        <AnimatePresence mode="popLayout">
          {messages.slice(0, step).map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.from === "customer" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                msg.from === "customer" 
                  ? "bg-purple-500 text-white rounded-tr-sm" 
                  : "bg-gray-100 text-gray-800 rounded-tl-sm"
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {step >= messages.length && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-purple-50 border border-purple-200 rounded-lg p-3 mt-4"
          >
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-purple-600" />
              <span className="text-sm font-medium text-purple-800">Insight Captured</span>
            </div>
            <p className="text-xs text-purple-700 mt-1">Trust/authenticity matters more than organic labels</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function InsightSynthesis() {
  const insights = [
    { quote: "I just want to know where it actually comes from", theme: "Transparency" },
    { quote: "Tired of labels that don't mean anything", theme: "Authenticity" },
    { quote: "I'd pay more if I knew the story", theme: "Connection" },
    { quote: "Every brand says the same thing now", theme: "Differentiation" },
  ];
  
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
          <Target className="w-4 h-4 text-purple-600" />
        </div>
        <h3 className="font-semibold text-gray-900">What customers actually say</h3>
      </div>
      <div className="space-y-3">
        {insights.map((insight, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="bg-purple-50 rounded-xl p-4 border-l-4 border-purple-400"
          >
            <p className="text-sm text-gray-700 italic">"{insight.quote}"</p>
            <p className="text-xs text-purple-600 mt-1 font-medium">{insight.theme}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function MarketingHowItWorks() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Megaphone className="w-4 h-4" />
              For Marketing Teams
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              You're guessing what<br />your customers want
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              And deep down, you know it. Every campaign, every product decision, every piece of copy - it's based on what you <em>think</em> customers care about. Not what you <em>know</em>.
            </p>
          </section>

          <section className="mb-20">
            <h2 className="font-serif text-2xl text-gray-900 mb-8 text-center">This is the silent killer of growth</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <PainPointCard 
                icon={HelpCircle}
                title="What do they actually want?"
                description="You've read the blogs, done the competitor research, maybe even run a survey. But you still don't really know what makes your customers tick."
              />
              <PainPointCard 
                icon={DollarSign}
                title="Wasted ad spend"
                description="You're spending money on campaigns that don't convert. Not because ads don't work, but because your message doesn't hit the real pain point."
              />
              <PainPointCard 
                icon={TrendingDown}
                title="Products nobody buys"
                description="You built what you thought people wanted. They said 'cool' but didn't buy. Because you never asked the right questions."
              />
            </div>
          </section>

          <section className="mb-20 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white">
            <div className="max-w-3xl">
              <h2 className="font-serif text-2xl mb-6">We learned this the hard way</h2>
              <p className="text-gray-300 mb-6 leading-relaxed">
                We built five versions of Grunt before we got it right. Each time we thought we knew what customers wanted. Each time we were wrong. We'd build features nobody used. Write copy that didn't land. Chase markets that didn't exist.
              </p>
              <p className="text-gray-300 mb-6 leading-relaxed">
                The breakthrough came when we finally just... asked. Not a survey. Not a form. Real conversations. Hundreds of them. And everything changed. We stopped guessing. We started knowing.
              </p>
              <p className="text-white font-medium">
                That's why we built this. So you don't have to go through five versions to find your customers.
              </p>
            </div>
          </section>

          <section className="mb-20 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-200">
            <div className="text-center mb-10">
              <h2 className="font-serif text-3xl text-gray-900 mb-4">What if you could talk to 500 customers this week?</h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Real conversations. Not surveys. Not feedback forms. Actual back-and-forth dialogue that gets to the truth.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Grunt asks the questions you don't have time to ask</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  It reaches out to your customers and has natural conversations about their needs, frustrations, and desires. It follows up on interesting answers. It digs deeper when something matters.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0" />
                    <span>"What made you buy from us in the first place?"</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0" />
                    <span>"What words would you use to describe what we do?"</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0" />
                    <span>"What would make you recommend us to a friend?"</span>
                  </li>
                </ul>
              </div>
              <InsightAnimation />
            </div>
          </section>

          <section className="mb-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <InsightSynthesis />
              <div>
                <h2 className="font-serif text-2xl text-gray-900 mb-4">Patterns emerge that change everything</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  When you talk to enough customers, you start seeing things you never noticed before. The words they use. The problems they actually have. What they care about that you thought didn't matter.
                </p>
                <div className="bg-purple-50 rounded-xl p-6 border border-purple-200">
                  <h4 className="font-semibold text-gray-900 mb-3">For your friend with the honey business:</h4>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    Grunt might discover that his customers don't care about "organic" - they care about knowing exactly which farm the honey comes from. That's not a product change. That's a messaging change. And it could be the difference between struggling and thriving.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-20">
            <h2 className="font-serif text-2xl text-gray-900 mb-8 text-center">The real cost of not knowing</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-red-50 rounded-2xl p-6 border border-red-200">
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="w-6 h-6 text-red-500" />
                  <h3 className="font-semibold text-gray-900">Guessing</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-red-400 mt-0.5">•</span>
                    <span>Campaigns that feel right but don't convert</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-red-400 mt-0.5">•</span>
                    <span>Products built on assumptions</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-red-400 mt-0.5">•</span>
                    <span>Copy that sounds good to you, not them</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-red-400 mt-0.5">•</span>
                    <span>Months of trial and error</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <h3 className="font-semibold text-gray-900">Knowing</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Campaigns built on what customers actually said</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Products that solve real problems</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Copy using their exact words</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Confidence from day one</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-serif text-2xl text-gray-900 mb-4">Ready to stop guessing?</h2>
            <p className="text-gray-600 mb-8">See how other teams are using Grunt to understand their customers.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/marketing/use-cases">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-8">
                  See Use Cases
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/marketing">
                <Button size="lg" variant="outline" className="rounded-xl px-8">
                  Back to Overview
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
