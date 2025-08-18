import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, CheckCircle, ArrowRight, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useMutation } from "@tanstack/react-query";

interface ResellerFormData {
  name: string;
  email: string;
  phone: string;
  businessName: string;
  businessType: string;
  experience: string;
  targetRevenue: string;
  date?: Date;
  time: string;
}

type Step = 'contact' | 'business' | 'scheduling' | 'success';

export function ResellerConsultationModal({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<Step>('contact');
  const [formData, setFormData] = useState<ResellerFormData>({
    name: "",
    email: "",
    phone: "",
    businessName: "",
    businessType: "",
    experience: "",
    targetRevenue: "",
    date: undefined,
    time: ""
  });

  const timeSlots = [
    "9:00 AM EST", "9:30 AM EST", "10:00 AM EST", "10:30 AM EST",
    "11:00 AM EST", "11:30 AM EST", "12:00 PM EST", "12:30 PM EST",
    "1:00 PM EST", "1:30 PM EST", "2:00 PM EST", "2:30 PM EST",
    "3:00 PM EST", "3:30 PM EST", "4:00 PM EST", "4:30 PM EST",
    "5:00 PM EST"
  ];

  const businessTypes = [
    { value: "marketing-agency", label: "Marketing Agency" },
    { value: "consulting", label: "Business Consulting" },
    { value: "freelancer", label: "Freelancer/Independent" },
    { value: "sales-professional", label: "Sales Professional" },
    { value: "entrepreneur", label: "Entrepreneur" },
    { value: "other", label: "Other" }
  ];

  const experienceOptions = [
    { value: "beginner", label: "No experience with AI/automation" },
    { value: "some", label: "Some experience with technology sales" },
    { value: "experienced", label: "Experienced in software/SaaS sales" },
    { value: "expert", label: "Expert in AI/automation solutions" }
  ];

  const revenueTargets = [
    { value: "5k-10k", label: "$5,000 - $10,000/month" },
    { value: "10k-25k", label: "$10,000 - $25,000/month" },
    { value: "25k-50k", label: "$25,000 - $50,000/month" },
    { value: "50k-100k", label: "$50,000 - $100,000/month" },
    { value: "100k+", label: "$100,000+/month" }
  ];

  const createResellerConsultationMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/reseller-consultations", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit reseller consultation');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setCurrentStep('success');
    },
    onError: (error) => {
      console.error("Failed to submit reseller consultation:", error);
      alert("There was an error submitting your request. Please try again.");
    },
  });

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!isFormValid()) {
      return;
    }
    
    const consultationData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      businessName: formData.businessName,
      businessType: formData.businessType,
      experience: formData.experience,
      targetRevenue: formData.targetRevenue,
      preferredDate: formData.date?.toLocaleDateString() || "",
      preferredTime: formData.time,
    };
    
    createResellerConsultationMutation.mutate(consultationData);
  };

  const isContactStepValid = () => {
    return formData.name && formData.email && formData.phone;
  };

  const isBusinessStepValid = () => {
    return formData.businessName && formData.businessType && formData.experience && formData.targetRevenue;
  };

  const isSchedulingStepValid = () => {
    return formData.date && formData.time;
  };

  const isFormValid = () => {
    return isContactStepValid() && isBusinessStepValid() && isSchedulingStepValid();
  };

  const nextStep = () => {
    if (currentStep === 'contact' && isContactStepValid()) {
      setCurrentStep('business');
    } else if (currentStep === 'business' && isBusinessStepValid()) {
      setCurrentStep('scheduling');
    } else if (currentStep === 'scheduling' && isSchedulingStepValid()) {
      handleSubmit();
    }
  };

  const prevStep = () => {
    if (currentStep === 'business') {
      setCurrentStep('contact');
    } else if (currentStep === 'scheduling') {
      setCurrentStep('business');
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      businessName: "",
      businessType: "",
      experience: "",
      targetRevenue: "",
      date: undefined,
      time: ""
    });
    setCurrentStep('contact');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            {currentStep === 'success' ? 'Partnership Application Submitted!' : 'Start Your AI Agency'}
          </DialogTitle>
          {currentStep !== 'success' && (
            <div className="flex items-center justify-center space-x-2 mt-4">
              <div className={`w-3 h-3 rounded-full ${currentStep === 'contact' ? 'bg-blue-600' : 'bg-gray-300'}`} />
              <div className={`w-3 h-3 rounded-full ${currentStep === 'business' ? 'bg-blue-600' : 'bg-gray-300'}`} />
              <div className={`w-3 h-3 rounded-full ${currentStep === 'scheduling' ? 'bg-blue-600' : 'bg-gray-300'}`} />
            </div>
          )}
        </DialogHeader>

        <div className="space-y-6">
          {currentStep === 'contact' && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold">Contact Information</h3>
                <p className="text-sm text-gray-600">Let's start with your basic details</p>
              </div>
              
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your full name"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="Enter your email"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="Enter your phone number"
                  className="mt-1"
                />
              </div>
            </div>
          )}

          {currentStep === 'business' && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold">Business Background</h3>
                <p className="text-sm text-gray-600">Tell us about your business experience</p>
              </div>
              
              <div>
                <Label htmlFor="businessName">Business/Company Name</Label>
                <Input
                  id="businessName"
                  value={formData.businessName}
                  onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                  placeholder="Enter your business name"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="businessType">Business Type</Label>
                <Select value={formData.businessType} onValueChange={(value) => setFormData(prev => ({ ...prev, businessType: value }))}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select your business type" />
                  </SelectTrigger>
                  <SelectContent>
                    {businessTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="experience">Experience Level</Label>
                <Select value={formData.experience} onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select your experience level" />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceOptions.map((exp) => (
                      <SelectItem key={exp.value} value={exp.value}>
                        {exp.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="targetRevenue">Target Monthly Revenue</Label>
                <Select value={formData.targetRevenue} onValueChange={(value) => setFormData(prev => ({ ...prev, targetRevenue: value }))}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select your revenue target" />
                  </SelectTrigger>
                  <SelectContent>
                    {revenueTargets.map((target) => (
                      <SelectItem key={target.value} value={target.value}>
                        {target.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {currentStep === 'scheduling' && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold">Schedule Your Consultation</h3>
                <p className="text-sm text-gray-600">Choose your preferred date and time</p>
              </div>
              
              <div>
                <Label>Preferred Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal mt-1",
                        !formData.date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.date ? format(formData.date, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.date}
                      onSelect={(date) => setFormData(prev => ({ ...prev, date }))}
                      disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div>
                <Label htmlFor="time">Preferred Time</Label>
                <Select value={formData.time} onValueChange={(value) => setFormData(prev => ({ ...prev, time: value }))}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select a time slot" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((slot) => (
                      <SelectItem key={slot} value={slot}>
                        {slot}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {currentStep === 'success' && (
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-green-800">Application Submitted Successfully!</h3>
              <div className="bg-green-50 p-4 rounded-lg text-left">
                <p className="text-sm text-green-700 mb-2">
                  <strong>What happens next:</strong>
                </p>
                <ul className="text-sm text-green-700 space-y-1 list-disc list-inside">
                  <li>We'll review your application within 24 hours</li>
                  <li>Our partnership team will contact you to schedule a consultation</li>
                  <li>We'll discuss your revenue goals and provide a custom partnership plan</li>
                  <li>Upon approval, you'll receive full training and marketing materials</li>
                </ul>
              </div>
              <div className="space-y-3">
                <Button onClick={resetForm} className="w-full">
                  Submit Another Application
                </Button>
                <p className="text-xs text-gray-500">
                  Questions? Email us at partners@dentalsales.ai
                </p>
              </div>
            </div>
          )}

          {currentStep !== 'success' && (
            <div className="flex justify-between space-x-4">
              {currentStep !== 'contact' && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  className="flex-1"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
              )}
              
              <Button
                onClick={nextStep}
                disabled={
                  (currentStep === 'contact' && !isContactStepValid()) ||
                  (currentStep === 'business' && !isBusinessStepValid()) ||
                  (currentStep === 'scheduling' && (!isSchedulingStepValid() || createResellerConsultationMutation.isPending))
                }
                className={cn(
                  "flex-1",
                  currentStep === 'contact' && "w-full"
                )}
              >
                {createResellerConsultationMutation.isPending ? (
                  "Submitting..."
                ) : currentStep === 'scheduling' ? (
                  "Submit Application"
                ) : (
                  <>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}