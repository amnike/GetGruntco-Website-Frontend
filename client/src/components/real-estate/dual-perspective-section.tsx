import { Check, ArrowRight } from "lucide-react";

export function RealEstateDualPerspectiveSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="text-sm text-gray-400 uppercase tracking-widest mb-4">How it works</p>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 tracking-tight">
            Two perspectives. One system.
          </h2>
        </div>

        {/* Dual Perspective Grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Lead's Experience */}
          <div>
            <div className="mb-6">
              <span className="text-xs text-gray-400 uppercase tracking-widest">What your lead experiences</span>
            </div>
            
            {/* Minimal card flow */}
            <div className="bg-gray-50 rounded-2xl p-6 lg:p-8">
              <div className="space-y-4">
                {/* Message 1 */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-2">AI Agent</p>
                  <p className="text-gray-900">Thanks for your interest in 142 Oak Street. A few quick questions to match you with the right agent.</p>
                </div>
                
                {/* Response chips */}
                <div className="flex gap-2 pl-4">
                  <span className="px-4 py-2 bg-gray-900 text-white text-sm rounded-full">Ready to buy</span>
                  <span className="px-4 py-2 bg-gray-100 text-gray-400 text-sm rounded-full">Just looking</span>
                </div>
                
                {/* Message 2 */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-2">AI Agent</p>
                  <p className="text-gray-900">Great. When are you looking to move?</p>
                </div>
                
                {/* Response chips */}
                <div className="flex gap-2 pl-4">
                  <span className="px-4 py-2 bg-gray-900 text-white text-sm rounded-full">Within 60 days</span>
                  <span className="px-4 py-2 bg-gray-100 text-gray-400 text-sm rounded-full">6+ months</span>
                </div>
                
                {/* Message 3 - Document */}
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-2">AI Agent</p>
                  <p className="text-gray-900 mb-3">Perfect. Sign this quick agreement and I'll book your viewing.</p>
                  <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                    <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                      <span className="text-xs text-gray-500">PDF</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Buyer Agreement</p>
                      <p className="text-xs text-gray-400">Tap to sign</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
                
                {/* Confirmation */}
                <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Viewing confirmed</p>
                      <p className="text-xs text-gray-500">Saturday at 11 AM with Sarah</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <p className="text-xs text-gray-400 text-center mt-6">Completed in 90 seconds</p>
            </div>
          </div>

          {/* Agent's View */}
          <div>
            <div className="mb-6">
              <span className="text-xs text-gray-400 uppercase tracking-widest">What you see</span>
            </div>
            
            {/* Minimal dashboard */}
            <div className="bg-gray-50 rounded-2xl p-6 lg:p-8">
              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <div>
                  <p className="text-3xl font-light text-gray-900">12</p>
                  <p className="text-xs text-gray-400">Today</p>
                </div>
                <div>
                  <p className="text-3xl font-light text-green-600">4</p>
                  <p className="text-xs text-gray-400">Verified</p>
                </div>
                <div>
                  <p className="text-3xl font-light text-gray-300">8</p>
                  <p className="text-xs text-gray-400">Filtered</p>
                </div>
              </div>
              
              {/* Filter pills */}
              <div className="flex gap-2 mb-6">
                <span className="px-3 py-1.5 bg-gray-900 text-white text-xs rounded-full">Verified</span>
                <span className="px-3 py-1.5 bg-white text-gray-400 text-xs rounded-full">All</span>
                <span className="px-3 py-1.5 bg-white text-gray-400 text-xs rounded-full">Pending</span>
              </div>
              
              {/* Lead list - minimal */}
              <div className="space-y-3">
                {/* Verified lead */}
                <div className="bg-white rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-green-700">JD</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">James Davis</p>
                      <p className="text-xs text-gray-400">142 Oak St · 60 days · Docs signed</p>
                    </div>
                  </div>
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                </div>
                
                {/* Verified lead */}
                <div className="bg-white rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-green-700">SM</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Sarah Miller</p>
                      <p className="text-xs text-gray-400">78 Pine Ave · 30 days · Docs signed</p>
                    </div>
                  </div>
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                </div>
                
                {/* Verified lead */}
                <div className="bg-white rounded-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-green-700">RK</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Rachel Kim</p>
                      <p className="text-xs text-gray-400">200 Main St · Immediate · Docs signed</p>
                    </div>
                  </div>
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                </div>
                
                {/* Filtered (dimmed) */}
                <div className="bg-white rounded-xl p-4 flex items-center justify-between opacity-40">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-400">MK</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-400">Mike K.</p>
                      <p className="text-xs text-gray-300">Just browsing · No timeline</p>
                    </div>
                  </div>
                  <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
                </div>
              </div>
              
              <p className="text-xs text-gray-400 text-center mt-6">Only verified buyers reach your inbox</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
