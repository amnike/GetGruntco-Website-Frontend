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
  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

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
      text: "Perfect, can we get your name for the appointment?",
      sender: "agent",
      timestamp: "2:40 PM"
    },
    {
      text: "Sarah Johnson",
      sender: "patient",
      timestamp: "2:40 PM"
    },
    {
      text: "Perfect ✅ You're all set for Friday at 10 AM. I'll send you a quick pre-visit form so we can make the most of your time here.",
      sender: "agent",
      timestamp: "2:41 PM"
    }
  ];

  const outboundConversation: ChatMessage[] = [
    {
      text: "Hi Sarah! This is Dr. Miller's office. How are you feeling after your cleaning last month?",
      sender: "agent",
      timestamp: "3:15 PM"
    },
    {
      text: "Hi! I'm doing well, thank you for checking in.",
      sender: "patient",
      timestamp: "3:15 PM"
    },
    {
      text: "That's great to hear! I wanted to follow up on the treatment plan we discussed - the crown for your upper molar. Dr. Miller mentioned it's important to address soon.",
      sender: "agent",
      timestamp: "3:16 PM"
    },
    {
      text: "Yes, I remember. I've been thinking about it but the cost is concerning me.",
      sender: "patient",
      timestamp: "3:16 PM"
    },
    {
      text: "I completely understand your concern. The crown is $1,200, but I have good news - your insurance will cover 50% of that, bringing your out-of-pocket to just $600.",
      sender: "agent",
      timestamp: "3:17 PM"
    },
    {
      text: "That's better than I thought, but still a lot at once.",
      sender: "patient",
      timestamp: "3:17 PM"
    },
    {
      text: "We offer payment plans starting at just $75/month with no interest for 12 months. Plus, delaying could lead to more expensive root canal treatment if the tooth gets worse.",
      sender: "agent",
      timestamp: "3:18 PM"
    },
    {
      text: "That payment plan sounds manageable. What's the next step?",
      sender: "patient",
      timestamp: "3:18 PM"
    },
    {
      text: "Perfect! I can schedule your crown appointment right now. We have availability this Thursday at 2 PM or next Monday at 10 AM - which works better for you?",
      sender: "agent",
      timestamp: "3:19 PM"
    },
    {
      text: "Let's do Thursday at 2 PM.",
      sender: "patient",
      timestamp: "3:19 PM"
    },
    {
      text: "Excellent! ✅ You're scheduled for Thursday at 2 PM for your crown procedure. I'll send you the payment plan details and pre-appointment instructions.",
      sender: "agent",
      timestamp: "3:20 PM"
    }
  ];

  const getCurrentConversation = () => {
    return activeTab === 'inbound' ? liveConversation : outboundConversation;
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
    
    if (currentMessageIndex < conversation.length) {
      const interval = setInterval(() => {
        if (currentMessageIndex < conversation.length) {
          setMessages(prev => [...prev, conversation[currentMessageIndex]]);
          setCurrentMessageIndex(prev => prev + 1);
          
          // Show calendar when reaching the booking message (last message)
          if (currentMessageIndex === conversation.length - 1) {
            const timeout1 = setTimeout(() => {
              setShowCalendar(true);
              const timeout2 = setTimeout(() => {
                setBookingComplete(true);
                const timeout3 = setTimeout(() => {
                  // Show appointment notification to clinic
                  setShowAppointmentNotification(true);
                  const timeout4 = setTimeout(() => {
                    // Reset everything after showing notification
                    setMessages([]);
                    setCurrentMessageIndex(0);
                    setShowCalendar(false);
                    setBookingComplete(false);
                    setShowAppointmentNotification(false);
                  }, 4000);
                  timeoutsRef.current.push(timeout4);
                }, 3000);
                timeoutsRef.current.push(timeout3);
              }, 5000);
              timeoutsRef.current.push(timeout2);
            }, 4000);
            timeoutsRef.current.push(timeout1);
          }
        } else {
          clearInterval(interval);
          intervalRef.current = null;
        }
      }, 2500);

      intervalRef.current = interval;
      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      };
    }
  }, [currentMessageIndex, activeTab]);

  // Reset when tab changes
  useEffect(() => {
    // Clear all running timeouts
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    
    // Clear current interval if running
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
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
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Watch Our Agent Convert Inquiries in Real-Time
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            This is a live conversation happening right now. See how naturally our AI agent turns questions into booked appointments.
          </p>
        </div>

        <div className="max-w-sm sm:max-w-md lg:max-w-lg mx-auto">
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
            <div className="h-80 sm:h-96 lg:h-[28rem] overflow-y-auto p-3 sm:p-4 bg-gray-50">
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
                >
                  <div className="flex items-start space-x-2 max-w-[250px] sm:max-w-xs md:max-w-sm lg:max-w-md">
                    {message.sender === "patient" && (
                      <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="text-white w-4 h-4" />
                      </div>
                    )}
                    
                    <div className={`px-3 py-2 sm:px-4 rounded-lg text-sm sm:text-base ${
                      message.sender === "agent" 
                        ? "bg-blue-500 text-white" 
                        : "bg-white border border-gray-200 text-gray-800"
                    }`}>
                      <div>{message.text}</div>
                      <div className={`text-xs mt-1 ${
                        message.sender === "agent" ? "text-blue-100" : "text-gray-500"
                      }`}>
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
                  <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 sm:p-6">
                    <div className="text-center mb-4">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                        <div className="text-xl sm:text-2xl">📅</div>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-green-800">New Appointment Booked!</h3>
                      <p className="text-xs sm:text-sm text-green-600">Your AI agent just converted a lead</p>
                    </div>
                    
                    <div className="bg-white rounded-lg p-3 sm:p-4 space-y-2 sm:space-y-3">
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-semibold text-gray-700 text-sm sm:text-base">Patient:</span>
                        <span className="text-gray-900 text-sm sm:text-base text-right">{activeTab === 'inbound' ? 'New Patient' : 'Sarah Johnson'}</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-semibold text-gray-700 text-sm sm:text-base">Service:</span>
                        <span className="text-gray-900 text-sm sm:text-base text-right">{activeTab === 'inbound' ? 'Dental Implant Consultation' : 'Crown Procedure'}</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-semibold text-gray-700 text-sm sm:text-base">Date:</span>
                        <span className="text-gray-900 text-sm sm:text-base">{activeTab === 'inbound' ? 'Friday, Jan 10th' : 'Thursday, Jan 9th'}</span>
                      </div>
                      <div className="flex justify-between items-center border-b pb-2">
                        <span className="font-semibold text-gray-700 text-sm sm:text-base">Time:</span>
                        <span className="text-gray-900 text-sm sm:text-base">{activeTab === 'inbound' ? '10:00 AM' : '2:00 PM'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-700 text-sm sm:text-base">Estimated Value:</span>
                        <span className="text-green-600 font-bold text-sm sm:text-base">{activeTab === 'inbound' ? '$4,500' : '$1,200'}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 text-center">
                      <div className="inline-flex items-center space-x-2 bg-green-100 rounded-full px-3 py-2 sm:px-4">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs sm:text-sm font-medium text-green-700">Automatically added to your calendar</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Calendar Booking Animation */}
              {showCalendar && !showAppointmentNotification && (
                <div className="animate-fade-in">
                  <div className="text-center mb-4">
                    <div className="text-base sm:text-lg font-semibold text-gray-800">📅 Booking Appointment...</div>
                    <div className="text-xs sm:text-sm text-gray-600">Adding to calendar</div>
                  </div>
                  
                  <div className="bg-white rounded-lg p-3 sm:p-4 border-2 border-green-200">
                    <div className="text-center mb-3 sm:mb-4">
                      <div className="text-base sm:text-lg font-bold text-gray-800">January 2025</div>
                    </div>
                    
                    <div className="grid grid-cols-7 gap-0.5 sm:gap-1 text-xs text-center mb-2">
                      <div className="font-semibold text-gray-600">Sun</div>
                      <div className="font-semibold text-gray-600">Mon</div>
                      <div className="font-semibold text-gray-600">Tue</div>
                      <div className="font-semibold text-gray-600">Wed</div>
                      <div className="font-semibold text-gray-600">Thu</div>
                      <div className="font-semibold text-gray-600">Fri</div>
                      <div className="font-semibold text-gray-600">Sat</div>
                    </div>
                    
                    <div className="grid grid-cols-7 gap-0.5 sm:gap-1 text-xs">
                      {/* Calendar Days */}
                      {[...Array(35)].map((_, i) => {
                        const dayNumber = i - 2; // Start from 1st, adjust for weekday
                        const isFriday10th = dayNumber === 10; // Friday the 10th
                        const isValidDay = dayNumber > 0 && dayNumber <= 31;
                        
                        return (
                          <div
                            key={i}
                            className={`h-6 sm:h-8 flex items-center justify-center rounded text-xs ${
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
                    
                    <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-blue-50 rounded text-center">
                      <div className="text-xs sm:text-sm font-semibold text-blue-800">
                        {bookingComplete ? '✅ Appointment Confirmed!' : '⏳ Booking in progress...'}
                      </div>
                      <div className="text-xs text-blue-600">
                        Friday, Jan 10th at 10:00 AM
                      </div>
                      <div className="text-xs text-blue-600">
                        Dental Implant Consultation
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
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${
                      activeTab === 'inbound'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Inbound
                  </button>
                  <button
                    onClick={() => setActiveTab('outbound')}
                    className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm font-medium transition-colors ${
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
              <div className="flex items-center justify-center space-x-1 sm:space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-xs sm:text-sm font-semibold text-red-600">SCENARIO</span>
                <span className="text-xs sm:text-sm text-gray-600">
                  - {activeTab === 'inbound' ? 'New service inquiry' : 'Follow-up with existing patient'}
                </span>
              </div>
            </div>
          </Card>

          {/* Conversion Stats */}
          <div className="mt-6 sm:mt-8 text-center px-4">
            <div className="inline-flex items-center space-x-2 sm:space-x-4 bg-white rounded-full px-4 py-2 sm:px-6 sm:py-3 shadow-lg max-w-full overflow-hidden">
              <div className="text-center flex-shrink-0">
                <div className="text-lg sm:text-2xl font-bold text-green-600">✓</div>
                <div className="text-xs text-gray-600">Inquiry</div>
              </div>
              <div className="w-4 sm:w-8 h-0.5 bg-green-400 flex-shrink-0"></div>
              <div className="text-center flex-shrink-0">
                <div className="text-lg sm:text-2xl font-bold text-green-600">✓</div>
                <div className="text-xs text-gray-600">Engaged</div>
              </div>
              <div className="w-4 sm:w-8 h-0.5 bg-green-400 flex-shrink-0"></div>
              <div className="text-center flex-shrink-0">
                <div className={`text-lg sm:text-2xl font-bold ${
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