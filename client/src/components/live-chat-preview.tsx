import { useState, useEffect, useRef } from "react";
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
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const liveConversation: ChatMessage[] = [
    {
      text: "Hi, Do you guys do dental implant? Can you give me a price range?",
      sender: "patient",
      timestamp: "2:34 PM"
    },
    {
      text: "Of course 👍 Just so I can give you the right info, are we talking about replacing one tooth or a few?",
      sender: "agent",
      timestamp: "2:34 PM"
    },
    {
      text: "Just one front tooth.",
      sender: "patient",
      timestamp: "2:35 PM"
    },
    {
      text: "Gotcha! For a complete implant — including the implant itself, the abutment, and the crown — it's usually around $4,500.",
      sender: "agent",
      timestamp: "2:35 PM"
    },
    {
      text: "That also covers all follow-up visits and adjustments while you're healing.",
      sender: "agent",
      timestamp: "2:35 PM"
    },
    {
      text: "Hmm… that's more than I was expecting.",
      sender: "patient",
      timestamp: "2:36 PM"
    },
    {
      text: "I understand — a lot of people feel that way at first. A well-placed implant can last 20–30 years or more, which works out to less than $200 a year for a tooth that looks and feels natural.",
      sender: "agent",
      timestamp: "2:36 PM"
    },
    {
      text: "Cheaper options like partials or bridges can seem tempting, but they usually need replacing every 5–7 years and can damage the teeth they attach to.",
      sender: "agent",
      timestamp: "2:37 PM"
    },
    {
      text: "Yeah, I've heard that. I'm still thinking…",
      sender: "patient",
      timestamp: "2:37 PM"
    },
    {
      text: "Oh, by the way — most insurance will cover part of the cost. For the portion that's not covered, we have payment plans so you can spread it out instead of paying all at once.",
      sender: "agent",
      timestamp: "2:38 PM"
    },
    {
      text: "That's good to know.",
      sender: "patient",
      timestamp: "2:38 PM"
    },
    {
      text: "Why don't we start with a complimentary consultation and scan? We can check your bone health, see exactly what your insurance covers, and give you a clear breakdown of any out-of-pocket cost with payment options.",
      sender: "agent",
      timestamp: "2:39 PM"
    },
    {
      text: "I've got Wednesday at 3 PM or Friday morning at 10 AM — which works better for you?",
      sender: "agent",
      timestamp: "2:39 PM"
    },
    {
      text: "Let's do Friday morning.",
      sender: "patient",
      timestamp: "2:40 PM"
    },
    {
      text: "Perfect ✅ You're all set for Friday at 10 AM. I'll send you a quick pre-visit form so we can make the most of your time here.",
      sender: "agent",
      timestamp: "2:40 PM"
    }
  ];

  const scrollToBottom = () => {
    if (messagesEndRef.current) {
      const chatContainer = messagesEndRef.current.parentElement;
      if (chatContainer) {
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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
              <div ref={messagesEndRef} />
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