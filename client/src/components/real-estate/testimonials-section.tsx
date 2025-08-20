import { useLanguage } from "@/hooks/use-language";
import { Star } from "lucide-react";

export function RealEstateTestimonialsSection() {
  const { t } = useLanguage();

  const testimonials = [
    {
      text: "Our property viewing rate increased by 280% in just 3 months. The AI agent is like having a top sales agent working 24/7.",
      name: "Michael Rodriguez",
      title: "Managing Director, Metro Realty",
      rating: 5
    },
    {
      text: "The lead engagement has improved dramatically. Our follow-up rates are now at 95% and we're seeing more property sales.",
      name: "Sarah Thompson",
      title: "Premium Properties Group",
      rating: 5
    },
    {
      text: "Implementation was seamless and the results were immediate. We're now converting inquiries at a much higher rate than before.",
      name: "David Chen",
      title: "Luxury Real Estate Specialist",
      rating: 5
    },
    {
      text: "We reactivated over 200 dormant leads in the first month alone. The ROI is incredible - best investment we've made.",
      name: "Lisa Johnson",
      title: "Regional Director, Urban Properties",
      rating: 5
    },
    {
      text: "The Arabic language support helped us reach our local community better. Our property bookings doubled.",
      name: "Ahmad Hassan",
      title: "Real Estate Broker, Dubai",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Real Estate Professionals Are Saying
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              {/* Star Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              {/* Testimonial Text */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {testimonial.text}
              </p>
              
              {/* Author */}
              <div className="border-t pt-4">
                <p className="font-semibold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}