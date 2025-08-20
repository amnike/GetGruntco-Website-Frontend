import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowDown, ArrowUp, Bot, CheckCircle, Loader2, MessageCircle, Smartphone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function RealEstateDemoInterface() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [selectedScenario, setSelectedScenario] = useState<string>("");
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [whatsAppScenario, setWhatsAppScenario] = useState<string>("");
  const [formData, setFormData] = useState({ name: "", phone: "", scenario: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);

  const startInboundDemo = (scenarioId: string) => {
    setSelectedScenario(scenarioId);
    setWhatsAppScenario(scenarioId);
    setShowWhatsAppModal(true);
  };

  const openWhatsApp = (scenarioId: string) => {
    const whatsAppNumber = "17783584425";
    let message = "";

    switch (scenarioId) {
      case "property-inquiry":
        message = "What properties do you have available in downtown?";
        break;
      case "viewing-request":
        message = "I'd like to schedule a viewing for the 3-bedroom apartment";
        break;
      case "price-negotiation":
        message = "Is the asking price negotiable for the house on Main Street?";
        break;
      default:
        message = "I'm interested in buying a property";
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsAppUrl = `https://wa.me/${whatsAppNumber}?text=${encodedMessage}`;
    
    window.open(whatsAppUrl, '_blank');
    setShowWhatsAppModal(false);
  };

  const resetDemo = () => {
    setSelectedScenario("");
    setFormData({ name: "", phone: "", scenario: "" });
    setIsSubmitting(false);
    setShowSuccessModal(false);
    setSuccessData(null);
  };

  const inboundScenarioOptions = [
    { id: "property-inquiry", title: "Property Inquiry", desc: "\"What properties do you have available in downtown?\"" },
    { id: "viewing-request", title: "Viewing Request", desc: "\"I'd like to schedule a viewing for the 3-bedroom apartment\"" },
    { id: "price-negotiation", title: "Price Negotiation", desc: "\"Is the asking price negotiable for the house on Main Street?\"" },
  ];

  const outboundScenarioOptions = [
    { 
      id: "follow-up-viewing", 
      title: "Follow-up After Viewing", 
      desc: "Re-engage prospects who viewed but didn't make an offer"
    },
    { 
      id: "price-drop-alert", 
      title: "Price Drop Notification", 
      desc: "Alert interested leads about price reductions"
    },
  ];

  const triggerLiveDemo = async (scenarioId: string) => {
    if (!formData.name || !formData.phone) {
      toast({
        title: "Missing Information",
        description: "Please enter your name and phone number",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call for real estate demo
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockData = {
        phone: formData.phone,
        caseId: "RE" + Math.random().toString(36).substr(2, 9).toUpperCase(),
        agentAssigned: "Sarah Johnson",
        propertyType: scenarioId === "follow-up-viewing" ? "3BR Apartment" : "2BR Condo",
      };

      setSuccessData(mockData);
      setShowSuccessModal(true);
      
      toast({
        title: "Demo Triggered Successfully!",
        description: `WhatsApp message sent to ${formData.phone}`,
      });
    } catch (error) {
      toast({
        title: "Demo Failed",
        description: "Please try again later",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="demo-section" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            Test It Yourself!
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            Choose a demo path below to see how our AI agent converts property inquiries into scheduled viewings
          </p>
        </div>

        {/* Demo Cards Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-6xl mx-auto">
            {/* Inbound Section */}
            <Card className="p-4 lg:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary rounded-full flex items-center justify-center">
                  <ArrowDown className="text-white w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold">Inbound Demo</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Watch how our agent turns property inquiries into confirmed viewings</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {inboundScenarioOptions.map((option) => (
                  <Button
                    key={option.id}
                    variant={selectedScenario === option.id ? "default" : "outline"}
                    className="demo-button w-full text-left justify-start p-3 sm:p-4 h-auto hover:shadow-md transition-all duration-200 whitespace-normal overflow-hidden"
                    onClick={() => startInboundDemo(option.id)}
                  >
                    <div className="w-full overflow-hidden">
                      <div className="font-semibold mb-1 text-sm sm:text-base leading-tight break-words">{option.title}</div>
                      <div className="text-gray-600 text-xs sm:text-sm leading-tight break-words whitespace-normal">{option.desc}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </Card>

            {/* Outbound Section */}
            <Card className="p-4 lg:p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 rotate-45" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold">Outbound Demo</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">Watch our agent reactivate leads and convert prospects</p>
                </div>
              </div>
              
              <form className="space-y-4 mb-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="demo-name" className="block text-sm font-medium text-gray-700 mb-1">
                      Your Name
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Your Name"
                      className="w-full px-3 py-2 border rounded-md text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="demo-phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="+1 (555) 123-4567"
                      className="w-full px-3 py-2 border rounded-md text-sm"
                    />
                  </div>
                </div>
              </form>
              
              <div className="space-y-3">
                {outboundScenarioOptions.map((option) => (
                  <Button
                    key={option.id}
                    variant="outline"
                    className="demo-button w-full text-left justify-start p-3 sm:p-4 h-auto hover:shadow-md transition-all duration-200 whitespace-normal overflow-hidden"
                    onClick={() => triggerLiveDemo(option.id)}
                    disabled={isSubmitting}
                  >
                    <div className="w-full overflow-hidden flex items-center justify-between">
                      <div>
                        <div className="font-semibold mb-1 text-sm sm:text-base leading-tight break-words">
                          {option.title}
                        </div>
                        <div className="text-gray-600 text-xs sm:text-sm leading-tight break-words whitespace-normal">
                          {option.desc}
                        </div>
                      </div>
                      {isSubmitting && (
                        <Loader2 className="w-4 h-4 animate-spin text-gray-400" />
                      )}
                    </div>
                  </Button>
                ))}
              </div>
            </Card>
        </div>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-green-600">
              <CheckCircle className="w-6 h-6" />
              Demo Successfully Triggered!
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              <Smartphone className="w-8 h-8 text-green-600" />
              <div>
                <p className="font-semibold text-gray-900">Check Your Phone Now!</p>
                <p className="text-sm text-gray-600">WhatsApp message sent to {successData?.phone}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Case ID:</span>
                <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">{successData?.caseId}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Agent:</span>
                <span className="font-semibold">{successData?.agentAssigned}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Property:</span>
                <span className="font-semibold">{successData?.propertyType}</span>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-6 h-6 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-blue-900 mb-1">You're Now the Prospect!</p>
                  <p className="text-sm text-blue-700 mb-3">
                    Our AI agent will interact with you as if you're a real property buyer. Experience firsthand how we engage and convert prospects.
                  </p>
                  <p className="text-xs text-blue-600 font-medium">
                    This is exactly how your prospects will experience our service.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-3">
                  Ready to get this for your real estate agency?
                </p>
                <div className="flex gap-2">
                  <Button
                    onClick={() => {
                      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                      setShowSuccessModal(false);
                    }}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    Get Started Today
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowSuccessModal(false)}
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

      {/* WhatsApp Modal */}
      <Dialog open={showWhatsAppModal} onOpenChange={setShowWhatsAppModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-green-600">
              <MessageCircle className="w-6 h-6" />
              Continue on WhatsApp
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-1">You're Now the Prospect!</p>
                <p className="text-sm text-gray-600">
                  Experience our AI agent from a real prospect's perspective
                </p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm text-blue-700 mb-2">
                  <strong>Instructions:</strong>
                </p>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Click "Open WhatsApp" to send your message</li>
                  <li>• Act as a real property buyer</li>
                  <li>• Our AI will respond just like it would to your prospects</li>
                  <li>• Experience the full conversation flow</li>
                </ul>
              </div>
              
              <div className="text-center space-y-3">
                <p className="text-sm text-gray-600">
                  Your message: <strong>
                    {whatsAppScenario === "property-inquiry" && '"What properties do you have available in downtown?"'}
                    {whatsAppScenario === "viewing-request" && '"I\'d like to schedule a viewing for the 3-bedroom apartment"'}
                    {whatsAppScenario === "price-negotiation" && '"Is the asking price negotiable for the house on Main Street?"'}
                  </strong>
                </p>
                
                <div className="flex gap-2">
                  <Button
                    onClick={() => openWhatsApp(whatsAppScenario)}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Open WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setShowWhatsAppModal(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}