import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { MessageSquare, Users, Search, Target, CheckCircle, ArrowRight, Zap, Clock, TrendingUp } from "lucide-react";

export default function SalesHowItWorks() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              For Sales Teams
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6">
              How Grunt Works for Sales
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A step-by-step breakdown of how the AI SDR finds buyers who are actually ready to buy right now.
            </p>
          </div>

          <div className="space-y-16">
            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-blue-600">1</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-gray-900 mb-4">Upload Your Contact List</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Start by uploading your list of prospects - whether it's 50 leads or 5,000. These can be leads from LinkedIn, trade shows, purchased lists, or your existing CRM contacts that have gone cold.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Unlike traditional cold outreach, Grunt doesn't blast everyone with the same generic message. It treats each contact as an individual conversation to understand.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-blue-600">2</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-gray-900 mb-4">Tell Grunt What to Find Out</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    You give Grunt natural language instructions about what you want to learn. For example:
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4 mb-4 border-l-4 border-blue-500">
                    <p className="text-gray-700 italic">
                      "We sell payment processing software. Find out who's unhappy with their current processor and looking to switch. Focus on high fees and integration problems."
                    </p>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Grunt understands context. It knows how to have natural conversations that uncover buying intent without sounding like a pushy salesperson.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-blue-600">3</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-gray-900 mb-4">Grunt Has Conversations at Scale</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Here's where the magic happens. Grunt reaches out to every contact via WhatsApp, SMS, or email and has real, back-and-forth conversations. Not templates. Not mail merges. Actual dialogue.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-700 font-medium">Responds 24/7</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <MessageSquare className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-700 font-medium">Natural dialogue</p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 text-center">
                      <Zap className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-700 font-medium">1000s at once</p>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Each conversation adapts based on what the prospect says. If they mention a specific pain point, Grunt digs deeper. If they're not interested, it knows when to back off gracefully.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-blue-600">4</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-gray-900 mb-4">High-Intent Leads Surface Automatically</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    As conversations happen, Grunt identifies which contacts show real buying intent and flags them for you. You'll see exactly who's:
                  </p>
                  <ul className="space-y-3 mb-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Actively looking to switch providers</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Frustrated with their current solution</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Planning software changes in the near future</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Ready to hear about your solution</span>
                    </li>
                  </ul>
                  <p className="text-gray-600 leading-relaxed">
                    No more guessing. No more wasting time on leads that will never convert. You focus only on the prospects who are ready.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-blue-600">5</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-gray-900 mb-4">You Close the Warm Leads</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Now you step in. But instead of cold calling strangers, you're reaching out to people who have already expressed interest, shared their pain points, and are open to a conversation.
                  </p>
                  <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                      <span className="font-medium text-gray-900">The result?</span>
                    </div>
                    <p className="text-gray-700">
                      Sales teams using Grunt report 3-5x higher conversion rates because they're only talking to qualified, interested prospects - not playing the numbers game.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">Ready to see Grunt in action?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/sales">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8">
                  See Full Overview
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/sales/use-cases">
                <Button size="lg" variant="outline" className="rounded-xl px-8">
                  View Use Cases
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <FooterGeneral />
    </div>
  );
}
