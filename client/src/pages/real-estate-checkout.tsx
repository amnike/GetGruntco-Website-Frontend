import { useState, useEffect } from 'react';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ArrowLeft, Shield, CreditCard, CheckCircle } from "lucide-react";
import { useLocation } from "wouter";

// Trust badges for payment security
const PaymentLogos = () => (
  <div className="flex items-center justify-center gap-4 mt-6 p-4 bg-gray-50 rounded-lg">
    <div className="flex items-center gap-2 text-sm text-gray-600">
      <Shield className="h-4 w-4" />
      <span>Secured by Stripe</span>
    </div>
    <div className="flex gap-3">
      <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" className="h-6 w-auto" />
      <img src="https://img.icons8.com/color/48/mastercard.png" alt="Mastercard" className="h-6 w-auto" />
      <img src="https://img.icons8.com/color/48/amex.png" alt="American Express" className="h-6 w-auto" />
      <img src="https://img.icons8.com/color/48/discover.png" alt="Discover" className="h-6 w-auto" />
    </div>
  </div>
);

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface CheckoutFormProps {
  clientSecret: string;
  planDetails: any;
  businessInfo: {
    businessName: string;
    businessType: string;
    agentsCount: string;
    avgCommission: string;
    monthlyListings: string;
    email: string;
    phone: string;
    fullName: string;
  };
}

