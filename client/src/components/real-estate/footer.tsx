import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";

interface FooterProps {
  onScrollToDemo: () => void;
  onScrollToIntegrations: () => void;
  onScrollToPricing: () => void;
  onScrollToTestimonials: () => void;
  onScrollToFAQ: () => void;
}

export function RealEstateFooter({ 
  onScrollToDemo, 
  onScrollToIntegrations, 
  onScrollToPricing, 
  onScrollToTestimonials,
  onScrollToFAQ 
}: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                  <MessageSquare className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold">SalesAgent AI</span>
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              The leading WhatsApp AI agent for real estate agencies. Convert property inquiries into viewings and close more deals automatically.
            </p>
            <div className="text-sm text-gray-400">
              <p className="mb-1">📍 1234 Real Estate Blvd, Suite 100</p>
              <p className="mb-1">🏢 Business District, NY 10001</p>
              <p className="mb-1">📞 +1 (555) 123-SALE</p>
              <p>✉️ hello@salesagent.ai</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button onClick={onScrollToDemo} className="hover:text-white transition-colors">
                  Live Demo
                </button>
              </li>
              <li>
                <button onClick={onScrollToPricing} className="hover:text-white transition-colors">
                  Pricing
                </button>
              </li>
              <li>
                <button onClick={onScrollToTestimonials} className="hover:text-white transition-colors">
                  Success Stories
                </button>
              </li>
              <li>
                <button onClick={onScrollToFAQ} className="hover:text-white transition-colors">
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Get Started */}
          <div>
            <h3 className="font-semibold mb-4">Get Started</h3>
            <p className="text-gray-400 mb-4 text-sm">
              Ready to increase your commission with AI?
            </p>
            <Button
              onClick={onScrollToPricing}
              className="w-full bg-primary hover:bg-primary/90"
            >
              Start Free Trial
            </Button>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>© 2025 SalesAgent AI by Grunt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}