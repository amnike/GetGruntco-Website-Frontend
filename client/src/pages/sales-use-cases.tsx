import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Building2, Briefcase, Landmark, Heart, ArrowRight, CheckCircle, Clock, TrendingUp, AlertTriangle, Zap, Target } from "lucide-react";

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

function StoryBlock() {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white mb-16">
      <div className="max-w-3xl">
        <p className="text-gray-400 text-sm mb-4">A story you might recognize...</p>
        <blockquote className="font-serif text-2xl md:text-3xl leading-relaxed mb-6">
          "We had 2,000 leads from a trade show. Our 3 SDRs spent 4 months calling through them. We closed 6 deals. Six. Out of 2,000. We knew there had to be more buyers in there, but we couldn't find them fast enough."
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
              Every sales team has the same problem: a mountain of leads, no idea which ones are ready, and not enough hours in the day to call them all.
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
                reality="Your SDRs cherry-pick the 'best looking' leads and ignore the rest. But the real buyers are often the ones who didn't seem exciting at first glance. You'll never know what you missed."
                withGrunt="Grunt reaches out to all 500 contacts within a week. It has natural conversations, uncovers who's actively looking, and surfaces the 15-20 hot leads hiding in that stack."
                result="You stop losing deals to competitors who followed up faster. The leads you paid thousands to acquire actually turn into pipeline."
              />
              
              <UseCaseCard 
                icon={Briefcase}
                iconColor="bg-purple-100 text-purple-600"
                title="The Dead CRM Full of 'Maybes'"
                frustration="Your CRM has 10,000 contacts. Most are marked 'nurture' or 'not now.' But you have no idea which ones have changed their minds."
                reality="Those contacts are rotting. Some of them are ready to buy RIGHT NOW but you don't know it. And you can't have your team call through 10,000 old leads when they have fresh ones to work."
                withGrunt="Grunt re-engages your entire database. It finds out who's still at the same company, who's facing new challenges, and who's finally ready to have a real conversation."
                result="Your dormant database becomes your best source of qualified leads. These people already know you - they're easier to close than cold outreach."
              />
              
              <UseCaseCard 
                icon={Landmark}
                iconColor="bg-green-100 text-green-600"
                title="The Competitor's Customer List"
                frustration="You know exactly which companies use your competitor. But you can't just cold call and ask 'hey, are you unhappy with them?'"
                reality="Your SDRs make generic pitches that get ignored. The prospects who ARE frustrated don't respond because your message sounds like everyone else's."
                withGrunt="Grunt has genuine conversations about their current situation. It asks about challenges, frustrations, and future plans. It finds the 5% who are genuinely looking to switch."
                result="You get intel you couldn't get any other way. And the prospects you approach already told you exactly what they're frustrated about."
              />
              
              <UseCaseCard 
                icon={Target}
                iconColor="bg-orange-100 text-orange-600"
                title="The LinkedIn Scrape That Goes Nowhere"
                frustration="You scraped 2,000 perfect-fit prospects from LinkedIn. On paper, they're your ideal customer. But most won't respond to anything."
                reality="You send the same sequences everyone else sends. 'Hope you're doing well!' and 'Just checking in!' get deleted. You have no idea which of these 2,000 people actually has a problem you can solve."
                withGrunt="Grunt cuts through the noise with real conversation. It finds out who has pain, who's evaluating options, and who's happy where they are. No more guessing."
                result="Instead of blasting 2,000 people and hoping, you call 40 people who already told Grunt they're interested in hearing from you."
              />
              
              <UseCaseCard 
                icon={Heart}
                iconColor="bg-pink-100 text-pink-600"
                title="The Renewal Risk List"
                frustration="You know which customers are up for renewal in 90 days. But you don't know which ones are actually at risk of churning."
                reality="Your CSMs reach out to everyone the same way. They miss the warning signs. By the time a customer says 'we're leaving,' it's too late to save them."
                withGrunt="Grunt checks in with customers before renewal. It uncovers frustrations, feature requests, and competitive evaluations you didn't know about."
                result="You save accounts that would have churned. You upsell accounts that are actually happy. You know who needs attention before it's a crisis."
              />
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-200">
              <h2 className="font-serif text-3xl text-gray-900 mb-6 text-center">The pattern is always the same</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-red-600">1</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">You have leads</h3>
                  <p className="text-gray-600 text-sm">Hundreds or thousands of contacts. Some are ready to buy. Most aren't.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-yellow-600">2</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">You can't find the buyers</h3>
                  <p className="text-gray-600 text-sm">There's no way to know who's ready without talking to everyone. And you can't talk to everyone.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-green-600">3</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Grunt finds them for you</h3>
                  <p className="text-gray-600 text-sm">It has the conversations your team doesn't have time for. It surfaces the buyers who are actually ready.</p>
                </div>
              </div>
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
