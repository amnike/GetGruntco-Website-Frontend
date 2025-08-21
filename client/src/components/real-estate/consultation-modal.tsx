import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Clock, CheckCircle, ArrowLeft, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { cn } from "@/lib/utils";

type Step = 'contact' | 'date' | 'time' | 'success';

interface RealEstateConsultationFormData {
  name: string;
  email: string;
  phone: string;
  agency: string;
  interest: string;
  date?: Date;
  time: string;
}

export function RealEstateConsultationModal() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<Step>('contact');
  const [formData, setFormData] = useState<RealEstateConsultationFormData>({
    name: "",
    email: "",
    phone: "",
    agency: "",
    interest: "",
    date: undefined,
    time: ""
  });
  const [formErrors, setFormErrors] = useState<Partial<RealEstateConsultationFormData>>({});

  const timeSlots = [
    "9:00 AM EST", "9:30 AM EST", "10:00 AM EST", "10:30 AM EST",
    "11:00 AM EST", "11:30 AM EST", "12:00 PM EST", "12:30 PM EST",
    "1:00 PM EST", "1:30 PM EST", "2:00 PM EST", "2:30 PM EST",
    "3:00 PM EST", "3:30 PM EST", "4:00 PM EST", "4:30 PM EST",
    "5:00 PM EST"
  ];

  const interestOptions = [
    { value: "lead-generation", label: "Lead generation & qualification" },
    { value: "viewing-automation", label: "Viewing schedule automation" },
    { value: "client-retention", label: "Client retention & follow-up" },
    { value: "crm-integration", label: "CRM integration" },
    { value: "market-expansion", label: "Market expansion" },
    { value: "general-consultation", label: "General consultation" }
  ];

  const createConsultationMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await fetch("/api/consultations", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit consultation');
      }
      
      return response.json();
    },
    onSuccess: () => {
      setCurrentStep('success');
    },
    onError: (error) => {
      console.error("Failed to submit consultation:", error);
      toast({
        title: "Error",
        description: "There was an error submitting your request. Please try again.",
        variant: "destructive"
      });
    },
  });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  };

  const validateContactStep = () => {
    const errors: Partial<RealEstateConsultationFormData> = {};
    
    if (!formData.name.trim()) {
      errors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters";
    }
    
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!validatePhone(formData.phone)) {
      errors.phone = "Please enter a valid phone number";
    }
    
    if (!formData.agency.trim()) {
      errors.agency = "Agency name is required";
    }
    
    if (!formData.interest) {
      errors.interest = "Please select your area of interest";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!isFormValid()) {
      return;
    }
    
    const consultationData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      practiceName: formData.agency,
      interest: formData.interest,
      preferredDate: formData.date?.toLocaleDateString() || "",
      preferredTime: formData.time,
    };
    
    createConsultationMutation.mutate(consultationData);
  };

  const isContactStepValid = () => {
    return formData.name && formData.email && formData.phone && 
           formData.agency && formData.interest;
  };

  const isDateStepValid = () => {
    return formData.date;
  };

  const isTimeStepValid = () => {
    return formData.time;
  };

  const isFormValid = () => {
    return isContactStepValid() && isDateStepValid() && isTimeStepValid();
  };

  const handleNextStep = () => {
    if (currentStep === 'contact' && validateContactStep()) {
      setCurrentStep('date');
    } else if (currentStep === 'date' && isDateStepValid()) {
      setCurrentStep('time');
    }
  };

  const handlePrevStep = () => {
    if (currentStep === 'date') {
      setCurrentStep('contact');
    } else if (currentStep === 'time') {
      setCurrentStep('date');
    }
  };

  const handleCloseSuccess = () => {
    setIsOpen(false);
    setCurrentStep('contact');
    setFormData({
      name: "",
      email: "",
      phone: "",
      agency: "",
      interest: "",
      date: undefined,
      time: ""
    });
    setFormErrors({});
  };

  // Global click handler
  if (typeof window !== 'undefined') {
    (window as any).openRealEstateConsultation = () => setIsOpen(true);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md max-w-[95vw] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-primary">
            {currentStep === 'success' ? (
              <>
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-green-600">Consultation Scheduled!</span>
              </>
            ) : (
              <>
                <CalendarIcon className="w-5 h-5" />
                Schedule Real Estate AI Demo
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Step Progress Indicator */}
          {currentStep !== 'success' && (
            <div className="flex items-center justify-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${currentStep === 'contact' ? 'bg-primary' : 'bg-gray-300'}`} />
              <div className={`w-3 h-3 rounded-full ${currentStep === 'date' ? 'bg-primary' : 'bg-gray-300'}`} />
              <div className={`w-3 h-3 rounded-full ${currentStep === 'time' ? 'bg-primary' : 'bg-gray-300'}`} />
            </div>
          )}

          {/* Contact Step */}
          {currentStep === 'contact' && (
            <div className="space-y-4">
              <div className="space-y-3">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, name: e.target.value }));
                      if (formErrors.name) setFormErrors(prev => ({ ...prev, name: undefined }));
                    }}
                    placeholder="John Smith"
                    className={formErrors.name ? "border-red-500" : ""}
                  />
                  {formErrors.name && <p className="text-sm text-red-500">{formErrors.name}</p>}
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, email: e.target.value }));
                      if (formErrors.email) setFormErrors(prev => ({ ...prev, email: undefined }));
                    }}
                    placeholder="john@realestate.com"
                    className={formErrors.email ? "border-red-500" : ""}
                  />
                  {formErrors.email && <p className="text-sm text-red-500">{formErrors.email}</p>}
                </div>

                <div>
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, phone: e.target.value }));
                      if (formErrors.phone) setFormErrors(prev => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="+1 (555) 123-4567"
                    className={formErrors.phone ? "border-red-500" : ""}
                  />
                  {formErrors.phone && <p className="text-sm text-red-500">{formErrors.phone}</p>}
                </div>

                <div>
                  <Label htmlFor="agency">Real Estate Agency *</Label>
                  <Input
                    id="agency"
                    value={formData.agency}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, agency: e.target.value }));
                      if (formErrors.agency) setFormErrors(prev => ({ ...prev, agency: undefined }));
                    }}
                    placeholder="ABC Realty"
                    className={formErrors.agency ? "border-red-500" : ""}
                  />
                  {formErrors.agency && <p className="text-sm text-red-500">{formErrors.agency}</p>}
                </div>

                <div>
                  <Label htmlFor="interest">Primary Interest *</Label>
                  <Select
                    value={formData.interest}
                    onValueChange={(value) => {
                      setFormData(prev => ({ ...prev, interest: value }));
                      if (formErrors.interest) setFormErrors(prev => ({ ...prev, interest: undefined }));
                    }}
                  >
                    <SelectTrigger className={formErrors.interest ? "border-red-500" : ""}>
                      <SelectValue placeholder="Select your primary interest" />
                    </SelectTrigger>
                    <SelectContent>
                      {interestOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formErrors.interest && <p className="text-sm text-red-500">{formErrors.interest}</p>}
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleNextStep} disabled={!isContactStepValid()}>
                  Next <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* Date Step */}
          {currentStep === 'date' && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="font-semibold mb-2">Select Preferred Date</h3>
                <p className="text-sm text-gray-600 mb-4">Choose your preferred consultation date</p>
              </div>

              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={formData.date}
                  onSelect={(date) => setFormData(prev => ({ ...prev, date }))}
                  disabled={(date) => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    return date < today;
                  }}
                  className="rounded-md border"
                />
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={handlePrevStep}>
                  <ArrowLeft className="w-4 h-4 mr-1" /> Back
                </Button>
                <Button onClick={handleNextStep} disabled={!isDateStepValid()}>
                  Next <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          )}

          {/* Time Step */}
          {currentStep === 'time' && (
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="font-semibold mb-2">Select Time Slot</h3>
                <p className="text-sm text-gray-600 mb-4">
                  {formData.date && `For ${format(formData.date, "MMMM d, yyyy")}`}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
                {timeSlots.map((slot) => (
                  <Button
                    key={slot}
                    variant={formData.time === slot ? "default" : "outline"}
                    onClick={() => setFormData(prev => ({ ...prev, time: slot }))}
                    className="text-sm"
                  >
                    {slot}
                  </Button>
                ))}
              </div>

              <div className="flex justify-between">
                <Button variant="outline" onClick={handlePrevStep}>
                  <ArrowLeft className="w-4 h-4 mr-1" /> Back
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  disabled={!isTimeStepValid() || createConsultationMutation.isPending}
                >
                  {createConsultationMutation.isPending ? "Scheduling..." : "Schedule Consultation"}
                </Button>
              </div>
            </div>
          )}

          {/* Success Step */}
          {currentStep === 'success' && (
            <div className="space-y-4 text-center">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto" />
              <div>
                <h3 className="text-lg font-semibold text-green-800 mb-2">
                  Consultation Scheduled!
                </h3>
                <p className="text-green-700 mb-4">
                  Your consultation is scheduled for {formData.date && format(formData.date, "MMMM d, yyyy")} at {formData.time}.
                </p>
                <div className="bg-blue-50 p-3 rounded-lg text-left">
                  <p className="text-sm text-blue-700">
                    <strong>What's next?</strong><br />
                    • Zoom meeting link sent to your email<br />
                    • Calendar invite with agenda<br />
                    • Preparation materials for your demo
                  </p>
                </div>
              </div>
              <Button onClick={handleCloseSuccess} className="w-full">
                Close
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}