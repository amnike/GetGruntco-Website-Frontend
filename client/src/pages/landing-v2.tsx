import { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Calendar, CheckCircle, ChefHat, ChevronDown, Clock, DollarSign, Globe, Mail, MessageSquare, Phone, Send, Shield, Star, TrendingUp, Users, Utensils, Bot } from "lucide-react";
import { ConsultationModal } from "@/components/consultation-modal";
import pearlDentalLogo from "@assets/image_1755402244316.png";
import brightonSmilesLogo from "@assets/image_1755402266143.png";
import koppelDentistryLogo from "@assets/image_1755402274658.png";
import dentistreeDentalLogo from "@assets/image_1755402295301.png";

export default function LandingV2() {
  const demoRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const integrationsRef = useRef<HTMLDivElement>(null);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<string>("");
  const [messages, setMessages] = useState<{text: string, sender: "user" | "agent"}[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "WhatsApp AI Agent for Restaurants | FoodService AI";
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

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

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
        addMessage(responses[i], i % 2 === 1 && i > 0 ? "user" : "agent");
      }, 1500 + (i * 2000));
    }
  };

  const startRestaurantDemo = (scenarioId: string) => {
    setMessages([]);
    setIsTyping(false);
    
    const restaurantScenarios = {
      "restaurant-busy-order": [
        "Hi! Can I get 2 large pizzas for pickup?",
        "Absolutely! What toppings would you like? I can have them ready in 25 minutes.",
        "One pepperoni, one margherita please",
        "Perfect! That's $28.50 total. Your order will be ready at 7:25 PM. We'll send you a pickup reminder!"
      ],
      "restaurant-menu-inquiry": [
        "Do you have any gluten-free options?",
        "Yes! We have gluten-free pasta, pizza crusts, and several salads. Our gluten-free menu is prepared in a separate area.",
        "What about vegan options?",
        "We offer vegan cheese for pizzas, plant-based pasta dishes, and our Mediterranean salad is naturally vegan. Would you like me to suggest something specific?"
      ],
      "restaurant-customer-inquiry": [
        "I have a severe nut allergy. What can I safely order?",
        "I completely understand your concern. Let me help you find safe options. We have detailed allergen information for all dishes.",
        "Our grilled chicken, rice pilaf, and steamed vegetables are nut-free. I can also have the kitchen prepare your meal separately to avoid cross-contamination.",
        "Thank you! That sounds perfect. Can I get the grilled chicken meal?",
        "Absolutely! I'll add a note about your allergy and ensure extra care in preparation. Your meal will be ready in 20 minutes."
      ]
    };

    const scenarioMessages = restaurantScenarios[scenarioId as keyof typeof restaurantScenarios] || [];
    if (scenarioMessages.length > 0) {
      simulateTyping(scenarioMessages);
    }
  };

  const resetDemo = () => {
    setMessages([]);
    setSelectedScenario("");
    setIsTyping(false);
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
              <button onClick={scrollToDemo} className="text-gray-600 hover:text-gray-900">Demo</button>
              <button onClick={scrollToPricing} className="text-gray-600 hover:text-gray-900">Pricing</button>
              <Button onClick={scrollToPricing} className="bg-orange-500 hover:bg-orange-600">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Restaurant Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-amber-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-orange-100 text-orange-800 border-orange-200">
                🍽️ For Restaurants & Food Service
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Never Miss Another{" "}
                <span className="text-orange-500">Food Order</span>{" "}
                Again
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Too busy cooking to answer calls? Our AI takes orders, handles reservations, 
                and manages customer questions 24/7 so you can focus on what you do best - running your kitchen.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={scrollToDemo}
                  size="lg" 
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4"
                >
                  See Live Demo
                </Button>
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
                    <p className="font-semibold">Mario's Italian Bistro</p>
                    <p className="text-sm text-gray-500">WhatsApp Business</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                    <p className="text-sm">Can I get 2 large pizzas for pickup? You guys are always so busy!</p>
                  </div>
                  <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                    <p className="text-sm">Absolutely! What toppings would you like? I can have them ready in 25 minutes.</p>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                    <p className="text-sm">One pepperoni, one margherita please</p>
                  </div>
                  <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                    <p className="text-sm">Perfect! That's $28.50 total. Your order will be ready at 7:25 PM. We'll send you a pickup reminder!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Copied exactly from main landing page */}
      <section className="py-12 sm:py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-sm font-medium text-gray-500 mb-8">
              Join hundreds of restaurants using our Sales AI
            </h3>
          </div>

          {/* Scrolling Logos */}
          <div className="relative overflow-hidden">
            <div className="flex animate-continuous-scroll">
              {/* First set of logos */}
              <div className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 mx-8 lg:mx-12">
                <img
                  src={pearlDentalLogo}
                  alt="Pearl Dental Clinic"
                  className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
              <div className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 mx-8 lg:mx-12">
                <img
                  src={brightonSmilesLogo}
                  alt="Brighton Smiles Clinic"
                  className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
              <div className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 mx-8 lg:mx-12">
                <img
                  src={koppelDentistryLogo}
                  alt="Koppel Dentistry"
                  className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
              <div className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 mx-8 lg:mx-12">
                <img
                  src={dentistreeDentalLogo}
                  alt="Dentistree Dental Clinic"
                  className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
              {/* Duplicate set for seamless loop */}
              <div className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 mx-8 lg:mx-12">
                <img
                  src={pearlDentalLogo}
                  alt="Pearl Dental Clinic"
                  className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
              <div className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 mx-8 lg:mx-12">
                <img
                  src={brightonSmilesLogo}
                  alt="Brighton Smiles Clinic"
                  className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
              <div className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 mx-8 lg:mx-12">
                <img
                  src={koppelDentistryLogo}
                  alt="Koppel Dentistry"
                  className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
              <div className="flex-shrink-0 flex items-center justify-center opacity-60 grayscale hover:opacity-80 hover:grayscale-0 transition-all duration-300 mx-8 lg:mx-12">
                <img
                  src={dentistreeDentalLogo}
                  alt="Dentistree Dental Clinic"
                  className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
                />
              </div>
            </div>
          </div>


        </div>
      </section>

      {/* Restaurant Problems Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Stop Losing Orders During Rush Hours
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              When you're swamped in the kitchen, every missed call is money walking out the door to competitors who answer their phones.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <Clock className="w-12 h-12 text-red-500 mx-auto" />
                  <h3 className="font-semibold">Lost Orders During Rush</h3>
                  <p className="text-gray-600">Phone rings non-stop during dinner rush, but you're too busy cooking to answer. Orders go to competitors.</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <Users className="w-12 h-12 text-red-500 mx-auto" />
                  <h3 className="font-semibold">Kitchen Chaos</h3>
                  <p className="text-gray-600">You're flipping burgers, managing orders, and trying to answer phones. Quality suffers when you're stretched too thin.</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <TrendingUp className="w-12 h-12 text-red-500 mx-auto" />
                  <h3 className="font-semibold">Burned Revenue</h3>
                  <p className="text-gray-600">Every missed call during peak hours is $30-50 in orders going to the pizza place that actually picks up.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Restaurant Demo Section */}
      <section ref={demoRef} className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
              See Our Restaurant AI in Action
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              Experience how our AI handles real restaurant inquiries instantly. Click any scenario to see the conversation unfold.
            </p>
          </div>

          {/* Demo Cards Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
            {[
              {
                title: "Rush Hour Ordering",
                description: "Watch AI handle takeout orders when you're swamped in the kitchen",
                scenario: "restaurant-busy-order",
                icon: Clock,
                color: "bg-red-50 border-red-200"
              },
              {
                title: "Menu Questions", 
                description: "See how AI answers pricing and ingredient questions instantly",
                scenario: "restaurant-menu-inquiry",
                icon: Utensils,
                color: "bg-orange-50 border-orange-200"
              },
              {
                title: "Picky Customer Questions",
                description: "See how AI handles detailed ingredient and customization questions", 
                scenario: "restaurant-customer-inquiry",
                icon: MessageSquare,
                color: "bg-green-50 border-green-200"
              }
            ].map((option, index) => (
              <Card key={index} className={`p-4 lg:p-6 ${option.color} hover:shadow-lg transition-all duration-200`}>
                <Button
                  variant="outline"
                  className="demo-button w-full text-left justify-start p-3 sm:p-4 h-auto hover:shadow-md transition-all duration-200 whitespace-normal overflow-hidden border-orange-200 hover:bg-orange-50"
                  onClick={() => {
                    setSelectedScenario(option.scenario);
                    startRestaurantDemo(option.scenario);
                  }}
                >
                  <div className="w-full overflow-hidden">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <option.icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="font-semibold text-sm sm:text-base leading-tight break-words">{option.title}</div>
                    </div>
                    <div className="text-gray-600 text-xs sm:text-sm leading-tight break-words whitespace-normal pl-13">{option.description}</div>
                  </div>
                </Button>
              </Card>
            ))}
          </div>

          {/* Chat Interface */}
          {messages.length > 0 && selectedScenario && (
            <div className="mt-8 max-w-4xl mx-auto">
              <div className="lg:sticky lg:top-8">
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                  {/* WhatsApp Header */}
                  <div className="bg-orange-500 text-white p-4 flex items-center space-x-3">
                    <div className="w-10 h-10 bg-orange-400 rounded-full flex items-center justify-center">
                      <ChefHat className="text-white w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-semibold">RestaurantAI Agent</div>
                      <div className="text-sm text-orange-100">Online • Always Available</div>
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
                            ? "bg-orange-500 text-white" 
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
                        This is a simulated conversation showing how our AI handles real restaurant inquiries.
                      </p>
                      <Button onClick={resetDemo} variant="outline" size="sm" className="border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white">
                        Try Another Scenario
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Multi-Platform Support Section - Copied exactly from main landing page */}
      <section ref={integrationsRef} className="py-16 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-4 sm:px-0">
              Works Across All Major Messaging Platforms
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
              Deploy our AI agent wherever your patients are already messaging. One solution, unlimited platforms, maximum reach.
            </p>
          </div>
          
          {/* Platform Icons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8 items-center justify-center max-w-6xl mx-auto w-full">
            {/* WhatsApp */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-green-500 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.89 3.403"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">WhatsApp</span>
            </div>

            {/* Facebook Messenger */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-blue-50 hover:bg-blue-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-blue-500 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.497 1.745 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.974 12-11.111C24 4.974 18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8.1l3.13 3.26L19.752 8.1l-6.561 6.863z"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">Messenger</span>
            </div>

            {/* Instagram */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-purple-50 hover:bg-purple-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.40s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">Instagram</span>
            </div>

            {/* iMessage */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gray-600 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.568 8.16c-.169-.469-.474-.813-.913-1.026-.439-.213-.92-.267-1.414-.162-.494.105-.94.334-1.286.675L12 9.847l-1.955-2.2c-.346-.341-.792-.57-1.286-.675-.494-.105-.975-.051-1.414.162-.439.213-.744.557-.913 1.026-.169.469-.169.982 0 1.451.169.469.474.813.913 1.026.439.213.92.267 1.414.162.494-.105.94-.334 1.286-.675l1.955 2.2 1.955-2.2c.346.341.792.57 1.286.675.494.105.975.051 1.414-.162.439-.213.744-.557.913-1.026.169-.469.169-.982 0-1.451z"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">iMessage</span>
            </div>

            {/* SMS */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-green-50 hover:bg-green-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-green-600 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">SMS</span>
            </div>

            {/* Website Chat */}
            <div className="flex flex-col items-center p-3 sm:p-4 lg:p-6 rounded-2xl bg-indigo-50 hover:bg-indigo-100 transition-colors duration-200">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-2 sm:mb-3">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 2.98.97 4.29L1 23l6.71-1.97C9.02 21.64 10.46 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm-1 15l-4-4h3V9h2v4h3l-4 4z"/>
                </svg>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900">Website Chat</span>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-8 sm:mt-12 px-4 sm:px-0">
            <p className="text-base sm:text-lg text-gray-600 mb-4 sm:mb-6">
              Ready to capture patients wherever they reach out?
            </p>
            <Button 
              onClick={scrollToDemo} 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              See Live Restaurant Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Restaurant Demo Section */}
      <section ref={demoRef} className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Your AI Assistant Handles Orders While You Cook
            </h2>
            <p className="text-xl text-gray-600">
              Watch how our AI takes orders and handles customers during your busiest hours
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <ChefHat className="w-5 h-5 text-orange-500" />
                  Handles Everything While You're Busy
                </h3>
                <div className="space-y-3">
                  {[
                    "Takes takeout and delivery orders",
                    "Answers menu and pricing questions", 
                    "Handles reservations during rush hours",
                    "Promotes daily specials automatically",
                    "Manages customer complaints professionally",
                    "Provides hours and directions instantly"
                  ].map((scenario, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-gray-700">{scenario}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold">Bella Vista Restaurant</p>
                    <p className="text-sm text-gray-500">AI Assistant Active</p>
                  </div>
                </div>
                <div className="space-y-3 h-64 overflow-y-auto">
                  <div className="bg-white rounded-lg p-3 max-w-xs">
                    <p className="text-sm">Hi! Can I order 3 burgers and fries for pickup? I tried calling but you were busy.</p>
                  </div>
                  <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                    <p className="text-sm">Of course! Would you like our classic cheeseburgers or do you want to try today's special BBQ bacon burger?</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-xs">
                    <p className="text-sm">2 classic and 1 BBQ bacon sounds perfect!</p>
                  </div>
                  <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                    <p className="text-sm">Great choice! That's $31.50 total. Your order will be ready in 15 minutes. I'll send you a pickup notification!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Restaurant Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Restaurants Choose Our AI Agent
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <Calendar className="w-12 h-12 text-orange-500 mx-auto" />
                  <h3 className="font-semibold">Smart Reservations</h3>
                  <p className="text-gray-600">AI checks availability, books tables, and sends confirmations automatically.</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <Utensils className="w-12 h-12 text-orange-500 mx-auto" />
                  <h3 className="font-semibold">Menu Expertise</h3>
                  <p className="text-gray-600">Answers questions about ingredients, specials, and dietary restrictions instantly.</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <TrendingUp className="w-12 h-12 text-orange-500 mx-auto" />
                  <h3 className="font-semibold">Boost Revenue</h3>
                  <p className="text-gray-600">Promotes daily specials and upsells automatically to increase order value.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Restaurant Testimonials Section */}
      <section ref={testimonialsRef} className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What Restaurant Owners Are Saying
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-gray-600">
                    "I was losing 20+ orders per day because I couldn't answer the phone during rush hours. Now the AI takes every single order while I focus on cooking. Revenue up 35%!"
                  </p>
                  <div>
                    <p className="font-semibold">Marco Rodriguez</p>
                    <p className="text-sm text-gray-500">Owner, Tony's Pizza</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-gray-600">
                    "Before, we'd miss 15-20 calls during lunch rush because we're a small team. Now every customer gets answered instantly. It's like having a dedicated order-taker who never takes a break."
                  </p>
                  <div>
                    <p className="font-semibold">Sarah Chen</p>
                    <p className="text-sm text-gray-500">Owner, Main Street Deli</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
                  </div>
                  <p className="text-gray-600">
                    "Game changer! I used to stress about missed calls while cooking. Now I know every customer gets professional service even when I'm swamped. My blood pressure thanks me!"
                  </p>
                  <div>
                    <p className="font-semibold">Mike Thompson</p>
                    <p className="text-sm text-gray-500">Owner-Chef, Harbor Grill</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Restaurant ROI Calculator */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Stop Losing Money to Missed Calls
            </h2>
            <p className="text-xl text-gray-600">
              Calculate how much revenue you're losing when you're too busy to answer the phone
            </p>
          </div>
          
          <Card>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-4">When You're Too Busy to Answer</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span>Calls during rush hours:</span>
                      <span className="text-red-600">25-30/day</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average order size:</span>
                      <span>$32</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Calls you actually answer:</span>
                      <span className="text-red-600">40% (too busy cooking)</span>
                    </div>
                    <div className="flex justify-between font-semibold text-red-600">
                      <span>Lost revenue/month:</span>
                      <span>$14,500+</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-4">With AI Taking Every Call</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span>Calls answered:</span>
                      <span className="text-green-600">100% (even during rush)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average order size:</span>
                      <span className="text-green-600">$38 (AI upsells sides)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Orders captured:</span>
                      <span className="text-green-600">90% conversion</span>
                    </div>
                    <div className="flex justify-between font-semibold text-green-600">
                      <span>Recovered revenue/month:</span>
                      <span>$19,200+</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-green-50 rounded-lg text-center">
                <p className="text-green-800 font-semibold">
                  Stop Losing: <span className="text-2xl">$19,200+</span> per month
                </p>
                <p className="text-green-700">AI pays for itself in the first week</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
      
      {/* Restaurant Pricing Section */}
      <section ref={pricingRef} className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Simple Pricing for Restaurants
            </h2>
            <p className="text-xl text-gray-600">
              Choose the plan that fits your restaurant's needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="relative">
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-semibold">Starter</h3>
                  <div className="text-3xl font-bold">$97<span className="text-lg font-normal text-gray-500">/mo</span></div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>500 conversations/month</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>WhatsApp integration</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Basic reservation system</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Menu Q&A</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600" onClick={() => window.open('/checkout-v2?plan=restaurant-starter', '_blank')}>
                    Start Free Trial
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="relative border-orange-200 border-2">
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white">
                Most Popular
              </Badge>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-semibold">Professional</h3>
                  <div className="text-3xl font-bold">$197<span className="text-lg font-normal text-gray-500">/mo</span></div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>2,000 conversations/month</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Multi-channel support</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Advanced booking system</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Daily specials promotion</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Analytics dashboard</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600" onClick={() => window.open('/checkout-v2?plan=restaurant-pro', '_blank')}>
                    Start Free Trial
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="relative">
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <h3 className="text-xl font-semibold">Enterprise</h3>
                  <div className="text-3xl font-bold">$497<span className="text-lg font-normal text-gray-500">/mo</span></div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Unlimited conversations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Multiple locations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Custom integrations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Priority support</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>White-label option</span>
                    </li>
                  </ul>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600" onClick={() => window.open('/checkout-v2?plan=restaurant-enterprise', '_blank')}>
                    Contact Sales
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Restaurant FAQ Section */}
      <section id="faq-section" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Common questions about RestaurantAI
            </p>
          </div>
          
          <div className="space-y-6">
            {[
              {
                q: "How does the AI handle table reservations?",
                a: "Our AI checks real-time availability, books tables, collects customer details, and sends confirmation messages automatically. It integrates with most reservation systems."
              },
              {
                q: "Can it answer questions about our menu?",
                a: "Yes! The AI learns your complete menu, ingredients, dietary restrictions, and daily specials. It can recommend dishes and handle complex food-related questions."
              },
              {
                q: "What if a customer wants to speak to a human?",
                a: "The AI seamlessly transfers complex requests to your staff while providing context about the conversation. You maintain full control over the customer experience."
              },
              {
                q: "How quickly can we get started?",
                a: "Setup takes 24-48 hours. We'll configure the AI with your menu, policies, and reservation system, then provide training for your team."
              },
              {
                q: "Does it work during busy periods?",
                a: "Absolutely! The AI handles unlimited simultaneous conversations, so every customer gets instant responses even during your busiest dinner rush."
              }
            ].map((faq, index) => (
              <Card key={index} className="bg-gray-50 p-6">
                <div 
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="font-semibold">{faq.q}</h3>
                  <ChevronDown 
                    className={`w-5 h-5 text-gray-500 transition-transform ${
                      openFAQ === index ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                {openFAQ === index && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-gray-600">{faq.a}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">RestaurantAI</span>
              </div>
              <p className="text-gray-400">
                Revolutionizing restaurant customer service with AI-powered WhatsApp agents.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={scrollToDemo} className="hover:text-white">Demo</button></li>
                <li><button onClick={scrollToPricing} className="hover:text-white">Pricing</button></li>
                <li><button onClick={scrollToFAQ} className="hover:text-white">FAQ</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="mailto:support@restaurantai.com" className="hover:text-white">Contact Support</a></li>
                <li><a href="/help" className="hover:text-white">Help Center</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Get Started</h3>
              <Button onClick={scrollToPricing} className="bg-orange-500 hover:bg-orange-600 text-white">
                Start Free Trial
              </Button>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 RestaurantAI. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <ConsultationModal>
        <div></div>
      </ConsultationModal>
    </div>
  );
}