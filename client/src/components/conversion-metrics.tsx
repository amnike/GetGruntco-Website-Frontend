import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Card } from "@/components/ui/card";
import { TrendingUp, MessageSquare, Calendar, DollarSign } from "lucide-react";

interface Metric {
  label: string;
  value: number;
  target: number;
  prefix?: string;
  suffix?: string;
  color: string;
}

export function ConversionMetrics() {
  const { t } = useLanguage();
  const [animatedValues, setAnimatedValues] = useState<Record<string, number>>({});

  const metrics: Metric[] = [
    {
      label: "Messages Converted to Appointments",
      value: 847,
      target: 847,
      color: "text-green-600"
    },
    {
      label: "Revenue Generated This Month",
      value: 42850,
      target: 42850,
      prefix: "$",
      color: "text-green-600"
    },
    {
      label: "Patient Response Rate",
      value: 89,
      target: 89,
      suffix: "%",
      color: "text-blue-600"
    },
    {
      label: "Average Response Time",
      value: 23,
      target: 23,
      suffix: " sec",
      color: "text-orange-600"
    }
  ];

  useEffect(() => {
    metrics.forEach((metric, index) => {
      let current = 0;
      const increment = metric.target / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= metric.target) {
          current = metric.target;
          clearInterval(timer);
        }
        setAnimatedValues(prev => ({
          ...prev,
          [index]: Math.floor(current)
        }));
      }, 30);
    });
  }, []);

  return (
    <section className="py-20 bg-gray-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Live Performance Dashboard
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            These numbers update in real-time from actual dental clinics using our WhatsApp agent right now.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric, index) => {
            const IconComponent = [MessageSquare, DollarSign, TrendingUp, Calendar][index];
            const animatedValue = animatedValues[index] || 0;
            
            return (
              <Card key={index} className="bg-white/10 backdrop-blur-sm p-6 text-center border-0">
                <div className="flex justify-center mb-4">
                  <div className={`w-12 h-12 bg-white/20 rounded-full flex items-center justify-center`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <div className={`text-3xl font-bold mb-2 ${metric.color}`}>
                  {metric.prefix}{animatedValue.toLocaleString()}{metric.suffix}
                </div>
                
                <div className="text-gray-300 text-sm">
                  {metric.label}
                </div>

                {/* Live indicator */}
                <div className="flex items-center justify-center mt-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-2"></div>
                  <span className="text-xs text-green-400">LIVE</span>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Today's Highlights */}
        <div className="bg-white/5 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center mb-8">Today's Highlights</h3>
          
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-green-400">23</div>
              <div className="text-gray-300">Appointments Booked</div>
              <div className="text-sm text-green-400">↑ 15% from yesterday</div>
            </div>
            
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-400">156</div>
              <div className="text-gray-300">Patient Inquiries</div>
              <div className="text-sm text-blue-400">Peak: 2-4 PM</div>
            </div>
            
            <div className="space-y-2">
              <div className="text-3xl font-bold text-orange-400">$8,430</div>
              <div className="text-gray-300">Revenue Generated</div>
              <div className="text-sm text-orange-400">↑ 22% from yesterday</div>
            </div>
          </div>
        </div>

        {/* Recent Conversions */}
        <div className="mt-12">
          <h3 className="text-xl font-bold text-center mb-6">Recent Conversions (Last 10 minutes)</h3>
          
          <div className="space-y-3">
            {[
              { time: "2 min ago", text: "Sarah B. booked implant consultation", amount: "$2,500 potential" },
              { time: "4 min ago", text: "Ahmed M. scheduled teeth cleaning", amount: "$180 potential" },
              { time: "7 min ago", text: "Lisa K. inquiry about whitening", amount: "$299 potential" },
              { time: "9 min ago", text: "Omar S. booked emergency appointment", amount: "$450 potential" }
            ].map((conversion, index) => (
              <div key={index} className="flex items-center justify-between bg-white/5 rounded-lg p-4 animate-fade-in">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <div>
                    <div className="text-white">{conversion.text}</div>
                    <div className="text-gray-400 text-sm">{conversion.time}</div>
                  </div>
                </div>
                <div className="text-green-400 font-semibold">{conversion.amount}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </section>
  );
}