import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, Users, Calendar, Clock, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CaseStudyMetroHealth() {
  useEffect(() => {
    document.title = "Case Study: Metro Health Clinic | Grunt";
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
            Metro Health Clinic
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a primary care clinic reactivated 847 dormant patients and added $89,000 in monthly revenue without hiring new staff.
          </p>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🏥</div>
              <p className="text-purple-600 font-medium">Metro Health Clinic</p>
              <p className="text-purple-400 text-sm">Chicago, IL • Est. 2008</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Metro Health Clinic is a family medicine practice in Chicago's northwest suburbs with three physicians 
              and two nurse practitioners. Practice Manager Jennifer Walsh noticed a concerning trend: their patient 
              database showed 2,400 patients who hadn't been seen in 18+ months.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Many of these were patients who needed annual physicals, chronic disease management, or preventive 
              screenings. Some had simply forgotten. Others had switched providers. The clinic had no systematic 
              way to identify who was reachable and interested in returning.
            </p>
            <p className="text-gray-600 leading-relaxed">
              "We were leaving money on the table," Walsh said. "More importantly, these patients weren't getting 
              the care they needed. Diabetics missing their A1C checks. Patients due for colonoscopies. It was 
              a patient care problem as much as a business one."
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Starting in March 2024, Metro Health deployed Grunt's AI assistant to systematically work through their 
            inactive patient list. The approach was segmented based on patient risk and value.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-medium text-gray-900">Risk Stratification</h3>
              </div>
              <p className="text-sm text-gray-500">
                Patients with chronic conditions (diabetes, hypertension, COPD) were prioritized for immediate outreach.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-medium text-gray-900">Annual Wellness Campaigns</h3>
              </div>
              <p className="text-sm text-gray-500">
                Personalized outreach for Medicare Annual Wellness Visits and preventive care reminders.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900">Flexible Scheduling</h3>
              </div>
              <p className="text-sm text-gray-500">
                AI offered same-week appointments and early morning/evening slots to remove access barriers.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <Bell className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="font-medium text-gray-900">Confirmation & Reminders</h3>
              </div>
              <p className="text-sm text-gray-500">
                Automated appointment confirmations and day-before reminders reduced no-shows significantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Results</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Over 6 months, the clinic transformed their patient reactivation from a sporadic effort into 
            a systematic, measurable process. The results exceeded expectations.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">847</p>
              <p className="text-sm text-gray-500">patients reactivated</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">3x</p>
              <p className="text-sm text-gray-500">more reactivations vs. manual calls</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">$89K</p>
              <p className="text-sm text-gray-500">additional monthly revenue</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200 mb-6">
            <h3 className="font-medium text-gray-900 mb-3">Additional Outcomes</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• 156 Medicare Annual Wellness Visits scheduled in Q2 2024</li>
              <li>• 23% of reactivated diabetic patients had uncontrolled A1C requiring intervention</li>
              <li>• Staff overtime reduced by 8 hours/week (previously spent on outbound calls)</li>
              <li>• Patient satisfaction scores increased 11 points (NPS)</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-600 italic mb-4">
              "We found patients who genuinely needed care and had just fallen through the cracks. One patient 
              we reached hadn't been seen in two years—we caught an early-stage cancer during her physical. 
              That's what this is really about."
            </p>
            <p className="text-sm text-gray-500">
              — Jennifer Walsh, Practice Manager, Metro Health Clinic
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Ready to reactivate your dormant patients?
          </h2>
          <p className="text-gray-500 mb-8">
            See how Grunt can help your clinic bring patients back automatically.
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
