import { useLanguage } from "@/hooks/use-language";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, MessageSquare } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export function FAQSectionGeneral() {
  const { t } = useLanguage();
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  const faqs = [
    {
      question: "How does the AI sales agent work?",
      answer: "Our AI connects to your business across WhatsApp, Instagram, Facebook, SMS, and other platforms. It uses advanced natural language processing to understand customer inquiries and provides instant, accurate responses based on your business information, products, and services."
    },
    {
      question: "What platforms does Sales AI support?",
      answer: "Sales AI works with WhatsApp Business, Instagram Direct Messages, Facebook Messenger, SMS, website live chat, and more. We're constantly adding new platforms based on customer requests."
    },
    {
      question: "How quickly can I get started?",
      answer: "You can be up and running in under 5 minutes. Simply connect your messaging platforms, upload your business information, and our AI will start handling customer conversations immediately. No technical skills required."
    },
    {
      question: "Can the AI handle complex business-specific questions?",
      answer: "Yes! Our AI learns about your specific business, products, services, policies, and procedures. It can handle pricing inquiries, appointment scheduling, product recommendations, and even complex troubleshooting - all tailored to your business."
    },
    {
      question: "What if the AI can't answer a question?",
      answer: "When the AI encounters a question it can't confidently answer, it seamlessly transfers the conversation to a human team member while providing full context of the conversation. This ensures no customer inquiry goes unanswered."
    },
    {
      question: "Is my customer data secure?",
      answer: "Absolutely. We use enterprise-grade security with end-to-end encryption, comply with GDPR and other privacy regulations, and never share your customer data with third parties. Your business data is completely secure."
    },
    {
      question: "How much does it cost?",
      answer: "Our plans start at $97/month for small businesses with basic needs. We offer transparent pricing with no setup fees, no long-term contracts, and a 7-day free trial. Pricing scales with your business size and needs."
    },
    {
      question: "Can I customize the AI's responses?",
      answer: "Yes! You can train the AI on your brand voice, customize responses, set up specific workflows, and even create industry-specific conversation paths. The AI adapts to match your business personality."
    },
    {
      question: "What kind of businesses use Sales AI?",
      answer: "Sales AI works for any business that communicates with customers - restaurants, retail stores, service businesses, healthcare practices, real estate agencies, e-commerce stores, and more. If you have customers, Sales AI can help."
    },
    {
      question: "Do you offer support and training?",
      answer: "Yes! All plans include comprehensive onboarding, training materials, and ongoing support. Professional and Enterprise plans include priority support and dedicated account management to ensure your success."
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <Badge className="mb-4 sm:mb-6 bg-blue-100 text-blue-700 border-blue-200 px-4 py-2 text-sm font-medium">
            <MessageSquare className="w-4 h-4 mr-2" />
            Got Questions?
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Everything you need to know about Sales AI
          </p>
        </div>

        <div className="space-y-4 sm:space-y-6">
          {faqs.map((faq, index) => (
            <Card key={index} className="bg-white hover:shadow-md transition-shadow duration-200">
              <CardContent className="p-0">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 sm:p-8 text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-inset rounded-lg"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 pr-4">
                      {faq.question}
                    </h3>
                    <ChevronDown 
                      className={`w-5 h-5 text-gray-500 transition-transform duration-200 flex-shrink-0 ${
                        openFAQ === index ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>
                
                {openFAQ === index && (
                  <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 text-sm sm:text-base mb-6">
              Our team is here to help you get started with Sales AI
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:support@grunt.co"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-primary hover:bg-primary/90 transition-colors duration-200"
              >
                Contact Support
              </a>
              <Link
                href="/#demo-section" 
                className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-xl text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
              >
                Try Demo First
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}