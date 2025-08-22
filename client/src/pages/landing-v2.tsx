import { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Calendar, CheckCircle, ChefHat, Clock, DollarSign, Globe, Mail, MessageSquare, Phone, Send, Shield, Star, TrendingUp, Users, Utensils } from "lucide-react";
import { ConsultationModal } from "@/components/consultation-modal";

export default function LandingV2() {
  const demoRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const integrationsRef = useRef<HTMLDivElement>(null);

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
              <p className="text-gray-600">More Reservations</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500 mb-2">85%</div>
              <p className="text-gray-600">Customer Satisfaction</p>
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

      {/* Restaurant Multi-Platform Section */}
      <section ref={integrationsRef} className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Connect All Your Customer Channels
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              One AI agent takes orders and handles customer questions while you focus on cooking and service.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-12">
            {[
              { name: "WhatsApp", icon: MessageSquare, color: "bg-green-100 text-green-600" },
              { name: "Phone", icon: Phone, color: "bg-blue-100 text-blue-600" },
              { name: "Website", icon: Globe, color: "bg-purple-100 text-purple-600" },
              { name: "Email", icon: Mail, color: "bg-red-100 text-red-600" },
            ].map((platform, index) => (
              <div key={index} className="text-center group">
                <div className={`w-16 h-16 ${platform.color} rounded-2xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-200`}>
                  <platform.icon className="w-8 h-8" />
                </div>
                <p className="font-medium text-gray-700">{platform.name}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button onClick={scrollToDemo} size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4">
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

      {/* Inbound Demo Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Try Our Restaurant AI Demo
            </h2>
            <p className="text-xl text-gray-600">
              Experience how our AI handles real restaurant inquiries instantly
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl border p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Demo Scenarios List */}
                <div>
                  <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-orange-500" />
                    Try These Restaurant Scenarios
                  </h3>
                  <div className="space-y-3">
                    {[
                      { 
                        text: "Order takeout during rush hour",
                        scenario: "takeout-order"
                      },
                      { 
                        text: "Ask about menu and pricing", 
                        scenario: "menu-inquiry"
                      },
                      { 
                        text: "Make a dinner reservation", 
                        scenario: "reservation-booking"
                      },
                      { 
                        text: "Check today's specials", 
                        scenario: "daily-specials"
                      },
                      { 
                        text: "Dietary restrictions inquiry", 
                        scenario: "dietary-restrictions"
                      },
                      { 
                        text: "Large group booking", 
                        scenario: "group-booking"
                      }
                    ].map((scenario, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          // This would trigger the demo conversation
                          console.log(`Demo scenario: ${scenario.scenario}`);
                        }}
                        className="w-full text-left p-4 rounded-lg border border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all duration-200 group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-gray-700 group-hover:text-gray-900">{scenario.text}</span>
                          <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-orange-500" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Live Demo Chat */}
                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">Bella Vista Restaurant</p>
                      <p className="text-sm text-gray-500">AI Assistant - Available 24/7</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3 h-80 overflow-y-auto mb-4">
                    <div className="bg-white rounded-lg p-3 max-w-xs">
                      <p className="text-sm">Hi! I need to order food for pickup but you guys are always so busy on the phone. Can you help?</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                      <p className="text-sm">Absolutely! I'm here to help 24/7. What would you like to order today?</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 max-w-xs">
                      <p className="text-sm">What's good for a family of 4? We like pasta and pizza.</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                      <p className="text-sm">Perfect! I recommend our Family Feast: 1 large pizza, spaghetti & meatballs, caesar salad, and garlic bread. It's $42.99 and feeds 4-5 people. Plus it's 15% off today!</p>
                    </div>
                    <div className="bg-white rounded-lg p-3 max-w-xs">
                      <p className="text-sm">That sounds perfect! How long for pickup?</p>
                    </div>
                    <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                      <p className="text-sm">Your order will be ready in 25 minutes. I'll send you a pickup reminder and total comes to $36.54 with the discount. What name should I put this under?</p>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ask about our menu, hours, or place an order..."
                        className="flex-1 p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      />
                      <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors">
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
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
              <Card key={index}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-2">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </CardContent>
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