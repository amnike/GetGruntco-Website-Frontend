import { useLanguage } from "@/hooks/use-language";
import { Card } from "@/components/ui/card";

export function StatsSection() {
  const { t } = useLanguage();

  const stats = [
    { value: "300%", key: "stat-1" as const },
    { value: "85%", key: "stat-2" as const },
    { value: "24/7", key: "stat-3" as const },
    { value: "60%", key: "stat-4" as const },
  ];

  return (
    <section className="py-16 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-gray-600">{t(stat.key)}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
