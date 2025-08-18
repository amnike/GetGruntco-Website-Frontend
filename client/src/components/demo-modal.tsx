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
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold text-green-900">
                Demo Triggered Successfully!
              </DialogTitle>
              <p className="text-green-700 mt-1">Check Your Phone Now!</p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-blue-900">
                <MessageSquare className="w-5 h-5" />
                <span>Live Demo Case Created</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-blue-800">Patient Name</Label>
                  <p className="text-blue-900 font-semibold">{patientName}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-blue-800">Scenario</Label>
                  <p className="text-blue-900 font-semibold">{details.title}</p>
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium text-blue-800">Description</Label>
                <p className="text-blue-700">{details.description}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-green-900">
                <Phone className="w-5 h-5" />
                <span>What Happens Next</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-3">
                <Badge className="bg-green-100 text-green-800 mt-1">1</Badge>
                <div>
                  <p className="font-medium text-green-900">WhatsApp Message Sent</p>
                  <p className="text-green-700 text-sm">Our AI agent just sent you a personalized WhatsApp message</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Badge className="bg-green-100 text-green-800 mt-1">2</Badge>
                <div>
                  <p className="font-medium text-green-900">Natural Conversation</p>
                  <p className="text-green-700 text-sm">Respond naturally - the AI will handle the conversation like a real assistant</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Badge className="bg-green-100 text-green-800 mt-1">3</Badge>
                <div className="flex items-center space-x-2">
                  <div>
                    <p className="font-medium text-green-900">Expected Response Time</p>
                    <p className="text-green-700 text-sm">Typically responds within {details.expectedResponse}</p>
                  </div>
                  <Clock className="w-4 h-4 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="pt-6">
              <div className="text-center space-y-4">
                <h3 className="text-lg font-semibold text-purple-900">
                  Experience the Power of AI Automation
                </h3>
                <p className="text-purple-700">
                  This is exactly what your customers will experience - seamless, intelligent communication that feels completely natural.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white">
                    Get Started Today
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                  <Button variant="outline" className="border-purple-200 text-purple-700 hover:bg-purple-50">
                    Schedule Consultation
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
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