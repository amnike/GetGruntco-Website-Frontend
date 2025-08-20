import { useLanguage } from "@/hooks/use-language";

export function RealEstateStatsSection() {
  const { t } = useLanguage();

  const stats = [
    { value: "300%", label: "Viewing Conversion Increase" },
    { value: "98%", label: "Response Rate" },
    { value: "24/7", label: "Availability" },
    { value: "250%", label: "Lead Reactivation" }
  ];

  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className="text-4xl sm:text-5xl font-bold text-secondary">
                {stat.value}
              </div>
              <div className="text-gray-300 text-lg">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}