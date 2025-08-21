import { useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Star, Users, Clock, TrendingUp, MessageSquare, Phone, Globe, Mail, Utensils, ChefHat, Calendar } from "lucide-react";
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
                AI WhatsApp Agent for Your{" "}
                <span className="text-orange-500">Restaurant</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Turn inquiries into reservations with our AI agent that handles customer questions, 
                takes bookings, and promotes your daily specials 24/7 on WhatsApp.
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
                    <p className="text-sm">Hi! Do you have availability for 4 people tonight at 7pm?</p>
                  </div>
                  <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                    <p className="text-sm">Yes! I found a table for 4 at 7:00 PM. Would you like me to make the reservation?</p>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                    <p className="text-sm">Perfect! Name is Sarah Johnson</p>
                  </div>
                  <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                    <p className="text-sm">Great! Your table is booked for tonight at 7 PM. We'll send you a confirmation shortly. Looking forward to seeing you!</p>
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
              Stop Losing Customers to Slow Response Times
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every minute a customer waits for a response is a chance they'll choose your competitor instead.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <Clock className="w-12 h-12 text-red-500 mx-auto" />
                  <h3 className="font-semibold">Missed Reservations</h3>
                  <p className="text-gray-600">Customers call during busy hours but can't get through. They book elsewhere.</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <Users className="w-12 h-12 text-red-500 mx-auto" />
                  <h3 className="font-semibold">Overwhelmed Staff</h3>
                  <p className="text-gray-600">Your team is juggling calls, orders, and service. Something always suffers.</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-center space-y-4">
                  <TrendingUp className="w-12 h-12 text-red-500 mx-auto" />
                  <h3 className="font-semibold">Lost Revenue</h3>
                  <p className="text-gray-600">Every unanswered inquiry is money walking out the door to your competitors.</p>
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
              One AI agent handles inquiries from WhatsApp, phone, social media, and your website.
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
              See Your Restaurant AI in Action
            </h2>
            <p className="text-xl text-gray-600">
              Watch how our AI handles real restaurant inquiries and bookings
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <ChefHat className="w-5 h-5 text-orange-500" />
                  Common Restaurant Scenarios
                </h3>
                <div className="space-y-3">
                  {[
                    "Table reservations and availability",
                    "Menu questions and dietary restrictions",
                    "Daily specials and promotions",
                    "Event bookings and private parties",
                    "Delivery and takeout orders",
                    "Operating hours and location"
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
                    <p className="text-sm">What are today's specials?</p>
                  </div>
                  <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                    <p className="text-sm">Today we have fresh salmon with lemon herb sauce and our famous tiramisu for dessert! Both are 20% off today.</p>
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-xs">
                    <p className="text-sm">Perfect! Can I book a table for 2 at 8pm?</p>
                  </div>
                  <div className="bg-orange-500 text-white rounded-lg p-3 max-w-xs ml-auto">
                    <p className="text-sm">Absolutely! I have availability at 8 PM. May I have a name for the reservation?</p>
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
                    "Our reservation bookings increased by 45% in the first month. The AI handles everything perfectly while we focus on cooking."
                  </p>
                  <div>
                    <p className="font-semibold">Marco Rodriguez</p>
                    <p className="text-sm text-gray-500">Owner, Casa Marina</p>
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
                    "No more missed calls during dinner rush. Our customers love the instant responses and easy booking process."
                  </p>
                  <div>
                    <p className="font-semibold">Sarah Chen</p>
                    <p className="text-sm text-gray-500">Manager, Dragon Palace</p>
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
                    "The AI promotes our daily specials better than we ever did. Sales of featured items went up 60%!"
                  </p>
                  <div>
                    <p className="font-semibold">Giovanni Rossi</p>
                    <p className="text-sm text-gray-500">Chef, Bella Vista</p>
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
              Calculate Your Restaurant's ROI
            </h2>
            <p className="text-xl text-gray-600">
              See how much revenue you could gain with 24/7 AI customer service
            </p>
          </div>
          
          <Card>
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-4">Your Current Situation</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span>Missed calls per day:</span>
                      <span className="text-red-600">15-20</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average order value:</span>
                      <span>$45</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Conversion rate:</span>
                      <span className="text-red-600">60%</span>
                    </div>
                    <div className="flex justify-between font-semibold text-red-600">
                      <span>Lost revenue/month:</span>
                      <span>$12,000+</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-4">With RestaurantAI</h3>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between">
                      <span>Response rate:</span>
                      <span className="text-green-600">100%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Average order value:</span>
                      <span className="text-green-600">$52 (+15%)</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Conversion rate:</span>
                      <span className="text-green-600">85%</span>
                    </div>
                    <div className="flex justify-between font-semibold text-green-600">
                      <span>Additional revenue/month:</span>
                      <span>$18,500+</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-green-50 rounded-lg text-center">
                <p className="text-green-800 font-semibold">
                  Potential Monthly Increase: <span className="text-2xl">$18,500</span>
                </p>
                <p className="text-green-700">ROI: 925% per month</p>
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