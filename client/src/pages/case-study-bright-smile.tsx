import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Phone, MessageSquare, TrendingUp, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CaseStudyBrightSmile() {
  useEffect(() => {
    document.title = "Case Study: Bright Smile Dental Group | Grunt";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/case-studies">
            <Button variant="ghost" className="text-gray-500 hover:text-gray-900 -ml-4" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Case Studies
            </Button>
          </Link>
        </div>
      </header>

      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Case Study</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6">
            Bright Smile Dental Group
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a 4-location dental practice recovered $127,000 in incomplete treatment revenue using automated patient follow-ups.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🦷</div>
              <p className="text-blue-600 font-medium">Bright Smile Dental Group</p>
              <p className="text-blue-400 text-sm">Tampa, FL • Est. 2011</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Bright Smile Dental Group operates four locations across the Tampa Bay area, serving over 8,000 active patients. 
              Dr. Maria Gonzalez, the practice owner, noticed a troubling pattern in their 2023 financials: $340,000 in 
              recommended treatments that patients had agreed to but never scheduled.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Crown preps that were never seated. Root canals that patients kept postponing. Periodontal treatments 
              that fell through the cracks. Their front desk team was already stretched thin handling check-ins, 
              insurance verification, and same-day scheduling requests.
            </p>
            <p className="text-gray-600 leading-relaxed">
              "We had a spreadsheet of 400+ patients who needed follow-up," Dr. Gonzalez explained. "Nobody had time 
              to call them all. And when we did call, half didn't pick up."
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            In February 2024, Bright Smile implemented Grunt's AI assistant to handle outbound patient reactivation. 
            The system was configured to reach patients through their preferred channel—text or voice—with personalized 
            messages about their pending treatments.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900">Treatment-Specific Messaging</h3>
              </div>
              <p className="text-sm text-gray-500">
                Each outreach referenced the specific procedure, why it was recommended, and the risks of delaying.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-medium text-gray-900">Multi-Channel Follow-Up</h3>
              </div>
              <p className="text-sm text-gray-500">
                Started with text, escalated to voice calls for high-value treatments like crowns and implants.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-medium text-gray-900">Intelligent Timing</h3>
              </div>
              <p className="text-sm text-gray-500">
                Outreach scheduled based on patient response patterns—avoiding Mondays and reaching patients when they typically engage.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <DollarSign className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="font-medium text-gray-900">Payment Plan Options</h3>
              </div>
              <p className="text-sm text-gray-500">
                For treatments over $1,500, the AI offered financing options and addressed common cost objections.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Results</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Within the first 90 days, the practice saw measurable improvements across key metrics. Dr. Gonzalez 
            describes the ROI as "the easiest decision we made all year."
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">$127K</p>
              <p className="text-sm text-gray-500">recovered treatment revenue</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">47%</p>
              <p className="text-sm text-gray-500">reduction in no-shows</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">312</p>
              <p className="text-sm text-gray-500">patients reactivated</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 italic mb-4">
              "Our front desk used to dread making follow-up calls. Now the AI handles the outreach, and they 
              just confirm appointments for patients who are ready to come in. The team morale improved almost 
              as much as the revenue."
            </p>
            <p className="text-sm text-gray-500">
              — Dr. Maria Gonzalez, Owner, Bright Smile Dental Group
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Ready to recover lost treatment revenue?
          </h2>
          <p className="text-gray-500 mb-8">
            See how Grunt can help your practice reactivate patients automatically.
          </p>
          <Link href="/health-care">
            <Button size="lg" data-testid="button-get-started">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/case-studies">
            <span className="text-sm text-gray-400 hover:text-gray-600">
              View All Case Studies
            </span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
