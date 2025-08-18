import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { MessageSquare, Phone, Clock, CheckCircle, ArrowRight } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface DemoModalProps {
  children: React.ReactNode;
}

interface OutboundSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientName: string;
  scenario: string;
}

function OutboundSuccessModal({ isOpen, onClose, patientName, scenario }: OutboundSuccessModalProps) {
  const getScenarioDetails = (scenario: string) => {
    switch (scenario) {
      case 'crown-treatment-followup':
        return {
          title: 'Crown Treatment Follow-up',
          description: 'Post-treatment care and satisfaction check',
          expectedResponse: '2-3 minutes'
        };
      case 'root-canal-followup':
        return {
          title: 'Root Canal Follow-up',
          description: 'Recovery monitoring and care instructions',
          expectedResponse: '2-3 minutes'
        };
      default:
        return {
          title: 'Treatment Follow-up',
          description: 'Patient care and satisfaction check',
          expectedResponse: '2-3 minutes'
        };
    }
  };

  const details = getScenarioDetails(scenario);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-green-600">
            <CheckCircle className="w-6 h-6" />
            Demo Successfully Triggered!
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
            <Phone className="w-8 h-8 text-green-600" />
            <div>
              <p className="font-semibold text-gray-900">Check Your Phone Now!</p>
              <p className="text-sm text-gray-600">WhatsApp message sent</p>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Patient:</span>
              <span className="font-semibold">{patientName}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Scenario:</span>
              <span className="font-semibold">{details.title}</span>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <div className="flex items-start gap-3">
              <MessageSquare className="w-6 h-6 text-blue-600 mt-0.5" />
              <div>
                <p className="font-semibold text-blue-900 mb-1">You're Now the Patient!</p>
                <p className="text-sm text-blue-700 mb-3">
                  Our AI agent will interact with you as if you're a real patient. Experience firsthand how we engage, educate, and convert prospects.
                </p>
                <p className="text-xs text-blue-600 font-medium">
                  This is exactly how your customers will experience our service.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-3">
                Ready to start your AI agency?
              </p>
              <div className="flex gap-2">
                <Button
                  onClick={() => onClose()}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  Get Started Today
                </Button>
                <Button
                  variant="outline"
                  onClick={() => onClose()}
                  className="flex-1"
                >
                  Try Another Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function DemoModal({ children }: DemoModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    patientName: '',
    patientPhone: '',
    scenario: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const scenarios = [
    {
      id: 'crown-treatment-followup',
      name: 'Crown Treatment Follow-up',
      description: 'Post-treatment care and satisfaction check'
    },
    {
      id: 'root-canal-followup', 
      name: 'Root Canal Follow-up',
      description: 'Recovery monitoring and care instructions'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.patientName || !formData.patientPhone || !formData.scenario) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // Format phone number with + prefix if not already present
      const formattedPhone = formData.patientPhone.startsWith('+') 
        ? formData.patientPhone 
        : `+${formData.patientPhone.replace(/\D/g, '')}`;

      const response = await apiRequest("POST", "/api/demo/trigger-scenario", {
        patientName: formData.patientName,
        patientPhone: formattedPhone,
        scenario: formData.scenario
      });

      if (response.ok) {
        setIsOpen(false);
        setIsSuccessModalOpen(true);
        toast({
          title: "Demo Triggered!",
          description: "Check your WhatsApp for the AI message",
        });
      } else {
        throw new Error('Failed to trigger demo');
      }
    } catch (error) {
      console.error('Error triggering demo:', error);
      toast({
        title: "Error",
        description: "Failed to trigger demo. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          {children}
        </DialogTrigger>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Experience Our AI Demo</DialogTitle>
            <p className="text-gray-600">
              Get a real WhatsApp message from our AI agent to see how it works
            </p>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="patientName">Your Name</Label>
                <Input
                  id="patientName"
                  type="text"
                  placeholder="Enter your name"
                  value={formData.patientName}
                  onChange={(e) => setFormData(prev => ({ ...prev, patientName: e.target.value }))}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="patientPhone">WhatsApp Number</Label>
                <Input
                  id="patientPhone"
                  type="tel"
                  placeholder="+1234567890"
                  value={formData.patientPhone}
                  onChange={(e) => setFormData(prev => ({ ...prev, patientPhone: e.target.value }))}
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="scenario">Demo Scenario</Label>
              <Select value={formData.scenario} onValueChange={(value) => setFormData(prev => ({ ...prev, scenario: value }))}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Choose a demo scenario" />
                </SelectTrigger>
                <SelectContent>
                  {scenarios.map((scenario) => (
                    <SelectItem key={scenario.id} value={scenario.id}>
                      <div>
                        <div className="font-medium">{scenario.name}</div>
                        <div className="text-sm text-gray-500">{scenario.description}</div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="pt-4">
                <div className="flex items-start space-x-3">
                  <MessageSquare className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900">What will happen:</h4>
                    <ul className="text-sm text-blue-700 mt-1 space-y-1">
                      <li>• You'll receive a real WhatsApp message from our AI</li>
                      <li>• The conversation will feel completely natural</li>
                      <li>• Experience our advanced automation firsthand</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button 
              type="submit" 
              className="w-full bg-primary hover:bg-primary/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending Demo..." : "Send Me a Demo"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <OutboundSuccessModal
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        patientName={formData.patientName}
        scenario={formData.scenario}
      />
    </>
  );
}