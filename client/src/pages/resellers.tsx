import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/navbar";
import { DemoModal } from "@/components/demo-modal";
import { ResellerConsultationModal } from "@/components/reseller-consultation-modal";
import { ContactFormModal } from "@/components/contact-form-modal";
import { Footer } from "@/components/footer";
import { 
  Calculator, 
  DollarSign, 
  Users, 
  TrendingUp, 
  Shield, 
  Zap, 
  Clock, 
  CheckCircle,
  Star,
  Building,
  Target,
  ArrowRight,
  Phone,
  MessageSquare,
  BarChart3,
  Handshake,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';

export default function ResellersPage() {
  const [calculatorData, setCalculatorData] = useState({
    clients: 10,
    avgPrice: 1000,
    conversionRate: 15
  });

  // Carousel for industries section
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: 'start',
    slidesToScroll: 1
  });

  // Desktop carousel (3 cards at a time)
  const [emblaDesktopRef, emblaDesktopApi] = useEmblaCarousel({ 
    loop: true,
    align: 'start',
    slidesToScroll: 1
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi]);

  // Desktop carousel controls
  const scrollPrevDesktop = useCallback(() => {
    if (emblaDesktopApi) emblaDesktopApi.scrollPrev()
  }, [emblaDesktopApi]);

  const scrollNextDesktop = useCallback(() => {
    if (emblaDesktopApi) emblaDesktopApi.scrollNext()
  }, [emblaDesktopApi]);

  // Auto-scroll functionality for mobile carousel
  useEffect(() => {
    if (!emblaApi) return;

    const autoScroll = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000);

    const stopAutoScroll = () => clearInterval(autoScroll);
    const startAutoScroll = () => {
      clearInterval(autoScroll);
      setTimeout(() => {
        const newAutoScroll = setInterval(() => {
          emblaApi.scrollNext();
        }, 4000);
        return () => clearInterval(newAutoScroll);
      }, 8000);
    };

    emblaApi.on('pointerDown', stopAutoScroll);
    emblaApi.on('select', startAutoScroll);

    return () => {
      clearInterval(autoScroll);
      emblaApi.off('pointerDown', stopAutoScroll);
      emblaApi.off('select', startAutoScroll);
    };
  }, [emblaApi]);

  // Auto-scroll functionality for desktop carousel
  useEffect(() => {
    if (!emblaDesktopApi) return;

    const autoScrollDesktop = setInterval(() => {
      emblaDesktopApi.scrollNext();
    }, 5000); // Slightly slower for desktop

    const stopAutoScrollDesktop = () => clearInterval(autoScrollDesktop);
    const startAutoScrollDesktop = () => {
      clearInterval(autoScrollDesktop);
      setTimeout(() => {
        const newAutoScrollDesktop = setInterval(() => {
          emblaDesktopApi.scrollNext();
        }, 5000);
        return () => clearInterval(newAutoScrollDesktop);
      }, 10000);
    };

    emblaDesktopApi.on('pointerDown', stopAutoScrollDesktop);
    emblaDesktopApi.on('select', startAutoScrollDesktop);

    return () => {
      clearInterval(autoScrollDesktop);
      emblaDesktopApi.off('pointerDown', stopAutoScrollDesktop);
      emblaDesktopApi.off('select', startAutoScrollDesktop);
    };
  }, [emblaDesktopApi]);

  const monthlyRevenue = calculatorData.clients * calculatorData.avgPrice;
  const yourShare = monthlyRevenue * 0.6; // 60% for reseller
  const ourShare = monthlyRevenue * 0.4; // 40% for us
  const annualRevenue = yourShare * 12;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2">
              🚀 No Technical Experience Required
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent mb-6">
              Start Your Own AI Agency
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Launch a profitable AI automation business with our proven customer communication platform. 
              White-label our technology and keep 60% of all revenue.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ResellerConsultationModal>
                <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-6">
                  Start Your Agency Today
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </ResellerConsultationModal>
              <DemoModal>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  View Demo
                </Button>
              </DemoModal>
            </div>
          </div>

          {/* Key Benefits */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <Card className="text-center p-6 border-0 shadow-lg hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">60% Revenue Share</h3>
              <p className="text-gray-600">Keep 60% of all monthly recurring revenue. We handle the technology, you focus on sales.</p>
            </Card>
            
            <Card className="text-center p-6 border-0 shadow-lg hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Full White Label</h3>
              <p className="text-gray-600">Your brand, your clients, your pricing. Complete ownership of customer relationships.</p>
            </Card>
            
            <Card className="text-center p-6 border-0 shadow-lg hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Quick Setup</h3>
              <p className="text-gray-600">Launch in 48 hours with full training, marketing materials, and technical support.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Profit Calculator */}
      <section id="calculator" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Calculate Your Potential Revenue
            </h2>
            <p className="text-lg text-gray-600">
              See how much you could earn as a white-label partner
            </p>
          </div>

          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-6 h-6 text-blue-600" />
                Revenue Calculator
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                {/* Input Controls */}
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="clients">Number of Business Clients</Label>
                    <Input
                      id="clients"
                      type="number"
                      value={calculatorData.clients}
                      onChange={(e) => setCalculatorData(prev => ({ ...prev, clients: Math.max(1, parseInt(e.target.value) || 1) }))}
                      className="mt-2"
                      min="1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="price">Average Monthly Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      value={calculatorData.avgPrice}
                      onChange={(e) => setCalculatorData(prev => ({ ...prev, avgPrice: Math.max(1, parseInt(e.target.value) || 1) }))}
                      className="mt-2"
                      min="1"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="conversion">Lead Conversion Rate (%)</Label>
                    <Select 
                      value={calculatorData.conversionRate.toString()} 
                      onValueChange={(value) => setCalculatorData(prev => ({ ...prev, conversionRate: parseInt(value) }))}
                    >
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="10">10% - Conservative</SelectItem>
                        <SelectItem value="15">15% - Realistic</SelectItem>
                        <SelectItem value="20">20% - Optimistic</SelectItem>
                        <SelectItem value="25">25% - Aggressive</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Results */}
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-green-800 mb-4">Your Revenue Share (60%)</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-green-700">Monthly Revenue:</span>
                        <span className="font-bold text-green-800">${yourShare.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-green-700">Annual Revenue:</span>
                        <span className="font-bold text-green-800">${annualRevenue.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-blue-800 mb-4">Total Client Revenue</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-blue-700">Monthly Total:</span>
                        <span className="font-bold text-blue-800">${monthlyRevenue.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-blue-700">Our Share (40%):</span>
                        <span className="font-bold text-blue-800">${ourShare.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <ResellerConsultationModal>
                      <Button className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800">
                        Start Earning This Revenue
                        <TrendingUp className="ml-2 w-4 h-4" />
                      </Button>
                    </ResellerConsultationModal>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-gray-600">
              Complete business-in-a-box solution for launching your AI agency
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">White-Label Platform</h3>
              <p className="text-gray-600">Complete rebrandable platform with your logo, colors, and domain.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Technology</h3>
              <p className="text-gray-600">Advanced conversational AI for WhatsApp, SMS, iMessage, and voice communication.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Sales Training</h3>
              <p className="text-gray-600">Complete sales methodology, scripts, and ongoing coaching program.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Marketing Materials</h3>
              <p className="text-gray-600">Ready-to-use websites, presentations, case studies, and sales collateral.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">24/7 Technical Support</h3>
              <p className="text-gray-600">Dedicated support team for you and your clients with guaranteed response times.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lead Generation</h3>
              <p className="text-gray-600">Proven lead generation strategies and tools to find high-value business prospects.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Profitable Industries - Standalone Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
              <span className="text-white font-semibold text-sm uppercase tracking-wide">Revenue Opportunities</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Profitable Industries Ready for AI
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              These high-value industries are actively seeking AI automation solutions. Each represents massive revenue opportunities with proven ROI.
            </p>
            <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-lg p-4 inline-block">
              <p className="text-white font-semibold">💰 Average Partner Revenue: $10K-$50K+ monthly</p>
            </div>
          </div>

          {/* Mobile Carousel */}
          <div className="md:hidden relative">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-4">
                <div className="flex-[0_0_85%] min-w-0 pl-4">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">🍽️</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Restaurants</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Take orders instantly via WhatsApp, reduce phone wait times, automate reservations
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $297-897/month per location
                    </p>
                  </Card>
                </div>
                <div className="flex-[0_0_85%] min-w-0">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">🏠</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Real Estate</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Qualify leads automatically, schedule viewings, follow up with prospects without manual work
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $497-1,497/month per agent
                    </p>
                  </Card>
                </div>
                <div className="flex-[0_0_85%] min-w-0">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">⚕️</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Healthcare</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Appointment scheduling, patient follow-ups, insurance verification, prescription reminders
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $597-1,997/month per practice
                    </p>
                  </Card>
                </div>
                <div className="flex-[0_0_85%] min-w-0">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">💼</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Professional Services</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Lawyers, accountants, consultants - automate client intake, scheduling, and follow-ups
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $797-2,497/month per firm
                    </p>
                  </Card>
                </div>
                <div className="flex-[0_0_85%] min-w-0">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">🚗</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Automotive</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Service appointments, sales inquiries, parts ordering, maintenance reminders
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $397-1,197/month per dealership
                    </p>
                  </Card>
                </div>
                <div className="flex-[0_0_85%] min-w-0 pr-4">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">💇</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Beauty & Wellness</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Salons, spas, gyms - booking appointments, class schedules, membership renewals
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $297-897/month per location
                    </p>
                  </Card>
                </div>
              </div>
            </div>
            
            {/* Carousel Navigation */}
            <div className="flex justify-center mt-6 gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={scrollPrev}
                className="bg-white/90 backdrop-blur-sm hover:bg-white border-white/50 text-gray-700"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={scrollNext}
                className="bg-white/90 backdrop-blur-sm hover:bg-white border-white/50 text-gray-700"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Desktop Carousel - 3 cards at a time */}
          <div className="hidden md:block relative">
            <div className="overflow-hidden" ref={emblaDesktopRef}>
              <div className="flex gap-6">
                <div className="flex-[0_0_calc(33.333%-16px)] min-w-0">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">🍽️</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Restaurants</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Take orders instantly via WhatsApp, reduce phone wait times, automate reservations
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $297-897/month per location
                    </p>
                  </Card>
                </div>
                <div className="flex-[0_0_calc(33.333%-16px)] min-w-0">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">🏠</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Real Estate</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Qualify leads automatically, schedule viewings, follow up with prospects without manual work
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $497-1,497/month per agent
                    </p>
                  </Card>
                </div>
                <div className="flex-[0_0_calc(33.333%-16px)] min-w-0">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">⚕️</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Healthcare</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Appointment scheduling, patient follow-ups, insurance verification, prescription reminders
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $597-1,997/month per practice
                    </p>
                  </Card>
                </div>
                <div className="flex-[0_0_calc(33.333%-16px)] min-w-0">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">💼</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Professional Services</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Lawyers, accountants, consultants - automate client intake, scheduling, and follow-ups
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $797-2,497/month per firm
                    </p>
                  </Card>
                </div>
                <div className="flex-[0_0_calc(33.333%-16px)] min-w-0">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">🚗</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Automotive</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Service appointments, sales inquiries, parts ordering, maintenance reminders
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $397-1,197/month per dealership
                    </p>
                  </Card>
                </div>
                <div className="flex-[0_0_calc(33.333%-16px)] min-w-0">
                  <Card className="p-6 border-0 shadow-xl hover:shadow-2xl transition-all bg-white/95 backdrop-blur-sm hover:bg-white h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-2xl">💇</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">Beauty & Wellness</h3>
                    </div>
                    <p className="text-gray-600 mb-3">
                      <strong>Opportunity:</strong> Salons, spas, gyms - booking appointments, class schedules, membership renewals
                    </p>
                    <p className="text-sm text-green-600 font-semibold">
                      Average: $297-897/month per location
                    </p>
                  </Card>
                </div>
              </div>
            </div>
            
            {/* Desktop Carousel Navigation */}
            <div className="flex justify-center mt-8 gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={scrollPrevDesktop}
                className="bg-white/90 backdrop-blur-sm hover:bg-white border-white/50 text-gray-700"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={scrollNextDesktop}
                className="bg-white/90 backdrop-blur-sm hover:bg-white border-white/50 text-gray-700"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="text-center mt-12">
            <Card className="inline-block p-6 bg-gradient-to-r from-green-50 to-blue-50 border-0">
              <div className="flex items-center justify-center mb-4">
                <Target className="w-8 h-8 text-green-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Why These Industries Pay Premium</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-6 text-left max-w-4xl">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">High Customer Volume</h4>
                  <p className="text-gray-600">These businesses handle hundreds of customer interactions daily - perfect for AI automation ROI</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Proven Pain Points</h4>
                  <p className="text-gray-600">Missed calls, scheduling conflicts, and manual follow-ups cost them thousands monthly</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Immediate ROI</h4>
                  <p className="text-gray-600">Most see 3-5x return within 30 days through reduced staff costs and increased bookings</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Repeat Revenue</h4>
                  <p className="text-gray-600">Once implemented, these businesses rarely cancel - leading to predictable monthly income</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Partner Success Stories
            </h2>
            <p className="text-lg text-gray-600">
              See how our partners are building profitable AI agencies
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
              </div>
              <blockquote className="text-gray-600 mb-4">
                "In 6 months, I went from zero to $15K monthly recurring revenue. The white-label platform and training made it possible to scale quickly across multiple industries."
              </blockquote>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-blue-600 font-semibold">MS</span>
                </div>
                <div>
                  <div className="font-semibold">Mike Stevens</div>
                  <div className="text-sm text-gray-500">Digital Marketing Agency Owner</div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
              </div>
              <blockquote className="text-gray-600 mb-4">
                "Small businesses were hungry for this solution. I closed 20 clients in my first quarter with their proven sales process."
              </blockquote>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-green-600 font-semibold">JR</span>
                </div>
                <div>
                  <div className="font-semibold">Jennifer Rodriguez</div>
                  <div className="text-sm text-gray-500">Business Technology Consultant</div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
              </div>
              <blockquote className="text-gray-600 mb-4">
                "Best business decision I've made. The technology works flawlessly and client retention is over 95%. Pure passive income."
              </blockquote>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                  <span className="text-purple-600 font-semibold">DK</span>
                </div>
                <div>
                  <div className="font-semibold">David Kim</div>
                  <div className="text-sm text-gray-500">Former Software Developer</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How to Get Started
            </h2>
            <p className="text-lg text-gray-600">
              Simple 4-step process to launch your AI agency
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2">Apply & Get Approved</h3>
              <p className="text-gray-600 text-sm">Submit your application and get approved within 24 hours.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2">Complete Training</h3>
              <p className="text-gray-600 text-sm">2-day intensive training on the platform and sales methodology.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2">Launch Your Brand</h3>
              <p className="text-gray-600 text-sm">Set up your white-label platform with your branding and pricing.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                4
              </div>
              <h3 className="text-lg font-semibold mb-2">Start Selling</h3>
              <p className="text-gray-600 text-sm">Begin acquiring dental practice clients and earning revenue.</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Badge className="mb-4 bg-green-100 text-green-800 px-4 py-2">
              <Clock className="w-4 h-4 mr-2" />
              Average Time to First Sale: 2 Weeks
            </Badge>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Get answers to common questions about our partner program
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="revenue-split">
              <AccordionTrigger className="text-left">How does the 60/40 revenue split work?</AccordionTrigger>
              <AccordionContent>
                You keep 60% of all monthly recurring revenue from your clients. We take 40% to cover platform costs, development, and support. Payments are processed monthly and sent directly to your account.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="setup-cost">
              <AccordionTrigger className="text-left">Is there an upfront cost to become a partner?</AccordionTrigger>
              <AccordionContent>
                There's a one-time setup fee of $2,997 which covers training, white-label platform setup, marketing materials, and 90 days of dedicated support. This investment typically pays for itself with your first 3-4 clients.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="technical-requirements">
              <AccordionTrigger className="text-left">Do I need technical experience?</AccordionTrigger>
              <AccordionContent>
                No technical experience required. We handle all the technology, hosting, and maintenance. You focus on sales and client relationships. Our platform is designed for non-technical business owners.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="lead-generation">
              <AccordionTrigger className="text-left">How do I find business clients?</AccordionTrigger>
              <AccordionContent>
                We provide a complete lead generation system including: targeted prospect lists, email templates, LinkedIn outreach scripts, referral programs, and proven cold calling methodologies. Plus ongoing coaching on sales techniques across multiple industries.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="competition">
              <AccordionTrigger className="text-left">How do I compete with other AI solutions?</AccordionTrigger>
              <AccordionContent>
                Our platform is specifically built for customer-facing businesses with industry-specific features, compliance, and integrations. Most generic AI tools can't handle the nuances of business communication, scheduling, and customer follow-up.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="support">
              <AccordionTrigger className="text-left">What support do I get as a partner?</AccordionTrigger>
              <AccordionContent>
                Comprehensive support including: dedicated partner success manager, 24/7 technical support, monthly partner calls, sales coaching, marketing material updates, and direct access to our development team for feature requests.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="exclusivity">
              <AccordionTrigger className="text-left">Do I get exclusive territory rights?</AccordionTrigger>
              <AccordionContent>
                We limit partners by geographic region to prevent oversaturation. Depending on market size, you may get exclusive rights to a city, county, or region. This ensures you're not competing with other partners in your area.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="client-ownership">
              <AccordionTrigger className="text-left">Do I own the client relationships?</AccordionTrigger>
              <AccordionContent>
                Yes, you own the complete client relationship. Clients contract directly with you, pay you directly, and see your brand. We remain completely behind the scenes providing the technology platform.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Build Your AI Agency?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join successful partners earning $10K-$50K+ monthly with our proven white-label platform
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <ResellerConsultationModal>
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-6">
                <Handshake className="mr-2 w-5 h-5" />
                Apply Now - Limited Spots
              </Button>
            </ResellerConsultationModal>
            <ContactFormModal>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-6 bg-white/10 backdrop-blur-sm">
                Contact Us
              </Button>
            </ContactFormModal>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-blue-100 text-sm">
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
              Operate from anywhere
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
              Custom branded website to accept payments
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-4 h-4 mr-2 text-green-400" />
              No technical experience needed
            </div>
          </div>
        </div>
      </section>

      <Footer 
        onScrollToIntegrations={() => {}}
        onScrollToPricing={() => {}}
        onScrollToDemo={() => {}}
        onScrollToTestimonials={() => {}}
        onScrollToFAQ={() => {}}
      />
    </div>
  );
}