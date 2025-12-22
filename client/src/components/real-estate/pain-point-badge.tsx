import { AlertTriangle, Clock, DollarSign } from "lucide-react";

export function RealEstatePainPointBadge() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Main card */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-2xl p-8 lg:p-12">
            {/* Badge label */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></div>
              <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Real agent. Real loss.</span>
            </div>
            
            {/* Quote/Scenario */}
            <div className="mb-8">
              <p className="text-2xl sm:text-3xl font-light text-gray-900 leading-relaxed mb-4">
                "I was losing <span className="font-semibold text-red-600">$1,500 every week</span> to no-shows for viewings."
              </p>
              <p className="text-lg text-gray-500 leading-relaxed">
                Driving across town, waiting 30 minutes, then getting a text: "Sorry, can't make it." 
                Five times a week. That's gas, time, and commission—gone.
              </p>
            </div>

            {/* Visual breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">8+ hours/week</p>
                  <p className="text-sm text-gray-500">wasted on no-shows</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-50 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">$6,000/month</p>
                  <p className="text-sm text-gray-500">in lost opportunity</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-5 h-5 text-purple-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">Zero pre-screening</p>
                  <p className="text-sm text-gray-500">for buyer intent</p>
                </div>
              </div>
            </div>
          </div>

          {/* Second scenario - smaller, offset */}
          <div className="mt-6 ml-auto max-w-lg">
            <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-1.5 h-1.5 rounded-full bg-orange-400"></div>
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">Common scenario</span>
              </div>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-medium">"Chasing buyers for 3 weeks</span>—only to find out they already signed a BRA with another agent."
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Every hour spent on locked buyers is an hour not spent on real opportunities.
              </p>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-red-100 to-orange-100 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-100 to-blue-100 rounded-full blur-3xl opacity-40"></div>
        </div>
      </div>
    </section>
  );
}
