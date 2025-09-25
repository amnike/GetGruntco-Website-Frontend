import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, User, Building, CreditCard, Shield, Clock } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { PricingPlan } from "@shared/schema";
import { trackEvent, trackInitiateCheckout, trackPurchase } from "@/components/facebook-pixel";

import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing required Stripe key: VITE_STRIPE_PUBLIC_KEY');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  numberOfLocations: string;
  monthlyPatients: string;
  billingAddress: string;
  city: string;
  postalCode: string;
  country: string;
}

// Payment form component
function PaymentForm({ amount, contactData }: { amount: number, contactData: { email: string, phone: string } }) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsProcessing(true);

    // Save contact data to sessionStorage before redirect
    try {
      sessionStorage.setItem('checkout-contact-data', JSON.stringify(contactData));
    } catch (error) {
      console.error('Error saving contact data:', error);
    }

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + '/checkout-v2?success=true',
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement 
        options={{
          wallets: {
            applePay: 'auto',
            googlePay: 'auto'
          }
        }}
      />
      <Button 
        type="submit" 
        disabled={!stripe || isProcessing}
        className="w-full bg-green-600 hover:bg-green-700"
      >
        {isProcessing ? "Processing..." : `Complete Payment - $${amount}`}
      </Button>
    </form>
  );
}

