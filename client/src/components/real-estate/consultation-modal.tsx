import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Clock, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function RealEstateConsultationModal() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    agency: "",
    agentsCount: "",
    currentChallenges: "",
    preferredTime: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const consultationData = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        agency: formData.agency,
        agentsCount: formData.agentsCount,
        currentChallenges: formData.currentChallenges,
        preferredTime: formData.preferredTime,
        industry: "real_estate"
      };
      
      const response = await fetch("/api/consultations", {
        method: "POST",
        body: JSON.stringify(consultationData),
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      if (!response.ok) {
        throw new Error('Failed to submit consultation');
      }
      
      setIsSuccess(true);
      toast({
        title: "Consultation Scheduled!",
        description: "Our real estate specialist will contact you within 24 hours.",
      });
    } catch (error) {
      console.error("Failed to submit consultation:", error);
      toast({
        title: "Error",
        description: "There was an error submitting your request. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetModal = () => {
    setIsOpen(false);
    setIsSuccess(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      agency: "",
      agentsCount: "",
      currentChallenges: "",
      preferredTime: ""
    });
  };

  // Global click handler
  if (typeof window !== 'undefined') {
    (window as any).openRealEstateConsultation = () => setIsOpen(true);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-primary">
            {isSuccess ? (
              <>
                <CheckCircle className="w-6 h-6 text-green-600" />
                <span className="text-green-600">Consultation Scheduled!</span>
              </>
            ) : (
              <>
                <Calendar className="w-6 h-6" />
                Schedule Your Free Real Estate AI Consultation
              </>
            )}
          </DialogTitle>
        </DialogHeader>

        {isSuccess ? (
          <div className="space-y-6">
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-green-800 mb-2">
                Consultation Scheduled Successfully!
              </h3>
              <p className="text-green-700">
                Our real estate AI specialist will contact you within 24 hours to discuss how we can help you close more properties and increase your commission.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-blue-900">What's Next?</p>
                  <p className="text-sm text-blue-700">Expect a call within 24 hours to schedule your personalized demo</p>
                </div>
              </div>
              
              <Button onClick={resetModal} className="w-full">
                Close
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="John Smith"
                />
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="john@realestate.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              <div>
                <Label htmlFor="agency">Real Estate Agency</Label>
                <Input
                  id="agency"
                  value={formData.agency}
                  onChange={(e) => setFormData(prev => ({ ...prev, agency: e.target.value }))}
                  placeholder="ABC Realty"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="agentsCount">Number of Agents</Label>
                <Input
                  id="agentsCount"
                  value={formData.agentsCount}
                  onChange={(e) => setFormData(prev => ({ ...prev, agentsCount: e.target.value }))}
                  placeholder="5-10 agents"
                />
              </div>
              <div>
                <Label htmlFor="preferredTime">Preferred Call Time</Label>
                <Input
                  id="preferredTime"
                  value={formData.preferredTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, preferredTime: e.target.value }))}
                  placeholder="Morning / Afternoon"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="challenges">Current Challenges (Optional)</Label>
              <Textarea
                id="challenges"
                value={formData.currentChallenges}
                onChange={(e) => setFormData(prev => ({ ...prev, currentChallenges: e.target.value }))}
                placeholder="Tell us about your current lead generation and conversion challenges..."
                className="h-20"
              />
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-900 mb-2">What You'll Get:</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>✓ Personalized AI demo for your market</li>
                <li>✓ ROI analysis for your agency</li>
                <li>✓ Custom implementation plan</li>
                <li>✓ No-obligation consultation</li>
              </ul>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-primary hover:bg-primary/90"
            >
              {isSubmitting ? "Scheduling..." : "Schedule Free Consultation"}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}