import { useLanguage } from "@/hooks/use-language";
import { MessageSquare } from "lucide-react";
import { Link } from "wouter";

interface FooterProps {
  onScrollToIntegrations: () => void;
  onScrollToPricing: () => void;
  onScrollToDemo: () => void;
  onScrollToTestimonials: () => void;
  onScrollToFAQ: () => void;
}

export function FooterGeneral({ 
  onScrollToIntegrations, 
  onScrollToPricing, 
  onScrollToDemo, 
  onScrollToTestimonials, 
  onScrollToFAQ 
}: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-2 sm:space-x-3 mb-4 sm:mb-6">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-lg sm:text-xl font-bold">Sales AI</span>
                <span className="text-xs sm:text-sm text-gray-400 font-medium">by Grunt</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              AI-powered sales agents that work 24/7 to capture every customer opportunity across all platforms.
            </p>
            <div className="mt-4 sm:mt-6">
              <p className="text-xs sm:text-sm text-gray-500">
                © 2025 Sales AI by Grunt. All rights reserved.
              </p>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Product</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <button 
                  onClick={onScrollToDemo}
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  Demo
                </button>
              </li>
              <li>
                <button 
                  onClick={onScrollToPricing}
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button 
                  onClick={onScrollToIntegrations}
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  Integrations
                </button>
              </li>
              <li>
                <button 
                  onClick={onScrollToFAQ}
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Industries</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href="/restaurants" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Restaurants
                </Link>
              </li>
              <li>
                <Link href="/real-estate" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Real Estate
                </Link>
              </li>
              <li>
                <Link href="/" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Healthcare
                </Link>
              </li>
              <li>
                <Link href="/resellers" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  White Label
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Support</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a 
                  href="mailto:support@grunt.co"
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a 
                  href="mailto:help@grunt.co"
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  Help Center
                </a>
              </li>
              <li>
                <button 
                  onClick={onScrollToTestimonials}
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  Customer Stories
                </button>
              </li>
              <li>
                <a 
                  href="https://statuspage.incident.io/grunt-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  System Status
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="flex flex-wrap justify-center sm:justify-start items-center space-x-4 sm:space-x-6 text-xs sm:text-sm text-gray-500">
              <a href="/privacy" className="hover:text-gray-300 transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="/terms" className="hover:text-gray-300 transition-colors duration-200">
                Terms of Service
              </a>
              <a href="/cookies" className="hover:text-gray-300 transition-colors duration-200">
                Cookie Policy
              </a>
            </div>
            <div className="text-xs sm:text-sm text-gray-500">
              Made with ❤️ by the Grunt team
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}