import { Navbar } from "@/components/navbar-general";
import { ChevronDown, MessageSquare, Shield, Zap, Users, Settings, Globe, CreditCard, BarChart, HeartPulse, Home, Building2, HelpCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { ContactModal } from "@/components/contact-modal";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface Product {
  id: string;
  name: string;
  icon: typeof HeartPulse;
  color: string;
  bgColor: string;
  description: string;
  href: string;
}

const products: Product[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    icon: HeartPulse,
    color: "text-red-600",
    bgColor: "bg-red-100",
    description: "For dental practices, clinics, and healthcare providers",
    href: "/health-care"
  },
  {
    id: "real-estate",
    name: "Real Estate",
    icon: Home,
    color: "text-green-600",
    bgColor: "bg-green-100",
    description: "For real estate agents, brokers, and property teams",
    href: "/real-estate"
  },
  {
    id: "internal-assistant",
    name: "Internal Assistant",
    icon: Building2,
    color: "text-amber-600",
    bgColor: "bg-amber-100",
    description: "For enterprise teams and internal knowledge management",
    href: "/assistant"
  }
];

const healthcareFAQs: FAQItem[] = [
  {
    id: "hc-what-is",
    question: "What does Grunt do for healthcare practices?",
    answer: "Grunt acts as your 24/7 patient communication assistant. It reactivates dormant patients, books appointments, answers common questions about treatments and insurance, detects potential no-shows before they happen, and follows up on unfinished treatment plans - all automatically.",
    category: "Getting Started"
  },
  {
    id: "hc-patient-reactivation",
    question: "How does patient reactivation work?",
    answer: "We analyze your patient database to identify patients who haven't visited in a while or have unfinished treatments. Then we reach out via WhatsApp, SMS, or email with personalized messages to bring them back. Many practices recover tens of thousands of dollars in the first month.",
    category: "Getting Started"
  },
  {
    id: "hc-no-show-detection",
    question: "How do you detect no-shows before they happen?",
    answer: "We monitor patient engagement patterns and communication signals to identify appointments at risk of being missed. When we detect a potential no-show, we proactively reach out to confirm or reschedule, reducing empty chair time significantly.",
    category: "Features"
  },
  {
    id: "hc-insurance-questions",
    question: "Can it handle insurance and pricing questions?",
    answer: "Yes! The system can explain coverage, check eligibility, break down costs, and present payment plan options. This removes a major barrier to treatment acceptance by giving patients clear, instant answers about affordability.",
    category: "Features"
  },
  {
    id: "hc-hipaa",
    question: "Is it HIPAA compliant?",
    answer: "Yes, we take patient privacy seriously. Our platform is built with HIPAA compliance in mind, with enterprise-grade encryption, secure data handling, and proper safeguards for protected health information.",
    category: "Security"
  },
  {
    id: "hc-pms-integration",
    question: "Does it integrate with my practice management system?",
    answer: "We integrate with most major PMS platforms including Dentrix, Eaglesoft, Open Dental, and many others. This allows seamless appointment booking, patient data sync, and treatment plan access.",
    category: "Technical"
  },
  {
    id: "hc-treatment-followup",
    question: "How does treatment follow-up work?",
    answer: "When a patient leaves with an unscheduled treatment or incomplete plan, we automatically follow up with educational content about their recommended treatment, answer questions, address concerns, and make it easy to book their next appointment.",
    category: "Features"
  },
  {
    id: "hc-results",
    question: "What results can I expect?",
    answer: "Healthcare practices typically see: 30-50% reduction in no-shows, significant revenue recovery from dormant patients, higher treatment acceptance rates, and freed-up front desk time. Results vary based on practice size and patient database.",
    category: "Results"
  }
];

