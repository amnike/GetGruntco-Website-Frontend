import { useLanguage } from "@/hooks/use-language";
import { Card } from "@/components/ui/card";
import { Clock, TrendingUp, Users, Languages, CalendarCheck, Shield } from "lucide-react";

export function BenefitsSection() {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Clock,
      titleKey: "benefit-1-title" as const,
      descKey: "benefit-1-desc" as const,
      bgColor: "bg-primary",
    },
    {
      icon: TrendingUp,
      titleKey: "benefit-2-title" as const,
      descKey: "benefit-2-desc" as const,
      bgColor: "bg-secondary",
    },
    {
      icon: Users,
      titleKey: "benefit-3-title" as const,
      descKey: "benefit-3-desc" as const,
      bgColor: "bg-accent",
    },
    {
      icon: Languages,
      titleKey: "benefit-4-title" as const,
      descKey: "benefit-4-desc" as const,
      bgColor: "bg-primary",
    },
    {
      icon: CalendarCheck,
      titleKey: "benefit-5-title" as const,
      descKey: "benefit-5-desc" as const,
      bgColor: "bg-secondary",
    },
    {
      icon: Shield,
      titleKey: "benefit-6-title" as const,
      descKey: "benefit-6-desc" as const,
      bgColor: "bg-accent",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {t("benefits-title")}
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            return (
              <Card key={index} className="p-6 bg-gray-light">
                <div className={`w-12 h-12 ${benefit.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                  <IconComponent className="text-white text-xl w-6 h-6" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{t(benefit.titleKey)}</h3>
                <p className="text-gray-600">{t(benefit.descKey)}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
