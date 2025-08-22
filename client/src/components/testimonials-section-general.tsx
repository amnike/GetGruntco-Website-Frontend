import { useLanguage } from "@/hooks/use-language";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

export function TestimonialsSectionGeneral() {
  const { t } = useLanguage();

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "E-commerce Owner",
      business: "FashionForward Boutique",
      avatar: "SC",
      rating: 5,
      text: "Sales AI transformed our customer service overnight. We went from missing 40% of inquiries to answering everything instantly. Revenue is up 65% in just 3 months!",
      metric: "65% revenue increase"
    },
    {
      name: "Marcus Rodriguez", 
      role: "Restaurant Manager",
      business: "Bella Vista Café",
      avatar: "MR",
      rating: 5,
      text: "During rush hours, we couldn't answer the phone. Now our AI handles orders 24/7. We're capturing so many more customers - it's incredible!",
      metric: "200+ more orders/week"
    },
    {
      name: "Jennifer Walsh",
      role: "Real Estate Broker",
      business: "Walsh Properties",
      avatar: "JW",
      rating: 5,
      text: "The AI qualifies leads while I sleep! I wake up to a pipeline of interested buyers. It's like having a personal assistant that never takes a break.",
      metric: "3x more qualified leads"
    },
    {
      name: "Ahmed Hassan",
      role: "Healthcare Practice Owner",
      business: "Valley Medical Center",
      avatar: "AH",
      rating: 5,
      text: "Patients love getting instant answers about appointments and services. Our response time went from hours to seconds. Patient satisfaction scores are through the roof!",
      metric: "98% patient satisfaction"
    },
    {
      name: "Lisa Thompson",
      role: "Service Business Owner",
      business: "Elite Home Services",
      avatar: "LT",
      rating: 5,
      text: "I was skeptical about AI, but this changed my mind completely. It handles complex questions about our services and books appointments perfectly. Game changer!",
      metric: "45% more bookings"
    },
    {
      name: "David Park",
      role: "Retail Store Owner",
      business: "Tech Galaxy",
      avatar: "DP",
      rating: 5,
      text: "Our AI knows our inventory better than some staff members! Customers get instant product info and support. We've reduced returns and increased satisfaction.",
      metric: "30% fewer returns"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <Badge className="mb-4 sm:mb-6 bg-green-100 text-green-700 border-green-200 px-4 py-2 text-sm font-medium">
            <Star className="w-4 h-4 mr-2" />
            Customer Success Stories
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            Businesses Love Sales AI
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            See how companies across different industries are transforming their customer communication
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300 bg-white border-none">
              <CardContent className="p-6 sm:p-8">
                {/* Quote Icon */}
                <div className="flex justify-between items-start mb-4">
                  <Quote className="w-8 h-8 text-primary opacity-50" />
                  <div className="flex">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Text */}
                <blockquote className="text-gray-700 text-sm sm:text-base leading-relaxed mb-6">
                  "{testimonial.text}"
                </blockquote>

                {/* Metric Badge */}
                <div className="mb-4">
                  <Badge className="bg-green-100 text-green-700 text-xs px-3 py-1">
                    {testimonial.metric}
                  </Badge>
                </div>

                {/* Author Info */}
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold mr-4">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm sm:text-base">
                      {testimonial.name}
                    </div>
                    <div className="text-gray-600 text-xs sm:text-sm">
                      {testimonial.role}
                    </div>
                    <div className="text-gray-500 text-xs">
                      {testimonial.business}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-12 sm:mt-16 bg-white rounded-2xl p-6 sm:p-8 shadow-lg">
          <div className="grid sm:grid-cols-4 gap-6 sm:gap-8 text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-sm sm:text-base text-gray-600">Happy Businesses</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">98%</div>
              <div className="text-sm sm:text-base text-gray-600">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">2.5M+</div>
              <div className="text-sm sm:text-base text-gray-600">Messages Handled</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">24/7</div>
              <div className="text-sm sm:text-base text-gray-600">Always Working</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}