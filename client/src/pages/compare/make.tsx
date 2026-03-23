import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  Puzzle, 
  DollarSign, 
  Clock, 
  Users, 
  ArrowRight, 
  Check, 
  X,
  Bot,
  Workflow,
  ShoppingCart,
  Target,
  Layers
} from "lucide-react";

export default function CompareMake() {
  useEffect(() => {
    document.title = "Grunt AI vs Make.com - Agentic Conversations vs Automation Workflows";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Puzzle className="w-4 h-4" />
              Platform Comparison
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              Grunt AI vs Make.com
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Make.com builds beautiful automations. Grunt AI builds customer relationships.
              <br />
              <span className="text-gray-900 font-medium">Same goal—different approach entirely.</span>
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Puzzle className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">Make.com</h2>
                  <p className="text-gray-500 text-sm">Visual Automation Builder</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                Make (formerly Integromat) is a powerful visual automation platform. You drag and drop modules to create complex workflows that move data between apps.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">What it's designed for:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Building complex, multi-branch automations
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Data transformation and API integrations
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Backend process automation
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Technical teams who love flowcharts
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">Grunt AI</h2>
                  <p className="text-blue-600 text-sm font-medium">Agentic Conversation Platform</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                Grunt AI is an AI agent that talks to your customers like a real sales rep. It understands context, handles objections, and drives revenue—no flowcharts required.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">What it's designed for:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Natural customer conversations
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Proactive outreach at scale
                </li>
                <li className="flex items-start gap-2">
                  <Users className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Lead qualification through dialogue
                </li>
                <li className="flex items-start gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Revenue generation on autopilot
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              The fundamental difference
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center p-6 bg-purple-50 rounded-xl">
                <Workflow className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Make requires building</h3>
                <p className="text-gray-600">
                  You design scenarios, map data fields, handle errors, test branches. It's powerful—but it's work.
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  You need technical skills to get value.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI just works</h3>
                <p className="text-gray-600">
                  Tell it what you sell, who your customers are, and what success looks like. The AI figures out the rest.
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  No building. No flowcharts. Just results.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              Pricing comparison
            </h2>
            
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-100">
                <div className="p-4 font-medium text-gray-900"></div>
                <div className="p-4 font-medium text-gray-900 text-center border-l border-gray-100">Make.com</div>
                <div className="p-4 font-medium text-blue-600 text-center border-l border-gray-100 bg-blue-50">Grunt AI</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Starting price</div>
                <div className="p-4 text-center border-l border-gray-100">$9/mo (Core)</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50 font-medium text-green-600">Free</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Pricing model</div>
                <div className="p-4 text-center border-l border-gray-100">Credit-based (10K ops = $9)</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">Unlimited conversations</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Polling triggers</div>
                <div className="p-4 text-center border-l border-gray-100">
                  <span className="text-red-600">Burn credits even with no data</span>
                </div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">
                  <span className="text-green-600">Not applicable</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">Extra credits cost</div>
                <div className="p-4 text-center border-l border-gray-100 text-sm text-gray-500">
                  25% premium on overage
                </div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50 text-sm">
                  Fixed monthly price
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              Make.com is great for backend automation. But it can't have conversations that generate revenue. Grunt AI is free.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *Pricing may vary. Check each platform's website for current rates.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              Key limitations of Make.com for sales & marketing
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Requires technical setup</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Building effective scenarios requires understanding data structures, APIs, and automation logic. Most business owners don't have time for this.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">No natural language understanding</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Make.com processes data—it doesn't understand what customers are saying. It can't interpret intent, handle nuance, or respond naturally.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Credits burn fast</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Every operation costs credits. AI actions cost 50+ credits each. High-volume messaging can drain your credits before the month ends.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Not designed for conversations</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Make.com excels at data pipelines, not dialogue. Building a conversational experience requires workarounds that break easily.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              When to use each
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Puzzle className="w-5 h-5 text-purple-600" />
                  Use Make.com when you need to:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    Build complex data transformations
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    Connect APIs that don't have native integrations
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    Create branching workflows with conditions
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    Process data in batches
                  </li>
                </ul>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  Use Grunt AI when you need to:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Talk to customers at scale
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Re-engage dormant leads
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Qualify inbound inquiries 24/7
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Generate revenue without more headcount
                  </li>
                </ul>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mt-8">
              <span className="font-medium">Pro tip:</span> Many teams use Make.com for backend processes 
              and Grunt AI for customer conversations. Best of both worlds.
            </p>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              Ready to start real conversations?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              See how Grunt AI can find ready-to-buy customers and close deals for you—without building a single automation.
            </p>
            <Link href="/">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-medium px-8">
                See it in action
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </section>

        </div>
      </main>

      <FooterGeneral />
    </div>
  );
}
