import { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MessageCircle, Play, Smartphone, User, Bot, ArrowRight } from "lucide-react";
import propertyPhoto1 from "@assets/1_1755718110570.webp";
import propertyPhoto2 from "@assets/2_1755718110571.webp";
import propertyPhoto3 from "@assets/3_1755718110572.webp";
import propertyPhoto4 from "@assets/5_1755718110572.webp";

interface RealEstateLiveChatPreviewProps {
  onScrollToDemo?: () => void;
}

export function RealEstateLiveChatPreview({ onScrollToDemo }: RealEstateLiveChatPreviewProps) {
  const { t } = useLanguage();
  const [showModal, setShowModal] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isAutoPlaying] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const conversation = [
    {
      type: "user",
      message: "Hi, I'm interested in the 3-bedroom house in The Meadows. Is it still available?",
      timestamp: "2:34 PM"
    },
    {
      type: "bot",
      message: "Hello! Yes, the beautiful 3-bedroom house in The Meadows is still available! 🏡 It's a stunning property with modern updates.",
      timestamp: "2:34 PM"
    },
    {
      type: "user",
      message: "Can you send me photos?",
      timestamp: "2:35 PM"
    },
    {
      type: "bot",
      message: "Absolutely! Here are some stunning photos of this beautiful home:",
      timestamp: "2:35 PM"
    },
    {
      type: "photos",
      message: "property_photos",
      timestamp: "2:35 PM"
    },
    {
      type: "bot",
      message: "As you can see, it's a gorgeous property with modern finishes throughout! Would you like to schedule a viewing?",
      timestamp: "2:36 PM"
    },
    {
      type: "user",
      message: "Yes, I'd love to see it. What times are available this week?",
      timestamp: "2:37 PM"
    },
    {
      type: "bot",
      message: "Perfect! I have the following viewing slots available:\n\n📅 Thursday 2/22 - 2:00 PM or 4:00 PM\n📅 Friday 2/23 - 10:00 AM or 3:00 PM\n📅 Saturday 2/24 - 11:00 AM or 1:00 PM\n\nWhich time works best for you?",
      timestamp: "2:38 PM"
    },
    {
      type: "user",
      message: "Saturday at 11 AM would be perfect!",
      timestamp: "2:39 PM"
    },
    {
      type: "bot",
      message: "Excellent! I've scheduled your viewing for Saturday, February 24th at 11:00 AM. 📝\n\nYou'll be meeting with Sarah Johnson, one of our top agents. I'll send you:\n• Property details & photos\n• Directions to the property\n• Pre-viewing checklist\n\nCan I get your full name and phone number to confirm?",
      timestamp: "2:40 PM"
    },
    {
      type: "user",
      message: "Sure! It's Michael Rodriguez, phone (555) 123-4567",
      timestamp: "2:41 PM"
    },
    {
      type: "bot",
      message: "Perfect Michael! ✅ Your viewing is confirmed:\n\n🏡 **Property:** The Meadows\n📅 **Date:** Saturday, Feb 24th\n⏰ **Time:** 11:00 AM\n👥 **Agent:** Sarah Johnson\n📱 **Your Phone:** (555) 123-4567\n\nI'll send you a reminder 24 hours before and on the morning of your viewing. Is there anything specific about the property you'd like to know before your visit?",
      timestamp: "2:42 PM"
    },
    {
      type: "user",
      message: "Yes, I'm curious about the neighborhood schools and how old the HVAC system is.",
      timestamp: "2:43 PM"
    },
    {
      type: "bot",
      message: "Great questions! 📚 The home is in the excellent Riverside Elementary district (9/10 rating) and just 0.3 miles from the school. The middle school (Lincoln) is also highly rated at 8/10.\n\n🏠 The HVAC was completely updated in 2021 with a high-efficiency system that comes with an 8-year warranty. Very energy efficient!",
      timestamp: "2:44 PM"
    },
    {
      type: "user",
      message: "That's perfect! I have two young kids, so the school proximity is ideal.",
      timestamp: "2:45 PM"
    },
    {
      type: "bot",
      message: "Wonderful! The backyard is also fully fenced and perfect for kids. 👨‍👩‍👧‍👦\n\nLet me send you the Google Calendar invite now with all the details...",
      timestamp: "2:46 PM"
    },
    {
      type: "system",
      message: "📅 Creating Google Calendar event...",
      timestamp: "2:46 PM"
    },
    {
      type: "system",
      message: "📧 Sending calendar invite to michael.rodriguez@email.com",
      timestamp: "2:47 PM"
    },
    {
      type: "system",
      message: "✅ Calendar invite sent successfully!",
      timestamp: "2:47 PM"
    },
    {
      type: "bot",
      message: "All set! 🎉 Your Google Calendar invite has been sent with:\n\n• Property address & details\n• Agent contact information\n• Driving directions\n• What to bring checklist\n\nLooking forward to showing you this beautiful family home! See you Saturday at 11 AM! 🏡",
      timestamp: "2:48 PM"
    }
  ];

  useEffect(() => {
    if (isAutoPlaying && currentStep < conversation.length) {
      const timer = setTimeout(() => {
        if (conversation[currentStep].type === "bot") {
          setIsTyping(true);
          setTimeout(() => {
            setIsTyping(false);
            setCurrentStep(prev => prev + 1);
          }, 1500);
        } else {
          setCurrentStep(prev => prev + 1);
        }
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [currentStep, isAutoPlaying]);

  // Auto-scroll to bottom when new messages appear
  useEffect(() => {
    if (messagesEndRef.current) {
      const container = messagesEndRef.current.closest('.overflow-y-auto');
      if (container) {
        container.scrollTo({
          top: container.scrollHeight,
          behavior: 'smooth'
        });
      }
    }
  }, [currentStep, isTyping]);

  useEffect(() => {
    if (showModal && currentStep < conversation.length) {
      const timer = setTimeout(() => {
        if (conversation[currentStep].type === "bot") {
          setIsTyping(true);
          setTimeout(() => {
            setIsTyping(false);
            setCurrentStep(prev => prev + 1);
          }, 1500);
        } else {
          setCurrentStep(prev => prev + 1);
        }
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showModal, currentStep]);

  const resetAndShow = () => {
    setCurrentStep(0);
    setIsTyping(false);
    setShowModal(true);
  };

  return (
    <>
      {/* Preview Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Tired of being stuck to your phone to close a deal?</h2>
              <p className="text-lg text-gray-600 mb-8">
                See how our intelligent WhatsApp agent handles property inquiries, schedules viewings, and nurtures leads 24/7 - just like having your best agent working around the clock.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">Instant response to property inquiries</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">Smart viewing scheduling with availability</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700">Automatic lead qualification and follow-up</span>
                </div>
              </div>

              <Button
                onClick={onScrollToDemo || (() => {})}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4"
              >
                <Play className="w-5 h-5 mr-2" />
                Test It Yourself
              </Button>
            </div>

            {/* Right - Mock Phone Preview */}
            <div className="relative">
              <div className="bg-gray-900 rounded-3xl p-3 mx-auto max-w-sm select-none">
                <div className="bg-white rounded-2xl p-4 h-96 flex flex-col">
                  {/* Phone Header */}
                  <div className="flex items-center space-x-3 pb-3 border-b border-gray-200">
                    <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                      <MessageCircle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Real Estate AI</h3>
                      <p className="text-sm text-green-600">● Online now</p>
                    </div>
                  </div>

                  {/* Auto-playing Messages */}
                  <div className="flex-1 py-4 space-y-3 overflow-y-auto max-h-80 scroll-smooth">
                    {conversation.slice(0, currentStep).map((msg, index) => {
                      if (msg.type === "system") {
                        return (
                          <div key={index} className="flex justify-center">
                            <div className="bg-green-50 border border-green-200 rounded-lg p-2 max-w-xs">
                              <p className="text-xs text-green-700 font-medium text-center">
                                {msg.message}
                              </p>
                            </div>
                          </div>
                        );
                      }

                      if (msg.type === "photos") {
                        return (
                          <div key={index} className="flex justify-end">
                            <div className="bg-primary rounded-lg p-3 max-w-sm">
                              <div className="grid grid-cols-2 gap-2">
                                <img loading="lazy" decoding="async" 
                                  src={propertyPhoto1} 
                                  alt="Property exterior with pool"
                                  className="w-full h-20 object-cover rounded"
                                />
                                <img loading="lazy" decoding="async" 
                                  src={propertyPhoto2} 
                                  alt="Property exterior and patio"
                                  className="w-full h-20 object-cover rounded"
                                />
                                <img loading="lazy" decoding="async" 
                                  src={propertyPhoto3} 
                                  alt="Modern living room"
                                  className="w-full h-20 object-cover rounded"
                                />
                                <img loading="lazy" decoding="async" 
                                  src={propertyPhoto4} 
                                  alt="Modern kitchen"
                                  className="w-full h-20 object-cover rounded"
                                />
                              </div>
                            </div>
                          </div>
                        );
                      }
                      
                      return (
                        <div
                          key={index}
                          className={`flex items-start space-x-2 ${msg.type === "user" ? "" : "justify-end"}`}
                        >
                          {msg.type === "user" && <User className="w-6 h-6 text-gray-400 mt-1" />}
                          <div
                            className={`rounded-lg p-3 max-w-xs ${
                              msg.type === "user"
                                ? "bg-gray-100 text-gray-900"
                                : "bg-primary text-white"
                            }`}
                          >
                            <p className="text-sm whitespace-pre-line">
                              {msg.message}
                            </p>
                          </div>
                          {msg.type === "bot" && <Bot className="w-6 h-6 text-primary mt-1" />}
                        </div>
                      );
                    })}

                    {/* Typing Indicator */}
                    {isTyping && currentStep < conversation.length && (
                      <div className="flex items-start space-x-2 justify-end">
                        <div className="bg-primary text-white px-3 py-2 rounded-lg max-w-xs">
                          <div className="flex space-x-1">
                            <div className="w-1 h-1 bg-white rounded-full animate-bounce"></div>
                            <div className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                            <div className="w-1 h-1 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                          </div>
                        </div>
                        <Bot className="w-6 h-6 text-primary mt-1" />
                      </div>
                    )}

                    {/* Show "conversation continues..." when complete */}
                    {currentStep >= conversation.length && (
                      <div className="flex justify-center">
                        <div className="text-xs text-gray-500 italic">
                          Conversation continues with appointment booking...
                        </div>
                      </div>
                    )}
                    
                    {/* Invisible element to scroll to */}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Call to Action */}
                  <div className="pt-3 border-t border-gray-200">
                    <Button
                      onClick={resetAndShow}
                      variant="outline"
                      size="sm"
                      className="w-full text-primary border-primary hover:bg-primary hover:text-white"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      See Full Conversation
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Full Conversation Modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="sm:max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Smartphone className="w-6 h-6 text-primary" />
              Live Real Estate AI Conversation
            </DialogTitle>
          </DialogHeader>

          <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto select-none">
            <div className="space-y-4">
              {conversation.slice(0, currentStep).map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.type === "user" ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                      msg.type === "user"
                        ? "bg-white text-gray-900 border border-gray-200"
                        : "bg-primary text-white"
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{msg.message}</p>
                    <p className="text-xs mt-1 opacity-70">{msg.timestamp}</p>
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-end">
                  <div className="bg-primary text-white px-4 py-2 rounded-lg max-w-xs">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {currentStep >= conversation.length && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="font-semibold text-green-800">Viewing Scheduled Successfully!</span>
                </div>
                <p className="text-sm text-green-700">
                  Lead converted from inquiry to confirmed viewing in under 3 minutes
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => {
                    setCurrentStep(0);
                    setIsTyping(false);
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  Watch Again
                </Button>
                <Button
                  onClick={() => {
                    setShowModal(false);
                    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}