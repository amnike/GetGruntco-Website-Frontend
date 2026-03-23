import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Building2, Briefcase, Landmark, Heart, ArrowRight, CheckCircle, TrendingUp, AlertTriangle, Zap, Target, MessageCircle, ShoppingCart, Send } from "lucide-react";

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
            <h3 className="font-bold tracking-tight text-xl text-gray-900 mb-2">{title}</h3>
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
          <div className="mt-4 bg-blue-50 rounded-xl p-4 border border-blue-100">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-800"><strong>The Result:</strong> {result}</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function MiniConversationDemo() {
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const flow = [
    { icon: ShoppingCart, text: "Shopify: Cart abandoned", color: "bg-yellow-100 text-yellow-700" },
    { icon: MessageCircle, text: "Grunt: 'Hey, need help?'", color: "bg-blue-100 text-blue-700" },
    { icon: MessageCircle, text: "Customer: 'Sizing question'", color: "bg-gray-100 text-gray-700" },
    { icon: CheckCircle, text: "Purchase completed!", color: "bg-green-100 text-green-700" },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircle className="w-4 h-4 text-blue-600" />
        <span className="text-xs font-medium text-gray-600">Live Re-engagement</span>
      </div>
      <div className="space-y-2">
        {flow.slice(0, step + 1).map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            layout={false}
            className={`text-xs px-3 py-2 rounded-lg flex items-center gap-2 ${item.color}`}
          >
            <item.icon className="w-3 h-3" />
            <span>{item.text}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function StoryBlock() {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white mb-16">
      <div className="grid lg:grid-cols-5 gap-8 items-center">
        <div className="lg:col-span-3">
          <p className="text-gray-400 text-sm mb-4">A story you might recognize...</p>
          <blockquote className="font-bold tracking-tight text-2xl md:text-3xl leading-relaxed mb-6">
            "We had 2,000 leads from a trade show. Our team spent 4 months working through them. We closed 6 deals. Six. Out of 2,000. We knew there had to be more buyers in there, but we couldn't find them fast enough."
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-lg font-bold">VP</span>
            </div>
            <div>
              <p className="font-medium">VP of Sales</p>
              <p className="text-gray-400 text-sm">B2B Software Company</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <MiniConversationDemo />
        </div>
      </div>
    </div>
  );
}

export default function SalesUseCases() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              For Sales Teams
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              You're not alone in this struggle
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every sales team has the same problem: a mountain of leads, no idea which ones are ready, and no way to process them all fast enough.
            </p>
          </section>

          <StoryBlock />

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-2 text-center">Sound familiar?</h2>
            <p className="text-gray-600 text-center mb-8">Click each scenario to see how it plays out</p>
            
            <div className="space-y-4">
              <UseCaseCard 
                icon={Building2}
                iconColor="bg-blue-100 text-blue-600"
                title="The Trade Show Lead Graveyard"
                frustration="You came back from a conference with 500 business cards. Three months later, they're still sitting in a drawer because nobody has time to follow up."
                reality="Your team cherry-picks the 'best looking' leads and ignores the rest. But the real buyers are often the ones who didn't seem exciting at first glance. You'll never know what you missed."
                withGrunt="Grunt reaches out to all 500 contacts via WhatsApp or SMS. It has real conversations, asks what they're looking for, and identifies the 15-20 who are actively in-market."
                result="You stop losing deals to competitors who followed up faster. The leads you paid thousands to acquire actually turn into pipeline."
              />
              
              <UseCaseCard 
                icon={Briefcase}
                iconColor="bg-purple-100 text-purple-600"
                title="The Dead CRM Full of 'Maybes'"
                frustration="Your CRM has 10,000 contacts. Most are marked 'nurture' or 'not now.' But you have no idea which ones have changed their minds."
                reality="Those contacts are going stale. Some of them are ready to buy RIGHT NOW but you don't know it. And you can't have your team manually work through 10,000 old leads when they have fresh ones."
                withGrunt="Grunt re-engages your entire database with personalized conversations. It asks what's changed, what challenges they're facing now, and surfaces who's finally ready to talk."
                result="Your dormant database becomes your best source of qualified leads. These people already know you - they're easier to close than cold outreach."
              />
              
              <UseCaseCard 
                icon={Landmark}
                iconColor="bg-green-100 text-green-600"
                title="The Competitor's Customer List"
                frustration="You know exactly which companies use your competitor. But you have no way to identify which ones are unhappy or looking to switch."
                reality="Your team sends generic outreach that gets ignored. The prospects who ARE frustrated don't respond because your message sounds like everyone else's."
                withGrunt="Grunt has genuine conversations about their current situation - asking about challenges, frustrations, and what they wish was different. It finds the 5% who are actually open to alternatives."
                result="You get intel you couldn't get any other way. And the prospects you approach already told you exactly what they're frustrated about."
              />
              
              <UseCaseCard 
                icon={Target}
                iconColor="bg-orange-100 text-orange-600"
                title="The Abandoned Cart Mountain"
                frustration="Hundreds of customers add items to their cart every week but never complete the purchase. You're leaving money on the table."
                reality="Your automated emails get ignored. You have no idea WHY they abandoned - was it price? Shipping? They just got distracted? Each one is a mystery."
                withGrunt="Grunt reaches out on WhatsApp or SMS and asks what happened. It answers their questions, addresses concerns, and helps them complete the purchase - all through natural conversation."
                result="Carts that would have been abandoned forever turn into completed sales. And you learn exactly why customers hesitate."
              />
              
              <UseCaseCard 
                icon={Heart}
                iconColor="bg-pink-100 text-pink-600"
                title="The Renewal Risk List"
                frustration="You know which customers are up for renewal in 90 days. But you don't know which ones are actually at risk of churning."
                reality="Your CSMs treat everyone the same way. They miss the warning signs. By the time a customer says 'we're leaving,' it's too late to save them."
                withGrunt="Grunt checks in with customers before renewal - having real conversations about how things are going, what's frustrating them, what they wish was different. It surfaces risks before they become cancellations."
                result="You save accounts that would have churned. You upsell accounts that are actually happy. You know who needs attention before it's a crisis."
              />
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white">
              <h2 className="font-bold tracking-tight text-3xl mb-6">We built this because we needed it</h2>
              <p className="text-blue-100 max-w-3xl mb-6 leading-relaxed">
                We had the same problem. Lists of leads going stale. SDRs burning out. Deals lost to competitors who just happened to call at the right moment. We knew buyers were hiding in our pipeline - we just couldn't find them fast enough.
              </p>
              <p className="text-blue-100 max-w-3xl mb-6 leading-relaxed">
                So we built something to have those conversations for us. Not to replace our sales team - but to find the people worth talking to. To stop wasting time on leads that were never going to convert, and focus on the ones who were ready.
              </p>
              <p className="text-white font-medium max-w-3xl">
                That's what Grunt does. And we think it can help you too.
              </p>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">Which scenario sounds like you?</h2>
            <p className="text-gray-600 mb-8">Let's talk about how Grunt can help with your specific situation.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/sales">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/sales/how-it-works">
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
