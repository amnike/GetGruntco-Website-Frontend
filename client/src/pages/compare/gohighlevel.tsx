import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  Rocket, 
  DollarSign, 
  Clock, 
  Users, 
  ArrowRight, 
  Check, 
  X,
  Bot,
  ShoppingCart,
  Target,
  Building2,
  Layers
} from "lucide-react";

export default function CompareGoHighLevel() {
  useEffect(() => {
    document.title = "Grunt AI vs GoHighLevel - Agentic Conversations vs Marketing Platform";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Rocket className="w-4 h-4" />
              Platform Comparison
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              Grunt AI vs GoHighLevel
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              GoHighLevel gives you all the tools. Grunt AI does the work.
              <br />
              <span className="text-gray-900 font-medium">One is a platform. The other is a performer.</span>
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <Layers className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">GoHighLevel</h2>
                  <p className="text-gray-500 text-sm">All-in-One Marketing Platform</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                GHL is a Swiss Army knife for agencies—CRM, funnels, email, SMS, calendars, websites, and more. 
                It's built for agencies to resell as white-label SaaS.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">What it's designed for:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Building2 className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Marketing agencies reselling to clients
                </li>
                <li className="flex items-start gap-2">
                  <Building2 className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Replacing multiple SaaS subscriptions
                </li>
                <li className="flex items-start gap-2">
                  <Building2 className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Building marketing funnels
                </li>
                <li className="flex items-start gap-2">
                  <Building2 className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Email/SMS campaign management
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
                Grunt AI is an AI agent that actually sells. It doesn't give you tools to build campaigns—it has conversations that convert leads into customers.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">What it's designed for:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Natural sales conversations
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Proactive customer outreach
                </li>
                <li className="flex items-start gap-2">
                  <Users className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Lead qualification at scale
                </li>
                <li className="flex items-start gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Revenue on autopilot
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              The fundamental difference
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center p-6 bg-indigo-50 rounded-xl">
                <Layers className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">GHL is a toolbox</h3>
                <p className="text-gray-600">
                  It gives you everything you need to build campaigns, funnels, and automations. 
                  You (or your team) still do the work.
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  More features = more complexity.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI is a worker</h3>
                <p className="text-gray-600">
                  It doesn't give you tools—it uses intelligence to have conversations that convert. 
                  You set the goals, AI does the rest.
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  Simpler. Focused. Revenue-driven.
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
                <div className="p-4 font-medium text-gray-900 text-center border-l border-gray-100">GoHighLevel</div>
                <div className="p-4 font-medium text-blue-600 text-center border-l border-gray-100 bg-blue-50">Grunt AI</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Starting price</div>
                <div className="p-4 text-center border-l border-gray-100">$97/mo (Starter)</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50 font-medium text-green-600">Free</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Popular plan</div>
                <div className="p-4 text-center border-l border-gray-100">$297/mo (Unlimited)</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">Scales with needs</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">SMS/Call costs</div>
                <div className="p-4 text-center border-l border-gray-100">
                  <span className="text-orange-600">Extra: $0.0079/SMS, $0.014/min call</span>
                </div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">
                  <span className="text-orange-600">WhatsApp API fees apply</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">AI features</div>
                <div className="p-4 text-center border-l border-gray-100">$97/mo extra for AI</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">
                  <span className="text-green-600">AI is the product</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">Learning curve</div>
                <div className="p-4 text-center border-l border-gray-100 text-sm text-red-600">
                  Steep (weeks to master)
                </div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50 text-sm text-green-600">
                  Minimal (hours to launch)
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              GHL's low entry price is deceptive. Add SMS, AI, phone, and your time—it adds up fast.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *Pricing may vary. Check each platform's website for current rates.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              Key limitations of GoHighLevel for conversational sales
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Overwhelming complexity</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  GHL tries to do everything. CRM, funnels, websites, email, SMS, calendars... 
                  Most users only use 20% of features—but pay for 100%.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">AI is an add-on, not core</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Their "Employee AI" is bolted on for $97/mo extra. It's not deeply integrated—
                  it's an afterthought to their main product.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Built for agencies, not businesses</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  GHL's real business model is white-labeling. If you're not reselling to clients, 
                  you're paying for features you'll never use.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Requires significant setup time</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Building effective workflows in GHL takes weeks of learning and configuration. 
                  Time that could be spent talking to customers.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              When to use each
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-indigo-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-indigo-600" />
                  Use GoHighLevel when you:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    Run a marketing agency
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    Want to white-label and resell
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    Need an all-in-one solution
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    Have time to learn the platform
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
                    Just want more sales conversations
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Already have a CRM you like
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Need results quickly
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Want AI that actually sells
                  </li>
                </ul>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mt-8">
              <span className="font-medium">The honest truth:</span> GHL is a full marketing suite. 
              If you just want AI that talks to customers, Grunt AI is laser-focused on that.
            </p>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              Skip the setup. Start the conversations.
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              See how Grunt AI can have revenue-generating conversations for you—without learning another platform.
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
