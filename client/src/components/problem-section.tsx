import { useLanguage } from "@/hooks/use-language";
import { Clock, UserX, Bed } from "lucide-react";

export function ProblemSection() {
  const { t } = useLanguage();

  const problems = [
    {
      icon: Clock,
      titleKey: "problem-1-title" as const,
      descKey: "problem-1-desc" as const,
    },
    {
      icon: UserX,
      titleKey: "problem-2-title" as const,
      descKey: "problem-2-desc" as const,
    },
    {
      icon: Bed,
      titleKey: "problem-3-title" as const,
      descKey: "problem-3-desc" as const,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {t("problem-title")}
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => {
            const IconComponent = problem.icon;
            return (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="h-8 w-8 text-red-500" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{t(problem.titleKey)}</h3>
                <p className="text-gray-600">{t(problem.descKey)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
