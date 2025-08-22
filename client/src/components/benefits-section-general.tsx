import { useLanguage } from "@/hooks/use-language";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  TrendingUp, 
  Users, 
  Zap, 
  Shield, 
  Globe,
  MessageSquare,
  Brain,
  Target
} from "lucide-react";

export function BenefitsSectionGeneral() {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Never miss a customer inquiry, even while you sleep. Our AI works around the clock.",
      badge: "Always On",
      color: "text-blue-500",
      bgColor: "bg-blue-50",
      badgeColor: "bg-blue-100 text-blue-700"
    },
    {
      icon: TrendingUp,
      title: "Increase Revenue",
      description: "Capture more leads, reduce response time, and boost conversion rates automatically.",
      badge: "3x ROI",
      color: "text-green-500",
      bgColor: "bg-green-50",
      badgeColor: "bg-green-100 text-green-700"
    },
    {
      icon: Users,
      title: "Better Customer Experience", 
      description: "Provide instant, personalized responses that delight customers and build loyalty.",
      badge: "98% Satisfaction",
      color: "text-purple-500",
      bgColor: "bg-purple-50",
      badgeColor: "bg-purple-100 text-purple-700"
    },
    {
      icon: Zap,
      title: "Lightning Fast Setup",
      description: "Get started in minutes, not weeks. No technical expertise required.",
      badge: "5 Min Setup",
      color: "text-yellow-500",
      bgColor: "bg-yellow-50",
      badgeColor: "bg-yellow-100 text-yellow-700"
    },
    {
      icon: Globe,
      title: "Multi-Platform Support",
      description: "Connect WhatsApp, Instagram, Facebook, SMS, and more from one dashboard.",
      badge: "All Platforms",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50",
      badgeColor: "bg-indigo-100 text-indigo-700"
    },
    {
      icon: Brain,
      title: "Smart AI Learning",
      description: "AI gets smarter with every conversation, providing increasingly better responses.",
      badge: "Self-Improving",
      color: "text-pink-500",
      bgColor: "bg-pink-50",
      badgeColor: "bg-pink-100 text-pink-700"
    },
    {
      icon: Target,
      title: "Lead Qualification",
      description: "Automatically qualify and score leads, focusing your team on the best opportunities.",
      badge: "Smart Scoring",
      color: "text-red-500",
      bgColor: "bg-red-50",
      badgeColor: "bg-red-100 text-red-700"
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-level security with compliance standards to protect your business data.",
      badge: "Secure",
      color: "text-gray-500",
      bgColor: "bg-gray-50",
      badgeColor: "bg-gray-100 text-gray-700"
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <Badge className="mb-4 sm:mb-6 bg-primary/10 text-primary border-primary/20 px-4 py-2 text-sm font-medium">
            <MessageSquare className="w-4 h-4 mr-2" />
            Why Choose Sales AI
          </Badge>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
            Transform Your Business Communication
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Our AI-powered platform helps businesses of all sizes capture more leads, 
            improve customer satisfaction, and drive revenue growth
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-none group">
              <CardContent className="p-6 sm:p-8 text-center relative">
                <Badge className={`absolute top-4 right-4 ${benefit.badgeColor} text-xs px-2 py-1`}>
                  {benefit.badge}
                </Badge>
                <div className={`w-16 h-16 ${benefit.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <benefit.icon className={`w-8 h-8 ${benefit.color}`} />
                </div>
                <h3 className="font-bold text-lg sm:text-xl text-gray-900 mb-3 sm:mb-4">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 sm:mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-blue-50 rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              Ready to See the Difference AI Can Make?
            </h3>
            <p className="text-gray-600 text-base sm:text-lg mb-6">
              Join thousands of businesses already using Sales AI to grow their revenue
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center gap-2 text-green-600 font-medium">
                <Clock className="w-4 h-4" />
                <span>Free 7-day trial</span>
              </div>
              <div className="flex items-center gap-2 text-green-600 font-medium">
                <Shield className="w-4 h-4" />
                <span>No setup fees</span>
              </div>
              <div className="flex items-center gap-2 text-green-600 font-medium">
                <Users className="w-4 h-4" />
                <span>24/7 support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}