const CheckoutForm = ({ clientSecret, planDetails, businessInfo }: CheckoutFormProps) => {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/payment-success`,
        },
        redirect: 'if_required'
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        // Save business info and redirect to success
        await apiRequest("POST", "/api/leads", businessInfo);
        toast({
          title: "Payment Successful!",
          description: "Your account is being set up. We'll contact you within 24 hours.",
        });
        setLocation('/payment-success');
      }
    } catch (err: any) {
      toast({
        title: "Payment Error",
        description: err.message || "An error occurred during payment processing.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white p-6 rounded-lg border">
        <h3 className="font-semibold mb-4">Payment Information</h3>
        <PaymentElement />
        <PaymentLogos />
      </div>
      
      <Button 
        type="submit" 
        disabled={!stripe || isProcessing}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold"
      >
        {isProcessing ? (
          <div className="flex items-center gap-2">
            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
            Processing...
          </div>
        ) : (
          `Complete Payment - $19.99`
        )}
      </Button>
      
      <p className="text-center text-sm text-gray-600">
        Your subscription starts with a 7-day trial period
      </p>
    </form>
  );
};

export default function RealEstateCheckout() {
  const [, setLocation] = useLocation();
  const [clientSecret, setClientSecret] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [businessInfo, setBusinessInfo] = useState({
    businessName: '',
    businessType: '',
    agentsCount: '',
    avgCommission: '',
    monthlyListings: '',
    email: '',
    phone: '',
    fullName: ''
  });

  useEffect(() => {
    // Get selected plan from URL params or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const planId = urlParams.get('plan') || localStorage.getItem('selectedRealEstatePlan');
    
    if (planId) {
      // Fetch plan details and create payment intent
      Promise.all([
        fetch(`/api/pricing-plans`).then(res => res.json()),
        apiRequest("POST", "/api/create-payment-intent", { amount: 19.99 })
      ]).then(([plansResponse, paymentResponse]) => {
        const plans = plansResponse;
        const plan = plans.find((p: any) => p.id === planId && p.variant === 'real_estate');
        if (plan) {
          setSelectedPlan(plan);
        }
        setClientSecret(paymentResponse.clientSecret);
      });
    }
  }, []);

  const handleBusinessInfoChange = (field: string, value: string) => {
    setBusinessInfo(prev => ({ ...prev, [field]: value }));
  };

  if (!clientSecret || !selectedPlan) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => setLocation('/real-estate')}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Plans
          </Button>
          <h1 className="text-3xl font-bold text-gray-900">Complete Your Setup</h1>
          <p className="text-gray-600 mt-2">Start your 7-day trial with SalesAgent AI</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Business Information */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Real Estate Business Information</CardTitle>
                <CardDescription>
                  Help us customize your AI agent for your real estate business
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="businessName">Business/Agency Name</Label>
                  <Input
                    id="businessName"
                    value={businessInfo.businessName}
                    onChange={(e) => handleBusinessInfoChange('businessName', e.target.value)}
                    placeholder="e.g., Premier Realty Group"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="businessType">Business Type</Label>
                  <Select onValueChange={(value) => handleBusinessInfoChange('businessType', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your business type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="independent-agent">Independent Agent</SelectItem>
                      <SelectItem value="real-estate-team">Real Estate Team</SelectItem>
                      <SelectItem value="brokerage">Brokerage</SelectItem>
                      <SelectItem value="property-management">Property Management</SelectItem>
                      <SelectItem value="commercial-real-estate">Commercial Real Estate</SelectItem>
                      <SelectItem value="real-estate-investment">Real Estate Investment</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="agentsCount">Number of Agents</Label>
                    <Select onValueChange={(value) => handleBusinessInfoChange('agentsCount', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Just me</SelectItem>
                        <SelectItem value="2-5">2-5 agents</SelectItem>
                        <SelectItem value="6-10">6-10 agents</SelectItem>
                        <SelectItem value="11-25">11-25 agents</SelectItem>
                        <SelectItem value="26-50">26-50 agents</SelectItem>
                        <SelectItem value="50+">50+ agents</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="avgCommission">Avg. Commission per Sale</Label>
                    <Select onValueChange={(value) => handleBusinessInfoChange('avgCommission', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="under-5k">Under $5K</SelectItem>
                        <SelectItem value="5k-10k">$5K - $10K</SelectItem>
                        <SelectItem value="10k-15k">$10K - $15K</SelectItem>
                        <SelectItem value="15k-25k">$15K - $25K</SelectItem>
                        <SelectItem value="25k+">$25K+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="monthlyListings">Monthly Leads/Inquiries</Label>
                  <Select onValueChange={(value) => handleBusinessInfoChange('monthlyListings', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Approximate monthly volume" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-50">Under 50</SelectItem>
                      <SelectItem value="50-100">50-100</SelectItem>
                      <SelectItem value="100-250">100-250</SelectItem>
                      <SelectItem value="250-500">250-500</SelectItem>
                      <SelectItem value="500+">500+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={businessInfo.fullName}
                    onChange={(e) => handleBusinessInfoChange('fullName', e.target.value)}
                    placeholder="Your full name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Business Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={businessInfo.email}
                    onChange={(e) => handleBusinessInfoChange('email', e.target.value)}
                    placeholder="your@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={businessInfo.phone}
                    onChange={(e) => handleBusinessInfoChange('phone', e.target.value)}
                    placeholder="(555) 123-4567"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Plan Summary & Payment */}
          <div className="space-y-6">
            {/* Plan Summary */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    {selectedPlan.title_key}
                    {selectedPlan.popular && (
                      <Badge className="bg-blue-600">Most Popular</Badge>
                    )}
                  </CardTitle>
                  <div className="text-right">
                    {selectedPlan.price ? (
                      <div>
                        <span className="text-2xl font-bold">${selectedPlan.price}</span>
                        <span className="text-gray-600">/month</span>
                      </div>
                    ) : (
                      <span className="text-xl font-semibold text-gray-700">Custom Pricing</span>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {selectedPlan.features?.map((feature: string, index: number) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Setup Fee Card */}
            <Card className="border-2 border-blue-200 bg-blue-50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-800">
                  <CreditCard className="h-5 w-5" />
                  Setup & Trial Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Setup Fee (DUE TODAY)</span>
                    <span className="font-semibold">$19.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span>7-Day Trial Period</span>
                    <span className="text-green-600 font-medium">FREE</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Monthly billing starts</span>
                    <span>7 days from today</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Due Today</span>
                    <span>$19.99</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Form */}
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm 
                clientSecret={clientSecret} 
                planDetails={selectedPlan}
                businessInfo={businessInfo}
              />
            </Elements>
          </div>
        </div>
      </div>
    </div>
  );
}