import { TrendingDown, MessageSquare, CheckCircle, Clock } from "lucide-react";

export function SecondOpinionUrgency() {
  return (
    <section className="py-16 sm:py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - The Problem */}
          <div>
            <div className="inline-flex items-center gap-2 text-red-600 text-sm font-medium mb-4">
              <TrendingDown className="w-4 h-4" />
              <span>The silent revenue leak</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              "I'll think about it" <br />
              <span className="text-gray-400">usually means goodbye</span>
            </h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-red-600">67%</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Never come back</p>
                  <p className="text-sm text-gray-500">Patients who leave to "get a second opinion" and are never followed up with</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-amber-600">$127K</span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Lost per year, per location</p>
                  <p className="text-sm text-gray-500">Average revenue from "second opinion" patients who simply weren't followed up</p>
                </div>
              </div>
            </div>

            <p className="text-gray-600 text-lg">
              Most of the time, your diagnosis was right. They just needed a nudge to come back.
            </p>
          </div>

          {/* Right - The Solution Mock UI */}
          <div className="relative">
            {/* Phone mockup */}
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 p-1.5 max-w-sm mx-auto">
              <div className="bg-gray-900 rounded-[20px] p-4 pt-8">
                {/* Status bar */}
                <div className="flex justify-between items-center text-white text-xs mb-4 px-2">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-2 bg-white rounded-sm"></div>
                  </div>
                </div>
                
                {/* Chat header */}
                <div className="bg-gray-800 rounded-t-2xl px-4 py-3 flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-primary text-sm font-semibold">DC</span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Dr. Chen's Office</p>
                    <p className="text-gray-400 text-xs">Just now</p>
                  </div>
                </div>
                
                {/* Messages */}
                <div className="bg-gray-100 rounded-b-2xl p-4 space-y-3">
                  {/* Day indicator */}
                  <div className="text-center">
                    <span className="text-xs text-gray-400 bg-gray-200 px-3 py-1 rounded-full">3 days after visit</span>
                  </div>
                  
                  {/* AI Message */}
                  <div className="flex gap-2">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-[10px] font-medium text-primary">AI</span>
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-md px-4 py-3 shadow-sm max-w-[85%]">
                      <p className="text-sm text-gray-700 leading-relaxed">
                        Hi Sarah, this is Dr. Chen's office. We wanted to check in — how did your second consultation go? 
                      </p>
                      <p className="text-sm text-gray-700 leading-relaxed mt-2">
                        If you have any questions about the treatment we discussed, I'm happy to help clarify.
                      </p>
                    </div>
                  </div>
                  
                  {/* Patient Response */}
                  <div className="flex justify-end">
                    <div className="bg-primary text-white rounded-2xl rounded-tr-md px-4 py-3 max-w-[85%]">
                      <p className="text-sm leading-relaxed">
                        Actually the other dentist said the same thing. Can I schedule for next week?
                      </p>
                    </div>
                  </div>
                  
                  {/* Typing indicator */}
                  <div className="flex gap-2">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-[10px] font-medium text-primary">AI</span>
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-md px-4 py-3 shadow-sm">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                        <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                        <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -right-4 top-1/4 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 hidden sm:block">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Patient recovered</p>
                  <p className="text-sm font-semibold text-gray-900">+$4,200</p>
                </div>
              </div>
            </div>

            {/* Timing badge */}
            <div className="absolute -left-4 bottom-1/4 bg-white rounded-xl shadow-lg border border-gray-100 px-4 py-3 hidden sm:block">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Clock className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Auto follow-up</p>
                  <p className="text-sm font-semibold text-gray-900">Day 3, 7, 14</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
