import { Navbar } from "@/components/navbar-general";
import { ChevronDown, ChevronRight, MessageSquare, Shield, Zap, Users, Phone, Download, FileText, Settings, Globe, CreditCard, BarChart } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { ContactModal } from "@/components/contact-modal";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

const popularQuestions: FAQItem[] = [
  {
    id: "ai-vs-human",
    question: "Won't customers know they're talking to AI instead of a real person?",
    answer: "We're not replacing you - we're empowering you. The AI is designed to do the selling for you to get customers lined up for you to pull the trigger. You have full control of every conversation and can take it over whenever you want. This is built to sell your products and services for you even when you're too busy traveling, sleeping, or taking personal time off. You just sit back and watch your AI agents sell to hundreds of potential customers at once, sounding exactly like the best version of yourself.",
    category: "Popular"
  },
  {
    id: "replace-human-touch",
    question: "Can AI really replace the human touch my customers expect?",
    answer: "Sales AI doesn't replace human connection - it enhances it. The AI handles initial inquiries, qualifies leads, and books appointments so you can focus your human time on high-value conversations and closing deals. You can take over any conversation at any time. Think of it as your most reliable team member who handles the repetitive work so you can focus on building relationships.",
    category: "Popular"
  },
  {
    id: "ai-mistakes",
    question: "What if the AI makes mistakes or says something wrong?",
    answer: "Our AI is trained specifically for your business with your approved responses. You can review and update all AI responses before launch. The AI stays within defined guidelines and escalates complex situations to you. You can monitor all conversations in real-time and jump in anytime. We also provide continuous optimization to improve responses based on your feedback.",
    category: "Popular"
  },
  {
    id: "too-expensive",
    question: "Isn't this just another expensive tool I don't really need?",
    answer: "Consider this: how much revenue do you lose from missed calls, delayed responses, and leads that go cold? Most businesses see ROI within the first month. You're not buying a tool - you're hiring a sales team member who works 24/7 for less than minimum wage, never takes breaks, and consistently follows your sales process. The real question is: can you afford NOT to capture every opportunity?",
    category: "Popular"
  },
  {
    id: "too-complicated",
    question: "I'm not tech-savvy. Will this be too complicated for me?",
    answer: "If you can use WhatsApp, you can use our platform. We handle all the technical setup, integration, and training. You get a simple dashboard that's as easy as checking your messages. Our team provides hands-on setup, training, and ongoing support. You don't need any technical knowledge - we make it completely turnkey for you.",
    category: "Popular"
  },
  {
    id: "lose-control",
    question: "I don't want to lose control of my customer conversations.",
    answer: "You maintain complete control. You can monitor all conversations, update responses anytime, take over any chat instantly, and set exactly what the AI can and cannot do. You get real-time notifications for important conversations. The AI follows your rules and escalates when needed. It's like having an assistant who asks for guidance - you're always in charge.",
    category: "Popular"
  },
  {
    id: "customers-prefer-humans",
    question: "My customers prefer talking to real people, not robots.",
    answer: "Your customers prefer getting quick, helpful answers to their questions. When they message at 9 PM and get instant help booking their appointment, they're thrilled. The AI doesn't replace human interaction - it makes sure humans are available when customers actually need them. Many customers actually prefer the efficiency and availability of AI for simple inquiries.",
    category: "Popular"
  },
  {
    id: "what-if-breaks",
    question: "What happens if the system goes down or breaks?",
    answer: "We have enterprise-grade reliability with 99.9% uptime. If there's ever an issue, messages automatically route to you directly so you never miss anything. We monitor the system 24/7 and have instant backup systems. You also get real-time alerts if anything needs attention. Your business never stops, even if technology hiccups.",
    category: "Popular"
  },
  {
    id: "need-speak-person",
    question: "I need to speak with someone before making this decision.",
    answer: "We understand this is an important decision for your business. While our Help Center answers most questions, you can always contact our team directly. However, many business owners find they get faster answers here and can try our demo immediately to see exactly how it works for their industry. Why not try the demo first, then contact us with any specific questions?",
    category: "Popular"
  },
  {
    id: "too-busy-learn",
    question: "I'm too busy running my business to learn another system.",
    answer: "That's exactly why you need this. You're too busy to manually respond to every inquiry, but too busy to miss opportunities. Setup takes one conversation with our team - we do everything for you. Once it's running, it saves you hours every week by handling repetitive customer questions automatically. It's designed for busy business owners who want results without the work.",
    category: "Popular"
  }
];

