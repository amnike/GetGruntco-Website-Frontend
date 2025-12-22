import { Clock, TrendingDown, ArrowRight } from "lucide-react";

export function UrgencySectionHealthcare() {
  return (
    <section className="py-12 bg-gradient-to-r from-gray-900 to-gray-800 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left - Stats */}
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center justify-center w-14 h-14 bg-red-500/10 rounded-full">
              <Clock className="w-7 h-7 text-red-400" />
            </div>
            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-3xl font-bold text-white">$4,200</span>
                <span className="text-gray-400">per week</span>
              </div>
              <p className="text-gray-400 text-sm">
                Average revenue lost per practice from delayed follow-ups
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-16 bg-gray-700"></div>

          {/* Right - Comparison */}
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-lg font-semibold text-red-400 mb-0.5">24+ hrs</div>
              <div className="text-xs text-gray-500">Manual follow-up</div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-600" />
            <div className="text-center">
              <div className="text-lg font-semibold text-green-400 mb-0.5">5 min</div>
              <div className="text-xs text-gray-500">With Grunt AI</div>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden md:block w-px h-16 bg-gray-700"></div>

          {/* Far Right - Simple fact */}
          <div className="flex items-center gap-3 text-gray-400 text-sm">
            <TrendingDown className="w-5 h-5 text-amber-400" />
            <span>Response time matters — leads contacted within 5 minutes are 21x more likely to convert</span>
          </div>
        </div>
      </div>
    </section>
  );
}
