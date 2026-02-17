import { Button } from "@/components/ui/button";
import { ChevronRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useEffect } from "react";
import brandMark from "@/assets/ui-element.png";

interface NavbarProps {
  onScrollToDemo?: () => void;
  onScrollToPricing?: () => void;
  onScrollToIntegrations?: () => void;
}

export function Navbar({ onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarProps) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4" dir="ltr">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link href="/" className="flex items-center">
              <div
                className="h-10 sm:h-12 w-[180px] sm:w-[220px] bg-contain bg-no-repeat bg-left"
                style={{ backgroundImage: `url(${brandMark})` }}
                role="img"
                aria-label="Grunt AI"
              />
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            {/* Overview */}
            <Link href="/" className="text-gray-700 hover:text-gray-900 font-medium">
              Overview
            </Link>

            {/* Why Grunt */}
            <Link href="/why-grunt" className="text-gray-700 hover:text-gray-900 font-medium">
              Why Grunt
            </Link>

            {/* How It Works */}
            <Link href="/how-it-works" className="text-gray-700 hover:text-gray-900 font-medium">
              How It Works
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
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              size="sm" 
              className="bg-primary hover:bg-primary/90 text-white font-semibold px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base rounded-xl"
            >
              Try FREE
            </Button>
            <button
              onClick={() => window.location.href = 'https://app.getgrunt.co/'}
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

      {/* Mobile Menu - Full Screen Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-0 bg-white z-[100] overflow-y-auto">
          <div className="flex justify-between items-center px-4 sm:px-6 py-4 border-b border-gray-100">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <Link href="/" className="flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
                <div
                  className="h-10 sm:h-12 w-[180px] sm:w-[220px] bg-contain bg-no-repeat bg-left"
                  style={{ backgroundImage: `url(${brandMark})` }}
                  role="img"
                  aria-label="Grunt AI"
                />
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
            {/* Overview */}
            <Link 
              href="/" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">Overview</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            {/* Why Grunt */}
            <Link 
              href="/why-grunt" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">Why Grunt</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            {/* How It Works */}
            <Link 
              href="/how-it-works" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">How It Works</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            {/* Case Studies */}
            <Link 
              href="/case-studies" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">Case Studies</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            {/* Bottom CTA Buttons */}
            <div className="mt-8 space-y-3">
              <button
                onClick={() => { window.location.href = 'https://app.getgrunt.co/'; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 text-center font-semibold text-gray-900 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Login
              </button>
              <Button 
                onClick={() => { window.location.href = 'https://app.getgrunt.co/sign-up'; setIsMobileMenuOpen(false); }}
                className="w-full py-3.5 h-auto text-center font-semibold bg-primary hover:bg-primary/90 text-white rounded-xl"
              >
                Try FREE
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
