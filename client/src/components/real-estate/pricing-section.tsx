import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Check } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";

export default function RealEstatePricingSection() {
  const [, setLocation] = useLocation();

  const { data: pricingPlans, isLoading } = useQuery({
    queryKey: ['/api/pricing-plans'],
    queryFn: async () => {
      const response = await fetch('/api/pricing-plans');
      if (!response.ok) throw new Error('Failed to fetch pricing plans');
      return response.json();
    },
  });

  const realEstatePlans = pricingPlans?.filter((plan: any) => plan.variant === 'real_estate') || [];

  const handleSelectPlan = (planId: string) => {
    localStorage.setItem('selectedPlan', planId);
    localStorage.setItem('planSource', 'real_estate');
    setLocation(`/re-checkout?plan=${planId}`);
  };

  if (isLoading) {
    return (
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Start with a 7-day trial. Setup assistance included.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {realEstatePlans
            .sort((a: any, b: any) => a.display_order - b.display_order)
            .map((plan: any) => (
            <Card 
              key={plan.id} 
              className={`p-8 relative ${
                plan.popular ? 'border-2 border-primary shadow-xl' : 'shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-white px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">
                  {plan.title_key === 'Basic' ? 'Basic' : 
                   plan.title_key === 'Growth' ? 'Growth' : 
                   plan.title_key === 'Custom' ? 'Enterprise' : plan.title_key}
                </h3>
                {plan.contact_for_pricing ? (
                  <div className="text-2xl font-bold text-gray-900 mb-6">
                    Custom Pricing
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <span className="text-4xl font-bold text-primary">${plan.price}</span>
                      <span className="text-xl text-gray-500 line-through">${plan.original_price || plan.price + 100}</span>
                    </div>
                    <div className="text-gray-600 mb-6 text-center">
                      per month
                    </div>
                  </>
                )}
                <ul className="text-left space-y-3 mb-8">
                  {plan.features?.map((feature: string, index: number) => (
                    <li key={index} className="flex items-center">
                      <Check className="text-primary mr-3 w-4 h-4" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  variant="outline"
                  className={`w-full ${plan.popular 
                    ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600' 
                    : 'bg-black text-white hover:bg-gray-800 border-black'
                  }`}
                  onClick={() => handleSelectPlan(plan.id)}
                >
                  {plan.contact_for_pricing ? "Contact for Pricing" : "Start Free Trial"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-sm text-gray-600 mb-2">
            All plans include 7-day free trial • Setup assistance included
          </p>
          <p className="text-sm text-gray-600">
            Cancel anytime • No long-term contracts
          </p>
        </div>
      </div>
    </section>
  );
}