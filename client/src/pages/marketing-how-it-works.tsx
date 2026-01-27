import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Megaphone, MessageSquare, Search, Target, CheckCircle, ArrowRight, Lightbulb, TrendingUp, BarChart3 } from "lucide-react";

export default function MarketingHowItWorks() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Megaphone className="w-4 h-4" />
              For Marketing Teams
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6">
              How Grunt Works for Marketing
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A step-by-step breakdown of how the AI researcher talks to your customers to uncover insights you can actually use.
            </p>
          </div>

          <div className="space-y-16">
            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-purple-600">1</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-gray-900 mb-4">Pick Your Audience</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Start by selecting who you want to learn from. This could be your existing customers, churned users, newsletter subscribers, or even prospects who never converted.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    Different audiences give you different insights. Churned customers tell you what went wrong. Happy customers tell you what to double down on. Prospects who ghosted tell you why your messaging didn't land.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-purple-600">2</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-gray-900 mb-4">Tell Grunt What You Want to Learn</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    You give Grunt natural language instructions about what insights you need. For example:
                  </p>
                  <div className="bg-gray-50 rounded-lg p-4 mb-4 border-l-4 border-purple-500">
                    <p className="text-gray-700 italic">
                      "We're launching a new feature for our honey business. Find out what our customers actually use honey for, what language they use to describe good honey, and what would make them buy more."
                    </p>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Grunt understands context and knows how to ask follow-up questions that dig deeper. It's not a survey - it's a conversation.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-purple-600">3</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-gray-900 mb-4">Grunt Has Deep Conversations</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Here's where it gets powerful. Grunt reaches out to your customers via WhatsApp, SMS, or email and has real, in-depth conversations. Not 5-question surveys. Actual dialogue.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-purple-50 rounded-lg p-4 text-center">
                      <MessageSquare className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-700 font-medium">Follow-up questions</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4 text-center">
                      <Lightbulb className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-700 font-medium">Digs for specifics</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4 text-center">
                      <Target className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                      <p className="text-sm text-gray-700 font-medium">Gets real answers</p>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    When someone says "I use honey for cooking," Grunt asks what kind of cooking. When they say "I want better quality," it asks what better quality means to them. It keeps going until it gets the actionable detail.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-purple-600">4</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-gray-900 mb-4">Patterns Emerge From the Data</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    As conversations happen, Grunt synthesizes everything into clear patterns. You'll see:
                  </p>
                  <ul className="space-y-3 mb-4">
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">The exact language customers use to describe their needs</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Common pain points you didn't know existed</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">What actually drives purchase decisions</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-purple-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">Feature requests you should (or shouldn't) prioritize</span>
                    </li>
                  </ul>
                  <p className="text-gray-600 leading-relaxed">
                    This isn't guesswork or assumptions. This is what your customers actually said, synthesized into insights you can act on.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-200">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-purple-600">5</span>
                </div>
                <div>
                  <h2 className="font-serif text-2xl text-gray-900 mb-4">You Build Better Marketing</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Now you have what every marketer wishes they had: direct access to what customers actually think, in their own words.
                  </p>
                  <div className="bg-purple-50 rounded-lg p-6 border border-purple-200">
                    <div className="flex items-center gap-3 mb-3">
                      <TrendingUp className="w-6 h-6 text-purple-600" />
                      <span className="font-medium text-gray-900">What you can do with this:</span>
                    </div>
                    <ul className="space-y-2 text-gray-700">
                      <li>• Write ad copy using the exact words customers use</li>
                      <li>• Position your product for the problems people actually have</li>
                      <li>• Stop spending on marketing that doesn't resonate</li>
                      <li>• Build products people actually want to buy</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">Ready to stop guessing what your customers want?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/marketing">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-8">
                  See Full Overview
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/marketing/use-cases">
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
