import { useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Card } from "@/components/ui/card";
import { ChevronDown } from "lucide-react";

export function FAQSection() {
  const { t } = useLanguage();
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      questionKey: "faq-1-question" as const,
      answerKey: "faq-1-answer" as const,
    },
    {
      questionKey: "faq-2-question" as const,
      answerKey: "faq-2-answer" as const,
    },
    {
      questionKey: "faq-3-question" as const,
      answerKey: "faq-3-answer" as const,
    },
    {
      questionKey: "faq-4-question" as const,
      answerKey: "faq-4-answer" as const,
    },
    {
      questionKey: "faq-5-question" as const,
      answerKey: "faq-5-answer" as const,
    },
    {
      questionKey: "faq-6-question" as const,
      answerKey: "faq-6-answer" as const,
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {t("faq-title")}
          </h2>
        </div>
        
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <Card key={index} className="bg-gray-light p-6">
              <div 
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="text-lg font-semibold">{t(faq.questionKey)}</h3>
                <ChevronDown 
                  className={`text-gray-500 transform transition-transform duration-200 w-5 h-5 ${
                    openFAQ === index ? 'rotate-180' : ''
                  }`}
                />
              </div>
              {openFAQ === index && (
                <div className="mt-4 text-gray-600">
                  {t(faq.answerKey)}
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