const realEstateFAQs: FAQItem[] = [
  {
    id: "re-what-is",
    question: "What does Grunt do for real estate agents?",
    answer: "Grunt qualifies leads automatically, verifies buyer identity (with ID and selfie), gets documents signed digitally, and schedules property viewings - all before you spend a minute on the phone. You only talk to serious, verified buyers.",
    category: "Getting Started"
  },
  {
    id: "re-lead-qualification",
    question: "How does lead qualification work?",
    answer: "When a lead inquires about a property, we engage them in conversation to understand their timeline, budget, financing status, and buying criteria. Leads are scored so you know who's ready to buy and who's just browsing.",
    category: "Features"
  },
  {
    id: "re-identity-verification",
    question: "How does identity verification work?",
    answer: "Serious buyers verify themselves by uploading their ID (front and back) plus a selfie. This filters out time-wasters and ensures you're meeting with real, verified prospects. The whole process takes under 2 minutes on their phone.",
    category: "Features"
  },
  {
    id: "re-document-signing",
    question: "Can it handle document signing?",
    answer: "Yes! Once a lead is verified, they can sign buyer representation agreements and other documents right from their phone. You can add multiple documents and they'll sign them in sequence. No more chasing signatures.",
    category: "Features"
  },
  {
    id: "re-viewing-scheduling",
    question: "How does viewing scheduling work?",
    answer: "Verified buyers pick a time from your availability, synced with your calendar. No emails, no phone tag, no back-and-forth. You get a confirmed appointment with a verified buyer, complete with their contact details and preferences.",
    category: "Features"
  },
  {
    id: "re-calendar-sync",
    question: "Does it sync with my calendar?",
    answer: "Yes, we integrate with Google Calendar, Outlook, and Apple Calendar. Viewings appear automatically with all the lead details attached. Your schedule stays organized without manual entry.",
    category: "Technical"
  },
  {
    id: "re-crm-integration",
    question: "Does it integrate with my CRM?",
    answer: "We integrate with popular real estate CRMs and can push lead data, conversation history, and qualification scores directly into your existing workflow. Ask us about your specific CRM.",
    category: "Technical"
  },
  {
    id: "re-results",
    question: "What results can I expect?",
    answer: "Real estate professionals typically see: 70%+ reduction in time wasted on unqualified leads, faster time to first showing, higher conversion rates from showing to offer, and more commission from the same lead volume.",
    category: "Results"
  }
];

const internalAssistantFAQs: FAQItem[] = [
  {
    id: "ia-what-is",
    question: "What is the Internal Assistant?",
    answer: "The Internal Assistant unifies your company knowledge across HR, Sales, Finance, and Operations into one searchable, conversational interface. Employees get instant answers instead of hunting through documents or waiting for someone to respond.",
    category: "Getting Started"
  },
  {
    id: "ia-knowledge-sources",
    question: "What knowledge sources can it access?",
    answer: "We can connect to your existing documentation - Google Drive, Notion, Confluence, SharePoint, internal wikis, policy documents, and more. The assistant learns from all your sources and provides unified answers.",
    category: "Features"
  },
  {
    id: "ia-use-cases",
    question: "What questions can employees ask?",
    answer: "Anything your documents can answer: HR policies, benefits questions, sales playbooks, product specs, company procedures, onboarding info, IT troubleshooting guides, and more. If it's documented somewhere, employees can find it instantly.",
    category: "Features"
  },
  {
    id: "ia-onboarding",
    question: "How does it help with onboarding?",
    answer: "New hires can ask questions and get instant answers instead of constantly interrupting their manager or searching through unfamiliar systems. This dramatically accelerates time-to-productivity and reduces onboarding burden on existing staff.",
    category: "Features"
  },
  {
    id: "ia-security",
    question: "How is company data secured?",
    answer: "Enterprise-grade security with role-based access controls. Employees only see information they're authorized to access. All data is encrypted in transit and at rest. We never train on or share your company data.",
    category: "Security"
  },
  {
    id: "ia-setup",
    question: "How long does setup take?",
    answer: "Basic setup can be done in a few days. We connect to your knowledge sources, index your documents, and configure access controls. More complex deployments with multiple departments may take 1-2 weeks.",
    category: "Setup"
  },
  {
    id: "ia-accuracy",
    question: "How accurate are the answers?",
    answer: "The assistant only answers based on your actual documentation and cites its sources. If it doesn't know something, it says so and can direct employees to the right person. This prevents hallucination and misinformation.",
    category: "Features"
  },
  {
    id: "ia-results",
    question: "What results can I expect?",
    answer: "Companies typically see: 60-80% reduction in repetitive questions to HR/IT/managers, faster onboarding, improved policy compliance, and better knowledge retention. Employees spend less time searching and more time doing.",
    category: "Results"
  }
];

