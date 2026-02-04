import { useLanguage } from "@/hooks/use-language";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import type { PricingPlan } from "@shared/schema";
import { ConsultationModal } from "@/components/consultation-modal";

export function PricingSection() {
  const { t } = useLanguage();
  const [, navigate] = useLocation();

  const { data: plans = [], isLoading } = useQuery<PricingPlan[]>({
    queryKey: ['/api/pricing-plans'],
  });

  if (isLoading) {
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
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-8 animate-pulse">
                <div className="h-6 bg-gray-200 rounded mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-6"></div>
                <div className="space-y-3 mb-8">
                  {[1, 2, 3, 4, 5].map((j) => (
                    <div key={j} className="h-4 bg-gray-200 rounded"></div>
                  ))}
                </div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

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
          {plans
            .filter(plan => plan.variant === 'secondary' || plan.variant === 'default')
            .sort((a, b) => a.displayOrder - b.displayOrder)
            .map((plan, index) => (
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
                <h3 className="text-xl font-semibold mb-4">{t(plan.titleKey as any)}</h3>
                {plan.contactForPricing ? (
                  <div className="text-2xl font-bold text-gray-900 mb-6">
                    {t("contact-for-pricing")}
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <span className="text-4xl font-bold text-primary">${plan.price}</span>
                      <span className="text-xl text-gray-500 line-through">${plan.originalPrice}</span>
                    </div>
                    <div className="text-gray-600 mb-6 text-center">
                      {t(plan.periodKey as any)}
                    </div>
                  </>
                )}
                <ul className="text-left space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Check className="text-primary mr-3 w-4 h-4" />
                      <span>{t(feature as any)}</span>
                    </li>
                  ))}
                </ul>
                {plan.titleKey === 'plan-enterprise-title' ? (
                  <ConsultationModal>
                    <Button 
                      variant="default"
                      className="w-full py-3 font-semibold transition-colors duration-200 bg-primary text-white hover:bg-primary-dark"
                    >
                      {t(plan.ctaKey as any)}
                    </Button>
                  </ConsultationModal>
                ) : (
                  <Button 
                    variant={plan.variant as any}
                    onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=signup'}
                    className={`w-full py-3 font-semibold transition-colors duration-200 ${
                      plan.variant === 'default' 
                        ? 'bg-primary text-white hover:bg-primary-dark' 
                        : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    }`}
                  >
                    {t(plan.ctaKey as any)}
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
