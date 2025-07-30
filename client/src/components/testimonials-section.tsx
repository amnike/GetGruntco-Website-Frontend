import { useLanguage } from "@/hooks/use-language";
import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";

export function TestimonialsSection() {
  const { t } = useLanguage();

  const testimonials = [
    {
      textKey: "testimonial-1-text" as const,
      nameKey: "testimonial-1-name" as const,
      titleKey: "testimonial-1-title" as const,
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
    },
    {
      textKey: "testimonial-2-text" as const,
      nameKey: "testimonial-2-name" as const,
      titleKey: "testimonial-2-title" as const,
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
    },
    {
      textKey: "testimonial-3-text" as const,
      nameKey: "testimonial-3-name" as const,
      titleKey: "testimonial-3-title" as const,
      avatar: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t("testimonials-title")}
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-0">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mb-4 text-blue-100">{t(testimonial.textKey)}</p>
              <div className="flex items-center">
                <img 
                  src={testimonial.avatar} 
                  alt={t(testimonial.nameKey)} 
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <div className="font-semibold">{t(testimonial.nameKey)}</div>
                  <div className="text-blue-200 text-sm">{t(testimonial.titleKey)}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
