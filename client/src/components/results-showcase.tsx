import { useLanguage } from "@/hooks/use-language";
import { Card } from "@/components/ui/card";
import { TrendingUp, Users, Clock, DollarSign } from "lucide-react";

export function ResultsShowcase() {
  const { t } = useLanguage();

  const results = [
    {
      clinic: "SmileCare Dental",
      location: "Dubai, UAE",
      metrics: [
        { icon: TrendingUp, value: "340%", label: "Treatment Acceptance", color: "text-green-600" },
        { icon: DollarSign, value: "$47K", label: "Monthly Revenue Increase", color: "text-green-600" },
        { icon: Users, value: "892", label: "New Patients in 3 Months", color: "text-blue-600" },
        { icon: Clock, value: "< 2min", label: "Average Response Time", color: "text-orange-600" }
      ]
    },
    {
      clinic: "Modern Dental Clinic",
      location: "London, UK",
      metrics: [
        { icon: TrendingUp, value: "280%", label: "Treatment Acceptance", color: "text-green-600" },
        { icon: DollarSign, value: "$32K", label: "Monthly Revenue Increase", color: "text-green-600" },
        { icon: Users, value: "654", label: "Reactivated Patients", color: "text-blue-600" },
        { icon: Clock, value: "24/7", label: "Patient Support", color: "text-orange-600" }
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Real Results from Real Clinics
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            These are actual numbers from dental clinics using our WhatsApp agent. See the measurable impact on their practice.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {results.map((result, index) => (
            <Card key={index} className="p-8 shadow-lg border-l-4 border-l-primary">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900">{result.clinic}</h3>
                <p className="text-gray-600">{result.location}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {result.metrics.map((metric, metricIndex) => {
                  const IconComponent = metric.icon;
                  return (
                    <div key={metricIndex} className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="flex justify-center mb-2">
                        <IconComponent className={`w-6 h-6 ${metric.color}`} />
                      </div>
                      <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
                      <div className="text-sm text-gray-600">{metric.label}</div>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>

        {/* Before/After Comparison */}
        <div className="bg-gradient-to-r from-red-50 to-green-50 rounded-2xl p-8 mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">Before vs After Using Our Agent</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center">
              <div className="text-red-600 font-semibold mb-4 text-lg">❌ Before</div>
              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span>Response Time:</span>
                  <span className="font-semibold text-red-600">4-8 hours</span>
                </div>
                <div className="flex justify-between">
                  <span>Treatment Acceptance:</span>
                  <span className="font-semibold text-red-600">25%</span>
                </div>
                <div className="flex justify-between">
                  <span>After-hours Inquiries:</span>
                  <span className="font-semibold text-red-600">Lost 70%</span>
                </div>
                <div className="flex justify-between">
                  <span>Dormant Patient Reactivation:</span>
                  <span className="font-semibold text-red-600">5%</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-green-600 font-semibold mb-4 text-lg">✅ After</div>
              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span>Response Time:</span>
                  <span className="font-semibold text-green-600">&lt; 30 seconds</span>
                </div>
                <div className="flex justify-between">
                  <span>Treatment Acceptance:</span>
                  <span className="font-semibold text-green-600">75%</span>
                </div>
                <div className="flex justify-between">
                  <span>After-hours Inquiries:</span>
                  <span className="font-semibold text-green-600">Convert 85%</span>
                </div>
                <div className="flex justify-between">
                  <span>Dormant Patient Reactivation:</span>
                  <span className="font-semibold text-green-600">45%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Revenue Calculator */}
        <Card className="p-8 bg-gradient-to-br from-primary to-primary-dark text-white">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-6">Your Potential Monthly Revenue Increase</h3>
            <div className="text-4xl font-bold mb-4">$25,000 - $50,000</div>
            <p className="text-blue-100 mb-6">
              Based on average clinic with 200 patient inquiries per month
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-xl font-bold">150</div>
                <div className="text-sm text-blue-100">Additional Appointments</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-xl font-bold">75</div>
                <div className="text-sm text-blue-100">Reactivated Patients</div>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <div className="text-xl font-bold">0</div>
                <div className="text-sm text-blue-100">Missed After-Hours</div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}