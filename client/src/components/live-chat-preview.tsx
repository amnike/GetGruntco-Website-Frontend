import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Card } from "@/components/ui/card";
import { Bot, User } from "lucide-react";

interface ChatMessage {
  text: string;
  sender: "patient" | "agent";
  timestamp: string;
}

export function LiveChatPreview() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  const liveConversation: ChatMessage[] = [
    {
      text: "Hi! I'm interested in dental implants. How much do they cost?",
      sender: "patient",
      timestamp: "2:34 PM"
    },
    {
      text: "Hello! Thanks for your interest in dental implants! 😊 They're an excellent long-term solution. Our implant treatment ranges from $1,200-$2,500 depending on your specific needs.",
      sender: "agent",
      timestamp: "2:34 PM"
    },
    {
      text: "That includes everything - the implant, abutment, and crown. We also offer flexible payment plans starting at just $99/month.",
      sender: "agent",
      timestamp: "2:35 PM"
    },
    {
      text: "Wow, that's more affordable than I expected! What's the success rate?",
      sender: "patient",
      timestamp: "2:35 PM"
    },
    {
      text: "Great question! Our implants have a 98% success rate with proper care. Dr. Smith has placed over 2,000 successful implants.",
      sender: "agent",
      timestamp: "2:36 PM"
    },
    {
      text: "Would you like to schedule a FREE consultation this week? I can check our availability right now! 📅",
      sender: "agent",
      timestamp: "2:36 PM"
    },
    {
      text: "Yes! What times do you have available?",
      sender: "patient",
      timestamp: "2:37 PM"
    },
    {
      text: "Perfect! I have these slots available: Tomorrow at 10 AM, 2 PM, or 4 PM. Friday at 9 AM or 3 PM. Which works best for you?",
      sender: "agent",
      timestamp: "2:37 PM"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (currentMessageIndex < liveConversation.length) {
        setMessages(prev => [...prev, liveConversation[currentMessageIndex]]);
        setCurrentMessageIndex(prev => prev + 1);
      } else {
        // Reset and start over
        setTimeout(() => {
          setMessages([]);
          setCurrentMessageIndex(0);
        }, 3000);
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [currentMessageIndex]);

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Watch Our Agent Convert Inquiries in Real-Time
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            This is a live conversation happening right now. See how naturally our AI agent turns questions into booked appointments.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <Card className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Phone Header */}
            <div className="bg-green-600 text-white p-4 flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <Bot className="text-white w-6 h-6" />
              </div>
              <div>
                <div className="font-semibold">Dental Assistant AI</div>
                <div className="text-sm text-green-100 flex items-center">
                  <div className="w-2 h-2 bg-green-300 rounded-full mr-2 animate-pulse"></div>
                  Responding now...
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="h-96 overflow-y-auto p-4 bg-gray-50">
              {messages.length === 0 && (
                <div className="text-center text-gray-500 mt-20">
                  <p>Waiting for new conversation...</p>
                  <div className="mt-4 animate-pulse">
                    <div className="w-8 h-8 bg-gray-300 rounded-full mx-auto"></div>
                  </div>
                </div>
              )}
              
              {messages.map((message, index) => (
                <div 
                  key={index}
                  className={`flex ${message.sender === "patient" ? "justify-end" : "justify-start"} mb-3 animate-fade-in`}
                >
                  <div className="flex items-start space-x-2 max-w-xs lg:max-w-md">
                    {message.sender === "agent" && (
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="text-white w-4 h-4" />
                      </div>
                    )}
                    
                    <div className={`px-4 py-2 rounded-lg ${
                      message.sender === "patient" 
                        ? "bg-blue-500 text-white" 
                        : "bg-white border border-gray-200 text-gray-800"
                    }`}>
                      <div>{message.text}</div>
                      <div className={`text-xs mt-1 ${
                        message.sender === "patient" ? "text-blue-100" : "text-gray-500"
                      }`}>
                        {message.timestamp}
                      </div>
                    </div>

                    {message.sender === "patient" && (
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="text-white w-4 h-4" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Live Indicator */}
            <div className="p-4 bg-white border-t">
              <div className="flex items-center justify-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-red-600">LIVE</span>
                <span className="text-sm text-gray-600">- Real conversation in progress</span>
              </div>
            </div>
          </Card>

          {/* Conversion Stats */}
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-4 bg-white rounded-full px-6 py-3 shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">✓</div>
                <div className="text-xs text-gray-600">Inquiry</div>
              </div>
              <div className="w-8 h-0.5 bg-green-400"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">✓</div>
                <div className="text-xs text-gray-600">Engaged</div>
              </div>
              <div className="w-8 h-0.5 bg-green-400"></div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-500 animate-pulse">⏳</div>
                <div className="text-xs text-gray-600">Booking...</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </section>
  );
}