import { useLanguage } from "@/hooks/use-language";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { useLocation } from "wouter";

export function PricingSection() {
  const { t } = useLanguage();
  const [, navigate] = useLocation();

  const plans = [
    {
      titleKey: "plan-starter-title" as const,
      price: "$99",
      originalPrice: "$199",
      periodKey: "plan-starter-period" as const,
      features: [
        "plan-starter-feature-1" as const,
        "plan-starter-feature-2" as const,
        "plan-starter-feature-3" as const,
        "plan-starter-feature-4" as const,
        "plan-starter-feature-5" as const,
        "plan-starter-feature-6" as const,
      ],
      ctaKey: "plan-starter-cta" as const,
      variant: "secondary" as const,
    },
    {
      titleKey: "plan-pro-title" as const,
      price: "$199",
      originalPrice: "$399",
      periodKey: "plan-pro-period" as const,
      features: [
        "plan-pro-feature-1" as const,
        "plan-pro-feature-2" as const,
        "plan-pro-feature-3" as const,
        "plan-pro-feature-4" as const,
        "plan-pro-feature-5" as const,
        "plan-pro-feature-6" as const,
        "plan-pro-feature-7" as const,
        "plan-pro-feature-8" as const,
      ],
      ctaKey: "plan-pro-cta" as const,
      variant: "default" as const,
      popular: true,
    },
    {
      titleKey: "plan-enterprise-title" as const,
      price: null,
      originalPrice: null,
      periodKey: "plan-enterprise-period" as const,
      features: [
        "plan-enterprise-feature-1" as const,
        "plan-enterprise-feature-2" as const,
        "plan-enterprise-feature-3" as const,
        "plan-enterprise-feature-4" as const,
        "plan-enterprise-feature-5" as const,
        "plan-enterprise-feature-6" as const,
        "plan-enterprise-feature-7" as const,
        "plan-enterprise-feature-8" as const,
        "plan-enterprise-feature-9" as const,
      ],
      ctaKey: "plan-enterprise-cta" as const,
      variant: "secondary" as const,
      contactForPricing: true,
    },
  ];

  return (
    <section className="py-20 bg-gray-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <span className="animate-pulse">🔥</span>
            {t("limited-time-badge")}
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {t("pricing-title")}
          </h2>
          <p className="text-xl text-gray-600">
            {t("pricing-subtitle")}
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`p-8 relative ${
                plan.popular ? 'border-2 border-primary shadow-xl' : 'shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-white px-4 py-1">
                    {t("most-popular")}
                  </Badge>
                </div>
              )}
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">{t(plan.titleKey)}</h3>
                {plan.contactForPricing ? (
                  <div className="text-2xl font-bold text-gray-900 mb-6">
                    {t("contact-for-pricing")}
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <span className="text-4xl font-bold text-primary">{plan.price}</span>
                      <span className="text-xl text-gray-500 line-through">{plan.originalPrice}</span>
                    </div>
                    <div className="text-gray-600 mb-6 text-center">
                      {t(plan.periodKey)}
                    </div>
                  </>
                )}
                <ul className="text-left space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="text-primary mr-3 w-4 h-4" />
                      <span>{t(feature)}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={plan.variant}
                  onClick={() => navigate('/checkout')}
                  className={`w-full py-3 font-semibold transition-colors duration-200 ${
                    plan.variant === 'default' 
                      ? 'bg-primary text-white hover:bg-primary-dark' 
                      : plan.titleKey === 'plan-enterprise-title'
                      ? 'bg-primary text-white hover:bg-primary-dark'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  {t(plan.ctaKey)}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
