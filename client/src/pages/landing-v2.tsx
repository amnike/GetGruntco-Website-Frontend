import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Star, Users, Clock, TrendingUp, MessageSquare, Phone, Globe, Mail, Utensils, ChefHat, Calendar, MapPin, Loader2 } from "lucide-react";
import { ConsultationModal } from "@/components/consultation-modal";

export default function LandingV2() {
  const demoRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const integrationsRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.title = "WhatsApp AI Agent for Restaurants | FoodService AI";
    
    // Simple preloader - just wait a bit then start
    const initializePage = () => {
      setTimeout(() => {
        setIsLoading(false);
        
        // Start animations after preloader is done
        setTimeout(() => {
          animateChat('hero-chat');
          animateChat('demo-chat');
        }, 300);
      }, 1200);
    };
    
    // Auto-scroll animation for chat conversations - starts from top and builds down
    const animateChat = (chatId: string) => {
      const chatContainer = document.getElementById(chatId);
      if (!chatContainer) return;
      
      // Reset all messages to hidden first
      const messages = chatContainer.querySelectorAll('[data-delay]');
      messages.forEach((message) => {
        message.classList.add('opacity-0');
        message.classList.remove('opacity-100');
      });
      
      // Start at top
      chatContainer.scrollTop = 0;
      
      // Animate messages sequentially from top to bottom
      messages.forEach((message, index) => {
        const delay = parseInt(message.getAttribute('data-delay') || '0');
        
        setTimeout(() => {
          message.classList.remove('opacity-0');
          message.classList.add('opacity-100', 'transition-opacity', 'duration-500');
          
          // Only scroll down when new messages go below visible area
          setTimeout(() => {
            const messageRect = message.getBoundingClientRect();
            const containerRect = chatContainer.getBoundingClientRect();
            
            // If message is below visible area, scroll just enough to show it
            if (messageRect.bottom > containerRect.bottom) {
              const scrollAmount = messageRect.bottom - containerRect.bottom + 10;
              chatContainer.scrollTo({
                top: chatContainer.scrollTop + scrollAmount,
                behavior: 'smooth'
              });
            }
          }, 200);
        }, delay);
      });
      
      // Restart animation after completion
      const maxDelay = Math.max(...Array.from(messages).map(m => parseInt(m.getAttribute('data-delay') || '0')));
      setTimeout(() => {
        animateChat(chatId);
      }, maxDelay + 3000); // Restart 3 seconds after last message
    };

    initializePage();
  }, []);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToIntegrations = () => {
    integrationsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToPricing = () => {
    pricingRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTestimonials = () => {
    testimonialsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToFAQ = () => {
    const faqSection = document.getElementById('faq-section');
    faqSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden">
      {/* Restaurant-themed Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">RestaurantAI</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={scrollToDemo} className="text-gray-600 hover:text-orange-500 font-medium">
                Demo
              </button>
              <button onClick={scrollToIntegrations} className="text-gray-600 hover:text-orange-500 font-medium">
                Features
              </button>
              <button onClick={scrollToPricing} className="text-gray-600 hover:text-orange-500 font-medium">
                Pricing
              </button>
              <button onClick={scrollToTestimonials} className="text-gray-600 hover:text-orange-500 font-medium">
                Reviews
              </button>
              <button onClick={scrollToFAQ} className="text-gray-600 hover:text-orange-500 font-medium">
                FAQ
              </button>
            </div>
            
            <div className="flex items-center space-x-3">
              <ConsultationModal 
                triggerText="Book Free Demo"
                triggerClassName="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium"
                industry="restaurant"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Restaurant Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-orange-100 text-orange-700 hover:bg-orange-100">
                <ChefHat className="w-4 h-4 mr-2" />
                For Restaurant Owners
              </Badge>
              
              <div className="space-y-6">
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Never Miss Another
                  <span className="text-orange-500"> Order</span>
                  <br />During Rush Hours
                </h1>
                
                <p className="text-xl text-gray-600 leading-relaxed">
                  Your AI assistant handles WhatsApp orders, reservations, and customer questions 24/7 - 
                  so you can focus on what matters: cooking amazing food.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <ConsultationModal 
                  triggerText="Start Free Trial"
                  triggerClassName="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold rounded-lg"
                  industry="restaurant"
                />
                <Button 
                  variant="outline" 
                  size="lg" 
                  onClick={scrollToPricing}
                  className="border-orange-300 text-orange-700 hover:bg-orange-50 px-8 py-4"
                >
                  View Pricing
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">Street Food Inc</p>
                    <p className="text-sm text-gray-500">WhatsApp Business</p>
                  </div>
                </div>
                {isLoading ? (
                  <div className="h-96 flex items-center justify-center">
                    <div className="text-center">
                      <Loader2 className="w-8 h-8 animate-spin text-orange-500 mx-auto mb-2" />
                      <p className="text-sm text-gray-500">Loading conversation...</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 h-96 overflow-y-auto" id="hero-chat">
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs opacity-0" data-delay="500">
                      <p className="text-sm">Hello, do you deliver to B15?</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto opacity-0" data-delay="1300">
                      <p className="text-sm">Yes we can deliver to B15</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs opacity-0" data-delay="1600">
                      <p className="text-sm">How much is the delivery fee?</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto opacity-0" data-delay="2400">
                      <p className="text-sm">$3.50, please take a look at the menu</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-sm ml-auto opacity-0" data-delay="3200">
                      <img 
                        src="@assets/image_1755841297313.png" 
                        alt="Restaurant Menu" 
                        className="w-full h-32 object-cover rounded mb-2"
                      />
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs opacity-0" data-delay="4000">
                      <p className="text-sm">Do you have any vegetarian options for the falafel wrap?</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto opacity-0" data-delay="4800">
                      <p className="text-sm">Yes, we can make it vegan</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs opacity-0" data-delay="5600">
                      <p className="text-sm">What's in the falafel wrap? Is it spicy?</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto opacity-0" data-delay="6400">
                      <p className="text-sm">Falafel wrap has crispy falafel, lettuce, tomatoes, cucumbers, and tahini sauce in pita bread. Not spicy at all, very fresh!</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs opacity-0" data-delay="7200">
                      <p className="text-sm">Okay, can I get it without tomatoes?</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs opacity-0" data-delay="8000">
                      <p className="text-sm">How long will this take to arrive to B15?</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto opacity-0" data-delay="8800">
                      <p className="text-sm">Yes sure, and the delivery will take around 15 minutes.</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs opacity-0" data-delay="9600">
                      <p className="text-sm">Okay, what's the total?</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto opacity-0" data-delay="10400">
                      <p className="text-sm">The total will be $13.50 including delivery</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto opacity-0" data-delay="11200">
                      <p className="text-sm">Can we get the following information:<br/>Your name:<br/>Your phone number:<br/>Your full address:<br/>Apartment number:<br/>Floor:</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs opacity-0" data-delay="12000">
                      <p className="text-sm">Nadia Lemi, Building 8, Group 3, B15. My apartment number is 302 and it's on the 3rd floor. Call me when you're outside</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto opacity-0" data-delay="12800">
                      <p className="text-sm">Sure how would you like to pay? Cash on delivery or should I send a secure payment link via this chat?</p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs opacity-0" data-delay="13600">
                      <p className="text-sm">Please send a payment link</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-sm ml-auto opacity-0" data-delay="14400">
                      <p className="text-sm">Sure here you go:</p>
                      <div className="bg-white text-gray-800 rounded p-2 mt-2 text-xs">
                        <div className="font-semibold">💳 Street Eats - Secure Payment</div>
                        <div className="text-gray-600">Order #123 - $13.50</div>
                        <div className="text-blue-600 underline">streeteats.com/pay=order123</div>
                      </div>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3 max-w-xs opacity-0" data-delay="15200">
                      <p className="text-sm">Okay, 1 second.</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-sm ml-auto opacity-0" data-delay="16000">
                      <p className="text-sm">We've received your payment of $13.50. Your order has been placed. You can track it using this link below:</p>
                      <div className="bg-white text-gray-800 rounded p-2 mt-2 text-xs">
                        <div className="font-semibold">📍 Track Your Order</div>
                        <div className="text-gray-600">Falafel wrap • ETA: 15 mins</div>
                        <div className="text-blue-600 underline">streeteats.com/track=order123</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">90%</div>
              <p className="text-gray-600">Faster Response Time</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">24/7</div>
              <p className="text-gray-600">Customer Service</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">40%</div>
              <p className="text-gray-600">More Orders</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">85%</div>
              <p className="text-gray-600">Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Restaurant Problems Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Stop Losing Orders During Rush Hours
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              While you're focused on cooking, customers are calling, messaging, and walking away when they can't reach you.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center border-red-200 bg-red-50">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-red-900">Missed Calls = Missed Revenue</h3>
              <p className="text-red-700">
                Every unanswered call during lunch and dinner rush is money walking out the door to competitors.
              </p>
            </Card>
            
            <Card className="p-6 text-center border-orange-200 bg-orange-50">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-orange-900">Time Wasted on Repetitive Questions</h3>
              <p className="text-orange-700">
                "What's on the menu?" "Do you deliver?" "What's your address?" Same questions, every day, taking you away from cooking.
              </p>
            </Card>
            
            <Card className="p-6 text-center border-yellow-200 bg-yellow-50">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-yellow-900">Frustrated Customers</h3>
              <p className="text-yellow-700">
                Customers want instant responses. When they don't get them, they order from somewhere else.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}