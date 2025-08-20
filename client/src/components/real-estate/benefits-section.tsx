import { useLanguage } from "@/hooks/use-language";
import { Clock, TrendingUp, Users, Globe, Calendar, Shield } from "lucide-react";

export function RealEstateBenefitsSection() {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Clock,
      title: "24/7 Instant Response",
      description: "Never miss a property inquiry again. Our AI responds instantly, even after hours and weekends."
    },
    {
      icon: TrendingUp,
      title: "Higher Conversion Rates",
      description: "Our AI is trained to qualify leads effectively, increasing viewing bookings by up to 300%."
    },
    {
      icon: Users,
      title: "Lead Nurturing",
      description: "Automatically follow up with prospects and convert them into active property buyers."
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      description: "Communicate with prospects in their preferred language, including Arabic and English."
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Automatically book property viewings and send reminders to reduce no-shows."
    },
    {
      icon: Shield,
      title: "Data Secure",
      description: "Fully secure and compliant with data protection regulations."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why Real Estate Agencies Choose Our WhatsApp Agent
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center mb-6">
                <benefit.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}