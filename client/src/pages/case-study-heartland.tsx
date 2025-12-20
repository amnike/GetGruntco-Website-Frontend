import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { ConsultationModal } from "@/components/consultation-modal";
import { ArrowLeft, TrendingUp, Users, Calendar, DollarSign, CheckCircle, Clock, Send, MessageSquare, Phone } from "lucide-react";
import heartlandImage from "@assets/image_1766270171947.png";

export default function CaseStudyHeartland() {
  useEffect(() => {
    document.title = "Heartland Dental Case Study | Sales AI by Grunt";
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white">
      <Navbar onScrollToDemo={() => {}} onScrollToPricing={() => {}} onScrollToIntegrations={() => {}} />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/health-care">
            <a className="inline-flex items-center gap-2 text-gray-500 hover:text-primary mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Healthcare</span>
            </a>
          </Link>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full uppercase tracking-wide mb-4">
                Case Study
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                How Heartland Dental Recovered $2.3M Per Quarter in Lost Revenue
              </h1>
              <p className="text-lg text-gray-600 mb-8">
                America's largest dental support organization transformed their patient reactivation process and unlocked millions in unscheduled treatments across 1,800+ locations.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-4 bg-green-50 rounded-xl">
                  <p className="text-2xl sm:text-3xl font-bold text-green-600">$2.3M</p>
                  <p className="text-xs text-gray-600">Per Quarter</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <p className="text-2xl sm:text-3xl font-bold text-blue-600">1,800+</p>
                  <p className="text-xs text-gray-600">Locations</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-xl">
                  <p className="text-2xl sm:text-3xl font-bold text-purple-600">89K+</p>
                  <p className="text-xs text-gray-600">Patients</p>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-xl">
                  <p className="text-2xl sm:text-3xl font-bold text-orange-600">67%</p>
                  <p className="text-xs text-gray-600">Less No-Shows</p>
                </div>
              </div>

              <ConsultationModal>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold rounded-xl">
                  Get Similar Results for Your Practice
                </Button>
              </ConsultationModal>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-3xl blur-3xl -z-10"></div>
              <img 
                src={heartlandImage} 
                alt="Heartland Dental Location" 
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Challenge Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The Challenge</h2>
            <p className="text-lg text-gray-600">What Heartland Dental was facing before partnering with Grunt</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 rounded-xl p-6 border border-red-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">$47M+ in Unscheduled Treatments</h3>
                  <p className="text-sm text-gray-600">Over 2.1 million patients had incomplete treatment plans sitting in their practice management system with no follow-up.</p>
                </div>
              </div>
            </div>

            <div className="bg-red-50 rounded-xl p-6 border border-red-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">No Scalable Outreach Process</h3>
                  <p className="text-sm text-gray-600">Manual phone calls couldn't keep up with 1,800+ locations. Front desk staff were too busy to make reactivation calls.</p>
                </div>
              </div>
            </div>

            <div className="bg-red-50 rounded-xl p-6 border border-red-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">23% No-Show Rate</h3>
                  <p className="text-sm text-gray-600">Nearly 1 in 4 appointments resulted in no-shows, costing an average of $200+ per empty chair.</p>
                </div>
              </div>
            </div>

            <div className="bg-red-50 rounded-xl p-6 border border-red-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Missed Calls = Lost Patients</h3>
                  <p className="text-sm text-gray-600">Across the industry, practices miss 30–50 calls per month. Without proper systems, unanswered calls and staff transitions translated directly into lost new patient acquisitions.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution - Implementation Journey */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The Implementation Journey</h2>
            <p className="text-lg text-gray-600">How we helped Heartland Dental transform their patient outreach</p>
          </div>

          {/* Step 1: Discovery & Data Activation */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">1</div>
                <span className="text-sm font-semibold text-primary uppercase tracking-wide">Week 1-2</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Discovery & Data Activation</h3>
              <p className="text-gray-600 text-lg">
                We connected Grunt to Heartland's practice management systems across all 1,800+ locations. Our system analyzed patient records to identify revenue opportunities hiding in plain sight.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Integrated with Dentrix, Eaglesoft, and Open Dental systems</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Identified 2.1M patients with incomplete treatment plans</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Mapped $47M+ in potential recoverable revenue</span>
                </li>
              </ul>
            </div>

            {/* Mock UI - Discovery Dashboard */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-400">Grunt Dashboard — Discovery</span>
                </div>
                <div className="bg-gradient-to-r from-primary to-blue-600 rounded-xl p-4 mb-4 text-white">
                  <p className="text-sm opacity-80">Total Revenue Opportunity Found</p>
                  <p className="text-3xl font-bold">$47,234,500</p>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Dentrix Integration</span>
                    </div>
                    <span className="text-xs text-green-600 font-medium">892 locations synced</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Eaglesoft Integration</span>
                    </div>
                    <span className="text-xs text-green-600 font-medium">643 locations synced</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-sm text-gray-700">Open Dental Integration</span>
                    </div>
                    <span className="text-xs text-green-600 font-medium">287 locations synced</span>
                  </div>
                </div>
                <div className="mt-4 p-3 bg-green-50 rounded-xl text-center border border-green-200">
                  <span className="text-sm text-green-700 font-medium">All 1,822 locations connected successfully</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2: Automated Outreach Launch */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-400">Grunt Dashboard — Active Campaign</span>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Reactivation Campaign</span>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Live</span>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <MessageSquare className="w-4 h-4 text-white" />
                      </div>
                      <div className="bg-green-100 rounded-2xl rounded-tl-sm px-3 py-2">
                        <p className="text-sm text-gray-700">Hi Sarah! 👋 It's been a while since your last visit to Kelleytown Dental Care. You have a crown delivery that's been waiting for you. Want to schedule a quick appointment this week?</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 justify-end">
                      <div className="bg-gray-200 rounded-2xl rounded-tr-sm px-3 py-2">
                        <p className="text-sm text-gray-700">Oh yes! I completely forgot. Can I come in Thursday afternoon?</p>
                      </div>
                      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-medium text-gray-600">SM</span>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-lg font-bold text-green-600">12,847</p>
                      <p className="text-xs text-gray-500">Messages Sent</p>
                    </div>
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-lg font-bold text-blue-600">4,367</p>
                      <p className="text-xs text-gray-500">Responses</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <p className="text-lg font-bold text-purple-600">2,134</p>
                      <p className="text-xs text-gray-500">Booked</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">2</div>
                <span className="text-sm font-semibold text-primary uppercase tracking-wide">Week 3-4</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Automated Outreach Launch</h3>
              <p className="text-gray-600 text-lg">
                We launched personalized, multi-channel outreach campaigns targeting patients with unfinished treatments. Our sales assistant reached out via SMS, WhatsApp, and email.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Personalized messages based on treatment type and history</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Smart timing based on patient engagement patterns</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Automatic appointment booking when patient responds</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Step 3: No-Show Prevention */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">3</div>
                <span className="text-sm font-semibold text-primary uppercase tracking-wide">Week 5+</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">No-Show Prevention System</h3>
              <p className="text-gray-600 text-lg">
                We implemented predictive no-show detection that identifies at-risk appointments and automatically reaches out across multiple channels to confirm or reschedule.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Predictive algorithm identifies no-show risk 48 hours ahead</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Multi-channel confirmation (SMS, WhatsApp, Call)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Automatic waitlist management fills empty slots</span>
                </li>
              </ul>
            </div>

            {/* Mock UI - No-Show Detection */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-400">No-Show Prevention</span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 p-3 bg-green-50 rounded-xl">
                    <Calendar className="w-5 h-5 text-green-600" />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900 text-sm">Sarah M.</span>
                      <span className="text-gray-400 text-sm ml-2">9:00 AM</span>
                    </div>
                    <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full font-medium">Confirmed</span>
                  </div>
                  <div className="flex items-center gap-4 p-3 bg-red-50 rounded-xl border border-red-200">
                    <Calendar className="w-5 h-5 text-red-600" />
                    <div className="flex-1">
                      <span className="font-medium text-gray-900 text-sm">Mike R.</span>
                      <span className="text-gray-400 text-sm ml-2">2:00 PM</span>
                    </div>
                    <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full font-medium animate-pulse">At Risk</span>
                  </div>
                </div>
                <div className="mt-3 p-2 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500 mb-2">Outreach attempts for Mike R.:</p>
                  <div className="flex items-center gap-2 text-xs text-gray-600">
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded">SMS ×3</span>
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded">WhatsApp ×2</span>
                    <span className="px-2 py-0.5 bg-purple-100 text-purple-700 rounded">Call ×1</span>
                  </div>
                </div>
                <div className="mt-3 p-3 bg-orange-50 rounded-xl border border-orange-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-orange-700 font-medium">No response — checking waitlist</span>
                  </div>
                </div>
                <div className="mt-3 p-3 bg-green-50 rounded-xl border border-green-200">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-sm text-green-700">Lisa T. from waitlist confirmed for 2:00 PM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4: CFO Co-Pilot */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-3xl blur-3xl"></div>
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <span className="ml-2 text-sm text-gray-400">Revenue Intelligence</span>
                </div>
                
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-green-100 text-xs uppercase tracking-wide">Revenue Recovered This Month</span>
                    <TrendingUp className="w-4 h-4 text-green-200" />
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white">$847,250</span>
                    <span className="text-green-200 text-sm">+23% vs last month</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2 mb-2">
                    <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-xs font-medium text-gray-600">You</span>
                    </div>
                    <div className="bg-gray-100 rounded-2xl rounded-tl-sm px-3 py-2">
                      <p className="text-sm text-gray-700">Which locations have the most opportunity this week?</p>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle className="w-3 h-3 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-700 mb-3">Here are the top 3 locations with recoverable revenue:</p>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between p-2 bg-white rounded-lg">
                            <span className="text-xs text-gray-600">Kelleytown Dental Care</span>
                            <span className="text-sm font-bold text-green-600">$34,200</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white rounded-lg">
                            <span className="text-xs text-gray-600">Smile Solutions Atlanta</span>
                            <span className="text-sm font-bold text-green-600">$28,750</span>
                          </div>
                          <div className="flex items-center justify-between p-2 bg-white rounded-lg">
                            <span className="text-xs text-gray-600">Premier Dental Group</span>
                            <span className="text-sm font-bold text-green-600">$24,100</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                      <DollarSign className="w-4 h-4 text-purple-600" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Ask about your revenue..."
                      readOnly
                      className="flex-1 bg-transparent text-sm text-gray-400 outline-none"
                    />
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center cursor-pointer">
                      <Send className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">4</div>
                <span className="text-sm font-semibold text-primary uppercase tracking-wide">Ongoing</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">CFO Co-Pilot Dashboard</h3>
              <p className="text-gray-600 text-lg">
                Regional managers and executives use Grunt's intelligence dashboard to identify opportunities across all locations in real-time.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Natural language queries for revenue insights</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Location-by-location performance tracking</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Weekly reports delivered to leadership</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">The Results</h2>
            <p className="text-lg text-gray-600">Measurable impact within the first 90 days</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white text-center">
              <p className="text-4xl sm:text-5xl font-bold mb-2">$2.3M</p>
              <p className="text-green-100">Recovered Per Quarter</p>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white text-center">
              <p className="text-4xl sm:text-5xl font-bold mb-2">34%</p>
              <p className="text-blue-100">Patient Reactivation Rate</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white text-center">
              <p className="text-4xl sm:text-5xl font-bold mb-2">67%</p>
              <p className="text-purple-100">No-Show Reduction</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 text-white text-center">
              <p className="text-4xl sm:text-5xl font-bold mb-2">89K+</p>
              <p className="text-orange-100">Patients Re-engaged</p>
            </div>
          </div>

          {/* Before/After Comparison */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-50 rounded-2xl p-8 border border-red-100">
              <h3 className="text-xl font-bold text-red-700 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-red-200 rounded-full flex items-center justify-center text-sm">✕</span>
                Before Grunt
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-red-500">•</span>
                  <span className="text-gray-700">$47M+ in unscheduled treatments with no follow-up</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500">•</span>
                  <span className="text-gray-700">23% no-show rate across all locations</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500">•</span>
                  <span className="text-gray-700">24-48 hour response time to patient inquiries</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500">•</span>
                  <span className="text-gray-700">Manual outreach impossible at scale</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-2xl p-8 border border-green-100">
              <h3 className="text-xl font-bold text-green-700 mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-green-200 rounded-full flex items-center justify-center text-sm">✓</span>
                After Grunt
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-green-500">•</span>
                  <span className="text-gray-700">$2.3M recovered every quarter and growing</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500">•</span>
                  <span className="text-gray-700">No-show rate dropped to just 7.6%</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500">•</span>
                  <span className="text-gray-700">Average response time under 2 minutes</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-500">•</span>
                  <span className="text-gray-700">Fully automated across all 1,800+ locations</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Recover Your Lost Revenue?
          </h2>
          <p className="text-xl text-green-100 mb-8">
            Whether you have 1 location or 1,800, we can help you find and recover the money you're leaving on the table.
          </p>
          <ConsultationModal>
            <Button 
              size="lg"
              className="bg-white text-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg"
            >
              Schedule Your Free Consultation
            </Button>
          </ConsultationModal>
        </div>
      </section>

      <FooterGeneral 
        onScrollToIntegrations={() => {}} 
        onScrollToPricing={() => {}} 
        onScrollToDemo={() => {}} 
        onScrollToTestimonials={() => {}} 
        onScrollToFAQ={() => {}} 
      />
    </div>
  );
}
