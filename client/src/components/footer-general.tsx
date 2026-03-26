import { useLanguage } from "@/hooks/use-language";
import { Link } from "wouter";
import { ConsultationModal } from "@/components/consultation-modal";
import { RegionSwitcher } from "@/components/region-switcher";
import footerLogo from "@assets/grunt-en-white-minimal_1774278474227.png";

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
    <footer className="bg-gray-950 text-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4 sm:mb-6">
              <img loading="lazy" decoding="async"
                src={footerLogo}
                alt="Grunt - Conversion Intelligence"
                className="h-10 sm:h-12 w-auto"
              />
            </div>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              We ❤️ helping stores sell!
            </p>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Solutions</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href="/start-business" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Start Business
                </Link>
              </li>
              <li>
                <Link href="/grow-business" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Grow Business
                </Link>
              </li>
              <li>
                <Link href="/for-agencies" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  For Agencies
                </Link>
              </li>
              <li>
                <Link href="/researcher/enterprise" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  For Physical Stores
                </Link>
              </li>
              <li>
                <Link href="/build-an-app" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Build An App
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Resources</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href="/tools" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Free Tools
                </Link>
              </li>
              <li>
                <Link href="/case-studies" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Blog
                </Link>
              </li>
              <li>
                <a
                  href="https://app.getgrunt.co/"
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  Login
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6">Support</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <Link href="/careers" className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200">
                  Careers
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact"
                  className="text-gray-400 hover:text-white text-sm sm:text-base transition-colors duration-200"
                >
                  Speak With Us
                </Link>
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
              © {new Date().getFullYear()} Grunt AI. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}