const generalFAQs: FAQItem[] = [
  {
    id: "gen-pricing",
    question: "What does Grunt cost?",
    answer: "Pricing varies by product and business size. We offer flexible plans starting at $97/month with no long-term contracts. All plans include a free trial period. Contact us for a custom quote based on your specific needs.",
    category: "Pricing"
  },
  {
    id: "gen-setup-time",
    question: "How long does setup take?",
    answer: "Most setups are complete within 24-48 hours. We handle the technical integration, you provide your business information and preferences. More complex enterprise deployments may take 1-2 weeks.",
    category: "Setup"
  },
  {
    id: "gen-cancel",
    question: "Can I cancel anytime?",
    answer: "Yes, you can cancel your subscription anytime with 30 days notice. No long-term contracts, no cancellation fees. You own all your data and can export it when you leave.",
    category: "Pricing"
  },
  {
    id: "gen-support",
    question: "What kind of support do you provide?",
    answer: "All plans include email support and access to our help center. Professional and Enterprise plans include priority support, dedicated account management, and phone support.",
    category: "Support"
  },
  {
    id: "gen-data-ownership",
    question: "Who owns my data?",
    answer: "You do. Your customer conversations, contact information, and business data belong to you. We never share it with third parties. You can export everything at any time.",
    category: "Security"
  },
  {
    id: "gen-security",
    question: "Is my data secure?",
    answer: "Yes. We use enterprise-grade encryption, comply with GDPR and other privacy regulations, and follow security best practices. Your data is protected with the same standards used by major financial institutions.",
    category: "Security"
  },
  {
    id: "gen-human-takeover",
    question: "Can I take over conversations manually?",
    answer: "Absolutely. You have full control and can jump into any conversation at any time. The system is designed to handle routine tasks so you can focus on high-value interactions.",
    category: "Features"
  },
  {
    id: "gen-platforms",
    question: "What communication platforms do you support?",
    answer: "We support WhatsApp, SMS, Facebook Messenger, Instagram DMs, and website chat. Platform availability varies by product - contact us for specifics.",
    category: "Technical"
  }
];

const categories = [
  { id: "Getting Started", icon: MessageSquare, color: "bg-blue-500" },
  { id: "Features", icon: Zap, color: "bg-green-500" },
  { id: "Technical", icon: Settings, color: "bg-purple-500" },
  { id: "Security", icon: Shield, color: "bg-gray-500" },
  { id: "Setup", icon: Globe, color: "bg-indigo-500" },
  { id: "Pricing", icon: CreditCard, color: "bg-orange-500" },
  { id: "Results", icon: BarChart, color: "bg-red-500" },
  { id: "Support", icon: Users, color: "bg-teal-500" }
];

