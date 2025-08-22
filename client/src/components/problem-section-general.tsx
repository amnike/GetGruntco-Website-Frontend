import { useLanguage } from "@/hooks/use-language";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, MessageSquare, TrendingDown, AlertTriangle } from "lucide-react";

export function ProblemSectionGeneral() {
  const { t } = useLanguage();

  const problems = [
    {
      icon: MessageSquare,
      title: "Missed Customer Inquiries",
      description: "Every unanswered message is a potential sale walking away to your competitors.",
      stat: "73% of customers expect a response within 1 hour",
      color: "text-red-500",
      bgColor: "bg-red-50"
    },
    {
      icon: Clock,
      title: "Limited Business Hours",
      description: "Customers need help 24/7, but you can't be available around the clock.",
      stat: "40% of inquiries happen outside business hours",
      color: "text-orange-500",
      bgColor: "bg-orange-50"
    },
    {
      icon: TrendingDown,
      title: "Lost Revenue",
      description: "Slow response times and missed opportunities directly impact your bottom line.",
      stat: "Average business loses $75,000/year from poor customer service",
      color: "text-purple-500",
      bgColor: "bg-purple-50"
    },
    {
      icon: AlertTriangle,
      title: "Staff Overwhelm",
      description: "Your team is stretched thin answering repetitive questions instead of focusing on growth.",
      stat: "60% of customer questions are repetitive",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            Are You Losing Customers Every Day?
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Most businesses unknowingly lose thousands in revenue due to poor customer communication
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {problems.map((problem, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-none">
              <CardContent className="p-6 sm:p-8 text-center">
                <div className={`w-16 h-16 ${problem.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6`}>
                  <problem.icon className={`w-8 h-8 ${problem.color}`} />
                </div>
                <h3 className="font-bold text-lg sm:text-xl text-gray-900 mb-3 sm:mb-4">
                  {problem.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base mb-4 sm:mb-6 leading-relaxed">
                  {problem.description}
                </p>
                <div className={`text-xs sm:text-sm font-semibold ${problem.color} bg-white px-3 py-2 rounded-full inline-block`}>
                  {problem.stat}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              What if you could capture every opportunity?
            </h3>
            <p className="text-gray-600 text-base sm:text-lg">
              Our AI agents work 24/7 across all platforms, ensuring no customer ever goes unanswered
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}