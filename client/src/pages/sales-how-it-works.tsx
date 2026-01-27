import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, Users, ArrowRight, Phone, Mail, Clock, DollarSign, TrendingDown, Zap, CheckCircle, XCircle, AlertTriangle } from "lucide-react";

function PainPointCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-xl p-6">
      <Icon className="w-8 h-8 text-red-500 mb-4" />
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

function AnimatedConversation() {
  const [step, setStep] = useState(0);
  
  const messages = [
    { from: "grunt", text: "Hey Mike! Quick question - how's your current payment processor treating you?" },
    { from: "prospect", text: "Honestly? The fees are killing us. We're paying almost 3% on every transaction." },
    { from: "grunt", text: "That's rough. Are you actively looking at alternatives or just dealing with it for now?" },
    { from: "prospect", text: "We've been meaning to look around. Our contract ends in 2 months actually." },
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
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <p className="font-medium text-gray-900">Grunt AI</p>
          <p className="text-xs text-green-600">Having a conversation...</p>
        </div>
      </div>
      <div className="space-y-3 min-h-[200px]">
        <AnimatePresence mode="popLayout">
          {messages.slice(0, step).map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.from === "prospect" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                msg.from === "prospect" 
                  ? "bg-blue-500 text-white rounded-tr-sm" 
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
            className="bg-green-50 border border-green-200 rounded-lg p-3 mt-4"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm font-medium text-green-800">High Intent Detected</span>
            </div>
            <p className="text-xs text-green-700 mt-1">Contract ending soon, frustrated with current fees</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function ComparisonTable() {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-red-50 rounded-2xl p-6 border border-red-200">
        <div className="flex items-center gap-2 mb-4">
          <XCircle className="w-6 h-6 text-red-500" />
          <h3 className="font-semibold text-gray-900">The Old Way</h3>
        </div>
        <ul className="space-y-3">
          <li className="flex items-start gap-3 text-sm text-gray-600">
            <span className="text-red-400 mt-0.5">•</span>
            <span>Cold call 50 people, hope 2 are interested</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-gray-600">
            <span className="text-red-400 mt-0.5">•</span>
            <span>SDRs burn out from constant rejection</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-gray-600">
            <span className="text-red-400 mt-0.5">•</span>
            <span>No idea who's actually ready to buy</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-gray-600">
            <span className="text-red-400 mt-0.5">•</span>
            <span>Waste months chasing dead leads</span>
          </li>
        </ul>
      </div>
      <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
        <div className="flex items-center gap-2 mb-4">
          <CheckCircle className="w-6 h-6 text-green-500" />
          <h3 className="font-semibold text-gray-900">With Grunt</h3>
        </div>
        <ul className="space-y-3">
          <li className="flex items-start gap-3 text-sm text-gray-600">
            <span className="text-green-500 mt-0.5">•</span>
            <span>Talk to 1,000 people, surface the 40 ready to buy</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-gray-600">
            <span className="text-green-500 mt-0.5">•</span>
            <span>Your team only calls warm, qualified leads</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-gray-600">
            <span className="text-green-500 mt-0.5">•</span>
            <span>Know exactly who's frustrated and looking</span>
          </li>
          <li className="flex items-start gap-3 text-sm text-gray-600">
            <span className="text-green-500 mt-0.5">•</span>
            <span>Close deals in days, not months</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default function SalesHowItWorks() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              For Sales Teams
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              You're tired of calling people<br />who don't want to talk to you
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We get it. Cold calling is brutal. Most leads go nowhere. And you have no idea which ones are actually ready to buy until you've wasted hours on the phone.
            </p>
          </section>

          <section className="mb-20">
            <h2 className="font-serif text-2xl text-gray-900 mb-8 text-center">The reality of sales today</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <PainPointCard 
                icon={Phone}
                title="Endless Cold Calls"
                description="Your team makes 100 calls to get 3 conversations. That's 97 rejections, hang-ups, and voicemails. Every. Single. Day."
              />
              <PainPointCard 
                icon={Clock}
                title="Wasted Time"
                description="You spend weeks nurturing leads who were never going to buy. Meanwhile, the ones who were ready bought from someone else."
              />
              <PainPointCard 
                icon={TrendingDown}
                title="Burned Out SDRs"
                description="Good SDRs quit because the job is soul-crushing. The ones who stay get jaded. Either way, you lose."
              />
            </div>
          </section>

          <section className="mb-20 bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-200">
            <div className="text-center mb-10">
              <h2 className="font-serif text-3xl text-gray-900 mb-4">What if you only talked to people who were ready?</h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Imagine knowing exactly which leads are frustrated with their current solution, actively looking to switch, and open to hearing from you.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="font-semibold text-gray-900 mb-4">Grunt has the conversation first</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Instead of your team cold calling everyone, Grunt reaches out and has natural conversations with your entire contact list. It asks the questions that uncover buying intent.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>"How's your current solution working for you?"</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>"What's the biggest pain point right now?"</span>
                  </li>
                  <li className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>"Are you actively looking at alternatives?"</span>
                  </li>
                </ul>
              </div>
              <AnimatedConversation />
            </div>
          </section>

          <section className="mb-20">
            <h2 className="font-serif text-2xl text-gray-900 mb-8 text-center">The difference is night and day</h2>
            <ComparisonTable />
          </section>

          <section className="mb-20">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white text-center">
              <h2 className="font-serif text-3xl mb-4">This isn't magic. It's just having more conversations than humanly possible.</h2>
              <p className="text-blue-100 max-w-2xl mx-auto mb-8">
                One SDR can make maybe 50 calls a day. Grunt can have 1,000 conversations in the same time. It finds the needles in your haystack so your team can close them.
              </p>
              <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                <div className="bg-white/10 rounded-xl p-6">
                  <p className="text-4xl font-bold mb-2">1,000+</p>
                  <p className="text-blue-200 text-sm">Conversations per campaign</p>
                </div>
                <div className="bg-white/10 rounded-xl p-6">
                  <p className="text-4xl font-bold mb-2">3-5%</p>
                  <p className="text-blue-200 text-sm">Typical high-intent rate</p>
                </div>
                <div className="bg-white/10 rounded-xl p-6">
                  <p className="text-4xl font-bold mb-2">30-50</p>
                  <p className="text-blue-200 text-sm">Qualified leads per campaign</p>
                </div>
              </div>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-serif text-2xl text-gray-900 mb-4">Ready to stop guessing?</h2>
            <p className="text-gray-600 mb-8">See how other sales teams are using Grunt to find ready buyers.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/sales/use-cases">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8">
                  See Use Cases
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/sales">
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
