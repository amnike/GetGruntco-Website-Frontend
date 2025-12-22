import { FileCheck, Clock, User, CheckCircle, Bell, BarChart3, MessageSquare, Filter } from "lucide-react";

export function RealEstateDualPerspectiveSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-sm text-gray-500 uppercase tracking-wide font-medium mb-3">How It Works</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Two Sides. One Seamless Experience.
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your leads get instant, personalized responses. You get qualified buyers with documents ready.
          </p>
        </div>

        {/* Dual Perspective Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Lead's Perspective */}
          <div className="relative">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
                <User className="w-4 h-4" />
                What Your Lead Sees
              </span>
            </div>
            
            {/* Phone Mock */}
            <div className="bg-gray-900 rounded-[2.5rem] p-3 max-w-[320px] mx-auto shadow-2xl">
              <div className="bg-white rounded-[2rem] overflow-hidden">
                {/* Status bar */}
                <div className="bg-gray-100 px-6 py-2 flex justify-between text-xs text-gray-600">
                  <span>9:41</span>
                  <div className="flex gap-1">
                    <span>📶</span>
                    <span>🔋</span>
                  </div>
                </div>
                
                {/* WhatsApp header */}
                <div className="bg-green-600 px-4 py-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                    <span className="text-white font-bold text-xs">RE</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">Premier Realty</p>
                    <p className="text-green-100 text-xs">typing...</p>
                  </div>
                </div>
                
                {/* Chat content */}
                <div className="p-3 space-y-3 bg-[#ECE5DD] min-h-[360px]">
                  {/* User message */}
                  <div className="flex justify-start">
                    <div className="bg-white rounded-lg rounded-tl-none px-3 py-2 max-w-[75%] shadow-sm">
                      <p className="text-sm text-gray-800">Hi, I want to see 142 Oak Street</p>
                      <p className="text-[10px] text-gray-400 text-right mt-1">9:32 AM</p>
                    </div>
                  </div>
                  
                  {/* Bot message */}
                  <div className="flex justify-end">
                    <div className="bg-[#DCF8C6] rounded-lg rounded-tr-none px-3 py-2 max-w-[85%] shadow-sm">
                      <p className="text-sm text-gray-800">Great choice! Before we schedule, are you currently pre-approved for a mortgage?</p>
                      <p className="text-[10px] text-gray-400 text-right mt-1">9:32 AM ✓✓</p>
                    </div>
                  </div>
                  
                  {/* User message */}
                  <div className="flex justify-start">
                    <div className="bg-white rounded-lg rounded-tl-none px-3 py-2 max-w-[75%] shadow-sm">
                      <p className="text-sm text-gray-800">Yes, I'm approved for $600K</p>
                      <p className="text-[10px] text-gray-400 text-right mt-1">9:33 AM</p>
                    </div>
                  </div>
                  
                  {/* Bot message with link */}
                  <div className="flex justify-end">
                    <div className="bg-[#DCF8C6] rounded-lg rounded-tr-none px-3 py-2 max-w-[90%] shadow-sm">
                      <p className="text-sm text-gray-800 mb-2">Perfect! To lock in a viewing time, please sign our buyer representation agreement. Takes 2 min:</p>
                      <div className="bg-white rounded-lg p-2 border border-gray-200">
                        <div className="flex items-center gap-2">
                          <FileCheck className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="text-sm font-medium text-gray-800">Buyer Agreement</p>
                            <p className="text-xs text-blue-600 underline">tap to sign →</p>
                          </div>
                        </div>
                      </div>
                      <p className="text-[10px] text-gray-400 text-right mt-1">9:33 AM ✓✓</p>
                    </div>
                  </div>
                  
                  {/* Success message */}
                  <div className="flex justify-end">
                    <div className="bg-[#DCF8C6] rounded-lg rounded-tr-none px-3 py-2 max-w-[85%] shadow-sm">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-800">Agreement signed!</span>
                      </div>
                      <p className="text-sm text-gray-800">Sarah will meet you at 142 Oak St on Saturday at 11 AM. See you there!</p>
                      <p className="text-[10px] text-gray-400 text-right mt-1">9:35 AM ✓✓</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Key points */}
            <div className="mt-6 space-y-3 max-w-[320px] mx-auto">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                </div>
                <span>Instant, professional responses</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                </div>
                <span>Seamless document signing</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                </div>
                <span>Viewing scheduled in minutes</span>
              </div>
            </div>
          </div>

          {/* Agent's Perspective */}
          <div className="relative">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-sm font-medium">
                <BarChart3 className="w-4 h-4" />
                What You See
              </span>
            </div>
            
            {/* Dashboard Mock */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden">
              {/* Dashboard header */}
              <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                    <span className="text-white font-bold text-xs">AI</span>
                  </div>
                  <span className="font-semibold text-gray-900 text-sm">Lead Dashboard</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Bell className="w-5 h-5 text-gray-500" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] flex items-center justify-center">3</span>
                  </div>
                </div>
              </div>
              
              {/* Stats row */}
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-center border-r border-gray-100">
                  <p className="text-2xl font-bold text-gray-900">12</p>
                  <p className="text-xs text-gray-500">New Today</p>
                </div>
                <div className="p-4 text-center border-r border-gray-100">
                  <p className="text-2xl font-bold text-green-600">8</p>
                  <p className="text-xs text-gray-500">Qualified</p>
                </div>
                <div className="p-4 text-center">
                  <p className="text-2xl font-bold text-blue-600">5</p>
                  <p className="text-xs text-gray-500">Docs Signed</p>
                </div>
              </div>
              
              {/* Filter tabs */}
              <div className="px-4 py-2 flex gap-2 border-b border-gray-100">
                <button className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Hot Leads</button>
                <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">All Leads</button>
                <button className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">Pending Docs</button>
              </div>
              
              {/* Lead cards */}
              <div className="p-4 space-y-3">
                {/* Hot lead */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-medium text-xs">JD</div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">James Davis</p>
                        <p className="text-xs text-gray-500">142 Oak Street</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 bg-green-600 text-white rounded text-xs font-medium">HOT</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1 text-green-700">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Pre-approved $600K</span>
                    </div>
                    <div className="flex items-center gap-1 text-green-700">
                      <FileCheck className="w-3.5 h-3.5" />
                      <span>Agreement signed</span>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                    <Clock className="w-3 h-3" />
                    <span>Viewing: Sat 11 AM</span>
                  </div>
                </div>
                
                {/* Qualified lead */}
                <div className="bg-white border border-gray-200 rounded-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium text-xs">SM</div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">Sarah Miller</p>
                        <p className="text-xs text-gray-500">78 Pine Ave</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-xs font-medium">QUALIFIED</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1 text-green-600">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Pre-approved $450K</span>
                    </div>
                    <div className="flex items-center gap-1 text-amber-600">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Awaiting signature</span>
                    </div>
                  </div>
                </div>
                
                {/* Cold lead */}
                <div className="bg-gray-50 border border-gray-100 rounded-lg p-3 opacity-60">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white font-medium text-xs">MK</div>
                      <div>
                        <p className="font-medium text-gray-600 text-sm">Mike Kim</p>
                        <p className="text-xs text-gray-400">General inquiry</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 bg-gray-200 text-gray-500 rounded text-xs font-medium">BROWSING</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Filter className="w-3 h-3" />
                    <span>Not pre-approved • No timeline</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Key points */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                </div>
                <span>Leads auto-qualified and prioritized</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                </div>
                <span>See who's serious vs. who's browsing</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-600">
                <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                </div>
                <span>Documents collected before you call</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
