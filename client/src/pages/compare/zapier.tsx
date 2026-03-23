import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  Zap, 
  DollarSign, 
  Clock, 
  Users, 
  ArrowRight, 
  Check, 
  X,
  Bot,
  Workflow,
  ShoppingCart,
  Target
} from "lucide-react";

export default function CompareZapier() {
  useEffect(() => {
    document.title = "Grunt AI vs Zapier - Agentic Conversations vs Automation";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              Platform Comparison
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              Grunt AI vs Zapier
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Both platforms help you automate—but in completely different ways.
              <br />
              <span className="text-gray-900 font-medium">One connects apps. The other talks to your customers.</span>
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">Zapier</h2>
                  <p className="text-gray-500 text-sm">Automation Platform</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                Zapier connects your apps together. When something happens in one app, it triggers an action in another. It's a digital assembly line for your data.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">What it's designed for:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Workflow className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Moving data between apps automatically
                </li>
                <li className="flex items-start gap-2">
                  <Workflow className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Creating linear "if this, then that" workflows
                </li>
                <li className="flex items-start gap-2">
                  <Workflow className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Syncing records across your tech stack
                </li>
                <li className="flex items-start gap-2">
                  <Workflow className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Internal process automation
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
                Grunt AI has real conversations with your customers. It doesn't just send messages—it understands, responds, qualifies, and closes deals on WhatsApp and SMS.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">What it's designed for:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Having actual conversations with customers
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Finding ready-to-buy customers proactively
                </li>
                <li className="flex items-start gap-2">
                  <Users className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Qualifying leads through natural dialogue
                </li>
                <li className="flex items-start gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Closing deals—sending payment links, collecting info
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              The fundamental difference
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center p-6 bg-orange-50 rounded-xl">
                <Zap className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Zapier moves data</h3>
                <p className="text-gray-600">
                  "When a form is submitted, add the contact to my CRM and send a welcome email."
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  It's automation. Powerful, but passive.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI has conversations</h3>
                <p className="text-gray-600">
                  "Hi Sarah! I noticed you checked out our summer collection. The dress you liked is back in stock—want me to hold one for you?"
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  It's agentic. Proactive and engaging.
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
                <div className="p-4 font-medium text-gray-900 text-center border-l border-gray-100">Zapier</div>
                <div className="p-4 font-medium text-blue-600 text-center border-l border-gray-100 bg-blue-50">Grunt AI</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Starting price</div>
                <div className="p-4 text-center border-l border-gray-100">$29.99/mo</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50 font-medium text-green-600">Free</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Pricing model</div>
                <div className="p-4 text-center border-l border-gray-100">Per task (750 tasks = $30)</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">Unlimited conversations</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Overage costs</div>
                <div className="p-4 text-center border-l border-gray-100">
                  <span className="text-red-600">Yes - auto-billed</span>
                </div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">
                  <span className="text-green-600">No surprises</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">Hidden costs</div>
                <div className="p-4 text-center border-l border-gray-100 text-sm text-gray-500">
                  15-min polling on free, premium apps extra
                </div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50 text-sm">
                  WhatsApp Business API fees (standard rates)
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              Zapier is great for internal workflows—but it can't sell for you. Grunt AI is free and built for conversations.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *Pricing may vary. Check each platform's website for current rates.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              Key limitations of Zapier for sales & marketing
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">No real conversations</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Zapier can send a message, but it can't have a back-and-forth conversation. 
                  When a customer replies, you're on your own.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Linear workflows only</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Zapier works in straight lines: trigger → action → done. 
                  Real sales conversations branch, loop back, and adapt.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">No understanding of context</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Zapier doesn't understand what customers say. It can only react to triggers,
                  not interpret meaning or sentiment.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Can't close deals</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Zapier might send a payment link, but it can't negotiate, handle objections,
                  or guide someone through checkout conversationally.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              When to use each
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-orange-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-600" />
                  Use Zapier when you need to:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    Sync leads from forms to your CRM
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    Send Slack notifications when deals close
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    Update spreadsheets automatically
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    Connect your internal tools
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
                    Find customers ready to buy right now
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Have real conversations on WhatsApp/SMS
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Qualify leads without hiring more people
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Close deals while you sleep
                  </li>
                </ul>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mt-8">
              <span className="font-medium">The best part?</span> They work great together. 
              Use Zapier for your backend workflows, and Grunt AI for customer-facing conversations.
            </p>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              Ready to start real conversations?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              See how Grunt AI can find ready-to-buy customers and close deals for you—automatically.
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
