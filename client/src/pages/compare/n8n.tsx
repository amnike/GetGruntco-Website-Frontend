import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  Code, 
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
  Server,
  Terminal
} from "lucide-react";

export default function CompareN8N() {
  useEffect(() => {
    document.title = "Grunt AI vs N8N - Agentic Conversations vs Open Source Automation";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Code className="w-4 h-4" />
              Platform Comparison
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              Grunt AI vs N8N
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              N8N is for developers who want to build. Grunt AI is for businesses that want to sell.
              <br />
              <span className="text-gray-900 font-medium">One is a toolkit. The other is a teammate.</span>
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Terminal className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">N8N</h2>
                  <p className="text-gray-500 text-sm">Open-Source Automation</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                N8N is an open-source workflow automation tool loved by developers. Self-host it for free, or use their cloud. Build anything you can imagine—if you have the skills.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">What it's designed for:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Server className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Technical teams who want full control
                </li>
                <li className="flex items-start gap-2">
                  <Server className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Custom workflow development
                </li>
                <li className="flex items-start gap-2">
                  <Server className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  High-volume automation at scale
                </li>
                <li className="flex items-start gap-2">
                  <Server className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Self-hosting to control costs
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
                Grunt AI is ready to talk to your customers today. No development required. Just tell it about your business and watch it start conversations that close deals.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">What it's designed for:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Immediate customer conversations
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Finding buyers in your contact list
                </li>
                <li className="flex items-start gap-2">
                  <Users className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Sales & marketing teams (no devs needed)
                </li>
                <li className="flex items-start gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Revenue generation from day one
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              The fundamental difference
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center p-6 bg-green-50 rounded-xl">
                <Code className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">N8N is a platform</h3>
                <p className="text-gray-600">
                  It's a powerful foundation. You bring the vision, the code, the infrastructure, and the maintenance.
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  Great for devs. Not for sales teams.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI is a solution</h3>
                <p className="text-gray-600">
                  It's already built, trained, and ready. You bring your contact list and your goals. We bring the conversations.
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  Launch in hours, not weeks.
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
                <div className="p-4 font-medium text-gray-900 text-center border-l border-gray-100">N8N</div>
                <div className="p-4 font-medium text-blue-600 text-center border-l border-gray-100 bg-blue-50">Grunt AI</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Self-hosted</div>
                <div className="p-4 text-center border-l border-gray-100">Free (+ infra costs)</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">Fully managed</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Cloud pricing</div>
                <div className="p-4 text-center border-l border-gray-100">From $24/mo (2.5K executions)</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50 font-medium text-green-600">Free</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">True self-hosted cost</div>
                <div className="p-4 text-center border-l border-gray-100">
                  <span className="text-orange-600">$200-500/mo (infrastructure + maintenance)</span>
                </div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">
                  <span className="text-green-600">All included</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">Technical requirements</div>
                <div className="p-4 text-center border-l border-gray-100 text-sm text-gray-500">
                  DevOps, Docker, PostgreSQL, Redis
                </div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50 text-sm">
                  None
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              N8N's "free" self-hosting quickly adds up. Grunt AI is free to start and actually generates revenue.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *Pricing may vary. Check each platform's website for current rates.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              Key limitations of N8N for sales & marketing
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Requires developers</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  N8N is built for technical users. Setting up messaging flows, handling errors, and maintaining infrastructure needs real dev time.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">No conversational AI built-in</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  You can connect N8N to GPT, but building a coherent conversational experience with memory, context, and sales logic? That's on you.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Infrastructure overhead</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Self-hosting means servers, databases, backups, security patches, and scaling. When things break at 2am, you're on call.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Time to value is months</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Building a sales automation system in N8N is a project—not a product. Budget weeks of development before seeing results.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              When to use each
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-green-600" />
                  Use N8N when you:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    Have developers on staff
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    Want to build custom internal tools
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    Need full control over your stack
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    Have high-volume backend automation needs
                  </li>
                </ul>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  Use Grunt AI when you:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Need results now, not next quarter
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Want an AI that sells, not just automates
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Don't have (or want) a dev team
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Care about revenue, not infrastructure
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              Skip the building. Start the selling.
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              See how Grunt AI can have revenue-generating conversations for you—no developers required.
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
