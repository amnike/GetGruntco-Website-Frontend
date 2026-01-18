import { AlertTriangle, Clock, DollarSign, CheckCircle, TrendingUp, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function RealEstatePainPointBadge() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">The difference</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight">
            Without vs. with pre-qualification
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* WITHOUT - Left side */}
          <div className="relative">
            <div className="bg-gradient-to-br from-red-50 to-gray-50 border border-red-200/50 rounded-2xl p-6 lg:p-8 h-full">
              {/* Badge label */}
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></div>
                <span className="text-xs font-medium text-red-600 uppercase tracking-wider">Without AI qualification</span>
              </div>
              
              {/* Quote/Scenario */}
              <p className="text-xl font-light text-gray-900 leading-relaxed mb-6">
                "I was losing <span className="font-semibold text-red-600">$1,500 every week</span> to no-shows."
              </p>
              <p className="text-gray-500 leading-relaxed mb-6 text-sm">
                Driving across town, waiting 30 minutes, then getting a text: "Sorry, can't make it." 
                Five times a week.
              </p>

              {/* Stats */}
              <div className="space-y-4 pt-6 border-t border-red-200/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-4 h-4 text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">8+ hours/week wasted</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-4 h-4 text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">$6,000/month lost</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-4 h-4 text-red-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Chasing buyers with existing BRAs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* WITH - Right side */}
          <div className="relative">
            <div className="bg-gradient-to-br from-emerald-50 to-gray-50 border border-emerald-200/50 rounded-2xl p-6 lg:p-8 h-full">
              {/* Badge label */}
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                <span className="text-xs font-medium text-emerald-600 uppercase tracking-wider">With SalesAgent AI</span>
              </div>
              
              {/* Quote/Scenario */}
              <p className="text-xl font-light text-gray-900 leading-relaxed mb-6">
                "Now I only meet buyers who are <span className="font-semibold text-emerald-600">pre-qualified and ready</span>."
              </p>
              <p className="text-gray-500 leading-relaxed mb-6 text-sm">
                AI confirms financing, timeline, and intent before you spend a single minute. 
                Every viewing is with a serious buyer.
              </p>

              {/* Stats */}
              <div className="space-y-4 pt-6 border-t border-emerald-200/50">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">85% show-up rate</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Focus on closeable deals</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">BRA status verified upfront</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link href="/real-estate/signup">
            <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-800">
              Get Pre-Qualified Leads Only
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
