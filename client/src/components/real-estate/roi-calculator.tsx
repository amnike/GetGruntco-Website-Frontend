import { useState } from "react";
import { DollarSign, ArrowRight, CheckCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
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
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              Opening the sales process with serious buyers—3x faster.
            </h3>

            <p className="text-gray-600 leading-relaxed mb-6">
              SalesAgent pre-screens every inquiry: pre-approval status, BRA status, 
              buying timeline, and budget—before the team picks up the phone.
            </p>

            {/* What we do - bullet points */}
            <div className="space-y-3 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <p className="text-gray-600">Confirms pre-approval before scheduling viewings</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <p className="text-gray-600">Filters out buyers locked into other BRAs</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                <p className="text-gray-600">Books qualified meetings directly on the calendar</p>
              </div>
            </div>

            {/* Financial Results */}
            <div className="bg-gray-50 rounded-xl p-6">
              <p className="text-sm text-gray-500 uppercase tracking-wider mb-4">Results</p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-3xl font-semibold text-gray-900">$18,400</p>
                  <p className="text-sm text-gray-500">recovered monthly from no-shows</p>
                </div>
                <div>
                  <p className="text-3xl font-semibold text-gray-900">+2 deals</p>
                  <p className="text-sm text-gray-500">closed per month</p>
                </div>
              </div>
            </div>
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
                  />
                </div>
              </div>

              <ArrowRight className="w-5 h-5 text-gray-300 hidden sm:block" />

              {/* Results */}
              <div className="flex gap-4 w-full sm:w-auto">
                <div className="flex-1 sm:flex-none text-center p-4 bg-white rounded-xl border border-gray-200">
                  <p className="text-2xl font-semibold text-emerald-600">${profit.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">profit per deal</p>
                </div>
                
                <div className="flex-1 sm:flex-none text-center p-4 bg-white rounded-xl border border-gray-200">
                  <p className="text-2xl font-semibold text-gray-900">{roiMultiple}x</p>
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
