import { useLanguage } from "@/hooks/use-language";
import { MessageSquare } from "lucide-react";
import { Link } from "wouter";
import { ConsultationModal } from "@/components/consultation-modal";
import { RegionSwitcher } from "@/components/region-switcher";

interface FooterProps {
  onScrollToIntegrations?: () => void;
  onScrollToPricing?: () => void;
  onScrollToDemo?: () => void;
  onScrollToTestimonials?: () => void;
  onScrollToFAQ?: () => void;
}

export function FooterGeneral({ 
  onScrollToIntegrations, 
  onScrollToPricing, 
  onScrollToDemo, 
  onScrollToTestimonials, 
  onScrollToFAQ 
}: FooterProps = {}) {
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
                <span className="text-lg sm:text-xl font-bold">Grunt AI</span>
                <span className="text-xs sm:text-sm text-gray-400 font-medium">by Move Technologies</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              AI tools to help your business grow.
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Solutions</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href="/real-estate" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Real Estate
                </Link>
              </li>
              <li>
                <Link href="/health-care" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Healthcare
                </Link>
              </li>
              <li>
                <Link href="/assistant" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Internal Assistant
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Resources</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href="/founder" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Founders Story
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/integrations" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Integrations
                </Link>
              </li>
              <li>
                <ConsultationModal>
                  <button className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200 text-left">
                    Schedule Demo
                  </button>
                </ConsultationModal>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Support</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a 
                  href="mailto:nick@getgrunt.co"
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  Speak With Us
                </a>
              </li>
              <li>
                <Link href="/help-center" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Help Center
                </Link>
              </li>
              <li>
                <a 
                  href="https://statuspage.incident.io/grunt-ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  Systems Status
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Region Switcher */}
        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <RegionSwitcher />
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-6 pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="flex flex-wrap justify-center sm:justify-start items-center space-x-4 sm:space-x-6 text-xs sm:text-sm text-gray-500">
              <Link href="/privacy" className="hover:text-gray-300 transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-gray-300 transition-colors duration-200">
                Terms of Service
              </Link>
            </div>
            <div className="text-xs sm:text-sm text-gray-500">
              © {new Date().getFullYear()} Move Technologies Inc. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}