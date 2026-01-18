import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { ChevronDown, ChevronUp } from "lucide-react";

export function RealEstateFAQSection() {
  const { t } = useLanguage();
  const [openQuestion, setOpenQuestion] = useState<number | null>(null);

  const faqData = [
    {
      question: "What's the difference between this and WhatsApp Business API?",
      answer: "WhatsApp Business API is just the messaging platform. Our AI agent is the intelligent brain that handles conversations, qualifies leads, books viewings, and nurtures prospects automatically. Think of it as having a top real estate agent working 24/7 on WhatsApp."
    },
    {
      question: "How quickly can this be set up for my real estate agency?",
      answer: "Setup takes 24-48 hours. Our team handles the entire integration process, including connecting to your CRM, training the AI with your property inventory, and setting up automated workflows. You'll receive step-by-step guidance and full support."
    },
    {
      question: "Does this work with my existing CRM and property management system?",
      answer: "Yes! We integrate with all major real estate CRMs including Salesforce, HubSpot, Chime, Follow Up Boss, and more. We also connect with MLS systems and property management platforms to ensure seamless data flow and lead management."
    },
    {
      question: "Can the AI handle voice messages and property photos?",
      answer: "Absolutely! Our AI can listen to and respond with voice notes, perfect for busy prospects on-the-go. It can also receive and analyze property photos, documents, and even send virtual tour links and property brochures automatically."
    },
    {
      question: "What happens if the AI can't answer a prospect's question?",
      answer: "The AI is trained on real estate expertise and handles 95% of inquiries automatically. For complex situations, it seamlessly transfers to your team with full conversation context. You can also set custom escalation rules for specific scenarios."
    },
    {
      question: "How does the AI qualify leads and book viewings?",
      answer: "Our AI asks strategic qualifying questions about budget, timeline, property preferences, and financing pre-approval. It automatically schedules viewings based on your calendar availability and sends confirmations, reminders, and follow-ups to reduce no-shows."
    },
    {
      question: "Is this compliant with real estate regulations?",
      answer: "Yes, our platform is fully compliant with real estate advertising regulations, fair housing laws, and data protection requirements. All conversations are logged and can be reviewed for compliance purposes."
    },
    {
      question: "Can I customize the AI's responses for my market and brand?",
      answer: "Absolutely! The AI learns your communication style, local market knowledge, and property expertise. You can customize responses, add your branding, and train it on your specific market areas and property types."
    },
    {
      question: "What's included in the setup assistance?",
      answer: "Full onboarding includes: CRM integration, AI training with your property data, WhatsApp Business setup, team training sessions, workflow customization, and 30 days of dedicated support to ensure optimal performance."
    },
    {
      question: "How do I track ROI and performance?",
      answer: "Our dashboard provides detailed analytics including lead sources, conversion rates, viewing bookings, response times, and revenue attribution. You'll see exactly how many deals the AI agent helps close each month."
    }
  ];

  const toggleQuestion = (index: number) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqData.map((faq, index) => (
            <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full px-6 py-4 text-left bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex justify-between items-center"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                {openQuestion === index ? (
                  <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                )}
              </button>
              {openQuestion === index && (
                <div className="px-6 py-4 bg-white border-t border-gray-200">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Still have questions? Our real estate specialists are here to help.
          </p>
          <button 
            onClick={() => (window as any).openRealEstateConsultation?.()}
            className="text-primary font-semibold hover:underline"
          >
            Contact Our Team
          </button>
        </div>
      </div>
    </section>
  );
}