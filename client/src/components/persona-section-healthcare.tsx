import { Building2, Calculator, Headset, Phone, PhoneOff, Clock, DollarSign, TrendingUp, AlertTriangle, CheckCircle, Users } from "lucide-react";

export function PersonaSectionHealthcare() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">Built For You</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            We Know What You're Dealing With
          </h2>
          <p className="text-base text-gray-500 max-w-xl mx-auto">
            Different roles, same problem: there's money on the table and not enough hours to go get it.
          </p>
        </div>

        <div className="space-y-6">
          
          {/* Solo Practice Owner */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-6 sm:p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900">Solo & Small Practice Owners</h3>
                </div>
                <p className="text-gray-700 font-medium mb-2">
                  You don't have a CFO. You don't have a treatment coordinator. You don't have a dedicated sales team.
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  You're the dentist, the manager, the accountant, and somehow also supposed to follow up with patients who ghosted their crown prep.
                </p>
                <div className="flex items-center gap-2 text-blue-600 font-medium text-sm">
                  <CheckCircle className="w-4 h-4" />
                  <span>Get a sales team that works 24/7 — without the payroll.</span>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 flex items-center justify-center">
                <div className="w-full max-w-xs select-none">
                  <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                    <div className="text-xs text-gray-400 mb-3 flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      Your typical day
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg">
                        <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                        <span className="text-xs text-gray-600 flex-1">Missed call from new patient</span>
                        <span className="text-xs text-red-500">9:14 AM</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-orange-50 rounded-lg">
                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                        <span className="text-xs text-gray-600 flex-1">Crown follow-up overdue</span>
                        <span className="text-xs text-orange-500">3 days</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded-lg">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                        <span className="text-xs text-gray-600 flex-1">Insurance verification pending</span>
                        <span className="text-xs text-yellow-600">5 pts</span>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-xs text-gray-400">Revenue at risk</span>
                      <span className="text-sm font-bold text-red-500">$4,200</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CFO */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="order-2 lg:order-1 bg-gradient-to-br from-emerald-50 to-teal-50 p-6 flex items-center justify-center">
                <div className="w-full max-w-xs select-none">
                  <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                    <div className="text-xs text-gray-400 mb-3 flex items-center gap-2">
                      <TrendingUp className="w-3 h-3" />
                      Revenue Intelligence
                    </div>
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="bg-red-50 rounded-lg p-2 text-center">
                        <div className="text-lg font-bold text-red-600">$127K</div>
                        <div className="text-xs text-gray-500">Leaking/mo</div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-2 text-center">
                        <div className="text-lg font-bold text-green-600">$89K</div>
                        <div className="text-xs text-gray-500">Recoverable</div>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">Location A</span>
                        <div className="flex items-center gap-1">
                          <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="w-3/4 h-full bg-green-500"></div>
                          </div>
                          <span className="text-green-600">74%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600">Location B</span>
                        <div className="flex items-center gap-1">
                          <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="w-1/2 h-full bg-yellow-500"></div>
                          </div>
                          <span className="text-yellow-600">52%</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 flex items-center gap-1">Location C <AlertTriangle className="w-3 h-3 text-red-500" /></span>
                        <div className="flex items-center gap-1">
                          <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div className="w-1/4 h-full bg-red-500"></div>
                          </div>
                          <span className="text-red-600">28%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="order-1 lg:order-2 p-6 sm:p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                    <Calculator className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900">CFOs & Finance Leaders</h3>
                </div>
                <p className="text-gray-700 font-medium mb-2">
                  You know there's money leaking. You just can't see where.
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  Pulling reports from 3 different systems, spreadsheets always out of date, no way to tell which locations are underperforming until it's too late.
                </p>
                <div className="flex items-center gap-2 text-emerald-600 font-medium text-sm">
                  <CheckCircle className="w-4 h-4" />
                  <span>A co-pilot that shows exactly where the revenue is hiding.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Front Desk */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-0">
              <div className="p-6 sm:p-8 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <Headset className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-gray-900">Front Desk & Office Managers</h3>
                </div>
                <p className="text-gray-700 font-medium mb-2">
                  You're already doing the work of 3 people. Now you're supposed to chase down no-shows too?
                </p>
                <p className="text-gray-500 text-sm mb-4">
                  It's 2pm. Someone just cancelled. You have 47 minutes to fill that slot before the doctor's standing around.
                </p>
                <div className="flex items-center gap-2 text-purple-600 font-medium text-sm">
                  <CheckCircle className="w-4 h-4" />
                  <span>No-shows get flagged early. Slots fill themselves.</span>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 flex items-center justify-center">
                <div className="w-full max-w-xs select-none">
                  <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-100">
                    <div className="text-xs text-gray-400 mb-3 flex items-center gap-2">
                      <Users className="w-3 h-3" />
                      2:00 PM Slot
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg border border-red-200">
                        <PhoneOff className="w-4 h-4 text-red-500" />
                        <div className="flex-1">
                          <span className="text-xs font-medium text-gray-700">Mike R.</span>
                          <span className="text-xs text-red-500 ml-2">Cancelled</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-center py-1">
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <div className="w-8 h-px bg-gray-200"></div>
                          <span>Auto-filling</span>
                          <div className="w-8 h-px bg-gray-200"></div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-green-50 rounded-lg border border-green-200">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <div className="flex-1">
                          <span className="text-xs font-medium text-gray-700">Lisa T.</span>
                          <span className="text-xs text-green-600 ml-2">From waitlist</span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100 text-center">
                      <span className="text-xs text-green-600 font-medium">Slot filled in 3 minutes</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