export default function HelpCenter() {
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const getProductFAQs = () => {
    switch (selectedProduct) {
      case "healthcare":
        return healthcareFAQs;
      case "real-estate":
        return realEstateFAQs;
      case "internal-assistant":
        return internalAssistantFAQs;
      default:
        return generalFAQs;
    }
  };

  const currentFAQs = getProductFAQs();
  
  const filteredFAQs = currentFAQs.filter(faq => {
    const matchesCategory = !selectedCategory || faq.category === selectedCategory;
    const matchesSearch = !searchTerm || 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFAQ = (id: string) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const currentCategories = Array.from(new Set(currentFAQs.map(faq => faq.category)));

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
              <HelpCircle className="text-white w-8 h-8" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Help Center
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Find answers, get support, and learn how to get the most from Grunt.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 text-lg rounded-2xl border-2 border-gray-200 focus:border-primary focus:outline-none shadow-lg"
                data-testid="input-search"
              />
              <MessageSquare className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Product Selector */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-lg font-semibold text-gray-500 mb-8">
            Choose a product for specific help
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {products.map((product) => {
              const Icon = product.icon;
              const isSelected = selectedProduct === product.id;
              return (
                <button
                  key={product.id}
                  onClick={() => {
                    setSelectedProduct(isSelected ? null : product.id);
                    setSelectedCategory(null);
                    setOpenFAQ(null);
                  }}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    isSelected 
                      ? 'border-primary bg-primary/5 shadow-lg' 
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
                  }`}
                  data-testid={`button-product-${product.id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${product.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-6 h-6 ${product.color}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg mb-1">{product.name}</h3>
                      <p className="text-sm text-gray-500">{product.description}</p>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <Link 
                        href={product.href}
                        className="text-sm text-primary font-medium hover:underline"
                      >
                        Learn more about {product.name} →
                      </Link>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          
          {/* General FAQ option */}
          <div className="text-center mt-8">
            <button
              onClick={() => {
                setSelectedProduct(null);
                setSelectedCategory(null);
                setOpenFAQ(null);
              }}
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-full transition-all ${
                selectedProduct === null
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              data-testid="button-general-faq"
            >
              <HelpCircle className="w-4 h-4" />
              General Questions
            </button>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                !selectedCategory 
                  ? 'bg-gray-900 text-white' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
              data-testid="button-category-all"
            >
              All Topics
            </button>
            {currentCategories.map((cat) => {
              const categoryInfo = categories.find(c => c.id === cat);
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    selectedCategory === cat 
                      ? 'bg-gray-900 text-white' 
                      : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                  }`}
                  data-testid={`button-category-${cat.toLowerCase().replace(' ', '-')}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {selectedProduct 
                ? `${products.find(p => p.id === selectedProduct)?.name} Help`
                : 'General Questions'
              }
            </h2>
            <p className="text-gray-500 mt-1">
              {filteredFAQs.length} {filteredFAQs.length === 1 ? 'article' : 'articles'} found
            </p>
          </div>

          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No results found. Try a different search term or category.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq) => (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
                >
                  <button
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between"
                    data-testid={`button-faq-${faq.id}`}
                  >
                    <div className="flex-1 pr-4">
                      <span className="text-xs font-medium text-primary uppercase tracking-wide">
                        {faq.category}
                      </span>
                      <h3 className="text-lg font-semibold text-gray-900 mt-1">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown 
                      className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${
                        openFAQ === faq.id ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  
                  {openFAQ === faq.id && (
                    <div className="px-6 pb-5">
                      <div className="pt-4 border-t border-gray-100">
                        <p className="text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our team is here to help you get started.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:nick@getgrunt.co"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-primary hover:bg-primary/90 transition-colors"
                data-testid="link-contact-support"
              >
                Contact Support
              </a>
              <Link
                href="/" 
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                data-testid="link-try-demo"
              >
                Try Demo First
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold">Grunt</span>
            </div>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
              <Link href="/health-care" className="hover:text-white transition-colors">Healthcare</Link>
              <Link href="/real-estate" className="hover:text-white transition-colors">Real Estate</Link>
              <Link href="/assistant" className="hover:text-white transition-colors">Internal Assistant</Link>
              <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} Move Technologies Inc. All rights reserved.
          </div>
        </div>
      </footer>

      <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
    </div>
  );
}
