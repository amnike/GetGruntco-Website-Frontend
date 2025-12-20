import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, TrendingUp, Bell, Search, MessageSquare, Calendar, CheckCircle } from "lucide-react";

export function FeaturesSectionHealthcare() {
  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Boost Revenue
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            A complete system that handles sales, reactivation, and patient follow-ups automatically
          </p>
        </div>

        <div className="space-y-24">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold text-sm mb-4">
                01
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Unified System
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Connect all your patient communication channels in one place. WhatsApp, SMS, Instagram, Facebook - all managed from a single dashboard so nothing falls through the cracks.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>All messages in one inbox</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Patient history at your fingertips</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Seamless handoff to staff when needed</span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-none shadow-xl p-6 sm:p-8 rounded-2xl">
                <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">WhatsApp</div>
                      <div className="text-sm text-gray-500">3 new messages</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Messenger</div>
                      <div className="text-sm text-gray-500">1 new message</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Instagram</div>
                      <div className="text-sm text-gray-500">5 new messages</div>
                    </div>
                  </div>
                </div>
                <div className="text-center text-sm text-gray-500">
                  All channels, one dashboard
                </div>
              </Card>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div>
              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-none shadow-xl p-6 sm:p-8 rounded-2xl">
                <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Search className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-700">Scanning for patients to reactivate...</span>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Found: 1,603 inactive patients</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">Found: 658 patients with overdue treatments</span>
                    </div>
                  </div>
                  <div className="h-8 bg-gray-100 rounded animate-pulse"></div>
                </div>
                <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full">
                  Start Recovering Patients
                </Button>
              </Card>
            </div>
            <div>
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold text-sm mb-4">
                02
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Sales & Reactivation
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Automatically scan your patient database for inactive patients, incomplete treatments, and overdue checkups. Then reach out to them automatically to bring them back.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Find patients who haven't visited in months</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Auto-reach out via their preferred channel</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Track results and revenue recovered</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold text-sm mb-4">
                03
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                Detect & Prevent No-Shows
              </h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Automatically detect when patients are likely to miss their appointments and intervene before it happens. Send reminders, confirm attendance, and fill cancelled slots instantly.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Smart appointment reminders</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Confirmation requests before appointments</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span>Waitlist management for cancellations</span>
                </li>
              </ul>
            </div>
            <div className="order-1 lg:order-2">
              <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-none shadow-xl p-6 sm:p-8 rounded-2xl">
                <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-orange-500" />
                      <span className="font-semibold text-gray-900">Tomorrow's Appointments</span>
                    </div>
                    <Bell className="w-5 h-5 text-orange-500" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                      <span className="text-sm text-gray-700">Sarah M. - 9:00 AM</span>
                      <span className="text-xs text-green-600 font-medium">Confirmed</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-yellow-50 rounded-lg">
                      <span className="text-sm text-gray-700">John D. - 10:30 AM</span>
                      <span className="text-xs text-yellow-600 font-medium">Reminder sent</span>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-red-50 rounded-lg">
                      <span className="text-sm text-gray-700">Mike R. - 2:00 PM</span>
                      <span className="text-xs text-red-600 font-medium">At risk - calling now</span>
                    </div>
                  </div>
                </div>
                <div className="text-center text-sm text-gray-500">
                  Proactive no-show prevention
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
