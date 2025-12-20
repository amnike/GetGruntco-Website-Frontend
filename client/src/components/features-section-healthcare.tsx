import { MessageSquare, Search, Calendar, ChevronRight } from "lucide-react";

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
                Unified Inbox
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                All Your Channels.<br />One Dashboard.
              </h3>
              <p className="text-lg text-gray-500 leading-relaxed">
                Stop switching between apps. WhatsApp, SMS, Instagram, Facebook — every patient message lands in one clean inbox.
              </p>
              <div className="flex items-center gap-2 text-primary font-medium cursor-pointer group">
                <span>See how it works</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-400">Inbox</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 p-3 bg-blue-50 rounded-xl border-l-4 border-blue-500">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900 text-sm">Sarah Johnson</span>
                        <span className="text-xs text-gray-400">2m ago</span>
                      </div>
                      <p className="text-sm text-gray-500 truncate">Hi, I'd like to schedule a cleaning...</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900 text-sm">Mike Chen</span>
                        <span className="text-xs text-gray-400">15m ago</span>
                      </div>
                      <p className="text-sm text-gray-500 truncate">Do you accept insurance?</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-xl transition-colors">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-gray-900 text-sm">Emily Davis</span>
                        <span className="text-xs text-gray-400">1h ago</span>
                      </div>
                      <p className="text-sm text-gray-500 truncate">Thanks for the reminder!</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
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
                  <p className="text-center text-xs text-gray-400">Estimated revenue recovery: $47,500</p>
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
                No-Show Prevention
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                Empty Chairs Cost Money.<br />We Fill Them.
              </h3>
              <p className="text-lg text-gray-500 leading-relaxed">
                Smart reminders, confirmations, and waitlist management. Detect at-risk appointments and intervene before they become no-shows.
              </p>
              <div className="flex items-center gap-2 text-primary font-medium cursor-pointer group">
                <span>See how it works</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-400">Tomorrow's Schedule</span>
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
                  <div className="flex items-center gap-4 p-3 bg-yellow-50 rounded-xl">
                    <Calendar className="w-5 h-5 text-yellow-600" />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900 text-sm">John D.</span>
                      <span className="text-gray-400 text-sm ml-2">10:30 AM</span>
                    </div>
                    <span className="px-2 py-1 bg-yellow-500 text-white text-xs rounded-full font-medium">Pending</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-red-50 rounded-xl border border-red-200">
                    <Calendar className="w-5 h-5 text-red-600" />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900 text-sm">Mike R.</span>
                      <span className="text-gray-400 text-sm ml-2">2:00 PM</span>
                    </div>
                    <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full font-medium animate-pulse">At Risk</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-blue-50 rounded-xl text-center">
                  <span className="text-sm text-blue-700">Sending reminder to Mike R. now...</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
