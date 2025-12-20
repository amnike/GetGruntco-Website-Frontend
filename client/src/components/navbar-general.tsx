import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { MessageSquare, ChevronDown, Stethoscope, Home, UtensilsCrossed, Menu, X, HeartPulse } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";

interface NavbarProps {
  onScrollToDemo?: () => void;
  onScrollToPricing?: () => void;
  onScrollToIntegrations?: () => void;
}

export function Navbar({ onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarProps) {
  const { t, language, setLanguage } = useLanguage();
  const [location] = useLocation();
  const isResellersPage = location === '/resellers';
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleDemoClick = () => {
    if (location === '/') {
      onScrollToDemo?.();
    } else {
      // Navigate to home page and scroll to demo
      window.location.href = '/#demo-section';
    }
  };

  const handlePricingClick = () => {
    if (location === '/') {
      onScrollToPricing?.();
    } else {
      window.location.href = '/#pricing-section';
    }
  };

  const handleIntegrationsClick = () => {
    if (location === '/') {
      onScrollToIntegrations?.();
    } else {
      window.location.href = '/#integrations-section';
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4" dir="ltr">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-lg sm:text-xl font-bold text-gray-900">Sales AI</span>
                <span className="text-xs sm:text-sm text-gray-500 font-medium">by Grunt</span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {/* Industries Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 font-medium">
                <span>Industries</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-3 z-50">
                  <Link href="/dental" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <Stethoscope className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Dental</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Helps practices sell more treatment and avoid no-shows</div>
                    </div>
                  </Link>
                  
                  <Link href="/real-estate" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <Home className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Real Estate</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Make more commission and close more deals</div>
                    </div>
                  </Link>
                  
                  <Link href="/restaurants" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <UtensilsCrossed className="w-4 h-4 text-orange-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Restaurants</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Take orders 24/7 and handle customer questions instantly</div>
                    </div>
                  </Link>
                  
                  <Link href="/health-care" className="flex items-start px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center mr-3 mt-0.5">
                      <HeartPulse className="w-4 h-4 text-red-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm text-gray-900">Healthcare</div>
                      <div className="text-xs text-gray-500 leading-relaxed">Streamline patient communication and appointment scheduling</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* View Pricing */}
            <button
              onClick={handlePricingClick}
              className="text-gray-700 hover:text-gray-900 font-medium"
            >
              View Pricing
            </button>

            {/* Integrations */}
            <button
              onClick={handleIntegrationsClick}
              className="text-gray-700 hover:text-gray-900 font-medium"
            >
              Integrations
            </button>

            {/* Become Reseller */}
            <Link href="/resellers" className="text-gray-700 hover:text-gray-900 font-medium">
              Become Reseller
            </Link>

            {/* Help Center */}
            <Link href="/help-center" className="text-gray-700 hover:text-gray-900 font-medium">
              Help Center
            </Link>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-4">
            {!isResellersPage && (
              <>
                <div className="hidden sm:flex items-center space-x-2 text-sm font-medium">
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-2 py-1 ${language === 'en' ? 'text-primary font-bold' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    EN
                  </button>
                  <span className="text-gray-400">|</span>
                  <button
                    onClick={() => setLanguage('ar')}
                    className={`px-2 py-1 ${language === 'ar' ? 'text-primary font-bold' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    AR
                  </button>
                </div>
                <div className="flex sm:hidden items-center space-x-1 text-xs font-medium">
                  <button
                    onClick={() => setLanguage('en')}
                    className={`px-1 py-1 ${language === 'en' ? 'text-primary font-bold' : 'text-gray-600'}`}
                  >
                    EN
                  </button>
                  <span className="text-gray-400">|</span>
                  <button
                    onClick={() => setLanguage('ar')}
                    className={`px-1 py-1 ${language === 'ar' ? 'text-primary font-bold' : 'text-gray-600'}`}
                  >
                    AR
                  </button>
                </div>
              </>
            )}
            <Button 
              onClick={handleDemoClick}
              size="sm" 
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-xl"
            >
              Try Demo
            </Button>
            <button
              onClick={() => window.location.href = 'https://app.trygrunt.co/'}
              className="hidden md:inline-flex items-center justify-center h-9 px-3 sm:px-4 text-sm sm:text-base font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 hover:border-gray-400 transition-colors duration-200"
            >
              Login
            </button>
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-gray-900"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-3 space-y-3">
            {/* Industries Mobile */}
            <div>
              <div className="font-medium text-gray-900 mb-2">Industries</div>
              <div className="pl-4 space-y-2">
                <Link href="/dental" className="block py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                  🩺 Dental
                </Link>
                <Link href="/real-estate" className="block py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                  🏠 Real Estate
                </Link>
                <Link href="/restaurants" className="block py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                  🍽️ Restaurants
                </Link>
                <Link href="/health-care" className="block py-2 text-sm text-gray-600" onClick={() => setIsMobileMenuOpen(false)}>
                  ❤️ Healthcare
                </Link>
              </div>
            </div>
            
            <button
              onClick={() => { handlePricingClick(); setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-gray-700 font-medium"
            >
              View Pricing
            </button>
            
            <button
              onClick={() => { handleIntegrationsClick(); setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-gray-700 font-medium"
            >
              Integrations
            </button>
            
            <Link 
              href="/resellers" 
              className="block py-2 text-gray-700 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Become Reseller
            </Link>
            
            <Link 
              href="/help-center" 
              className="block py-2 text-gray-700 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Help Center
            </Link>
            
            <button
              onClick={() => { window.location.href = 'https://app.trygrunt.co/'; setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-gray-700 font-medium"
            >
              Login
            </button>
          </div>
        </div>
      )}
    </header>
  );
}