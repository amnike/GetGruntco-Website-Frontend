import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Clock, X, ChevronLeft, ChevronRight, CalendarIcon, User, Mail, Phone, Building, CheckCircle } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { InsertConsultation } from "@shared/schema";

interface ConsultationFormData {
  name: string;
  email: string;
  phone: string;
  practiceName: string;
  interest: string;
  date: Date | undefined;
  time: string;
}

type Step = 'contact' | 'date' | 'time' | 'success';

export function ConsultationModal({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState<Step>('contact');
  const [formData, setFormData] = useState<ConsultationFormData>({
    name: "",
    email: "",
    phone: "",
    practiceName: "",
    interest: "",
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

  const interestOptions = [
    { value: "selling-more", label: "Selling more cases" },
    { value: "converting-patients", label: "Converting more patients" },
    { value: "retaining-patients", label: "Retaining patients" },
    { value: "inquiry-management", label: "Inquiry management" },
    { value: "patient-reactivation", label: "Patient reactivation" },
    { value: "general-consultation", label: "General consultation" }
  ];

  const createConsultationMutation = useMutation({
    mutationFn: async (data: InsertConsultation) => {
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
      alert("There was an error submitting your request. Please try again.");
    },
  });

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (!isFormValid()) {
      return;
    }
    
    const consultationData: InsertConsultation = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      practiceName: formData.practiceName,
      interest: formData.interest,
      preferredDate: formData.date?.toLocaleDateString() || "",
      preferredTime: formData.time,
    };
    
    createConsultationMutation.mutate(consultationData);
  };

  const isContactStepValid = () => {
    return formData.name && formData.email && formData.phone && 
           formData.practiceName && formData.interest;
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
    if (currentStep === 'contact' && isContactStepValid()) {
      setCurrentStep('date');
    } else if (currentStep === 'date' && isDateStepValid()) {
      setCurrentStep('time');
    }
  };

  const handlePrevStep = () => {
    if (currentStep === 'time') {
      setCurrentStep('date');
    } else if (currentStep === 'date') {
      setCurrentStep('contact');
    }
  };

  const resetModal = () => {
    setIsOpen(false);
    setCurrentStep('contact');
    setFormData({
      name: "",
      email: "",
      phone: "",
      practiceName: "",
      interest: "",
      date: undefined,
      time: ""
    });
  };

  const handleCloseSuccess = () => {
    resetModal();
  };

  return (
    <>
      <div onClick={() => setIsOpen(true)}>
        {children}
      </div>
      
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-[600px] max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white relative">
              <button
                onClick={resetModal}
                className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              <h2 className="text-2xl font-bold mb-2">
                Schedule Your Free Consultation
              </h2>
              <p className="text-green-100">
                {currentStep === 'contact' ? 'Tell us about your practice' : 
                 currentStep === 'date' ? 'Pick your preferred date' : 'Select your time slot'}
              </p>
              
              {/* Step Indicator */}
              <div className="flex items-center mt-4 space-x-2">
                <div className={`flex items-center space-x-2 ${currentStep === 'contact' ? 'text-white' : 'text-green-200'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    currentStep === 'contact' ? 'bg-white text-green-600' : 'bg-green-400 text-white'
                  }`}>
                    1
                  </div>
                  <span className="font-medium hidden sm:inline">Contact Info</span>
                </div>
                <ChevronRight className="h-3 w-3 text-green-200" />
                <div className={`flex items-center space-x-2 ${currentStep === 'date' ? 'text-white' : 'text-green-300'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    currentStep === 'date' ? 'bg-white text-green-600' : 'bg-green-400/50 text-green-200'
                  }`}>
                    2
                  </div>
                  <span className="font-medium hidden sm:inline">Select Date</span>
                </div>
                <ChevronRight className="h-3 w-3 text-green-200" />
                <div className={`flex items-center space-x-2 ${currentStep === 'time' ? 'text-white' : 'text-green-300'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                    currentStep === 'time' ? 'bg-white text-green-600' : 'bg-green-400/50 text-green-200'
                  }`}>
                    3
                  </div>
                  <span className="font-medium hidden sm:inline">Select Time</span>
                </div>
              </div>
            </div>
            
            <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 200px)' }}>
        
        <form onSubmit={handleSubmit}>
          {/* Step 1: Contact Information */}
          {currentStep === 'contact' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <Label htmlFor="name" className="flex items-center gap-2 text-gray-700 font-medium">
                    <User className="h-4 w-4 text-green-600" />
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Dr. John Smith"
                    className="mt-1 border-gray-300 focus:border-green-500 focus:ring-green-500"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="flex items-center gap-2 text-gray-700 font-medium">
                    <Mail className="h-4 w-4 text-green-600" />
                    Email Address *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="john@dentalclinic.com"
                    className="mt-1 border-gray-300 focus:border-green-500 focus:ring-green-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <Label htmlFor="phone" className="flex items-center gap-2 text-gray-700 font-medium">
                    <Phone className="h-4 w-4 text-green-600" />
                    Phone Number *
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+1 (555) 123-4567"
                    className="mt-1 border-gray-300 focus:border-green-500 focus:ring-green-500"
                    required
                  />
                </div>

                {/* Practice Name */}
                <div>
                  <Label htmlFor="practice" className="flex items-center gap-2 text-gray-700 font-medium">
                    <Building className="h-4 w-4 text-green-600" />
                    Practice Name *
                  </Label>
                  <Input
                    id="practice"
                    type="text"
                    value={formData.practiceName}
                    onChange={(e) => setFormData(prev => ({ ...prev, practiceName: e.target.value }))}
                    placeholder="Smith Dental Clinic"
                    className="mt-1 border-gray-300 focus:border-green-500 focus:ring-green-500"
                    required
                  />
                </div>
              </div>

              {/* Interest */}
              <div>
                <Label htmlFor="interest" className="text-gray-700 font-medium">
                  What are you most interested in? *
                </Label>
                <Select value={formData.interest} onValueChange={(value) => setFormData(prev => ({ ...prev, interest: value }))}>
                  <SelectTrigger className="mt-1 border-gray-300 focus:border-green-500 focus:ring-green-500">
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
              </div>
            </div>
          )}

          {/* Step 2: Date Selection */}
          {currentStep === 'date' && (
            <div className="space-y-6">
              <div>
                <Label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
                  <CalendarIcon className="h-4 w-4 text-green-600" />
                  Select Date *
                </Label>
                <div className="border border-gray-200 rounded-lg p-4">
                  <Calendar
                    mode="single"
                    selected={formData.date}
                    onSelect={(date) => setFormData(prev => ({ ...prev, date }))}
                    disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                    className="rounded-md"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Time Selection */}
          {currentStep === 'time' && (
            <div className="space-y-6">
              <div>
                <Label className="flex items-center gap-2 text-gray-700 font-medium mb-3">
                  <Clock className="h-4 w-4 text-green-600" />
                  Select Time *
                </Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, time }))}
                      className={`p-3 text-sm rounded-lg border transition-colors ${
                        formData.time === time
                          ? 'bg-green-500 text-white border-green-500'
                          : 'border-gray-300 hover:border-green-500 hover:bg-green-50 text-gray-700 hover:text-gray-900'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Success Screen */}
          {currentStep === 'success' && (
            <div className="text-center space-y-6 py-8">
              <div className="flex justify-center">
                <CheckCircle className="h-16 w-16 text-green-500" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Consultation Scheduled!
                </h3>
                <p className="text-gray-600">
                  Thank you! We'll send you a calendar invite shortly.
                </p>
                <p className="text-gray-600">
                  You'll also receive an email confirmation.
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-semibold text-green-800 mb-2">What's Next?</h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• Check your email for confirmation details</li>
                  <li>• Add the meeting to your calendar</li>
                  <li>• Prepare any questions about your dental practice</li>
                </ul>
              </div>
            </div>
          )}
        </form>
            </div>
            
            {/* Footer with Navigation */}
            <div className="border-t border-gray-200 p-6 bg-gray-50">
              <div className="flex justify-between">
                {currentStep === 'contact' ? (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={resetModal}
                      className="px-6"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      onClick={handleNextStep}
                      disabled={!isContactStepValid()}
                      className="px-6 bg-green-500 hover:bg-green-600 text-white"
                    >
                      Next: Pick Date
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </>
                ) : currentStep === 'date' ? (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handlePrevStep}
                      className="px-6"
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Back
                    </Button>
                    <Button
                      type="button"
                      onClick={handleNextStep}
                      disabled={!isDateStepValid()}
                      className="px-6 bg-green-500 hover:bg-green-600 text-white"
                    >
                      Next: Pick Time
                      <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </>
                ) : currentStep === 'time' ? (
                  <>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handlePrevStep}
                      className="px-6"
                    >
                      <ChevronLeft className="mr-2 h-4 w-4" />
                      Back
                    </Button>
                    <Button
                      type="button"
                      onClick={handleSubmit}
                      disabled={!isTimeStepValid() || createConsultationMutation.isPending}
                      className="px-6 bg-green-500 hover:bg-green-600 text-white"
                    >
                      {createConsultationMutation.isPending ? "Scheduling..." : "Schedule Consultation"}
                    </Button>
                  </>
                ) : (
                  <>
                    <div></div>
                    <Button
                      type="button"
                      onClick={handleCloseSuccess}
                      className="px-8 bg-green-500 hover:bg-green-600 text-white"
                    >
                      Close
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}