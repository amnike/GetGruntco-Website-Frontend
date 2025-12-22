import { useState } from "react";
import { DollarSign, TrendingUp, Clock, Users, ArrowRight } from "lucide-react";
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
            How top teams engage serious buyers faster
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
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 lg:right-8 bg-white border border-gray-200 rounded-xl p-4 shadow-lg">
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Results</p>
              <p className="text-2xl font-semibold text-gray-900">3x faster</p>
              <p className="text-sm text-gray-500">to first meeting</p>
            </div>
          </div>

          {/* Content side */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
              <span className="text-xs font-medium text-emerald-600 uppercase tracking-wider">Sadler Real Estate</span>
            </div>

            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              "We now open conversations with qualified buyers—instantly."
            </h3>

            <p className="text-gray-500 leading-relaxed mb-6">
              Before SalesAgent AI, the team was spending hours qualifying leads manually. Tire-kickers, 
              window-shoppers, and buyers already committed to other agents filled their calendar.
            </p>

            <p className="text-gray-500 leading-relaxed mb-8">
              Now, AI handles the initial conversation—verifying pre-approval status, timeline, and intent—so 
              every meeting is with a buyer ready to move forward.
            </p>

            {/* Results grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="flex justify-center mb-2">
                  <Clock className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-lg font-semibold text-gray-900">12 hrs</p>
                <p className="text-xs text-gray-500">saved weekly</p>
              </div>
              
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="flex justify-center mb-2">
                  <Users className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-lg font-semibold text-gray-900">85%</p>
                <p className="text-xs text-gray-500">show rate</p>
              </div>
              
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="flex justify-center mb-2">
                  <TrendingUp className="w-5 h-5 text-gray-400" />
                </div>
                <p className="text-lg font-semibold text-gray-900">+40%</p>
                <p className="text-xs text-gray-500">closed deals</p>
              </div>
            </div>
          </div>
        </div>

        {/* Compact ROI Calculator */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-2xl p-6 lg:p-8">
            <div className="text-center mb-6">
              <p className="text-sm text-gray-500 mb-2">See your potential</p>
              <h3 className="text-xl font-semibold text-gray-900">Calculate your ROI</h3>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
              {/* Input */}
              <div className="flex-1 w-full">
                <label className="text-xs text-gray-500 uppercase tracking-wider mb-2 block">
                  Avg. commission per sale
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
                  <p className="text-xs text-gray-500">profit per sale</p>
                </div>
                
                <div className="flex-1 sm:flex-none text-center p-4 bg-white rounded-xl border border-gray-200">
                  <p className="text-2xl font-semibold text-gray-900">{roiMultiple}x</p>
                  <p className="text-xs text-gray-500">ROI</p>
                </div>
              </div>
            </div>

            <p className="text-center text-sm text-gray-400 mt-6">
              Based on ${agentCost}/month investment
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
