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
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { trackEvent, trackInitiateCheckout, trackPurchase } from "@/components/facebook-pixel";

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

export default function Checkout() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
      ? "Grunt AI - Checkout | Real Estate" 
      : "Grunt AI - Checkout | Dental Clinics";
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [isRealEstate]);

  const handleOrderSubmit = async () => {
    setIsSubmitting(true);
    try {
      const planData = plans.find(p => p.id === selectedPlan) || plans[0];
      
      const initData = trackInitiateCheckout({
        value: setupFeeDiscounted,
        currency: 'USD',
        content_type: 'product'
      });
      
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

      await apiRequest("POST", "/api/send-payment-emails", {
        customerData: formData,
        amount: setupFeeDiscounted,
        planName: planData?.titleKey || "Selected Plan"
      });

      const purchaseData = trackPurchase(setupFeeDiscounted, 'USD', {
        content_type: 'product'
      });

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

      setSubmitSuccess(true);
      toast({
        title: "Order Submitted!",
        description: "Our team will reach out shortly with next steps.",
      });
    } catch (error) {
      toast({
        title: "Submission Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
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

  // Get selected plan data - ensure we get the right plan based on source
  const currentPlan = (() => {
    if (isRealEstate) {
      // For real estate, selectedPlan is a plan ID
      return plans.find(plan => plan.id === selectedPlan) || 
             plans.find(plan => plan.variant === 'real_estate' && plan.popular);
    } else {
      // For dental, selectedPlan is a titleKey
      return plans.find(plan => plan.titleKey === selectedPlan) || 
             plans.find(plan => plan.variant !== 'real_estate' && plan.popular);
    }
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
                  {currentStep === 3 && <><CreditCard className="w-4 h-4 sm:w-5 sm:h-5" /> Review & Submit</>}
                </CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  {currentStep === 1 && "Let's start with your contact details"}
                  {currentStep === 2 && `Tell us about your ${isRealEstate ? 'real estate business' : 'dental practice'}`}
                  {currentStep === 3 && "Review your details and submit"}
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

                {/* Step 3: Confirm & Submit */}
                {currentStep === 3 && (
                  <>
                    {submitSuccess ? (
                      <div className="text-center py-8">
                        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-green-700 mb-2">Order Submitted!</h3>
                        <p className="text-gray-600">Our team will reach out shortly with next steps and payment details.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                          <h4 className="font-semibold text-blue-800 mb-2">Review Your Information</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-blue-700">
                            <div><span className="font-medium">Name:</span> {formData.firstName} {formData.lastName}</div>
                            <div><span className="font-medium">Email:</span> {formData.email}</div>
                            <div><span className="font-medium">Phone:</span> {formData.phone}</div>
                            <div><span className="font-medium">Business:</span> {formData.businessName}</div>
                          </div>
                        </div>
                        <Button
                          onClick={handleOrderSubmit}
                          disabled={isSubmitting}
                          className="w-full bg-green-600 hover:bg-green-700"
                        >
                          {isSubmitting ? "Submitting..." : "Submit Order"}
                        </Button>
                      </div>
                    )}
                  </>
                )}

                {/* Navigation Buttons */}
                {!submitSuccess && (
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