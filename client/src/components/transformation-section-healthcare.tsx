import { Clock, Phone, PhoneOff, Calendar, AlertTriangle, CheckCircle, XCircle, Coffee, Moon, Sun, Zap } from "lucide-react";

export function TransformationSectionHealthcare() {
  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">The Transformation</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Your Day, Before & After
          </h2>
          <p className="text-base text-gray-500 max-w-xl mx-auto">
            Same practice. Same patients. Completely different experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          
          {/* BEFORE */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-red-500 to-orange-500 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <XCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">Before</h3>
                  <p className="text-white/80 text-sm">The daily grind</p>
                </div>
              </div>
            </div>
            
            <div className="p-5 space-y-3">
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sun className="w-4 h-4 text-orange-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 text-sm">8:00 AM</span>
                    <span className="text-xs text-gray-400">Monday</span>
                  </div>
                  <p className="text-gray-600 text-sm">Arrive to 12 voicemails from the weekend. Start returning calls while patients wait.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-red-50 rounded-xl border border-red-100">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <PhoneOff className="w-4 h-4 text-red-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 text-sm">10:30 AM</span>
                    <span className="text-xs text-red-500">Missed call</span>
                  </div>
                  <p className="text-gray-600 text-sm">New patient called while you were with someone. They booked with a competitor instead.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-xl border border-orange-100">
                <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <AlertTriangle className="w-4 h-4 text-orange-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 text-sm">2:00 PM</span>
                    <span className="text-xs text-orange-500">No-show</span>
                  </div>
                  <p className="text-gray-600 text-sm">Patient didn't show. Scramble to fill the slot. Doctor's standing around. $350 lost.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Moon className="w-4 h-4 text-gray-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 text-sm">6:30 PM</span>
                    <span className="text-xs text-gray-400">End of day</span>
                  </div>
                  <p className="text-gray-600 text-sm">Leave exhausted. Still have 8 follow-up calls to make tomorrow. That crown treatment from 3 weeks ago? Still not scheduled.</p>
                </div>
              </div>

              <div className="mt-4 p-3 bg-red-50 rounded-xl border border-red-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Revenue left on the table today</span>
                  <span className="font-bold text-red-600">~$2,400</span>
                </div>
              </div>
            </div>
          </div>

          {/* AFTER */}
          <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div className="bg-gradient-to-r from-green-500 to-emerald-500 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">After</h3>
                  <p className="text-white/80 text-sm">With Sales AI</p>
                </div>
              </div>
            </div>
            
            <div className="p-5 space-y-3">
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Sun className="w-4 h-4 text-green-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 text-sm">8:00 AM</span>
                    <span className="text-xs text-green-600">All handled</span>
                  </div>
                  <p className="text-gray-600 text-sm">AI answered 14 weekend messages. 3 new patients already booked. You just review and approve.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-green-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 text-sm">10:30 AM</span>
                    <span className="text-xs text-green-600">Auto-captured</span>
                  </div>
                  <p className="text-gray-600 text-sm">New patient inquiry came in while you were busy. AI qualified them and booked for Thursday.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-4 h-4 text-blue-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 text-sm">2:00 PM</span>
                    <span className="text-xs text-blue-600">Pre-filled</span>
                  </div>
                  <p className="text-gray-600 text-sm">At-risk patient was flagged yesterday. AI already confirmed waitlist patient. Slot stays full.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl border border-green-100">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Coffee className="w-4 h-4 text-green-500" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900 text-sm">5:30 PM</span>
                    <span className="text-xs text-green-600">Done early</span>
                  </div>
                  <p className="text-gray-600 text-sm">Leave on time. AI is sending follow-ups on incomplete treatments tonight. That crown? Scheduled for next week.</p>
                </div>
              </div>

              <div className="mt-4 p-3 bg-green-50 rounded-xl border border-green-200">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Additional revenue captured today</span>
                  <span className="font-bold text-green-600">+$3,100</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom stat */}
        <div className="mt-10 text-center">
          <div className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-lg border border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-sm">Daily difference:</span>
              <span className="font-bold text-xl text-primary">+$5,500</span>
            </div>
            <div className="w-px h-6 bg-gray-200"></div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-sm">Monthly:</span>
              <span className="font-bold text-xl text-green-600">+$110,000</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