export default function CheckoutV2() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  
  // Check URL for success parameter on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === 'true' && !paymentSuccess) {
      // Restore contact data from sessionStorage for tracking
      const savedContactData = sessionStorage.getItem('checkout-contact-data');
      if (savedContactData) {
        try {
          const contactData = JSON.parse(savedContactData);
          handlePaymentSuccessWithContactData({ status: 'succeeded' }, contactData);
          // Clean up stored data
          sessionStorage.removeItem('checkout-contact-data');
        } catch (error) {
          console.error('Error parsing stored contact data:', error);
          handlePaymentSuccess({ status: 'succeeded' });
        }
      } else {
        handlePaymentSuccess({ status: 'succeeded' });
      }
      // Clean up URL parameters
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);
  const { toast } = useToast();
  
  // Get plan from URL params, default to Professional plan
  const urlParams = new URLSearchParams(window.location.search);
  const planParam = urlParams.get('plan') || 'plan-pro-title';
  
  // Map clean plan names back to database IDs for real estate plans
  const mapPlanNameToId = (planName: string) => {
    if (planName === 'basic') return '83cc0c16-84f2-44d0-9240-83dafee46453';
    if (planName === 'growth') return 'a4272b5c-9be7-4429-b36d-3e6913b0536d';
    if (planName === 'custom') return '6c50411c-6aef-4bcb-8a34-06a732ab4adf';
    return planName; // Return as-is for dental plans
  };
  
  const selectedPlan = localStorage.getItem('selectedPlan') || mapPlanNameToId(planParam);
  
  // Detect if coming from real estate (V2 is always dental)
  const isRealEstate = false;

  const { data: plans = [], isLoading } = useQuery<PricingPlan[]>({
    queryKey: ['/api/pricing-plans'],
  });

  // Set page title and ensure page starts at top on initial load
  useEffect(() => {
    document.title = "Checkout | WhatsApp AI Agent for Restaurants";
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  // Create payment intent when reaching payment step
  useEffect(() => {
    if (currentStep === 3 && !clientSecret && !paymentSuccess) {
      createPaymentIntent();
    }
  }, [currentStep]);

  const createPaymentIntent = async () => {
    try {
      // Find the actual plan object using the selectedPlan ID
      const currentPlan = plans.find(p => p.id === selectedPlan) || plans[0];
      
      // Track checkout initiation with Facebook Pixel
      const initData = trackInitiateCheckout({
        value: setupFeeDiscounted,
        currency: 'USD',
        content_type: 'product'
      });
      
      // Send to Conversion API for server-side tracking
      try {
        await apiRequest("POST", "/api/facebook/track-initiate-checkout", {
          value: setupFeeDiscounted,
          currency: 'USD',
          email: formData.email,
          phone: formData.phone,
          ...initData
        });
      } catch (error) {
        console.log('Facebook server tracking error (non-critical):', error);
      }
      
      const response = await apiRequest("POST", "/api/create-payment-setup", {
        customer_info: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          business_name: formData.businessName,
          plan_id: selectedPlan,
          plan_title: currentPlan?.titleKey || "Professional",
          monthly_amount: currentPlan?.price || "97",
          setup_amount: setupFeeDiscounted.toString(),
          phone: formData.phone
        }
      });

      if (response.ok) {
        const data = await response.json();
        setClientSecret(data.clientSecret);
      } else {
        toast({
          title: "Payment Setup Error",
          description: "Failed to initialize payment. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Payment Setup Error", 
        description: "Failed to initialize payment. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handlePaymentSuccess = async (paymentIntent: any) => {
    // Track purchase with Facebook Pixel
    const purchaseData = trackPurchase(setupFeeDiscounted, 'USD', {
      content_type: 'product'
    });
    
    // Send to Conversion API for server-side tracking
    try {
      await apiRequest("POST", "/api/facebook/track-purchase", {
        value: setupFeeDiscounted,
        currency: 'USD',
        email: formData.email,
        phone: formData.phone,
        ...purchaseData
      });
    } catch (error) {
      console.log('Facebook server tracking error (non-critical):', error);
    }
    
    setPaymentSuccess(true);
    // Could redirect to success page here
  };

  const handlePaymentSuccessWithContactData = async (paymentIntent: any, contactData: any) => {
    // Track purchase with Facebook Pixel
    const purchaseData = trackPurchase(setupFeeDiscounted, 'USD', {
      content_type: 'product'
    });
    
    // Send to Conversion API for server-side tracking with restored contact data
    try {
      await apiRequest("POST", "/api/facebook/track-purchase", {
        value: setupFeeDiscounted,
        currency: 'USD',
        email: contactData.email,
        phone: contactData.phone,
        ...purchaseData
      });
    } catch (error) {
      console.log('Facebook server tracking error (non-critical):', error);
    }
    
    setPaymentSuccess(true);
  };

  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    businessName: "",
    businessType: "",
    numberOfLocations: "",
    monthlyPatients: "",
    billingAddress: "",
    city: "",
    postalCode: "",
    country: "",
  });

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Validation functions
  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone: string) => {
    return /^[\+]?[\s\-\(\)]*([0-9][\s\-\(\)]*){10,}$/.test(phone.replace(/\s/g, ''));
  };

  const validatePostalCode = (postalCode: string) => {
    return /^[A-Za-z0-9\s\-]{3,}$/.test(postalCode);
  };

  const getStepErrors = (step: number) => {
    const stepErrors: string[] = [];
    
    switch (step) {
      case 1:
        if (!formData.firstName.trim() || formData.firstName.trim().length < 2) {
          stepErrors.push('First name must be at least 2 characters');
        }
        if (!formData.lastName.trim() || formData.lastName.trim().length < 2) {
          stepErrors.push('Last name must be at least 2 characters');
        }
        if (!formData.email.trim()) {
          stepErrors.push('Email is required');
        } else if (!validateEmail(formData.email)) {
          stepErrors.push('Please enter a valid email address');
        }
        if (!formData.phone.trim()) {
          stepErrors.push('Phone number is required');
        } else if (!validatePhone(formData.phone)) {
          stepErrors.push('Please enter a valid phone number');
        }
        break;
      case 2:
        if (!formData.businessName.trim() || formData.businessName.trim().length < 2) {
          stepErrors.push('Business name must be at least 2 characters');
        }
        if (!formData.businessType) {
          stepErrors.push('Please select a business type');
        }
        if (!formData.numberOfLocations) {
          stepErrors.push('Please select number of locations');
        }
        if (!formData.monthlyPatients) {
          stepErrors.push('Please select monthly patient range');
        }
        break;
      case 3:
        if (!formData.billingAddress?.trim() || formData.billingAddress.trim().length < 5) {
          stepErrors.push('Billing address must be at least 5 characters');
        }
        if (!formData.city?.trim() || formData.city.trim().length < 2) {
          stepErrors.push('City must be at least 2 characters');
        }
        if (!validatePostalCode(formData.postalCode)) {
          stepErrors.push('Please enter a valid postal code');
        }
        if (!formData.country) {
          stepErrors.push('Please select a country');
        }
        break;
    }
    
    return stepErrors;
  };

  const nextStep = () => {
    const stepErrors = getStepErrors(currentStep);
    
    if (stepErrors.length === 0) {
      setErrors([]);
      if (currentStep < 3) setCurrentStep(currentStep + 1);
    } else {
      setErrors(stepErrors);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    // This function is no longer used for step 3 (payment)
    // Payment is handled by the PaymentForm component
    const stepErrors = getStepErrors(currentStep);
    
    if (stepErrors.length === 0) {
      setErrors([]);
    } else {
      setErrors(stepErrors);
    }
  };

  // Get selected plan data - V2 handles restaurant plans differently
  const currentPlan = (() => {
    // For restaurant plans, create a mock plan based on the selected plan parameter
    if (selectedPlan === 'restaurant-starter') {
      return {
        id: 'restaurant-starter',
        titleKey: 'Restaurant Starter',
        price: '97',
        features: ['500 conversations/month', 'WhatsApp integration', 'Basic reservation system', 'Menu Q&A'],
        popular: false,
        contactForPricing: false,
        variant: 'restaurant'
      };
    } else if (selectedPlan === 'restaurant-pro') {
      return {
        id: 'restaurant-pro',
        titleKey: 'Restaurant Professional',
        price: '197',
        features: ['2,000 conversations/month', 'Multi-channel support', 'Advanced booking system', 'Daily specials promotion', 'Analytics dashboard'],
        popular: true,
        contactForPricing: false,
        variant: 'restaurant'
      };
    } else if (selectedPlan === 'restaurant-enterprise') {
      return {
        id: 'restaurant-enterprise',
        titleKey: 'Restaurant Enterprise',
        price: '497',
        features: ['Unlimited conversations', 'Multiple locations', 'Custom integrations', 'Priority support', 'White-label option'],
        popular: false,
        contactForPricing: false,
        variant: 'restaurant'
      };
    }
    
    // Fallback to professional plan
    return {
      id: 'restaurant-pro',
      titleKey: 'Restaurant Professional',
      price: '197',
      features: ['2,000 conversations/month', 'Multi-channel support', 'Advanced booking system', 'Daily specials promotion', 'Analytics dashboard'],
      popular: true,
      contactForPricing: false,
      variant: 'restaurant'
    };
  })();
  
  const setupFeeOriginal = 119.99;
  const setupFeeDiscounted = 19.99;
  const setupDiscount = setupFeeOriginal - setupFeeDiscounted;
  const monthlyPrice = currentPlan ? parseFloat(currentPlan.price || "0") : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading pricing information...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs sm:text-sm">🍽️</span>
              </div>
              <span className="text-lg sm:text-xl font-bold text-gray-900">RestaurantAI</span>
            </div>
            <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-gray-600">
              <Shield className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">SSL Secured Checkout</span>
              <span className="sm:hidden">Secure</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Left Side - Form */}
          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center justify-between sm:justify-start sm:space-x-4 mb-6 sm:mb-8">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium ${
                    step <= currentStep 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {step < currentStep ? <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4" /> : step}
                  </div>
                  <div className="ml-1 sm:ml-2 text-xs sm:text-sm font-medium text-gray-600">
                    <span className="hidden sm:inline">
                      {step === 1 && "Personal"}
                      {step === 2 && "Business"} 
                      {step === 3 && "Payment"}
                    </span>
                    <span className="sm:hidden">
                      {step === 1 && "Info"}
                      {step === 2 && "Business"}
                      {step === 3 && "Pay"}
                    </span>
                  </div>
                  {step < 3 && <div className="w-6 sm:w-12 h-px bg-gray-300 ml-2 sm:ml-4" />}
                </div>
              ))}
            </div>

            <Card>
              <CardHeader className="pb-4 sm:pb-6">
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  {currentStep === 1 && <><User className="w-4 h-4 sm:w-5 sm:h-5" /> Personal Information</>}
                  {currentStep === 2 && <><Building className="w-4 h-4 sm:w-5 sm:h-5" /> Business Details</>}
                  {currentStep === 3 && <><CreditCard className="w-4 h-4 sm:w-5 sm:h-5" /> Payment Information</>}
                </CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  {currentStep === 1 && "Let's start with your contact details"}
                  {currentStep === 2 && "Tell us about your dental practice"}
                  {currentStep === 3 && "Complete your order securely"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 px-4 sm:px-6">
                {/* Error Messages */}
                {errors.length > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="ml-3">
                        <h3 className="text-sm font-medium text-red-800">Please correct the following errors:</h3>
                        <div className="mt-2 text-sm text-red-700">
                          <ul className="list-disc space-y-1 pl-5">
                            {errors.map((error, index) => (
                              <li key={index}>{error}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => updateFormData('firstName', e.target.value)}
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => updateFormData('lastName', e.target.value)}
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateFormData('email', e.target.value)}
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => updateFormData('phone', e.target.value)}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </>
                )}

                {/* Step 2: Business Information */}
                {currentStep === 2 && (
                  <>
                    <div>
                      <Label htmlFor="businessName">Business Name *</Label>
                      <Input
                        id="businessName"
                        value={formData.businessName}
                        onChange={(e) => updateFormData('businessName', e.target.value)}
                        placeholder="Your Dental Practice"
                      />
                    </div>
                    <div>
                      <Label htmlFor="businessType">Business Type *</Label>
                      <Select value={formData.businessType} onValueChange={(value) => updateFormData('businessType', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select business type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general-dentistry">General Dentistry</SelectItem>
                          <SelectItem value="orthodontics">Orthodontics</SelectItem>
                          <SelectItem value="oral-surgery">Oral Surgery</SelectItem>
                          <SelectItem value="periodontist">Periodontist</SelectItem>
                          <SelectItem value="endodontist">Endodontist</SelectItem>
                          <SelectItem value="pediatric-dentistry">Pediatric Dentistry</SelectItem>
                          <SelectItem value="cosmetic-dentistry">Cosmetic Dentistry</SelectItem>
                          <SelectItem value="dental-implants">Dental Implants</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="numberOfLocations">Number of Locations *</Label>
                      <Select value={formData.numberOfLocations} onValueChange={(value) => updateFormData('numberOfLocations', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select number of locations" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 Location</SelectItem>
                          <SelectItem value="2-3">2-3 Locations</SelectItem>
                          <SelectItem value="4-10">4-10 Locations</SelectItem>
                          <SelectItem value="10+">10+ Locations</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="monthlyPatients">Monthly Patients *</Label>
                      <Select value={formData.monthlyPatients} onValueChange={(value) => updateFormData('monthlyPatients', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select monthly patient range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0-50">0-50 Patients</SelectItem>
                          <SelectItem value="50-100">50-100 Patients</SelectItem>
                          <SelectItem value="100-200">100-200 Patients</SelectItem>
                          <SelectItem value="200-500">200-500 Patients</SelectItem>
                          <SelectItem value="500+">500+ Patients</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}

                {/* Step 3: Payment Information */}
                {currentStep === 3 && (
                  <>

                    {/* Accepted Payment Methods */}
                    <div className="mb-6">
                      <div className="p-3 bg-gray-50 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <span className="text-sm font-medium text-gray-700">Accepted Payment Methods</span>
                        <div className="flex items-center gap-3">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="Visa" className="h-6 w-auto" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mastercard_2019_logo.svg/2560px-Mastercard_2019_logo.svg.png" alt="Mastercard" className="h-6 w-auto" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/American_Express_logo_%282018%29.svg/2560px-American_Express_logo_%282018%29.svg.png" alt="American Express" className="h-6 w-auto" />
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/57/Discover_Card_logo.svg/2560px-Discover_Card_logo.svg.png" alt="Discover" className="h-6 w-auto" />
                        </div>
                      </div>
                    </div>

                    {/* Billing Address */}
                    <div className="space-y-4 mb-6">
                      <h3 className="font-medium text-gray-900">Billing Address</h3>
                      <div>
                        <Label htmlFor="billingAddress">Street Address *</Label>
                        <Input
                          id="billingAddress"
                          value={formData.billingAddress}
                          onChange={(e) => updateFormData('billingAddress', e.target.value)}
                          placeholder="123 Main Street"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="city">City *</Label>
                          <Input
                            id="city"
                            value={formData.city}
                            onChange={(e) => updateFormData('city', e.target.value)}
                            placeholder="New York"
                          />
                        </div>
                        <div>
                          <Label htmlFor="postalCode">Postal Code *</Label>
                          <Input
                            id="postalCode"
                            value={formData.postalCode}
                            onChange={(e) => updateFormData('postalCode', e.target.value)}
                            placeholder="10001"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="country">Country *</Label>
                        <Select value={formData.country} onValueChange={(value) => updateFormData('country', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select country" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="US">United States</SelectItem>
                            <SelectItem value="CA">Canada</SelectItem>
                            <SelectItem value="GB">United Kingdom</SelectItem>
                            <SelectItem value="AU">Australia</SelectItem>
                            <SelectItem value="DE">Germany</SelectItem>
                            <SelectItem value="FR">France</SelectItem>
                            <SelectItem value="ES">Spain</SelectItem>
                            <SelectItem value="IT">Italy</SelectItem>
                            <SelectItem value="NL">Netherlands</SelectItem>
                            <SelectItem value="SE">Sweden</SelectItem>
                            <SelectItem value="NO">Norway</SelectItem>
                            <SelectItem value="DK">Denmark</SelectItem>
                            <SelectItem value="FI">Finland</SelectItem>
                            <SelectItem value="BE">Belgium</SelectItem>
                            <SelectItem value="AT">Austria</SelectItem>
                            <SelectItem value="CH">Switzerland</SelectItem>
                            <SelectItem value="IE">Ireland</SelectItem>
                            <SelectItem value="NZ">New Zealand</SelectItem>
                            <SelectItem value="JP">Japan</SelectItem>
                            <SelectItem value="SG">Singapore</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Payment Form */}
                    {clientSecret && (
                      <Elements stripe={stripePromise} options={{ clientSecret }}>
                        <PaymentForm 
                          amount={setupFeeDiscounted} 
                          contactData={{ email: formData.email, phone: formData.phone }}
                        />
                      </Elements>
                    )}
                  </>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    className={currentStep === 1 ? "invisible" : ""}
                  >
                    Previous
                  </Button>
                  {currentStep < 3 ? (
                    <Button type="button" onClick={nextStep} className="bg-primary hover:bg-primary/90">
                      Next Step
                    </Button>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Pricing */}
          <div className="space-y-4 sm:space-y-6">
            <Card className="lg:sticky lg:top-4">
              <CardHeader className="pb-4 sm:pb-6">
                <CardTitle className="text-lg sm:text-xl">Order Summary</CardTitle>
                <CardDescription className="text-sm sm:text-base">Your WhatsApp AI agent subscription</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 px-4 sm:px-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">
                        {currentPlan ? currentPlan.titleKey : 'Select a Plan'}
                      </h3>
                      <p className="text-sm text-gray-600">WhatsApp AI Agent for Restaurants</p>
                    </div>
                    {currentPlan?.popular && <Badge variant="secondary">Most Popular</Badge>}
                  </div>

                  {currentPlan && (
                    <div className="space-y-2 text-sm">
                      {currentPlan.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <Separator />

                  {currentPlan && !currentPlan.contactForPricing && (
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Setup fee (one-time)</span>
                        <div className="text-right">
                          <span className="text-gray-500 line-through">${setupFeeOriginal}</span>
                          <span className="ml-2 font-semibold text-green-600">
                            ${setupFeeDiscounted}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span>Monthly subscription</span>
                        <span className="font-semibold">${monthlyPrice}/month</span>
                      </div>
                      <div className="flex justify-between text-green-600">
                        <span>Limited time discount</span>
                        <span>-$100</span>
                      </div>
                    </div>
                  )}

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Due today</span>
                    <span>${setupFeeDiscounted}</span>
                  </div>

                  <div className="text-sm text-gray-600">
                    Then ${monthlyPrice}/month starting {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}. Cancel anytime.
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-green-700 font-semibold mb-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Limited Time Offer</span>
                    </div>
                    <p className="text-sm text-green-600">
                      Save $100 on setup fee. This offer expires in 24 hours!
                    </p>
                  </div>

                  <div className="text-center pt-4">
                    <div className="flex flex-col items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-5 h-5 text-blue-500" />
                      <span className="leading-relaxed">You won't be charged monthly subscription until after the 7 day free trial period</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-2">
                  <h3 className="font-semibold">Need help?</h3>
                  <p className="text-sm text-gray-600">
                    Questions about setup or pricing? Our team is here to help.
                  </p>
                  <p className="text-sm font-medium text-primary">
                    support@getgrunt.co
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}