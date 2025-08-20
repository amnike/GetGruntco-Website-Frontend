import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { MessageSquare, Star, Shield } from "lucide-react";
import { ConsultationModal } from "@/components/consultation-modal";
import { useLocation } from "wouter";

interface HeroSectionProps {
  onScrollToDemo: () => void;
  onScrollToPricing: () => void;
}

export function RealEstateHeroSection({ onScrollToDemo, onScrollToPricing }: HeroSectionProps) {
  const { t } = useLanguage();
  const [, navigate] = useLocation();

  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-gray-900">
            Close More Properties with AI
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-600">
            Automatically convert property inquiries into scheduled viewings and nurture leads with our intelligent WhatsApp agent for real estate agencies
          </p>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8 mb-10 text-gray-600">
            <div className="flex items-center space-x-2 text-sm sm:text-base">
              <MessageSquare className="text-secondary w-4 h-4 sm:w-5 sm:h-5" />
              <span>500+ Real Estate Agencies</span>
            </div>
            <div className="flex items-center space-x-2 text-sm sm:text-base">
              <Star className="text-yellow-400 w-4 h-4 sm:w-5 sm:h-5" />
              <span>4.9/5 Rating</span>
            </div>
            <div className="flex items-center space-x-2 text-sm sm:text-base">
              <Shield className="text-secondary w-4 h-4 sm:w-5 sm:h-5" />
              <span>Data Secure</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onScrollToPricing}
              size="lg"
              className="bg-green-600 text-white px-8 py-4 font-semibold text-lg hover:bg-green-700 transition-colors duration-200 shadow-lg"
            >
              Start Free Trial
            </Button>
            <Button
              onClick={onScrollToDemo}
              variant="outline"
              size="lg"
              className="border-2 border-primary text-primary px-8 py-4 font-semibold text-lg hover:bg-primary hover:text-white transition-colors duration-200 shadow-lg"
            >
              See Live Demo Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}