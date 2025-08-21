import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Clock, Shield, CreditCard, Building, User, Phone, Mail, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { PricingPlan } from "@shared/schema";
import { loadStripe } from '@stripe/stripe-js';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('VITE_STRIPE_PUBLIC_KEY environment variable is required');
}
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface FormData {
  // Personal Information
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  
  // Business Information
  businessName: string;
  businessType: string;
  numberOfLocations: string;
  monthlyPatients: string;
  
  // Payment Information
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  billingAddress: string;
  city: string;
  postalCode: string;
  country: string;
}

// Stripe Payment Form Component
function PaymentForm({ 
  onPaymentSuccess, 
  customerData, 
  amount 
}: { 
  onPaymentSuccess: (paymentIntent: any) => void;
  customerData: FormData;
  amount: number;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const { toast } = useToast();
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
        redirect: 'if_required',
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive",
        });
        setIsProcessing(false);
      } else {
        // Payment succeeded - send all emails
        try {
          // Send confirmation email to customer
          await apiRequest("POST", "/api/send-payment-emails", {
            customerData,
            amount: amount,
            planName: "Selected Plan"
          });
          
          console.log('All emails sent successfully');
        } catch (emailError) {
          console.log('Email sending error (non-critical):', emailError);
        }
        
        onPaymentSuccess({ status: 'succeeded' });
        toast({
          title: "Payment Successful!",
          description: "Welcome to your 7-day free trial. You'll receive setup instructions shortly.",
        });
        setIsProcessing(false);
      }
    } catch (error: any) {
      toast({
        title: "Payment Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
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

export default function Checkout() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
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
  
  // Detect if coming from real estate
  const isRealEstate = localStorage.getItem('planSource') === 'real_estate';

  const { data: plans = [], isLoading } = useQuery<PricingPlan[]>({
    queryKey: ['/api/pricing-plans'],
  });

  // Set page title and ensure page starts at top on initial load
  useEffect(() => {
    document.title = isRealEstate 
      ? "Checkout | SalesAgent AI for Real Estate" 
      : "Checkout | WhatsApp AI Agent for Dental Clinics";
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [isRealEstate]);

  // Create payment intent when reaching payment step
  useEffect(() => {
    if (currentStep === 3 && !clientSecret && !paymentSuccess) {
      createPaymentIntent();
    }
  }, [currentStep]);

  const createPaymentIntent = async () => {
    try {
      const response = await apiRequest("POST", "/api/create-payment-setup", {
        customer_info: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          business_name: formData.businessName,
          plan: selectedPlan?.titleKey || selectedPlan,
          monthly_amount: selectedPlan?.price || "97",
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

  const handlePaymentSuccess = (paymentIntent: any) => {
    setPaymentSuccess(true);
    // Could redirect to success page here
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
    cardholderName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    billingAddress: "",
    city: "",
    postalCode: "",
    country: ""
  });

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear errors when user starts typing
    if (errors.length > 0) {
      setErrors([]);
    }
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');
    return cleanPhone.length >= 10 && phoneRegex.test(cleanPhone);
  };

  const validateCardNumber = (cardNumber: string): boolean => {
    const cleanCard = cardNumber.replace(/\s/g, '');
    return cleanCard.length >= 13 && cleanCard.length <= 19 && /^\d+$/.test(cleanCard);
  };

  const validateExpiryDate = (expiry: string): boolean => {
    const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expiryRegex.test(expiry)) return false;
    
    const [month, year] = expiry.split('/');
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear() % 100;
    const currentMonth = currentDate.getMonth() + 1;
    
    const expMonth = parseInt(month);
    const expYear = parseInt(year);
    
    if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
      return false;
    }
    return true;
  };

  const validateCVV = (cvv: string): boolean => {
    return /^\d{3,4}$/.test(cvv);
  };

  const validatePostalCode = (postal: string): boolean => {
    return postal.trim().length >= 3;
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        return !!(
          formData.firstName?.trim().length >= 2 &&
          formData.lastName?.trim().length >= 2 &&
          validateEmail(formData.email) &&
          validatePhone(formData.phone)
        );
      case 2:
        return !!(
          formData.businessName?.trim().length >= 2 &&
          formData.businessType &&
          formData.numberOfLocations &&
          formData.monthlyPatients
        );
      case 3:
        return !!(
          formData.cardholderName?.trim().length >= 2 &&
          validateCardNumber(formData.cardNumber) &&
          validateExpiryDate(formData.expiryDate) &&
          validateCVV(formData.cvv) &&
          formData.billingAddress?.trim().length >= 5 &&
          formData.city?.trim().length >= 2 &&
          validatePostalCode(formData.postalCode) &&
          formData.country
        );
      default:
        return true;
    }
  };

  const getValidationMessage = (step: number): string => {
    switch (step) {
      case 1:
        if (!formData.firstName?.trim() || formData.firstName.trim().length < 2) return 'First name must be at least 2 characters';
        if (!formData.lastName?.trim() || formData.lastName.trim().length < 2) return 'Last name must be at least 2 characters';
        if (!validateEmail(formData.email)) return 'Please enter a valid email address';
        if (!validatePhone(formData.phone)) return 'Please enter a valid phone number (at least 10 digits)';
        break;
      case 2:
        if (!formData.businessName?.trim() || formData.businessName.trim().length < 2) return 'Business name must be at least 2 characters';
        if (!formData.businessType) return 'Please select a business type';
        if (!formData.numberOfLocations) return 'Please select number of locations';
        if (!formData.monthlyPatients) return 'Please select monthly patient range';
        break;
      case 3:
        if (!formData.cardholderName?.trim() || formData.cardholderName.trim().length < 2) return 'Cardholder name must be at least 2 characters';
        if (!validateCardNumber(formData.cardNumber)) return 'Please enter a valid card number (13-19 digits)';
        if (!validateExpiryDate(formData.expiryDate)) return 'Please enter a valid expiry date (MM/YY) that is not expired';
        if (!validateCVV(formData.cvv)) return 'Please enter a valid CVV (3-4 digits)';
        if (!formData.billingAddress?.trim() || formData.billingAddress.trim().length < 5) return 'Billing address must be at least 5 characters';
        if (!formData.city?.trim() || formData.city.trim().length < 2) return 'City must be at least 2 characters';
        if (!validatePostalCode(formData.postalCode)) return 'Please enter a valid postal code';
        if (!formData.country) return 'Please select a country';
        break;
    }
    return 'Please fill in all required fields correctly';
  };

  const getStepErrors = (step: number): string[] => {
    const stepErrors: string[] = [];
    
    switch (step) {
      case 1:
        if (!formData.firstName?.trim() || formData.firstName.trim().length < 2) {
          stepErrors.push('First name must be at least 2 characters');
        }
        if (!formData.lastName?.trim() || formData.lastName.trim().length < 2) {
          stepErrors.push('Last name must be at least 2 characters');
        }
        if (!validateEmail(formData.email)) {
          stepErrors.push('Please enter a valid email address');
        }
        if (!validatePhone(formData.phone)) {
          stepErrors.push('Please enter a valid phone number (at least 10 digits)');
        }
        break;
      case 2:
        if (!formData.businessName?.trim() || formData.businessName.trim().length < 2) {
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
        if (!formData.cardholderName?.trim() || formData.cardholderName.trim().length < 2) {
          stepErrors.push('Cardholder name must be at least 2 characters');
        }
        if (!validateCardNumber(formData.cardNumber)) {
          stepErrors.push('Please enter a valid card number (13-19 digits)');
        }
        if (!validateExpiryDate(formData.expiryDate)) {
          stepErrors.push('Please enter a valid expiry date (MM/YY) that is not expired');
        }
        if (!validateCVV(formData.cvv)) {
          stepErrors.push('Please enter a valid CVV (3-4 digits)');
        }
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

  // Get selected plan data - check by ID first (for real estate plans), then by titleKey (for dental plans)
  const currentPlan = plans.find(plan => plan.id === selectedPlan) || 
                     plans.find(plan => plan.titleKey === selectedPlan) || 
                     plans.find(plan => plan.popular);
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
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs sm:text-sm">D</span>
              </div>
              <span className="text-lg sm:text-xl font-bold text-gray-900">{t("brand")}</span>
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
                  {currentStep === 2 && `Tell us about your ${isRealEstate ? 'real estate business' : 'dental practice'}`}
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
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input
                          id="email"
                          type="email"
                          className="pl-10"
                          value={formData.email}
                          onChange={(e) => updateFormData('email', e.target.value)}
                          placeholder="john@dentalclinic.com"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input
                          id="phone"
                          type="tel"
                          className="pl-10"
                          value={formData.phone}
                          onChange={(e) => updateFormData('phone', e.target.value)}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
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
                        placeholder={isRealEstate ? "Premier Realty Group" : "Downtown Dental Clinic"}
                      />
                    </div>
                    <div>
                      <Label htmlFor="businessType">Business Type *</Label>
                      <Select onValueChange={(value) => updateFormData('businessType', value)} value={formData.businessType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select business type" />
                        </SelectTrigger>
                        <SelectContent>
                          {isRealEstate ? (
                            <>
                              <SelectItem value="independent-agent">Independent Agent</SelectItem>
                              <SelectItem value="real-estate-team">Real Estate Team</SelectItem>
                              <SelectItem value="brokerage">Brokerage</SelectItem>
                              <SelectItem value="property-management">Property Management</SelectItem>
                              <SelectItem value="commercial-real-estate">Commercial Real Estate</SelectItem>
                              <SelectItem value="real-estate-investment">Real Estate Investment</SelectItem>
                            </>
                          ) : (
                            <>
                              <SelectItem value="general">General Dentistry</SelectItem>
                              <SelectItem value="orthodontics">Orthodontics</SelectItem>
                              <SelectItem value="oral-surgery">Oral Surgery</SelectItem>
                              <SelectItem value="pediatric">Pediatric Dentistry</SelectItem>
                              <SelectItem value="cosmetic">Cosmetic Dentistry</SelectItem>
                              <SelectItem value="periodontics">Periodontics</SelectItem>
                              <SelectItem value="endodontics">Endodontics</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="numberOfLocations">{isRealEstate ? 'Number of Agents *' : 'Number of Locations *'}</Label>
                      <Select onValueChange={(value) => updateFormData('numberOfLocations', value)} value={formData.numberOfLocations}>
                        <SelectTrigger>
                          <SelectValue placeholder={isRealEstate ? "Select number of agents" : "Select number of locations"} />
                        </SelectTrigger>
                        <SelectContent>
                          {isRealEstate ? (
                            <>
                              <SelectItem value="1">Just me</SelectItem>
                              <SelectItem value="2-5">2-5 agents</SelectItem>
                              <SelectItem value="6-10">6-10 agents</SelectItem>
                              <SelectItem value="11-25">11-25 agents</SelectItem>
                              <SelectItem value="26-50">26-50 agents</SelectItem>
                              <SelectItem value="50+">50+ agents</SelectItem>
                            </>
                          ) : (
                            <>
                              <SelectItem value="1">1 Location</SelectItem>
                              <SelectItem value="2-3">2-3 Locations</SelectItem>
                              <SelectItem value="4-10">4-10 Locations</SelectItem>
                              <SelectItem value="10+">10+ Locations</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="monthlyPatients">{isRealEstate ? 'Monthly Leads/Inquiries *' : 'Monthly Patients *'}</Label>
                      <Select onValueChange={(value) => updateFormData('monthlyPatients', value)} value={formData.monthlyPatients}>
                        <SelectTrigger>
                          <SelectValue placeholder={isRealEstate ? "Approximate monthly volume" : "Average monthly patients"} />
                        </SelectTrigger>
                        <SelectContent>
                          {isRealEstate ? (
                            <>
                              <SelectItem value="under-50">Under 50</SelectItem>
                              <SelectItem value="50-100">50-100</SelectItem>
                              <SelectItem value="100-250">100-250</SelectItem>
                              <SelectItem value="250-500">250-500</SelectItem>
                              <SelectItem value="500+">500+</SelectItem>
                            </>
                          ) : (
                            <>
                              <SelectItem value="0-100">0-100 patients</SelectItem>
                              <SelectItem value="100-300">100-300 patients</SelectItem>
                              <SelectItem value="300-500">300-500 patients</SelectItem>
                              <SelectItem value="500-1000">500-1000 patients</SelectItem>
                              <SelectItem value="1000+">1000+ patients</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}

                {/* Step 3: Payment Information */}
                {currentStep === 3 && (
                  <>
                    {/* Test Mode Information */}
                    <div className="mb-6">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                          <span className="text-sm font-medium text-blue-700">Test Mode</span>
                        </div>
                        <p className="text-sm text-blue-600 mb-3">
                          Use these test card numbers for payments:
                        </p>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between items-center">
                            <span className="font-mono text-blue-800">4242 4242 4242 4242</span>
                            <span className="text-blue-600">Visa (Success)</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="font-mono text-blue-800">5555 5555 5555 4444</span>
                            <span className="text-blue-600">Mastercard (Success)</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="font-mono text-blue-800">4000 0000 0000 0002</span>
                            <span className="text-blue-600">Visa (Declined)</span>
                          </div>
                        </div>
                        <p className="text-xs text-blue-500 mt-2">
                          Use any future expiry date (MM/YY) and any 3-4 digit CVC
                        </p>
                      </div>
                    </div>
                    
                    {/* Accepted Payment Methods */}
                    <div className="mb-6">
                      <div className="p-3 bg-gray-50 rounded-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <span className="text-sm font-medium text-gray-700">Accepted Payment Methods</span>
                        <img 
                          src="https://www.americanexpress.com/content/dam/amex/us/merchant/supplies-uplift/product/images/4_Card_color_horizontal.png" 
                          width="140" 
                          height="30" 
                          alt="American Express Accepted Here" 
                          className="max-w-full h-auto object-contain"
                        />
                      </div>
                    </div>
                    {paymentSuccess ? (
                      <div className="text-center py-8">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-green-700 mb-2">Payment Successful!</h3>
                        <p className="text-gray-600">Welcome to your 7-day free trial. You'll receive setup instructions shortly.</p>
                      </div>
                    ) : clientSecret ? (
                      <Elements stripe={stripePromise} options={{ 
                        clientSecret,
                        appearance: {
                          theme: 'stripe'
                        },
                        loader: 'auto'
                      }}>
                        <PaymentForm 
                          onPaymentSuccess={handlePaymentSuccess}
                          customerData={formData}
                          amount={setupFeeDiscounted}
                        />
                      </Elements>
                    ) : (
                      <div className="text-center py-8">
                        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                        <p className="text-gray-600">Setting up secure payment...</p>
                      </div>
                    )}
                  </>
                )}

                {/* Navigation Buttons */}
                {!paymentSuccess && (
                  <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0 pt-6">
                    <Button
                      variant="outline"
                      onClick={prevStep}
                      disabled={currentStep === 1}
                      className="w-full sm:w-auto"
                    >
                      Previous
                    </Button>
                    {currentStep < 3 && (
                      <Button 
                        onClick={nextStep} 
                        className="w-full sm:w-auto"
                      >
                        Continue
                      </Button>
                    )}
                  </div>
                )}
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
                        {currentPlan ? (
                          isRealEstate ? currentPlan.titleKey : t(currentPlan.titleKey as any)
                        ) : 'Select a Plan'}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {isRealEstate 
                          ? "SalesAgent AI for Real Estate" 
                          : "WhatsApp AI Agent for Dental Clinics"
                        }
                      </p>
                    </div>
                    {currentPlan?.popular && <Badge variant="secondary">Most Popular</Badge>}
                  </div>

                  {currentPlan && (
                    <div className="space-y-2 text-sm">
                      {currentPlan.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span>{t(feature as any)}</span>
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
                  <Button variant="outline" size="sm">
                    Chat with Sales
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}