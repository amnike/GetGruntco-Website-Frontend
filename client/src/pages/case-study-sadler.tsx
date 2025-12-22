import { useEffect } from "react";
import { Link } from "wouter";
import { ArrowLeft, CheckCircle, Calendar, Users, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import sadlerTeamImage from "@assets/sadlerrealestate_1765902949_3788988587929656216_1766402151600.jpg";

export default function CaseStudySadler() {
  useEffect(() => {
    document.title = "Case Study: Sadler Real Estate | SalesAgent";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link href="/real-estate">
            <Button variant="ghost" className="text-gray-500 hover:text-gray-900 -ml-4" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Case Study</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-gray-900 tracking-tight mb-6">
            Sadler Real Estate
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl">
            How a 6-agent team cut their lead qualification time and closed $14.5M in property value last quarter.
          </p>
        </div>
      </section>

      {/* Team Image */}
      <section className="pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] rounded-2xl overflow-hidden">
            <img 
              src={sadlerTeamImage} 
              alt="Sadler Real Estate Team" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Challenge</h2>
          <div className="prose prose-gray max-w-none">
            <p className="text-gray-600 leading-relaxed mb-4">
              Sadler Real Estate is a boutique team operating in a competitive market. With six agents handling 
              everything from first-time buyers to luxury listings, their biggest frustration wasn't finding leads—it 
              was figuring out which ones were worth their time.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              The team was fielding dozens of inquiries each week. Some were serious. Most weren't. Buyers who were 
              "just looking." Buyers who already had representation. Buyers who couldn't get financing.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Every showing scheduled with an unqualified buyer meant time away from deals that could actually close.
            </p>
          </div>
        </div>
      </section>

      {/* The Approach */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Approach</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            SalesAgent was configured to handle the first touchpoint with every new inquiry. Before anyone on the 
            team picked up the phone, the system gathered the information that actually matters:
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="font-medium text-gray-900">Pre-Approval Status</h3>
              </div>
              <p className="text-sm text-gray-500">
                Confirming buyers have financing in place before scheduling property viewings.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="font-medium text-gray-900">BRA Status</h3>
              </div>
              <p className="text-sm text-gray-500">
                Identifying buyers who already have representation—so the team doesn't chase dead ends.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-purple-600" />
                </div>
                <h3 className="font-medium text-gray-900">Timeline & Intent</h3>
              </div>
              <p className="text-sm text-gray-500">
                Understanding when buyers plan to purchase and how serious they are about moving forward.
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-orange-600" />
                </div>
                <h3 className="font-medium text-gray-900">Instant Scheduling</h3>
              </div>
              <p className="text-sm text-gray-500">
                Qualified buyers get booked directly onto agent calendars—no back-and-forth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Results */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">The Results</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            After implementing SalesAgent, the Sadler team saw a shift in how they spend their time. 
            Fewer wasted showings. More productive conversations. Better use of their hours.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">$14.5M</p>
              <p className="text-sm text-gray-500">in property value closed last quarter</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">3x</p>
              <p className="text-sm text-gray-500">faster to first qualified meeting</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 border border-gray-200 text-center">
              <p className="text-4xl font-semibold text-gray-900 mb-2">85%</p>
              <p className="text-sm text-gray-500">showing attendance rate</p>
            </div>
          </div>

          <p className="text-gray-500 text-sm italic">
            "We're not chasing people who were never going to buy. The leads that come through now are 
            ready to have a real conversation."
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Ready to qualify your leads automatically?
          </h2>
          <p className="text-gray-500 mb-8">
            See how SalesAgent can work for your team.
          </p>
          <Link href="/real-estate">
            <Button size="lg" data-testid="button-get-started">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link href="/real-estate">
            <span className="text-sm text-gray-400 hover:text-gray-600">
              Back to SalesAgent for Real Estate
            </span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
