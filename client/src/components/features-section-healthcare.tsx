import { MessageSquare, Search, Calendar, ChevronRight, TrendingUp, DollarSign, Send } from "lucide-react";

export function FeaturesSectionHealthcare() {
  return (
    <section className="py-20 sm:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-3">Key Features</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Everything You Need to Grow
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            A complete system designed specifically for healthcare practices
          </p>
        </div>

        <div className="space-y-32">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-6">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full uppercase tracking-wide">
                Unified System
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                All Your Platforms.<br />One Dashboard.
              </h3>
              <p className="text-lg text-gray-500 leading-relaxed">
                Integrate all your appointment systems in a single place. The sales assistant will utilize all your communication platforms to reach out to your patients.
              </p>
              <div className="flex items-center gap-2 text-primary font-medium cursor-pointer group">
                <span>See how it works</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 select-none">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-400">Integrations</span>
                </div>
                <div className="text-center mb-4">
                  <p className="text-xs text-gray-400 uppercase tracking-wide">Connected Platforms</p>
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="flex flex-col items-center p-3 bg-green-50 rounded-xl">
                    <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center mb-2">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.89 3.403"/>
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-gray-700">WhatsApp</span>
                    <span className="text-xs text-green-600">Connected</span>
                  </div>
                  <div className="flex flex-col items-center p-3 bg-blue-50 rounded-xl">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center mb-2">
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-gray-700">Meta</span>
                    <span className="text-xs text-green-600">Connected</span>
                  </div>
                  <div className="flex flex-col items-center p-3 bg-emerald-50 rounded-xl">
                    <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center mb-2">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-medium text-gray-700">SMS</span>
                    <span className="text-xs text-green-600">Connected</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col items-center p-3 bg-red-50 rounded-xl">
                    <div className="w-10 h-10 bg-white border border-gray-200 rounded-xl flex items-center justify-center mb-2">
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </div>
                    <span className="text-xs font-medium text-gray-700">Google Calendar</span>
                    <span className="text-xs text-green-600">Connected</span>
                  </div>
                  <div className="flex flex-col items-center p-3 bg-purple-50 rounded-xl">
                    <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center mb-2">
                      <Calendar className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-medium text-gray-700">Practice System</span>
                    <span className="text-xs text-green-600">Connected</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-green-50 rounded-xl text-center border border-green-200">
                  <span className="text-sm text-green-700 font-medium">All systems synced and ready</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 select-none">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-400">Patient Recovery</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Search className="w-5 h-5 text-gray-400" />
                    <span className="text-gray-600 text-sm">Scanning patient database...</span>
                    <div className="ml-auto w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-red-50 rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-red-600">1,603</div>
                      <div className="text-xs text-red-500">Inactive patients</div>
                    </div>
                    <div className="bg-orange-50 rounded-xl p-4 text-center">
                      <div className="text-2xl font-bold text-orange-600">658</div>
                      <div className="text-xs text-orange-500">Overdue treatments</div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-primary to-blue-600 text-white rounded-xl p-4 text-center cursor-pointer hover:opacity-90 transition-opacity">
                    <span className="font-semibold">Start Recovery Campaign</span>
                  </div>
                  <p className="text-center text-xs text-gray-400">Estimated revenue recovery this week: $77,500</p>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full uppercase tracking-wide">
                Sales & Reactivation
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Bring Back Lost<br />Patients Automatically.
              </h3>
              <p className="text-lg text-gray-500 leading-relaxed">
                Find patients who ghosted, have incomplete treatments, or haven't visited in months. Reach out automatically and recover lost revenue.
              </p>
              <div className="flex items-center gap-2 text-primary font-medium cursor-pointer group">
                <span>See how it works</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-6">
              <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full uppercase tracking-wide">
                No-Show Detection
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Empty Chairs Cost Money.<br />We Fill Them.
              </h3>
              <p className="text-lg text-gray-500 leading-relaxed">
                Detects patients showing signs of no-shows by reaching out across multiple platforms. Unresponsive patients get flagged and automatically replaced with someone from the waitlist.
              </p>
              <div className="flex items-center gap-2 text-primary font-medium cursor-pointer group">
                <span>See how it works</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 select-none">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-400">No-Show Detection</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 p-3 bg-green-50 rounded-xl">
                    <Calendar className="w-5 h-5 text-green-600" />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900 text-sm">Sarah M.</span>
                      <span className="text-gray-400 text-sm ml-2">9:00 AM</span>
                    </div>
                    <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full font-medium">Confirmed</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-red-50 rounded-xl border border-red-200">
                    <Calendar className="w-5 h-5 text-red-600" />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900 text-sm">Mike R.</span>
                      <span className="text-gray-400 text-sm ml-2">2:00 PM</span>
                    </div>
                    <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full font-medium animate-pulse">Unresponsive</span>
                  </div>
                </div>
                <div className="mt-3 p-2 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-2">Outreach attempts for Mike R.:</p>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded">WhatsApp ×3</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded">SMS ×2</span>
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded">Call ×1</span>
                  </div>
                </div>
                <div className="mt-3 p-3 bg-orange-50 rounded-xl border border-orange-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-orange-700 font-medium">Flagged as no-show risk</span>
                    <span className="text-xs text-orange-600">Auto-replacing...</span>
                  </div>
                </div>
                <div className="mt-3 p-3 bg-green-50 rounded-xl border border-green-200">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <span className="text-sm text-green-700">Lisa T. from waitlist confirmed for 2:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100 select-none">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-400">Revenue Insights</span>
                </div>
                
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-green-100 text-xs uppercase tracking-wide">Revenue Recovered This Month</span>
                    <TrendingUp className="w-4 h-4 text-green-200" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white">$47,250</span>
                    <span className="text-green-200 text-sm">+23% vs last month</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2 mb-2">
                    <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-medium text-gray-600">You</span>
                    </div>
                    <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-3 py-2">
                      <p className="text-sm text-gray-700">Show me all unfinished treatments</p>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-700 mb-3">Found <span className="font-semibold text-purple-700">312 patients</span> with unfinished treatments:</p>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-2 bg-white rounded-lg">
                            <span className="text-xs text-gray-600">Orthodontics (Phase 2)</span>
                            <span className="text-sm font-bold text-green-600">$89,400</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white rounded-lg">
                            <span className="text-xs text-gray-600">Implant Restorations</span>
                            <span className="text-sm font-bold text-green-600">$67,200</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white rounded-lg">
                            <span className="text-xs text-gray-600">Crown Deliveries</span>
                            <span className="text-sm font-bold text-green-600">$34,800</span>
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t border-purple-200 flex items-center justify-between">
                          <span className="text-sm text-gray-600">Total recoverable</span>
                          <span className="text-lg font-bold text-purple-700">$191,400</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-purple-600" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Ask about your revenue..."
                      readOnly
                      className="flex-1 bg-transparent text-sm text-gray-400 outline-none"
                    />
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center cursor-pointer">
                      <Send className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2 space-y-6">
              <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full uppercase tracking-wide">
                Revenue Intelligence
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Your CFO Co-Pilot.<br />Your Sales Team's Best Friend.
              </h3>
              <p className="text-lg text-gray-500 leading-relaxed">
                Ask anything about your practice revenue. Find hidden money in unfinished treatments, overdue patients, and missed opportunities — all in natural language.
              </p>
              <div className="flex items-center gap-2 text-primary font-medium cursor-pointer group">
                <span>See how it works</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
