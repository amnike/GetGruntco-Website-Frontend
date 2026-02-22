import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronDown, Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useEffect, useRef } from "react";
import brandMark from "@/assets/ui-element.png";

interface NavbarProps {
  onScrollToDemo?: () => void;
  onScrollToPricing?: () => void;
  onScrollToIntegrations?: () => void;
}

const productLinks = [
  { href: "/how-it-works", label: "How It Works", desc: "See the full workflow from detection to fix" },
  { href: "/why-grunt", label: "Why Grunt", desc: "What makes Grunt different from other tools" },
  { href: "/the-difference", label: "The Difference", desc: "Compare before and after Grunt" },
];

export function Navbar({ onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarProps) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);
  const [isMobileProductOpen, setIsMobileProductOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsProductOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
            <div ref={dropdownRef} className="relative">
              <button
                onClick={() => setIsProductOpen(!isProductOpen)}
                className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium"
              >
                The Product
                <ChevronDown className={`w-4 h-4 transition-transform ${isProductOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProductOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[320px] bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                  {productLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsProductOpen(false)}
                      className="block px-5 py-3 hover:bg-gray-50 transition-colors"
                    >
                      <span className="block text-sm font-semibold text-gray-900">{item.label}</span>
                      <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/researcher" className="text-gray-700 hover:text-gray-900 font-medium">
              Researcher
            </Link>

            <Link href="/case-studies" className="text-gray-700 hover:text-gray-900 font-medium">
              Case Studies
            </Link>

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
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-700 hover:text-gray-900"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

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
            <div className="border-b border-gray-100">
              <button
                onClick={() => setIsMobileProductOpen(!isMobileProductOpen)}
                className="flex items-center justify-between w-full py-4"
              >
                <span className="text-2xl font-semibold text-gray-900">The Product</span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isMobileProductOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileProductOpen && (
                <div className="pb-3 pl-4 space-y-1">
                  {productLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="block py-3"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span className="text-lg font-medium text-gray-700">{item.label}</span>
                      <span className="block text-sm text-gray-400 mt-0.5">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              href="/researcher" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">Researcher</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            <Link 
              href="/case-studies" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">Case Studies</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

            <Link 
              href="/tools" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">Free Tools</span>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </Link>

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
