import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Star } from "lucide-react";

export function PricingSectionGeneral() {
  const { t } = useLanguage();

  const plans = [
    {
      name: "Starter",
      price: 97,
      period: "/month",
      description: "Perfect for small businesses getting started",
      popular: false,
      features: [
        "1,000 conversations/month",
        "WhatsApp & SMS integration",
        "Smart responses",
        "Email support",
        "Dashboard analytics"
      ],
      cta: "Start Free Trial",
      checkout: "https://app.trygrunt.co/login?tab=signup"
    },
    {
      name: "Professional", 
      price: 197,
      period: "/month",
      description: "Best for growing businesses",
      popular: true,
      features: [
        "5,000 conversations/month",
        "All platform integrations",
        "Advanced learning",
        "Priority support",
        "Custom workflows",
        "Lead scoring",
        "Analytics dashboard"
      ],
      cta: "Start Free Trial",
      checkout: "https://app.trygrunt.co/login?tab=signup"
    },
    {
      name: "Enterprise",
      price: 497,
      period: "/month", 
      description: "For large businesses and agencies",
      popular: false,
      features: [
        "Unlimited conversations",
        "Custom integrations",
        "Dedicated account manager",
        "24/7 phone support",
        "Custom training",
        "White-label option",
        "API access",
        "Multiple team seats"
      ],
      cta: "Contact Sales",
      checkout: "https://app.trygrunt.co/login?tab=signup"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <Badge className="mb-4 sm:mb-6 bg-green-100 text-green-700 border-green-200 px-4 py-2 text-sm font-medium">
            <Star className="w-4 h-4 mr-2" />
            Simple, Transparent Pricing
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            Choose Your Plan
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            No setup fees, no long-term contracts. Start free and scale as you grow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`relative hover:shadow-lg transition-shadow duration-300 ${
                plan.popular ? 'border-2 border-primary shadow-lg scale-105' : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1">
                  Most Popular
                </Badge>
              )}
              
              <CardContent className="p-6 sm:p-8">
                <div className="text-center mb-6 sm:mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-3xl sm:text-4xl font-bold text-gray-900">
                      ${plan.price}
                    </span>
                    <span className="text-gray-600 ml-1">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm sm:text-base">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => window.open(plan.checkout, '_blank')}
                  className={`w-full py-3 sm:py-4 text-sm sm:text-base font-semibold ${
                    plan.popular
                      ? 'bg-primary hover:bg-primary/90 text-white'
                      : 'bg-gray-900 hover:bg-gray-800 text-white'
                  }`}
                >
                  {plan.cta}
                </Button>

                <div className="text-center mt-4 text-xs sm:text-sm text-gray-500">
                  7-day free trial • Cancel anytime
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="mt-12 sm:mt-16 text-center">
          <div className="bg-green-50 rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
              30-Day Money-Back Guarantee
            </h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Try Grunt risk-free. If you're not completely satisfied within 30 days, 
              we'll refund every penny. No questions asked.
            </p>
          </div>
        </div>

        {/* FAQ Link */}
        <div className="text-center mt-8 sm:mt-12">
          <p className="text-gray-600">
            Questions? Check out our{" "}
            <a href="#faq-section" className="text-primary hover:underline font-medium">
              frequently asked questions
            </a>{" "}
            or contact our sales team.
          </p>
        </div>
      </div>
    </section>
  );
}