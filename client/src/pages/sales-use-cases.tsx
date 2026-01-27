import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Building2, Briefcase, Landmark, Heart, ArrowRight, CheckCircle, TrendingUp, AlertTriangle, Zap, Target, Database, Filter, Sparkles, Calendar } from "lucide-react";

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

function MiniPipelineDemo() {
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => (prev + 1) % 5);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const leads = [
    { name: "2,847 raw leads", status: "pending" },
    { name: "Processing...", status: "active" },
    { name: "143 high-intent", status: "filtered" },
    { name: "89 ready now", status: "ready" },
    { name: "→ Your calendar", status: "booked" },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Database className="w-4 h-4 text-blue-600" />
        <span className="text-xs font-medium text-gray-600">Live Pipeline</span>
      </div>
      <div className="space-y-2">
        {leads.slice(0, step + 1).map((lead, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={`text-xs px-3 py-2 rounded-lg flex items-center justify-between ${
              i === step ? 'bg-blue-50 text-blue-700 border border-blue-200' : 
              i < step ? 'bg-gray-50 text-gray-600' : ''
            }`}
          >
            <span>{lead.name}</span>
            {i < step && <CheckCircle className="w-3 h-3 text-green-500" />}
            {i === step && <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>}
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
          <blockquote className="font-serif text-2xl md:text-3xl leading-relaxed mb-6">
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
          <MiniPipelineDemo />
        </div>
      </div>
    </div>
  );
}

export default function SalesUseCases() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              For Sales Teams
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              You're not alone in this struggle
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Every sales team has the same problem: a mountain of leads, no idea which ones are ready, and no way to process them all fast enough.
            </p>
          </section>

          <StoryBlock />

          <section className="mb-16">
            <h2 className="font-serif text-2xl text-gray-900 mb-2 text-center">Sound familiar?</h2>
            <p className="text-gray-600 text-center mb-8">Click each scenario to see how it plays out</p>
            
            <div className="space-y-4">
              <UseCaseCard 
                icon={Building2}
                iconColor="bg-blue-100 text-blue-600"
                title="The Trade Show Lead Graveyard"
                frustration="You came back from a conference with 500 business cards. Three months later, they're still sitting in a drawer because nobody has time to follow up."
                reality="Your team cherry-picks the 'best looking' leads and ignores the rest. But the real buyers are often the ones who didn't seem exciting at first glance. You'll never know what you missed."
                withGrunt="Grunt processes all 500 contacts and enriches them with intent data, pain points, and timeline. Within days, you know exactly which 15-20 are actively looking."
                result="You stop losing deals to competitors who followed up faster. The leads you paid thousands to acquire actually turn into pipeline."
              />
              
              <UseCaseCard 
                icon={Briefcase}
                iconColor="bg-purple-100 text-purple-600"
                title="The Dead CRM Full of 'Maybes'"
                frustration="Your CRM has 10,000 contacts. Most are marked 'nurture' or 'not now.' But you have no idea which ones have changed their minds."
                reality="Those contacts are going stale. Some of them are ready to buy RIGHT NOW but you don't know it. And you can't have your team manually work through 10,000 old leads when they have fresh ones."
                withGrunt="Grunt re-processes your entire database. It enriches each contact with current signals - company changes, new challenges, buying indicators - and surfaces who's finally ready."
                result="Your dormant database becomes your best source of qualified leads. These people already know you - they're easier to close than cold outreach."
              />
              
              <UseCaseCard 
                icon={Landmark}
                iconColor="bg-green-100 text-green-600"
                title="The Competitor's Customer List"
                frustration="You know exactly which companies use your competitor. But you have no way to identify which ones are unhappy or looking to switch."
                reality="Your team sends generic outreach that gets ignored. The prospects who ARE frustrated don't respond because your message sounds like everyone else's."
                withGrunt="Grunt gathers intelligence on their current situation - challenges, frustrations, contract timing. It identifies the 5% who are genuinely looking to switch and tells you exactly why."
                result="You get intel you couldn't get any other way. And the prospects you approach already have pain points you can address directly."
              />
              
              <UseCaseCard 
                icon={Target}
                iconColor="bg-orange-100 text-orange-600"
                title="The LinkedIn Scrape That Goes Nowhere"
                frustration="You scraped 2,000 perfect-fit prospects from LinkedIn. On paper, they're your ideal customer. But most won't respond to anything."
                reality="You send the same sequences everyone else sends. 'Hope you're doing well!' and 'Just checking in!' get deleted. You have no idea which of these 2,000 people actually has a problem you can solve."
                withGrunt="Grunt enriches your list with real buying signals. It identifies who has pain, who's evaluating options, and who's happy where they are. No more guessing."
                result="Instead of blasting 2,000 people and hoping, you focus on the 40 who are actually in-market and ready to engage."
              />
              
              <UseCaseCard 
                icon={Heart}
                iconColor="bg-pink-100 text-pink-600"
                title="The Renewal Risk List"
                frustration="You know which customers are up for renewal in 90 days. But you don't know which ones are actually at risk of churning."
                reality="Your CSMs treat everyone the same way. They miss the warning signs. By the time a customer says 'we're leaving,' it's too late to save them."
                withGrunt="Grunt analyzes customer signals before renewal - sentiment, engagement patterns, competitive mentions. It surfaces who's at risk and why, so you can act before it's too late."
                result="You save accounts that would have churned. You upsell accounts that are actually happy. You know who needs attention before it's a crisis."
              />
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white">
              <h2 className="font-serif text-3xl mb-6">We built this because we needed it</h2>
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
            <h2 className="font-serif text-2xl text-gray-900 mb-4">Which scenario sounds like you?</h2>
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
