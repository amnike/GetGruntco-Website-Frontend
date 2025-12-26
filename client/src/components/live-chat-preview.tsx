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
  const [showCalendar, setShowCalendar] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);
  const [showAppointmentNotification, setShowAppointmentNotification] = useState(false);
  const [activeTab, setActiveTab] = useState<'inbound' | 'outbound'>('inbound');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getLiveConversation = (): ChatMessage[] => [
    {
      text: t("conv-in-1"),
      sender: "patient",
      timestamp: "2:34 PM"
    },
    {
      text: t("conv-in-2"),
      sender: "agent",
      timestamp: "2:34 PM"
    },
    {
      text: t("conv-in-3"),
      sender: "patient",
      timestamp: "2:35 PM"
    },
    {
      text: t("conv-in-4"),
      sender: "agent",
      timestamp: "2:35 PM"
    },
    {
      text: t("conv-in-5"),
      sender: "agent",
      timestamp: "2:35 PM"
    },
    {
      text: t("conv-in-6"),
      sender: "patient",
      timestamp: "2:36 PM"
    },
    {
      text: t("conv-in-7"),
      sender: "agent",
      timestamp: "2:36 PM"
    },
    {
      text: t("conv-in-8"),
      sender: "agent",
      timestamp: "2:37 PM"
    },
    {
      text: t("conv-in-9"),
      sender: "patient",
      timestamp: "2:37 PM"
    },
    {
      text: t("conv-in-10"),
      sender: "agent",
      timestamp: "2:38 PM"
    },
    {
      text: t("conv-in-11"),
      sender: "patient",
      timestamp: "2:38 PM"
    },
    {
      text: t("conv-in-12"),
      sender: "agent",
      timestamp: "2:39 PM"
    },
    {
      text: t("conv-in-13"),
      sender: "agent",
      timestamp: "2:39 PM"
    },
    {
      text: t("conv-in-14"),
      sender: "patient",
      timestamp: "2:40 PM"
    },
    {
      text: t("conv-in-15"),
      sender: "agent",
      timestamp: "2:40 PM"
    },
    {
      text: t("conv-in-16"),
      sender: "patient",
      timestamp: "2:40 PM"
    },
    {
      text: t("conv-in-17"),
      sender: "agent",
      timestamp: "2:41 PM"
    }
  ];

  const getOutboundConversation = (): ChatMessage[] => [
    {
      text: t("conv-out-1"),
      sender: "agent",
      timestamp: "3:15 PM"
    },
    {
      text: t("conv-out-2"),
      sender: "patient",
      timestamp: "3:15 PM"
    },
    {
      text: t("conv-out-3"),
      sender: "agent",
      timestamp: "3:16 PM"
    },
    {
      text: t("conv-out-4"),
      sender: "patient",
      timestamp: "3:16 PM"
    },
    {
      text: t("conv-out-5"),
      sender: "agent",
      timestamp: "3:17 PM"
    },
    {
      text: t("conv-out-6"),
      sender: "patient",
      timestamp: "3:17 PM"
    },
    {
      text: t("conv-out-7"),
      sender: "agent",
      timestamp: "3:18 PM"
    },
    {
      text: t("conv-out-8"),
      sender: "patient",
      timestamp: "3:18 PM"
    },
    {
      text: t("conv-out-9"),
      sender: "agent",
      timestamp: "3:19 PM"
    },
    {
      text: t("conv-out-10"),
      sender: "patient",
      timestamp: "3:19 PM"
    },
    {
      text: t("conv-out-11"),
      sender: "agent",
      timestamp: "3:20 PM"
    }
  ];

  const getCurrentConversation = () => {
    return activeTab === 'inbound' ? getLiveConversation() : getOutboundConversation();
  };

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
    const conversation = getCurrentConversation();
    const interval = setInterval(() => {
      if (currentMessageIndex < conversation.length) {
        setMessages(prev => [...prev, conversation[currentMessageIndex]]);
        setCurrentMessageIndex(prev => prev + 1);
        
        // Show calendar when reaching the booking message (last message)
        if (currentMessageIndex === conversation.length - 1) {
          setTimeout(() => {
            setShowCalendar(true);
            setTimeout(() => {
              setBookingComplete(true);
              setTimeout(() => {
                // Show appointment notification to clinic
                setShowAppointmentNotification(true);
                setTimeout(() => {
                  // Reset everything after showing notification
                  setMessages([]);
                  setCurrentMessageIndex(0);
                  setShowCalendar(false);
                  setBookingComplete(false);
                  setShowAppointmentNotification(false);
                }, 4000);
              }, 3000);
            }, 5000);
          }, 4000);
        }
      }
    }, 2500);

    return () => clearInterval(interval);
  }, [currentMessageIndex, activeTab]);

  // Reset when tab changes
  useEffect(() => {
    setMessages([]);
    setCurrentMessageIndex(0);
    setShowCalendar(false);
    setBookingComplete(false);
    setShowAppointmentNotification(false);
  }, [activeTab]);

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

        <div className="max-w-sm sm:max-w-md mx-auto px-4 sm:px-0">
          <Card className="bg-white rounded-3xl shadow-2xl overflow-hidden select-none">
            {/* Phone Header */}
            <div className="bg-green-600 text-white p-4 flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <Bot className="text-white w-6 h-6" />
              </div>
              <div>
                <div className="font-semibold">{t("agent-name")}</div>
                <div className="text-sm text-green-100 flex items-center">
                  <div className="w-2 h-2 bg-green-300 rounded-full mr-2 animate-pulse"></div>
{t("agent-responding")}
                </div>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="h-80 sm:h-96 overflow-y-auto p-3 sm:p-4 bg-gray-50">
              {messages.length === 0 && !showCalendar && !showAppointmentNotification && (
                <div className="text-center text-gray-500 mt-20">
                  <p>Waiting for new conversation...</p>
                  <div className="mt-4 animate-pulse">
                    <div className="w-8 h-8 bg-gray-300 rounded-full mx-auto"></div>
                  </div>
                </div>
              )}
              
              {!showCalendar && !showAppointmentNotification && messages.map((message, index) => (
                <div 
                  key={index}
                  className={`flex ${message.sender === "agent" ? "justify-end" : "justify-start"} mb-3 animate-fade-in`}
                  dir="ltr"
                >
                  <div className="flex items-start space-x-2 max-w-[280px] sm:max-w-xs lg:max-w-md">
                    {message.sender === "patient" && (
                      <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="text-white w-4 h-4" />
                      </div>
                    )}
                    
                    <div className={`px-4 py-2 rounded-lg ${
                      message.sender === "agent" 
                        ? "bg-blue-500 text-white" 
                        : "bg-white border border-gray-200 text-gray-800"
                    }`}>
                      <div dir="auto">{message.text}</div>
                      <div className={`text-xs mt-1 ${
                        message.sender === "agent" ? "text-blue-100" : "text-gray-500"
                      }`} dir="ltr">
                        {message.timestamp}
                      </div>
                    </div>

                    {message.sender === "agent" && (
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="text-white w-4 h-4" />
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Appointment Notification for Clinic */}
              {showAppointmentNotification && (
                <div className="animate-fade-in">
                  <div className="bg-green-50 border-2 border-green-200 rounded-lg p-6">
                    <div className="text-center mb-4">
                      <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                        <div className="text-2xl">📅</div>
                      </div>
                      <h3 className="text-xl font-bold text-green-800">{t("booking-success")}</h3>
                      <p className="text-sm text-green-600">{t("booking-subtitle")}</p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-4 space-y-3">
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-semibold text-gray-700">{t("patient-name")}:</span>
                        <span className="text-gray-900">{activeTab === 'inbound' ? t("patient-new") : t("patient-sarah")}</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-semibold text-gray-700">{t("booking-field-service")}:</span>
                        <span className="text-gray-900">{activeTab === 'inbound' ? t("service-implant") : t("service-crown")}</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-semibold text-gray-700">{t("booking-field-date")}:</span>
                        <span className="text-gray-900">{activeTab === 'inbound' ? t("date-friday") : t("date-thursday")}</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-semibold text-gray-700">{t("booking-field-time")}:</span>
                        <span className="text-gray-900">{activeTab === 'inbound' ? t("time-10am") : t("time-2pm")}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-700">{t("booking-field-value")}:</span>
                        <span className="text-green-600 font-bold">{activeTab === 'inbound' ? t("value-4500") : t("value-1200")}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 text-center">
                      <div className="inline-flex items-center space-x-2 bg-green-100 rounded-full px-4 py-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-green-700">Automatically added to your calendar</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Calendar Booking Animation */}
              {showCalendar && !showAppointmentNotification && (
                <div className="animate-fade-in">
                  <div className="text-center mb-4">
                    <div className="text-lg font-semibold text-gray-800">{t("booking-animation-1")}</div>
                    <div className="text-sm text-gray-600">{t("booking-animation-2")}</div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-4 border-2 border-green-200">
                    <div className="text-center mb-4">
                      <div className="text-lg font-bold text-gray-800">January 2025</div>
                    </div>
                    
                    <div className="grid grid-cols-7 gap-1 text-xs text-center mb-2">
                      <div className="font-semibold text-gray-600">Sun</div>
                      <div className="font-semibold text-gray-600">Mon</div>
                      <div className="font-semibold text-gray-600">Tue</div>
                      <div className="font-semibold text-gray-600">Wed</div>
                      <div className="font-semibold text-gray-600">Thu</div>
                      <div className="font-semibold text-gray-600">Fri</div>
                      <div className="font-semibold text-gray-600">Sat</div>
                    </div>
                    
                    <div className="grid grid-cols-7 gap-1 text-xs">
                      {/* Calendar Days */}
                      {[...Array(35)].map((_, i) => {
                        const dayNumber = i - 2; // Start from 1st, adjust for weekday
                        const isFriday10th = dayNumber === 10; // Friday the 10th
                        const isValidDay = dayNumber > 0 && dayNumber <= 31;
                        
                        return (
                          <div
                            key={i}
                            className={`h-8 flex items-center justify-center rounded ${
                              isFriday10th 
                                ? bookingComplete 
                                  ? 'bg-green-500 text-white animate-pulse' 
                                  : 'bg-yellow-200 animate-bounce'
                                : isValidDay 
                                ? 'hover:bg-gray-100' 
                                : ''
                            }`}
                          >
                            {isValidDay ? dayNumber : ''}
                          </div>
                        );
                      })}
                    </div>
                    
                    <div className="mt-4 p-2 bg-blue-50 rounded text-center">
                      <div className="text-sm font-semibold text-blue-800">
                        {bookingComplete ? t("booking-confirmed") : t("booking-in-progress")}
                      </div>
                      <div className="text-xs text-blue-600">
{t("date-friday")} at {t("time-10am")}
                      </div>
                      <div className="text-xs text-blue-600">
{t("service-implant")}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Live Indicator with Tabs */}
            <div className="p-4 bg-white border-t">
              {/* Tabs */}
              <div className="flex justify-center mb-3">
                <div className="inline-flex bg-gray-100 rounded-lg p-1">
                  <button
                    onClick={() => setActiveTab('inbound')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === 'inbound'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Inbound
                  </button>
                  <button
                    onClick={() => setActiveTab('outbound')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === 'outbound'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Outbound
                  </button>
                </div>
              </div>
              
              {/* Live Status */}
              <div className="flex items-center justify-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-red-600">SCENARIO</span>
                <span className="text-sm text-gray-600">
                  - {activeTab === 'inbound' ? 'New service inquiry' : 'Follow-up with existing patient'}
                </span>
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
                <div className={`text-2xl font-bold ${
                  bookingComplete 
                    ? 'text-green-600' 
                    : showCalendar 
                    ? 'text-orange-500 animate-pulse' 
                    : 'text-orange-500 animate-pulse'
                }`}>
                  {bookingComplete ? '✓' : '⏳'}
                </div>
                <div className="text-xs text-gray-600">
                  {bookingComplete ? 'Booked' : 'Booking...'}
                </div>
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