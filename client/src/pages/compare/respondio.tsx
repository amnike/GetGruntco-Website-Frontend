import { useEffect } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  Inbox, 
  DollarSign, 
  Clock, 
  Users, 
  ArrowRight, 
  Check, 
  X,
  Bot,
  ShoppingCart,
  Target,
  Headphones,
  MessagesSquare
} from "lucide-react";

export default function CompareRespondio() {
  useEffect(() => {
    document.title = "Grunt AI vs Respond.io - Agentic Sales vs Inbox Management";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Inbox className="w-4 h-4" />
              Platform Comparison
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              Grunt AI vs Respond.io
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Respond.io helps your team manage conversations. Grunt AI has the conversations for you.
              <br />
              <span className="text-gray-900 font-medium">One is an inbox. The other is an AI sales rep.</span>
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <Inbox className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">Respond.io</h2>
                  <p className="text-gray-500 text-sm">Omnichannel Inbox</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                Respond.io is a shared inbox that brings all your messaging channels together. Your team can manage WhatsApp, Instagram, Messenger, and more from one dashboard.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">What it's designed for:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Headphones className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Customer support teams
                </li>
                <li className="flex items-start gap-2">
                  <Headphones className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Managing inbound conversations
                </li>
                <li className="flex items-start gap-2">
                  <Headphones className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Team collaboration on messages
                </li>
                <li className="flex items-start gap-2">
                  <Headphones className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  Basic automation workflows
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
                Grunt AI doesn't wait for conversations—it starts them. An AI agent that proactively reaches out, qualifies leads, and closes deals without human intervention.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">What it's designed for:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Proactive sales outreach
                </li>
                <li className="flex items-start gap-2">
                  <Bot className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Autonomous lead qualification
                </li>
                <li className="flex items-start gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  Real conversations (not canned responses)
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
              <div className="text-center p-6 bg-teal-50 rounded-xl">
                <MessagesSquare className="w-12 h-12 text-teal-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Respond.io organizes conversations</h3>
                <p className="text-gray-600">
                  It's a great tool for teams who are already busy with messages. But someone still has to do the talking.
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  Your team is still the bottleneck.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI has the conversations</h3>
                <p className="text-gray-600">
                  AI that talks like your best sales rep—proactive, persuasive, and never takes a day off.
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  Scale without hiring.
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
                <div className="p-4 font-medium text-gray-900 text-center border-l border-gray-100">Respond.io</div>
                <div className="p-4 font-medium text-blue-600 text-center border-l border-gray-100 bg-blue-50">Grunt AI</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Starting price</div>
                <div className="p-4 text-center border-l border-gray-100">$79/mo (Starter)</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50 font-medium text-green-600">Free</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Pricing model</div>
                <div className="p-4 text-center border-l border-gray-100">Per Monthly Active Contact</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">Unlimited conversations</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Growth plan</div>
                <div className="p-4 text-center border-l border-gray-100">$159/mo (1,000 MACs)</div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">No contact limits</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">WhatsApp fees</div>
                <div className="p-4 text-center border-l border-gray-100">
                  <span className="text-orange-600">Extra (Meta charges)</span>
                </div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50">
                  <span className="text-orange-600">Extra (Meta charges)</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">Staff required</div>
                <div className="p-4 text-center border-l border-gray-100 text-sm">
                  <span className="text-red-600">Yes - humans reply</span>
                </div>
                <div className="p-4 text-center border-l border-gray-100 bg-blue-50 text-sm">
                  <span className="text-green-600">No - AI handles it</span>
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              Respond.io is a tool cost. Grunt AI is a revenue driver. When AI closes deals, it pays for itself.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *Pricing may vary. Check each platform's website for current rates.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              Key limitations of Respond.io for sales
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Still requires humans</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Respond.io makes your team more efficient—but someone still has to type every message. 
                  Your capacity is still limited by headcount.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Reactive, not proactive</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  It's built for support—waiting for customers to reach out. 
                  Sales requires going to where the customers are.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Basic automation only</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Their workflows can send canned messages and route chats—but they can't have nuanced, 
                  context-aware sales conversations.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">Per-contact pricing adds up</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Monthly Active Contacts means costs scale with your success. 
                  More conversations = higher bills.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              When to use each
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-teal-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Inbox className="w-5 h-5 text-teal-600" />
                  Use Respond.io when you need to:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    Give your support team one inbox
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    Route conversations to the right agent
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    Track team performance on messaging
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    Handle high-volume support inquiries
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
                    Proactively reach out to leads
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Qualify and convert without staff
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Scale revenue, not headcount
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    Turn your contact list into sales
                  </li>
                </ul>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mt-8">
              <span className="font-medium">The real question:</span> Do you need help managing conversations 
              you already have? Or do you need an AI that creates new sales conversations?
            </p>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              Ready for conversations that drive revenue?
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              See how Grunt AI proactively engages your customers and closes deals—without adding to your team.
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
