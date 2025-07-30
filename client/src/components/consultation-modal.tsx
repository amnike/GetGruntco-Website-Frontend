import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, X } from "lucide-react";

interface ConsultationFormData {
  name: string;
  email: string;
  phone: string;
  practiceName: string;
  interest: string;
  date: Date | undefined;
  time: string;
}

export function ConsultationModal({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Consultation form submitted:", formData);
    alert("Thank you! We'll send you a calendar invite shortly.");
    setIsOpen(false);
    // Reset form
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

  const isFormValid = () => {
    return formData.name && formData.email && formData.phone && 
           formData.practiceName && formData.interest && 
           formData.date && formData.time;
  };

  return (
    <>
      <div onClick={() => setIsOpen(true)}>
        {children}
      </div>
      
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-[500px] max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-semibold">
                Schedule Your Free Consultation
              </h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6">
        
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {/* Name */}
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter your full name"
              required
            />
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              placeholder="Enter your email address"
              required
            />
          </div>

          {/* Phone */}
          <div>
            <Label htmlFor="phone">Phone Number *</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="+1 (555) 123-4567"
              required
            />
          </div>

          {/* Practice Name */}
          <div>
            <Label htmlFor="practice">Practice Name *</Label>
            <Input
              id="practice"
              type="text"
              value={formData.practiceName}
              onChange={(e) => setFormData(prev => ({ ...prev, practiceName: e.target.value }))}
              placeholder="Enter your dental practice name"
              required
            />
          </div>

          {/* Interest */}
          <div>
            <Label htmlFor="interest">What are you most interested in? *</Label>
            <Select value={formData.interest} onValueChange={(value) => setFormData(prev => ({ ...prev, interest: value }))}>
              <SelectTrigger>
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

          {/* Date Selection */}
          <div>
            <Label>Preferred Date *</Label>
            <Input
              type="date"
              value={formData.date ? formData.date.toISOString().split('T')[0] : ''}
              onChange={(e) => setFormData(prev => ({ 
                ...prev, 
                date: e.target.value ? new Date(e.target.value) : undefined 
              }))}
              min={new Date().toISOString().split('T')[0]}
              className="w-full"
              required
            />
          </div>

          {/* Time Selection */}
          <div>
            <Label>Preferred Time *</Label>
            <Select value={formData.time} onValueChange={(value) => setFormData(prev => ({ ...prev, time: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select a time slot" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map((time) => (
                  <SelectItem key={time} value={time}>
                    <div className="flex items-center">
                      <Clock className="mr-2 h-4 w-4" />
                      {time}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!isFormValid()}
              className="flex-1 bg-primary text-white hover:bg-primary-dark"
            >
              Schedule Consultation
            </Button>
          </div>
        </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}