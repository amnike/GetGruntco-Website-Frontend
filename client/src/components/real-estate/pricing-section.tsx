import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { ConsultationModal } from "@/components/consultation-modal";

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
  
  // Debug logging
  console.log('Real estate plans:', realEstatePlans);

  const handleSelectPlan = (planId: string) => {
    // Map database ID to clean plan name for URL
    const planName = planId === '83cc0c16-84f2-44d0-9240-83dafee46453' ? 'basic' :
                    planId === 'a4272b5c-9be7-4429-b36d-3e6913b0536d' ? 'growth' :
                    planId === '6c50411c-6aef-4bcb-8a34-06a732ab4adf' ? 'custom' : 'plan';
    
    localStorage.setItem('selectedPlan', planId);
    localStorage.setItem('planSource', 'real_estate');
    setLocation(`/re-checkout?plan=${planName}`);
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
              className={`relative ${plan.popular ? 'border-2 border-blue-600 scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-blue-600 text-white px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                  {plan.id === '83cc0c16-84f2-44d0-9240-83dafee46453' ? 'Basic' :
                   plan.id === 'a4272b5c-9be7-4429-b36d-3e6913b0536d' ? 'Growth' :
                   plan.id === '6c50411c-6aef-4bcb-8a34-06a732ab4adf' ? 'Custom' : 
                   plan.title_key}
                </h3>
                <div>
                  {plan.price ? (
                    <div>
                      <span className="text-4xl font-bold text-gray-900">
                        ${plan.price}
                      </span>
                      <span className="text-gray-600 ml-2">/month</span>
                    </div>
                  ) : (
                    <div className="text-2xl font-bold text-gray-900">
                      Custom Pricing
                    </div>
                  )}
                </div>
                <CardDescription className="mt-2">
                  Perfect for {plan.title_key === 'Basic' ? 'individual agents' : 
                            plan.title_key === 'Growth' ? 'growing teams' : 
                            'enterprise brokerages'}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-3 mb-8">
                  {plan.features?.map((feature: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {plan.contactForPricing ? (
                  <ConsultationModal>
                    <Button 
                      variant="outline"
                      className="w-full bg-black text-white hover:bg-gray-800 border-black"
                    >
                      Chat With Sales
                    </Button>
                  </ConsultationModal>
                ) : (
                  <Button 
                    variant="outline"
                    className={`w-full ${plan.popular 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600' 
                      : 'bg-black text-white hover:bg-gray-800 border-black'
                    }`}
                    onClick={() => handleSelectPlan(plan.id)}
                  >
                    Start Free Trial
                  </Button>
                )}
              </CardContent>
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