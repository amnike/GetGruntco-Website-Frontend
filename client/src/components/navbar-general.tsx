import { Button } from "@/components/ui/button";
import { MessageSquare, ChevronDown, ChevronRight, Menu, X, Users, Megaphone, Eye, Cog, Lightbulb, Scale, ShoppingCart } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";

interface NavbarProps {
  onScrollToDemo?: () => void;
  onScrollToPricing?: () => void;
  onScrollToIntegrations?: () => void;
}

export function Navbar({ onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarProps) {
  const [location] = useLocation();
  const [isSolutionsDropdownOpen, setIsSolutionsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSolutionsExpanded, setMobileSolutionsExpanded] = useState(false);
  const [mobileSalesExpanded, setMobileSalesExpanded] = useState(false);
  const [mobileMarketingExpanded, setMobileMarketingExpanded] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const handleDemoClick = () => {
    if (location === '/') {
      onScrollToDemo?.();
    } else {
      window.location.href = '/#demo-section';
    }
  };

  return (
    <header 
      className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50"
      onMouseLeave={() => setIsSolutionsDropdownOpen(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4" dir="ltr">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <span className="text-lg sm:text-xl font-bold text-gray-900">Grunt AI</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {/* Solutions Mega Dropdown Trigger */}
            <div 
              onMouseEnter={() => setIsSolutionsDropdownOpen(true)}
            >
              <button className="flex items-center space-x-1 text-gray-700 hover:text-gray-900 font-medium">
                <span>Solutions</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isSolutionsDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* E-Commerce */}
            <Link href="/ecommerce" className="text-gray-700 hover:text-gray-900 font-medium">
              E-Commerce
            </Link>

            {/* Case Studies */}
            <Link href="/case-studies" className="text-gray-700 hover:text-gray-900 font-medium">
              Case Studies
            </Link>

            {/* Free Tools */}
            <Link href="/tools" className="text-gray-700 hover:text-gray-900 font-medium">
              Free Tools
            </Link>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Button 
              onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=signup'}
              size="sm" 
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-xl"
            >
              Get Started
            </Button>
            <button
              onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=login'}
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

      {/* Solutions Full-Width Mega Dropdown */}
      {isSolutionsDropdownOpen && (
        <div 
          className="hidden md:block border-t border-gray-100 bg-white shadow-lg"
          onMouseEnter={() => setIsSolutionsDropdownOpen(true)}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-3 gap-10">
              {/* For Sales Teams Column */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="font-bold text-base text-gray-900">For Sales Teams</span>
                </div>
                <div className="space-y-0.5">
                  <Link href="/sales" className="block px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-semibold text-sm text-gray-900">Overview</div>
                    <div className="text-xs text-gray-500 leading-relaxed mt-0.5">How Grunt helps sales teams find ready buyers</div>
                  </Link>
                  <Link href="/sales/how-it-works" className="block px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-semibold text-sm text-gray-900">How It Works</div>
                    <div className="text-xs text-gray-500 leading-relaxed mt-0.5">Step-by-step breakdown of the AI SDR process</div>
                  </Link>
                  <Link href="/sales/use-cases" className="block px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-semibold text-sm text-gray-900">Use Cases</div>
                    <div className="text-xs text-gray-500 leading-relaxed mt-0.5">Real scenarios where sales teams use Grunt</div>
                  </Link>
                  <Link href="/the-difference" className="block px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-semibold text-sm text-gray-900">The Difference</div>
                    <div className="text-xs text-gray-500 leading-relaxed mt-0.5">How Grunt compares to automation tools</div>
                  </Link>
                </div>
              </div>

              {/* For Marketing Teams Column */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Megaphone className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="font-bold text-base text-gray-900">For Marketing Teams</span>
                </div>
                <div className="space-y-0.5">
                  <Link href="/marketing" className="block px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-semibold text-sm text-gray-900">Overview</div>
                    <div className="text-xs text-gray-500 leading-relaxed mt-0.5">How Grunt helps marketing teams get real insights</div>
                  </Link>
                  <Link href="/marketing/how-it-works" className="block px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-semibold text-sm text-gray-900">How It Works</div>
                    <div className="text-xs text-gray-500 leading-relaxed mt-0.5">Step-by-step customer research automation</div>
                  </Link>
                  <Link href="/marketing/use-cases" className="block px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-semibold text-sm text-gray-900">Use Cases</div>
                    <div className="text-xs text-gray-500 leading-relaxed mt-0.5">Real scenarios where marketing teams use Grunt</div>
                  </Link>
                  <Link href="/the-difference" className="block px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-semibold text-sm text-gray-900">The Difference</div>
                    <div className="text-xs text-gray-500 leading-relaxed mt-0.5">How Grunt compares to automation tools</div>
                  </Link>
                </div>
              </div>

              {/* For E-Commerce Column */}
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="font-bold text-base text-gray-900">For E-Commerce</span>
                </div>
                <div className="space-y-0.5">
                  <Link href="/ecommerce" className="block px-3 py-2.5 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="font-semibold text-sm text-gray-900">Overview</div>
                    <div className="text-xs text-gray-500 leading-relaxed mt-0.5">AI-powered micro-behavior analysis for online stores</div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu - Full Screen Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-0 bg-white z-[100] overflow-y-auto">
          <div className="flex justify-between items-center px-4 sm:px-6 py-4 border-b border-gray-100">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Link href="/" className="flex items-center space-x-2 sm:space-x-3" onClick={() => setIsMobileMenuOpen(false)}>
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
                  <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-gray-900">Grunt AI</span>
              </Link>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-gray-700 hover:text-gray-900"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="px-6 pt-6 pb-8">
            {/* Solutions */}
            <div className="border-b border-gray-100">
              <button 
                onClick={() => setMobileSolutionsExpanded(!mobileSolutionsExpanded)}
                className="flex items-center justify-between w-full py-4"
              >
                <span className="text-2xl font-semibold text-gray-900">Solutions</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${mobileSolutionsExpanded ? 'rotate-180' : ''}`} />
              </button>
              {mobileSolutionsExpanded && (
                <div className="pb-4 pl-2">
                  {/* For Sales Teams */}
                  <div className="border-b border-gray-50">
                    <button 
                      onClick={() => setMobileSalesExpanded(!mobileSalesExpanded)}
                      className="flex items-center justify-between w-full py-3"
                    >
                      <span className="text-lg font-semibold text-gray-900">For Sales Teams</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${mobileSalesExpanded ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileSalesExpanded && (
                      <div className="pb-3 pl-2 space-y-1">
                        <Link href="/sales" className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">Overview</div>
                          <div className="text-sm text-gray-500 mt-0.5">How Grunt helps sales teams find ready buyers</div>
                        </Link>
                        <Link href="/sales/how-it-works" className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">How It Works</div>
                          <div className="text-sm text-gray-500 mt-0.5">Step-by-step AI SDR process</div>
                        </Link>
                        <Link href="/sales/use-cases" className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">Use Cases</div>
                          <div className="text-sm text-gray-500 mt-0.5">Real scenarios where sales teams use Grunt</div>
                        </Link>
                        <Link href="/the-difference" className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">The Difference</div>
                          <div className="text-sm text-gray-500 mt-0.5">How Grunt compares to automation tools</div>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* For Marketing Teams */}
                  <div className="border-b border-gray-50">
                    <button 
                      onClick={() => setMobileMarketingExpanded(!mobileMarketingExpanded)}
                      className="flex items-center justify-between w-full py-3"
                    >
                      <span className="text-lg font-semibold text-gray-900">For Marketing Teams</span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${mobileMarketingExpanded ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileMarketingExpanded && (
                      <div className="pb-3 pl-2 space-y-1">
                        <Link href="/marketing" className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">Overview</div>
                          <div className="text-sm text-gray-500 mt-0.5">How Grunt helps marketing teams get real insights</div>
                        </Link>
                        <Link href="/marketing/how-it-works" className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">How It Works</div>
                          <div className="text-sm text-gray-500 mt-0.5">Customer research automation</div>
                        </Link>
                        <Link href="/marketing/use-cases" className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">Use Cases</div>
                          <div className="text-sm text-gray-500 mt-0.5">Real scenarios where marketing teams use Grunt</div>
                        </Link>
                        <Link href="/the-difference" className="block py-2 px-2" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="font-medium text-base text-gray-900">The Difference</div>
                          <div className="text-sm text-gray-500 mt-0.5">How Grunt compares to automation tools</div>
                        </Link>
                      </div>
                    )}
                  </div>

                  {/* For E-Commerce */}
                  <Link 
                    href="/ecommerce" 
                    className="flex items-center justify-between py-3"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="text-lg font-semibold text-gray-900">For E-Commerce</span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </Link>
                </div>
              )}
            </div>

            {/* Case Studies */}
            <Link 
              href="/case-studies" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">Case Studies</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            {/* Free Tools */}
            <Link 
              href="/tools" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">Free Tools</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            {/* Bottom CTA Buttons */}
            <div className="mt-8 space-y-3">
              <button
                onClick={() => { window.location.href = 'https://app.trygrunt.co/login?tab=login'; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 text-center font-semibold text-gray-900 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Login
              </button>
              <Button 
                onClick={() => { window.location.href = 'https://app.trygrunt.co/login?tab=signup'; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 h-auto text-center font-semibold bg-primary hover:bg-primary/90 text-white rounded-xl"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
