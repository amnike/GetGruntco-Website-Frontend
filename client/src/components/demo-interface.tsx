import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowDown, ArrowUp, Bot, CheckCircle, Loader2, MessageCircle, Smartphone } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { DemoScenario } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface Message {
  text: string;
  sender: "user" | "agent";
}

// Outbound scenarios are now handled via live API calls only

export function DemoInterface() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [demoPath, setDemoPath] = useState<"inbound" | "outbound" | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", scenario: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiResponse, setApiResponse] = useState<any>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successData, setSuccessData] = useState<any>(null);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [whatsAppScenario, setWhatsAppScenario] = useState<string>("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: inboundScenarios = [] } = useQuery<DemoScenario[]>({
    queryKey: ["/api/demo-scenarios", { type: "inbound" }],
    enabled: demoPath === "inbound",
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (text: string, sender: "user" | "agent") => {
    setMessages(prev => [...prev, { text, sender }]);
  };

  const simulateTyping = async (responses: string[], userMessage?: string, scenarioId?: string) => {
    if (userMessage) {
      setTimeout(() => addMessage(userMessage, "user"), 500);
    }

    for (let i = 0; i < responses.length; i++) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        // For implant-cost scenario, use alternating pattern
        if (scenarioId === 'implant-cost') {
          const isUserMessage = i % 2 === 1;
          addMessage(responses[i], isUserMessage ? "user" : "agent");
        } else {
          // For other scenarios, all are agent messages
          addMessage(responses[i], "agent");
        }
      }, 1500 + (i * 2000));
    }
  };

  const startInboundDemo = (scenarioId: string) => {
    setSelectedScenario(scenarioId);
    setWhatsAppScenario(scenarioId);
    setShowWhatsAppModal(true);
  };

  const openWhatsApp = (scenarioId: string) => {
    const whatsAppNumber = "17783584425";
    let message = "";

    switch (scenarioId) {
      case "implant-cost":
        message = "How much does a dental implant cost?";
        break;
      case "teeth-whitening":
        message = "Do you offer teeth whitening and what's the price?";
        break;
      case "emergency":
        message = "I have severe tooth pain, can I get an appointment today?";
        break;
      default:
        message = "I have a question about dental services";
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsAppUrl = `https://wa.me/${whatsAppNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp in a new tab
    window.open(whatsAppUrl, '_blank');
    setShowWhatsAppModal(false);
  };

  // Trigger live API demo
  const triggerLiveDemo = async (scenarioId: string) => {
    if (!formData.name.trim() || !formData.phone.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in your name and phone number first",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const formattedPhone = formatPhoneNumber(formData.phone);
      const response = await fetch('/api/demo/trigger-scenario', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        mode: 'cors',
        body: JSON.stringify({
          patientName: formData.name.trim(),
          patientPhone: formattedPhone,
          scenario: scenarioId
        })
      });

      const result = await response.json();
      
      if (result.success) {
        setSuccessData({
          ...result.data,
          phone: formattedPhone
        });
        setShowSuccessModal(true);
      } else {
        toast({
          title: "Demo Failed",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Network error:', error);
      toast({
        title: "Network Error",
        description: "Failed to connect to demo API. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Format phone number with + prefix
  const formatPhoneNumber = (phone: string) => {
    // Remove all non-digits
    const digits = phone.replace(/\D/g, '');
    
    // Add + prefix if not present
    if (!digits.startsWith('+')) {
      return '+' + digits;
    }
    return digits;
  };

  const resetDemo = () => {
    setDemoPath(null);
    setSelectedScenario("");
    setMessages([]);
    setFormData({ name: "", phone: "", scenario: "" });
    setIsSubmitting(false);
    setApiResponse(null);
    setShowSuccessModal(false);
    setSuccessData(null);
  };

  const inboundScenarioOptions = [
    { id: "implant-cost", titleKey: "scenario-1-title", descKey: "scenario-1-desc" },
    { id: "teeth-whitening", titleKey: "scenario-2-title", descKey: "scenario-2-desc" },
    { id: "emergency", titleKey: "scenario-3-title", descKey: "scenario-3-desc" },
  ];

  const outboundScenarioOptions = [
    { 
      id: "crown-treatment-followup", 
      titleKey: "crown-followup-title", 
      descKey: "crown-followup-desc"
    },
    { 
      id: "root-canal-followup", 
      titleKey: "root-canal-title", 
      descKey: "root-canal-desc"
    },
  ];

  return (
    <section id="demo-section" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            {t("demo-title")}
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            {t("demo-subtitle")}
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
                  <h3 className="text-lg sm:text-xl font-semibold">{t("inbound-title")}</h3>
                  <p className="text-gray-600 text-xs sm:text-sm">{t("inbound-desc")}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {inboundScenarioOptions.map((option) => (
                  <Button
                    key={option.id}
                    variant={selectedScenario === option.id ? "default" : "outline"}
                    className="demo-button w-full text-left justify-start p-3 sm:p-4 h-auto hover:shadow-md transition-all duration-200 whitespace-normal overflow-hidden"
                    onClick={() => {
                      setDemoPath("inbound");
                      startInboundDemo(option.id);
                    }}
                  >
                    <div className="w-full overflow-hidden">
                      <div className="font-semibold mb-1 text-sm sm:text-base leading-tight break-words">{t(option.titleKey as any)}</div>
                      <div className="text-gray-600 text-xs sm:text-sm leading-tight break-words whitespace-normal">{t(option.descKey as any)}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </Card>

            {/* Outbound Section */}
            {!messages.length && (
              <Card className="p-4 lg:p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-100 rounded-full flex items-center justify-center">
                    <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 text-red-600 rotate-45" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold">{t("outbound-title")}</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">{t("outbound-desc")}</p>
                  </div>
                </div>
                
                <form className="space-y-4 mb-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="demo-name" className="block text-sm font-medium text-gray-700 mb-1">
                        {t("name-label")}
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder={t("name-label")}
                        className="w-full px-3 py-2 border rounded-md text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="demo-phone" className="block text-sm font-medium text-gray-700 mb-1">
                        {t("phone-label")}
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
                            {t(option.titleKey as any)}
                          </div>
                          <div className="text-gray-600 text-xs sm:text-sm leading-tight break-words whitespace-normal">
                            {t(option.descKey as any)}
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
            )}

        </div>

        {/* Chat Interface - Only for Inbound Demo */}
        {messages.length > 0 && demoPath === "inbound" && (
          <div className="mt-8 max-w-4xl mx-auto">
            <div className="lg:sticky lg:top-8">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden select-none">
                {/* WhatsApp Header */}
                <div className="bg-green-600 text-white p-4 flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <Bot className="text-white w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold">{t("agent-name")}</div>
                    <div className="text-sm text-green-100">{t("agent-status")}</div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="h-80 sm:h-96 overflow-y-auto p-3 sm:p-4 bg-gray-50">
                  {messages.map((message, index) => (
                    <div 
                      key={index}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} mb-3`}
                      dir="ltr"
                    >
                      <div className={`max-w-[280px] sm:max-w-xs lg:max-w-md px-3 sm:px-4 py-2 rounded-lg ${
                        message.sender === "user" 
                          ? "bg-green-500 text-white" 
                          : "bg-white border border-gray-200 text-gray-800"
                      }`}>
                        <div dir="auto">{message.text}</div>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start mb-3" dir="ltr">
                      <div className="bg-white border border-gray-200 text-gray-800 px-4 py-2 rounded-lg">
                        <div className="typing-indicator">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Demo Controls */}
                <div className="p-4 bg-white border-t">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-3">
                      {t("demo-disclaimer")}
                    </p>
                    <Button onClick={resetDemo} variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white">
                      Try Another Scenario
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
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
                <span className="text-gray-600">Doctor:</span>
                <span className="font-semibold">{successData?.doctorAssigned}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Treatment:</span>
                <span className="font-semibold">{successData?.treatmentType}</span>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-6 h-6 text-blue-600 mt-0.5" />
                <div>
                  <p className="font-semibold text-blue-900 mb-1">You're Now the Patient!</p>
                  <p className="text-sm text-blue-700 mb-3">
                    Our AI agent will interact with you as if you're a real patient. Experience firsthand how we engage, educate, and convert prospects into appointments.
                  </p>
                  <p className="text-xs text-blue-600 font-medium">
                    This is exactly how your patients will experience our service.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-3">
                  Ready to get this for your dental practice?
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
                <p className="font-semibold text-gray-900 mb-1">You're Now the Patient!</p>
                <p className="text-sm text-gray-600">
                  Experience our AI agent from a real patient's perspective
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
                  <li>• Act as a real patient seeking dental care</li>
                  <li>• Our AI will respond just like it would to your patients</li>
                  <li>• Experience the full conversation flow</li>
                </ul>
              </div>
              
              <div className="text-center space-y-3">
                <p className="text-sm text-gray-600">
                  Your message: <strong>
                    {whatsAppScenario === "implant-cost" && '"How much does a dental implant cost?"'}
                    {whatsAppScenario === "teeth-whitening" && '"Do you offer teeth whitening and what\'s the price?"'}
                    {whatsAppScenario === "emergency" && '"I have severe tooth pain, can I get an appointment today?"'}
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

      <style>{`
        .typing-indicator {
          display: flex;
          align-items: center;
          gap: 3px;
        }
        .typing-indicator span {
          height: 8px;
          width: 8px;
          background-color: #9ca3af;
          border-radius: 50%;
          animation: typing 1.4s linear infinite;
        }
        .typing-indicator span:nth-child(2) {
          animation-delay: 0.2s;
        }
        .typing-indicator span:nth-child(3) {
          animation-delay: 0.4s;
        }
        @keyframes typing {
          0%, 60%, 100% {
            transform: translateY(0);
          }
          30% {
            transform: translateY(-10px);
          }
        }
        
        /* Force button text to wrap and prevent overflow */
        .demo-button {
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
          white-space: normal !important;
          max-width: 100% !important;
        }
        
        .demo-button > div {
          word-wrap: break-word !important;
          overflow-wrap: break-word !important;
          white-space: normal !important;
          max-width: 100% !important;
        }
      `}</style>
    </section>
  );
}