const faqData: FAQItem[] = [
  // What is Grunt
  {
    id: "what-is-grunt",
    question: "What is Sales AI by Grunt?",
    answer: "Sales AI by Grunt is an intelligent WhatsApp automation platform that acts as your 24/7 sales representative. It engages with potential customers, qualifies leads, books appointments, and follows up automatically using advanced AI technology. Think of it as having a dedicated sales team member who never sleeps, never takes sick days, and consistently follows your sales process.",
    category: "Getting Started"
  },
  {
    id: "how-it-works",
    question: "How does Sales AI by Grunt work?",
    answer: "Our AI integrates directly with your business WhatsApp number. When customers message you, our AI responds instantly using your customized sales scripts and knowledge base. It can handle inquiries, book appointments in your calendar, collect customer information, send follow-up messages, and escalate complex issues to you when needed. The AI learns from every conversation to get better over time.",
    category: "Getting Started"
  },
  {
    id: "what-makes-different",
    question: "What makes Sales AI by Grunt different from other AI solutions?",
    answer: "Unlike generic chatbots, Sales AI by Grunt is specifically built for sales. We focus on converting conversations into revenue. Our AI understands sales psychology, can handle objections, knows when to be persistent vs. when to back off, and seamlessly integrates with WhatsApp - the platform your customers are already using. Plus, you get dedicated support and industry-specific customization.",
    category: "Getting Started"
  },
  {
    id: "industries-supported",
    question: "What industries do you support?",
    answer: "We specialize in service-based businesses including dental practices, real estate agents, restaurants, home services, consultants, coaches, and many more. Each industry gets customized AI responses, specific sales workflows, and industry-relevant features. If you don't see your industry listed, contact us - we can customize the AI for almost any business type.",
    category: "Getting Started"
  },

  // Technical Questions
  {
    id: "whatsapp-integration",
    question: "How does the WhatsApp integration work?",
    answer: "We integrate with WhatsApp Business API, which is the official business solution from WhatsApp. This ensures reliability, compliance, and access to advanced features. You can use your existing business number or get a new one. The integration is seamless - customers won't even know they're talking to AI initially, and you can take over any conversation at any time.",
    category: "Technical"
  },
  {
    id: "existing-number",
    question: "Can I use my existing WhatsApp number?",
    answer: "Yes! In most cases, you can use your existing WhatsApp Business number. We'll help you migrate it to WhatsApp Business API without losing your chat history or contacts. If you're currently using regular WhatsApp, we'll guide you through the upgrade process. You own your number and all your data throughout the process.",
    category: "Technical"
  },
  {
    id: "data-security",
    question: "Is my data secure and private?",
    answer: "Absolutely. We use enterprise-grade security with end-to-end encryption. Your customer data is stored securely and never shared with third parties. We're GDPR compliant and follow strict data protection protocols. You maintain full ownership of your customer data and can export it anytime. Our servers are hosted on secure cloud infrastructure with regular security audits.",
    category: "Technical"
  },
  {
    id: "ai-intelligence",
    question: "How intelligent is the AI? Can it handle complex conversations?",
    answer: "Our AI uses advanced natural language processing and is specifically trained for sales conversations. It can handle multiple topics, remember conversation context, manage objections, and adapt its tone based on customer responses. For complex issues it can't handle, it smoothly transfers to you with a full conversation summary. The AI continuously learns from your feedback and successful conversations.",
    category: "Technical"
  },
  {
    id: "languages-supported",
    question: "What languages does the AI support?",
    answer: "The AI currently supports English and Arabic, with more languages coming soon. It can automatically detect the customer's language and respond accordingly. For businesses serving multilingual customers, this eliminates language barriers and allows you to serve customers in their preferred language 24/7.",
    category: "Technical"
  },
  {
    id: "system-compatibility",
    question: "What systems does it integrate with?",
    answer: "Sales AI by Grunt integrates with popular calendar systems (Google Calendar, Outlook), CRM platforms, booking systems, and payment processors. We also offer webhook integrations for custom systems. If you have specific integration needs, our team can work with you to connect your existing tools seamlessly.",
    category: "Technical"
  },

  // Setup and Implementation
  {
    id: "setup-time",
    question: "How long does setup take?",
    answer: "Basic setup takes 24-48 hours after you provide your business information. This includes WhatsApp integration, AI training with your business knowledge, and initial testing. Advanced customizations may take 3-5 business days. We handle all technical aspects - you just need to provide your business details, common customer questions, and preferred responses.",
    category: "Setup"
  },
  {
    id: "what-need-provide",
    question: "What information do I need to provide for setup?",
    answer: "We need: your business details (services, pricing, location), common customer questions and your preferred answers, your appointment booking preferences, your sales process and typical customer journey, any specific terminology or industry jargon, and your brand voice/tone preferences. Our onboarding team guides you through this step-by-step.",
    category: "Setup"
  },
  {
    id: "technical-knowledge-required",
    question: "Do I need technical knowledge to use this?",
    answer: "Not at all! Sales AI by Grunt is designed for business owners, not tech experts. We handle all the technical setup, integration, and maintenance. You'll get a simple dashboard to monitor conversations, update AI responses, and view analytics. If you can use WhatsApp, you can use our platform.",
    category: "Setup"
  },
  {
    id: "customization-options",
    question: "How do I customize the AI responses?",
    answer: "You get a user-friendly dashboard where you can easily update AI responses, add new product information, modify pricing, change availability, and adjust the AI's personality. You can also set up different responses for different scenarios (new customers vs. returning customers, different services, etc.). Changes take effect immediately.",
    category: "Setup"
  },

  // Pricing and Plans
  {
    id: "pricing-structure",
    question: "What are your pricing options?",
    answer: "We offer flexible pricing based on your business size and needs. Plans typically include a one-time setup fee and a monthly subscription. Pricing varies by industry and features included. All plans include unlimited conversations, 24/7 AI responses, analytics dashboard, and ongoing support. Contact us for custom pricing based on your specific requirements.",
    category: "Pricing"
  },
  {
    id: "setup-fees",
    question: "Are there any setup fees?",
    answer: "Yes, there's a one-time setup fee that covers WhatsApp Business API integration, AI training with your business knowledge, custom response creation, testing, and launch support. This ensures your AI is perfectly tailored to your business from day one. The setup fee varies by complexity and customization level.",
    category: "Pricing"
  },
  {
    id: "cancellation-policy",
    question: "Can I cancel anytime?",
    answer: "Yes, you can cancel your subscription anytime with 30 days notice. There are no long-term contracts or cancellation fees. If you cancel, you can still access your conversation history and download all your data. Your WhatsApp number remains yours, and you can continue using it with other services or your regular WhatsApp Business account.",
    category: "Pricing"
  },
  {
    id: "money-back-guarantee",
    question: "Do you offer a money-back guarantee?",
    answer: "We offer a 30-day satisfaction guarantee. If you're not completely satisfied with the results within the first 30 days, we'll refund your first month's subscription fee. The setup fee is non-refundable as it covers the custom work done to integrate and train your AI, but we're confident you'll see the value immediately.",
    category: "Pricing"
  },

  // Performance and Results
  {
    id: "expected-results",
    question: "What kind of results can I expect?",
    answer: "Most customers see immediate improvements in response time (instant vs. hours/days) and lead capture. Typical results include 30-50% increase in appointment bookings, 40-60% reduction in missed opportunities, 70% decrease in repetitive customer service time, and improved customer satisfaction due to instant responses. Results vary by industry and implementation quality.",
    category: "Results"
  },
  {
    id: "roi-measurement",
    question: "How do you measure ROI and success?",
    answer: "We provide detailed analytics including: number of conversations handled, leads generated, appointments booked, response time improvements, customer satisfaction scores, and revenue attributed to AI conversations. You'll get weekly reports showing exactly how the AI is impacting your business, making ROI calculation straightforward.",
    category: "Results"
  },
  {
    id: "analytics-reporting",
    question: "What kind of reporting and analytics do I get?",
    answer: "Your dashboard includes real-time conversation monitoring, lead generation reports, appointment booking statistics, most common customer questions, AI performance metrics, response time analytics, customer satisfaction scores, and revenue tracking. You can export reports for your own analysis or share with your team.",
    category: "Results"
  },

  // Support and Training
  {
    id: "support-included",
    question: "What kind of support do you provide?",
    answer: "You get dedicated support including: initial setup and training, ongoing AI optimization, technical support via WhatsApp and email, regular performance reviews, updates and improvements, and access to our knowledge base. Premium plans include phone support and priority assistance. Our team actively monitors your AI's performance and suggests improvements.",
    category: "Support"
  },
  {
    id: "training-included",
    question: "Is training included?",
    answer: "Yes! We provide comprehensive training including: how to use your dashboard, how to monitor and improve AI conversations, how to update responses and information, how to analyze performance reports, and best practices for maximizing results. We also provide ongoing training as new features are released.",
    category: "Support"
  },
  {
    id: "ongoing-optimization",
    question: "Do you help optimize the AI over time?",
    answer: "Absolutely! We continuously monitor your AI's performance and suggest improvements. This includes analyzing conversation patterns, identifying areas for better responses, updating AI knowledge based on new customer questions, seasonal adjustments, and implementing new features. Think of us as your ongoing AI optimization partner.",
    category: "Support"
  },

  // Data Ownership and Migration
  {
    id: "data-ownership",
    question: "Who owns the conversation data and customer contacts?",
    answer: "You own all your data - conversations, customer contacts, and any information collected. This data is never shared with other customers or third parties. You can export your complete conversation history, contact lists, and analytics data anytime. If you ever leave our platform, all your data comes with you.",
    category: "Data"
  },
  {
    id: "data-export",
    question: "Can I download my conversation history and contacts?",
    answer: "Yes! You can export all your data including: complete conversation transcripts, customer contact information, lead details and notes, appointment history, AI performance analytics, and any custom fields you've created. Data is exported in standard formats (CSV, JSON) that can be imported into other systems easily.",
    category: "Data"
  },
  {
    id: "stop-using-grunt",
    question: "What happens if I don't want to use Sales AI by Grunt anymore?",
    answer: "You're completely free to leave anytime! Your WhatsApp number belongs to you - you can register it with another service or return to using regular WhatsApp Business. We'll help you export all your data, provide transition assistance, and ensure a smooth handover. There are no penalties or restrictions on using your number elsewhere.",
    category: "Data"
  },
  {
    id: "competitor-migration",
    question: "Can I migrate to a competitor or build my own solution?",
    answer: "Of course! We believe in customer freedom. You can take your phone number, all conversation history, customer contacts, and any insights you've gained to any other platform or your own custom solution. We'll even provide guidance on the transition process to ensure continuity for your business.",
    category: "Data"
  },

  // Specific Industry Questions
  {
    id: "dental-specific",
    question: "How does it work specifically for dental practices?",
    answer: "For dental practices, the AI handles appointment bookings, insurance verifications, treatment explanations, post-treatment follow-ups, recall reminders, emergency triage, and treatment plan discussions. It knows dental terminology, can explain procedures, handle insurance questions, and book appointments directly in your practice management system. It's like having a knowledgeable front desk person available 24/7.",
    category: "Industry Specific"
  },
  {
    id: "real-estate-specific",
    question: "What about real estate agents?",
    answer: "For real estate, the AI qualifies leads, schedules property viewings, provides property information, handles initial buyer/seller questions, follows up on leads, nurtures prospects through the sales cycle, and can even handle basic market analysis questions. It integrates with MLS systems and can send property listings based on customer preferences.",
    category: "Industry Specific"
  },
  {
    id: "restaurant-specific",
    question: "How does it help restaurants?",
    answer: "Restaurant AI handles table reservations, answers menu questions, takes delivery orders, provides hours and location info, manages waitlists, handles special dietary requests, processes catering inquiries, and can integrate with your POS system for seamless order processing. It's like having a dedicated phone operator and host combined.",
    category: "Industry Specific"
  },

  // Advanced Features
  {
    id: "multiple-locations",
    question: "Can it handle multiple business locations?",
    answer: "Yes! The AI can manage multiple locations with location-specific information, hours, services, and staff. Customers can specify their preferred location, and the AI will provide relevant information and book appointments accordingly. You get consolidated reporting across all locations with location-specific breakdowns.",
    category: "Advanced"
  },
  {
    id: "team-collaboration",
    question: "Can my team access and use the system?",
    answer: "Absolutely! You can add team members with different permission levels. Staff can monitor conversations, take over from AI when needed, update responses, view analytics, and manage appointments. The AI can also route conversations to specific team members based on the type of inquiry or customer preference.",
    category: "Advanced"
  },
  {
    id: "seasonal-adjustments",
    question: "Can the AI handle seasonal changes or promotions?",
    answer: "Yes! The AI can be programmed for seasonal hours, holiday schedules, promotional campaigns, special offers, and event-based messaging. You can schedule changes in advance or update them in real-time. The AI automatically adapts its responses based on current promotions and availability.",
    category: "Advanced"
  }
];

