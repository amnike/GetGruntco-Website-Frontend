import { Clock, UserX, FileX, ArrowRight } from "lucide-react";

export function RealEstateProblemSection() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-sm text-gray-500 uppercase tracking-wide font-medium mb-3">The Reality</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Most Leads Waste Your Time
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            You know the pattern: endless messages, property tours, then silence. Meanwhile, serious buyers go to agents who respond faster.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Problem 1 */}
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors">
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-5">
              <Clock className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">
              Hours on Unqualified Leads
            </h3>
            <p className="text-gray-600 leading-relaxed">
              You spend time on property tours only to find out they're not pre-approved, not serious, or just browsing.
            </p>
          </div>

          {/* Problem 2 */}
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors">
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-5">
              <UserX className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">
              No Commitment Upfront
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Leads ghost you after viewings because they never signed a buyer representation agreement in the first place.
            </p>
          </div>

          {/* Problem 3 */}
          <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors">
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-5">
              <FileX className="w-6 h-6 text-red-500" />
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">
              Documents Take Forever
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Chasing leads for pre-approval letters and signed forms delays deals and lets other agents close first.
            </p>
          </div>
        </div>

        {/* Transition to solution */}
        <div className="mt-12 sm:mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
            <span>There's a better way</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
