import { useState } from "react";
import { DollarSign, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import sadlerTeamImage from "@assets/sadlerrealestate_1765902949_3788988587929656216_1766402151600.jpg";

export function RealEstateROICalculator() {
  const [averageCommission, setAverageCommission] = useState(15000);
  const agentCost = 297;
  const profit = averageCommission - agentCost;
  const roiMultiple = Math.round(averageCommission / agentCost);

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">Case Study</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight">
            Sadler Real Estate
          </h2>
        </div>

        {/* Case Study Card */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Image side */}
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <img 
                src={sadlerTeamImage} 
                alt="Sadler Real Estate Team" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Content side */}
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-semibold text-gray-900 mb-8">
              How a 6-agent team cut their lead qualification time and closed $14.5M in property sales last quarter.
            </h3>

            <div className="space-y-4 mb-8">
              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">The Team</p>
                <p className="text-gray-600">A boutique 6-agent team in a competitive market handling first-time buyers to luxury listings.</p>
              </div>

              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">The Problem</p>
                <p className="text-gray-600">Too many unqualified inquiries—tire-kickers, buyers with existing BRAs, and leads without financing—wasting hours every week.</p>
              </div>

              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">The Approach</p>
                <p className="text-gray-600">SalesAgent pre-screens every inquiry for pre-approval, BRA status, and timeline before anyone picks up the phone.</p>
              </div>

              <div>
                <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">The Results</p>
                <p className="text-gray-600">$14.5M in closed sales last quarter. 85% showing attendance. 3x faster to first qualified meeting.</p>
              </div>
            </div>

            {/* CTA */}
            <Link href="/case-study/sadler">
              <Button variant="outline" className="w-fit" data-testid="button-view-case-study">
                Read the full case study
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Compact ROI Calculator */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-2xl p-6 lg:p-8">
            <div className="text-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">See how much you could make</h3>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              {/* Input */}
              <div className="flex-1 w-full">
                <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block">
                  Your avg. commission
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    type="number"
                    value={averageCommission}
                    onChange={(e) => setAverageCommission(Number(e.target.value))}
                    className="pl-9 h-11 bg-white border-gray-200"
                    min="0"
                    data-testid="input-commission"
                  />
                </div>
              </div>

              <ArrowRight className="w-5 h-5 text-gray-300 hidden sm:block" />

              {/* Results */}
              <div className="flex gap-4 w-full sm:w-auto">
                <div className="flex-1 sm:flex-none text-center p-4 bg-white rounded-xl border border-gray-200">
                  <p className="text-2xl font-semibold text-emerald-600" data-testid="text-profit">${profit.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">profit per deal</p>
                </div>
                
                <div className="flex-1 sm:flex-none text-center p-4 bg-white rounded-xl border border-gray-200">
                  <p className="text-2xl font-semibold text-gray-900" data-testid="text-roi">{roiMultiple}x</p>
                  <p className="text-xs text-gray-500">return</p>
                </div>
              </div>
            </div>

            <p className="text-center text-sm text-gray-400 mt-6">
              Based on ${agentCost}/month
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
