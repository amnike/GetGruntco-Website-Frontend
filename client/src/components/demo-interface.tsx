import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowDown, ArrowUp, Bot, CheckCircle, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { DemoScenario } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

interface Message {
  text: string;
  sender: "user" | "agent";
}

// Available outbound scenarios from API
const OUTBOUND_SCENARIOS = [
  {
    id: "crown-treatment-followup",
    displayName: "Crown Treatment Follow-up",
    description: "Patient interested in crown treatment but concerned about cost"
  },
  {
    id: "root-canal-followup", 
    displayName: "Root Canal Follow-up",
    description: "Patient has dental anxiety about root canal procedure"
  },
  {
    id: "cleaning-preventive",
    displayName: "Preventive Cleaning", 
    description: "Patient wants cleaning but has scheduling constraints"
  }
];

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
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: inboundScenarios = [] } = useQuery<DemoScenario[]>({
    queryKey: ["/api/demo-scenarios", { type: "inbound" }],
    enabled: demoPath === "inbound",
  });

  const { data: outboundScenarios = [] } = useQuery<DemoScenario[]>({
    queryKey: ["/api/demo-scenarios", { type: "outbound" }],
    enabled: demoPath === "outbound",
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
    const scenario = inboundScenarios?.find((s: DemoScenario) => s.scenario === scenarioId);
    if (!scenario) return;

    setMessages([]);
    setSelectedScenario(scenarioId);
    simulateTyping(scenario.agentResponses, scenario.userMessage || "", scenarioId);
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
    setDemoPath("outbound");
    setMessages([]);

    try {
      const formattedPhone = formatPhoneNumber(formData.phone);
      const response = await fetch('https://app.getgrunt.co/api/demo/trigger-scenario', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          patientName: formData.name.trim(),
          patientPhone: formattedPhone,
          scenario: scenarioId
        })
      });

      const result = await response.json();
      
      if (result.success) {
        setApiResponse(result.data);
        
        // Show success messages
        addMessage(`Demo scenario triggered successfully!`, "agent");
        setTimeout(() => {
          addMessage(`Case ID: ${result.data.caseId}`, "agent");
        }, 1000);
        setTimeout(() => {
          addMessage(`Doctor Assigned: ${result.data.doctorAssigned}`, "agent");
        }, 2000);
        setTimeout(() => {
          addMessage(`Treatment Type: ${result.data.treatmentType}`, "agent");
        }, 3000);
        setTimeout(() => {
          addMessage(`A WhatsApp message will be sent to ${formattedPhone} shortly. Check your phone!`, "agent");
        }, 4000);

        toast({
          title: "Demo Triggered Successfully!",
          description: `Case ID: ${result.data.caseId}. Check your WhatsApp for the message.`,
        });
      } else {
        addMessage(`Error: ${result.message}`, "agent");
        toast({
          title: "Demo Failed",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error('Network error:', error);
      addMessage('Failed to connect to demo API. Please try again.', "agent");
      toast({
        title: "Connection Error",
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
      descKey: "crown-followup-desc",
      displayName: "Crown Treatment Follow-up"
    },
    { 
      id: "root-canal-followup", 
      titleKey: "root-canal-title", 
      descKey: "root-canal-desc",
      displayName: "Root Canal Follow-up"
    },
    { 
      id: "cleaning-preventive", 
      titleKey: "cleaning-title", 
      descKey: "cleaning-desc",
      displayName: "Preventive Cleaning"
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
                            {option.displayName}
                          </div>
                          <div className="text-gray-600 text-xs sm:text-sm leading-tight break-words whitespace-normal">
                            {t("click-followup")}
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

        {/* Chat Interface - When Message Active */}
        {messages.length > 0 && (
          <div className="mt-8 max-w-4xl mx-auto">
            <div className="lg:sticky lg:top-8">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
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