const categories = [
  { id: "Popular", icon: MessageSquare, color: "bg-red-500" },
  { id: "Getting Started", icon: MessageSquare, color: "bg-blue-500" },
  { id: "Technical", icon: Settings, color: "bg-purple-500" },
  { id: "Setup", icon: Zap, color: "bg-green-500" },
  { id: "Pricing", icon: CreditCard, color: "bg-orange-500" },
  { id: "Results", icon: BarChart, color: "bg-red-500" },
  { id: "Support", icon: Users, color: "bg-teal-500" },
  { id: "Data", icon: Shield, color: "bg-gray-500" },
  { id: "Industry Specific", icon: Globe, color: "bg-indigo-500" },
  { id: "Advanced", icon: FileText, color: "bg-pink-500" }
];

export default function HelpCenter() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const allFAQs = [...popularQuestions, ...faqData];
  
  const filteredFAQs = allFAQs.filter(faq => {
    const matchesCategory = !selectedCategory || faq.category === selectedCategory;
    const matchesSearch = !searchTerm || 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (id: string) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
              <MessageSquare className="text-white w-8 h-8" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Sales AI by Grunt
            <span className="block text-3xl sm:text-4xl text-primary mt-2">Help Center</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Everything you need to know about Sales AI by Grunt. Find answers to common questions, 
            learn how to get the most from your AI sales assistant, and discover how to grow your business with intelligent automation.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 text-lg border border-gray-300 rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm"
              />
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">24/7 Support</h3>
              <p className="text-gray-600">Your AI never sleeps, handling inquiries around the clock</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Instant Setup</h3>
              <p className="text-gray-600">Get up and running in 24-48 hours with full support</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Your Data</h3>
              <p className="text-gray-600">You own all conversations and can export everything anytime</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Sidebar - Categories */}
            <div className="lg:w-80">
              <div className="sticky top-24">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Browse by Category</h2>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`w-full flex items-center px-4 py-3 text-left rounded-xl transition-colors ${
                      !selectedCategory 
                        ? 'bg-primary text-white' 
                        : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                      !selectedCategory ? 'bg-white/20' : 'bg-gray-200'
                    }`}>
                      <MessageSquare className={`w-4 h-4 ${!selectedCategory ? 'text-white' : 'text-gray-600'}`} />
                    </div>
                    <span className="font-medium">All Questions</span>
                    <span className={`ml-auto text-sm ${!selectedCategory ? 'text-white/80' : 'text-gray-500'}`}>
                      {allFAQs.length}
                    </span>
                  </button>
                  
                  {categories.map((category) => {
                    const count = allFAQs.filter(faq => faq.category === category.id).length;
                    const isSelected = selectedCategory === category.id;
                    const IconComponent = category.icon;
                    
                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full flex items-center px-4 py-3 text-left rounded-xl transition-colors ${
                          isSelected 
                            ? 'bg-primary text-white' 
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center mr-3 ${
                          isSelected ? 'bg-white/20' : category.color
                        }`}>
                          <IconComponent className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-white'}`} />
                        </div>
                        <span className="font-medium">{category.id}</span>
                        <span className={`ml-auto text-sm ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Main Content - FAQs */}
            <div className="flex-1">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">
                  {selectedCategory || "All Questions"}
                </h2>
                <span className="text-gray-500 text-sm">
                  {filteredFAQs.length} {filteredFAQs.length === 1 ? 'question' : 'questions'}
                </span>
              </div>

              {filteredFAQs.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MessageSquare className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No questions found</h3>
                  <p className="text-gray-600">Try adjusting your search or selecting a different category.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredFAQs.map((faq) => (
                    <div
                      key={faq.id}
                      className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                    >
                      <button
                        onClick={() => toggleFAQ(faq.id)}
                        className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <span className="font-semibold text-gray-900 text-lg pr-4">
                          {faq.question}
                        </span>
                        <div className="flex items-center space-x-3 flex-shrink-0">
                          <span className="text-xs font-medium text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                            {faq.category}
                          </span>
                          {openFAQ === faq.id ? (
                            <ChevronDown className="w-5 h-5 text-gray-400" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-gray-400" />
                          )}
                        </div>
                      </button>
                      {openFAQ === faq.id && (
                        <div className="px-6 pb-6 border-t border-gray-100">
                          <div className="pt-4 text-gray-700 leading-relaxed">
                            {faq.answer}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Still Need Help Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
              <Users className="text-white w-8 h-8" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Still need help?</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Can't find what you're looking for? Our team is here to help you succeed with Sales AI by Grunt.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
              data-testid="button-contact-support"
            >
              Contact Support
            </button>
            <button
              onClick={() => window.location.href = '/#demo-section'}
              className="bg-white hover:bg-gray-50 text-gray-900 font-semibold px-8 py-4 rounded-xl text-lg border border-gray-300 transition-colors"
            >
              Try Demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-6 h-6" />
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-xl font-bold">Sales AI</span>
                <span className="text-sm text-gray-400 font-medium">by Grunt</span>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <Link href="/help-center" className="hover:text-white transition-colors">Help Center</Link>
              <a href="https://app.trygrunt.co/" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Sales AI by Grunt. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Contact Modal */}
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </div>
  );
}