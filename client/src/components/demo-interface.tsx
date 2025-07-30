import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowDown, ArrowUp, Bot } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { DemoScenario } from "@shared/schema";

interface Message {
  text: string;
  sender: "user" | "agent";
}

export function DemoInterface() {
  const { t } = useLanguage();
  const [demoPath, setDemoPath] = useState<"inbound" | "outbound" | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", scenario: "" });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { data: inboundScenarios = [] } = useQuery({
    queryKey: ["/api/demo-scenarios", { type: "inbound" }],
    enabled: demoPath === "inbound",
  });

  const { data: outboundScenarios = [] } = useQuery({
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

  const simulateTyping = async (responses: string[], userMessage?: string) => {
    if (userMessage) {
      setTimeout(() => addMessage(userMessage, "user"), 500);
    }

    for (let i = 0; i < responses.length; i++) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        addMessage(responses[i], "agent");
      }, 1500 + (i * 2000));
    }
  };

  const startInboundDemo = (scenarioId: string) => {
    const scenario = inboundScenarios?.find((s: DemoScenario) => s.scenario === scenarioId);
    if (!scenario) return;

    setMessages([]);
    setSelectedScenario(scenarioId);
    simulateTyping(scenario.agentResponses, scenario.userMessage || "");
  };

  const startOutboundDemo = (e: React.FormEvent) => {
    e.preventDefault();
    const scenario = outboundScenarios?.find((s: DemoScenario) => s.scenario === formData.scenario);
    if (!scenario) return;

    setMessages([]);
    const personalizedResponses = scenario.agentResponses.map((response: string) => 
      response.replace("[name]", formData.name)
    );
    
    // Add a simulated user response for outbound
    const userResponse = "It's been bothering me a bit, especially when I eat";
    personalizedResponses.splice(2, 0, userResponse); // Insert after second agent message
    
    simulateTyping(personalizedResponses);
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
    { id: "crown-followup", titleKey: "outbound-scenario-1" },
    { id: "cleaning-reminder", titleKey: "outbound-scenario-2" },
    { id: "treatment-plan", titleKey: "outbound-scenario-3" },
  ];

  return (
    <section id="demo-section" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {t("demo-title")}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t("demo-subtitle")}
          </p>
        </div>

        {/* Side-by-side Demo Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Side - Scenario Options */}
          <div className="space-y-6">
            {/* Inbound Section */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                  <ArrowDown className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{t("inbound-title")}</h3>
                  <p className="text-gray-600 text-sm">{t("inbound-desc")}</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {inboundScenarioOptions.map((option) => (
                  <Button
                    key={option.id}
                    variant={selectedScenario === option.id ? "default" : "outline"}
                    className="w-full text-left justify-start p-4 h-auto hover:shadow-md transition-all duration-200"
                    onClick={() => {
                      setDemoPath("inbound");
                      startInboundDemo(option.id);
                    }}
                  >
                    <div>
                      <div className="font-semibold mb-1">{t(option.titleKey as any)}</div>
                      <div className="text-gray-600 text-sm">{t(option.descKey as any)}</div>
                    </div>
                  </Button>
                ))}
              </div>
            </Card>

            {/* Outbound Section */}
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <ArrowUp className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{t("outbound-title")}</h3>
                  <p className="text-gray-600 text-sm">{t("outbound-desc")}</p>
                </div>
              </div>

              {/* Outbound Form */}
              <form onSubmit={startOutboundDemo} className="space-y-4 mb-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="demo-name" className="text-sm">{t("name-label")}</Label>
                    <Input
                      id="demo-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Your name"
                      className="text-sm"
                    />
                  </div>
                  <div>
                    <Label htmlFor="demo-phone" className="text-sm">{t("phone-label")}</Label>
                    <Input
                      id="demo-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="+1 (555) 123-4567"
                      className="text-sm"
                    />
                  </div>
                </div>
              </form>
              
              <div className="space-y-3">
                {outboundScenarioOptions.map((option) => (
                  <Button
                    key={option.id}
                    variant="outline"
                    className="w-full text-left justify-start p-4 h-auto hover:shadow-md transition-all duration-200"
                    onClick={() => {
                      if (!formData.name || !formData.phone) {
                        alert("Please fill in your name and phone number first");
                        return;
                      }
                      setDemoPath("outbound");
                      setFormData(prev => ({ ...prev, scenario: option.id }));
                      const scenario = outboundScenarios?.find((s: DemoScenario) => s.scenario === option.id);
                      if (scenario) {
                        setMessages([]);
                        const personalizedResponses = scenario.agentResponses.map((response: string) => 
                          response.replace("[name]", formData.name)
                        );
                        const userResponse = "It's been bothering me a bit, especially when I eat";
                        personalizedResponses.splice(2, 0, userResponse);
                        simulateTyping(personalizedResponses);
                      }
                    }}
                  >
                    <div>
                      <div className="font-semibold mb-1">{t(option.titleKey as any)}</div>
                      <div className="text-gray-600 text-sm">Click to see how we follow up with past patients</div>
                    </div>
                  </Button>
                ))}
              </div>
            </Card>
          </div>

          {/* Right Side - Chat Interface */}
          <div className="lg:sticky lg:top-8">
            {messages.length > 0 ? (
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
                <div className="h-96 overflow-y-auto p-4 bg-gray-50">
                  {messages.map((message, index) => (
                    <div 
                      key={index}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"} mb-3`}
                    >
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.sender === "user" 
                          ? "bg-green-500 text-white" 
                          : "bg-white border border-gray-200 text-gray-800"
                      }`}>
                        {message.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start mb-3">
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
                      This is a demo conversation. In reality, patients can continue the conversation naturally.
                    </p>
                    <Button onClick={resetDemo} variant="outline" size="sm" className="border-primary text-primary hover:bg-primary hover:text-white">
                      Try Another Scenario
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              /* Outbound Demo Form */
              <Card className="p-8">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                    <ArrowUp className="w-6 h-6 text-red-600 rotate-45" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{t("outbound-title")}</h3>
                    <p className="text-gray-600">{t("outbound-desc")}</p>
                  </div>
                </div>

                <form className="space-y-4 mb-6">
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
                </form>
                
                <div className="space-y-3">
                  {outboundScenarioOptions.map((option) => (
                    <Button
                      key={option.id}
                      variant="outline"
                      className="w-full text-left justify-start p-4 h-auto hover:shadow-md transition-all duration-200"
                      onClick={() => {
                        if (!formData.name || !formData.phone) {
                          alert("Please fill in your name and phone number first");
                          return;
                        }
                        setDemoPath("outbound");
                        setFormData(prev => ({ ...prev, scenario: option.id }));
                        const scenario = outboundScenarios?.find((s: DemoScenario) => s.scenario === option.id);
                        if (scenario) {
                          setMessages([]);
                          const personalizedResponses = scenario.agentResponses.map((response: string) => 
                            response.replace("[name]", formData.name)
                          );
                          const userResponse = "It's been bothering me a bit, especially when I eat";
                          personalizedResponses.splice(2, 0, userResponse);
                          simulateTyping(personalizedResponses);
                        }
                      }}
                    >
                      <div>
                        <div className="font-semibold mb-1">{t(option.titleKey as any)}</div>
                        <div className="text-gray-600 text-sm">Click to see how we follow up with past patients</div>
                      </div>
                    </Button>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </div>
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
      `}</style>
    </section>
  );
}
