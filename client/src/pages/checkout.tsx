import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Shield, CreditCard, Building, User, Phone, Mail, MapPin } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { PricingPlan } from "@shared/schema";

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
  const [selectedPlan, setSelectedPlan] = useState<string>("plan-pro-title");

  const { data: plans = [], isLoading } = useQuery<PricingPlan[]>({
    queryKey: ['/api/pricing-plans'],
  });
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    businessName: "",
    businessType: "",
    numberOfLocations: "",
    monthlyPatients: "",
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
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  // Get selected plan data
  const currentPlan = plans.find(plan => plan.titleKey === selectedPlan) || plans.find(plan => plan.popular);
  const basePrice = currentPlan ? parseFloat(currentPlan.originalPrice || "0") : 0;
  const discountedPrice = currentPlan ? parseFloat(currentPlan.price || "0") : 0;
  const discount = basePrice - discountedPrice;
  const finalPrice = discountedPrice;
  const monthlyPrice = discountedPrice;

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
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">D</span>
              </div>
              <span className="text-xl font-bold text-gray-900">{t("brand")}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Shield className="w-4 h-4" />
              <span>SSL Secured Checkout</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side - Form */}
          <div className="space-y-6">
            {/* Progress Steps */}
            <div className="flex items-center space-x-4 mb-8">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= currentStep 
                      ? 'bg-primary text-white' 
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {step < currentStep ? <CheckCircle className="w-4 h-4" /> : step}
                  </div>
                  <div className="ml-2 text-sm font-medium text-gray-600">
                    {step === 1 && "Personal"}
                    {step === 2 && "Business"}
                    {step === 3 && "Payment"}
                  </div>
                  {step < 3 && <div className="w-12 h-px bg-gray-300 ml-4" />}
                </div>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {currentStep === 1 && <><User className="w-5 h-5" /> Personal Information</>}
                  {currentStep === 2 && <><Building className="w-5 h-5" /> Business Details</>}
                  {currentStep === 3 && <><CreditCard className="w-5 h-5" /> Payment Information</>}
                </CardTitle>
                <CardDescription>
                  {currentStep === 1 && "Let's start with your contact details"}
                  {currentStep === 2 && "Tell us about your dental practice"}
                  {currentStep === 3 && "Complete your order securely"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Step 1: Personal Information */}
                {currentStep === 1 && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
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
                        placeholder="Downtown Dental Clinic"
                      />
                    </div>
                    <div>
                      <Label htmlFor="businessType">Business Type *</Label>
                      <Select onValueChange={(value) => updateFormData('businessType', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select business type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Dentistry</SelectItem>
                          <SelectItem value="orthodontics">Orthodontics</SelectItem>
                          <SelectItem value="oral-surgery">Oral Surgery</SelectItem>
                          <SelectItem value="pediatric">Pediatric Dentistry</SelectItem>
                          <SelectItem value="cosmetic">Cosmetic Dentistry</SelectItem>
                          <SelectItem value="periodontics">Periodontics</SelectItem>
                          <SelectItem value="endodontics">Endodontics</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="numberOfLocations">Number of Locations *</Label>
                      <Select onValueChange={(value) => updateFormData('numberOfLocations', value)}>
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
                      <Select onValueChange={(value) => updateFormData('monthlyPatients', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Average monthly patients" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0-100">0-100 patients</SelectItem>
                          <SelectItem value="100-300">100-300 patients</SelectItem>
                          <SelectItem value="300-500">300-500 patients</SelectItem>
                          <SelectItem value="500-1000">500-1000 patients</SelectItem>
                          <SelectItem value="1000+">1000+ patients</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}

                {/* Step 3: Payment Information */}
                {currentStep === 3 && (
                  <>
                    <div>
                      <Label htmlFor="cardNumber">Card Number *</Label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input
                          id="cardNumber"
                          className="pl-10"
                          value={formData.cardNumber}
                          onChange={(e) => updateFormData('cardNumber', e.target.value)}
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiryDate">Expiry Date *</Label>
                        <Input
                          id="expiryDate"
                          value={formData.expiryDate}
                          onChange={(e) => updateFormData('expiryDate', e.target.value)}
                          placeholder="MM/YY"
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV *</Label>
                        <Input
                          id="cvv"
                          value={formData.cvv}
                          onChange={(e) => updateFormData('cvv', e.target.value)}
                          placeholder="123"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="billingAddress">Billing Address *</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input
                          id="billingAddress"
                          className="pl-10"
                          value={formData.billingAddress}
                          onChange={(e) => updateFormData('billingAddress', e.target.value)}
                          placeholder="123 Main Street"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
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
                      <Select onValueChange={(value) => updateFormData('country', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="us">United States</SelectItem>
                          <SelectItem value="ca">Canada</SelectItem>
                          <SelectItem value="uk">United Kingdom</SelectItem>
                          <SelectItem value="au">Australia</SelectItem>
                          <SelectItem value="de">Germany</SelectItem>
                          <SelectItem value="fr">France</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                  >
                    Previous
                  </Button>
                  {currentStep < 3 ? (
                    <Button onClick={nextStep}>
                      Continue
                    </Button>
                  ) : (
                    <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                      Complete Order
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Pricing */}
          <div className="space-y-6">
            {/* Plan Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Select Your Plan</CardTitle>
                <CardDescription>Choose the plan that fits your practice</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {plans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedPlan === plan.titleKey
                          ? 'border-primary bg-primary/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedPlan(plan.titleKey)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{t(plan.titleKey as any)}</h4>
                            {plan.popular && <Badge variant="secondary">Popular</Badge>}
                          </div>
                          {plan.contactForPricing ? (
                            <p className="text-sm text-gray-600">Contact for pricing</p>
                          ) : (
                            <p className="text-sm text-gray-600">
                              ${plan.price}{plan.periodKey && ` ${t(plan.periodKey as any)}`}
                            </p>
                          )}
                        </div>
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          selectedPlan === plan.titleKey
                            ? 'border-primary bg-primary'
                            : 'border-gray-300'
                        }`}>
                          {selectedPlan === plan.titleKey && (
                            <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
                <CardDescription>Your WhatsApp AI agent subscription</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{currentPlan ? t(currentPlan.titleKey as any) : 'Select a Plan'}</h3>
                      <p className="text-sm text-gray-600">WhatsApp AI Agent for Dental Clinics</p>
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
                          {basePrice > discountedPrice && (
                            <span className="text-gray-500 line-through">${basePrice}</span>
                          )}
                          <span className={`ml-2 font-semibold ${basePrice > discountedPrice ? 'text-green-600' : ''}`}>
                            ${finalPrice}
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span>Monthly subscription</span>
                        <span className="font-semibold">${monthlyPrice}/month</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>Limited time discount</span>
                          <span>-${discount}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>Due today</span>
                    <span>${finalPrice}</span>
                  </div>

                  <div className="text-sm text-gray-600">
                    Then ${monthlyPrice}/month starting next month. Cancel anytime.
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 text-green-700 font-semibold mb-2">
                      <CheckCircle className="w-4 h-4" />
                      <span>Limited Time Offer</span>
                    </div>
                    <p className="text-sm text-green-600">
                      Save ${discount} on setup fee. This offer expires in 24 hours!
                    </p>
                  </div>

                  <div className="text-center pt-4">
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
                      <Shield className="w-4 h-4" />
                      <span>30-day money-back guarantee</span>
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