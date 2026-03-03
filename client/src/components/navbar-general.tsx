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

const featuresLinks = [
  { href: "/how-it-works", label: "How It Works", desc: "See how Grunt turns visitors into paying customers" },
  { href: "/market-research", label: "Market Research", desc: "Find trending products with real margins before you stock them" },
];

const whyBetterLinks = [
  { href: "/why-grunt", label: "Why Grunt", desc: "Why businesses choose Grunt over everything else" },
  { href: "/the-difference", label: "The Difference", desc: "See what changes when Grunt is on your site" },
];

export function Navbar({ onScrollToDemo, onScrollToPricing, onScrollToIntegrations }: NavbarProps) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileProductOpen, setIsMobileProductOpen] = useState(false);
  const [isMobileResearcherOpen, setIsMobileResearcherOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const researcherRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const researcherTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isProductOpen, setIsProductOpen] = useState(false);
  const [isResearcherOpen, setIsResearcherOpen] = useState(false);

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setIsProductOpen(true);
  };
  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setIsProductOpen(false), 150);
  };
  const openResearcher = () => {
    if (researcherTimer.current) clearTimeout(researcherTimer.current);
    setIsResearcherOpen(true);
  };
  const closeResearcher = () => {
    researcherTimer.current = setTimeout(() => setIsResearcherOpen(false), 150);
  };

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
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openDropdown}
              onMouseLeave={closeDropdown}
            >
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-medium">
                The Product
                <ChevronDown className={`w-4 h-4 transition-transform ${isProductOpen ? 'rotate-180' : ''}`} />
              </button>

              {isProductOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-xl shadow-lg border border-gray-100 z-50 w-[620px]">
                  <div className="grid grid-cols-2 gap-0 divide-x divide-gray-100 p-6">
                    <div className="pr-6">
                      <Link href="/how-it-works" onClick={() => setIsProductOpen(false)} className="text-xs font-medium text-gray-400 uppercase tracking-wider hover:text-primary transition-colors cursor-pointer">Learn About Grunt</Link>
                      <div className="mt-3 space-y-1">
                        {featuresLinks.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsProductOpen(false)}
                            className="block py-2 group"
                          >
                            <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.label}</span>
                            <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="pl-6">
                      <Link href="/why-grunt" onClick={() => setIsProductOpen(false)} className="text-xs font-medium text-gray-400 uppercase tracking-wider hover:text-primary transition-colors cursor-pointer">Why We're Better</Link>
                      <div className="mt-3 space-y-1">
                        {whyBetterLinks.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setIsProductOpen(false)}
                            className="block py-2 group"
                          >
                            <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.label}</span>
                            <span className="block text-xs text-gray-500 mt-0.5">{item.desc}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div
              ref={researcherRef}
              className="relative"
              onMouseEnter={openResearcher}
              onMouseLeave={closeResearcher}
            >
              <button className="flex items-center gap-1.5 text-gray-700 hover:text-gray-900 font-medium">
                Researcher
                <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full leading-none">New</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isResearcherOpen ? 'rotate-180' : ''}`} />
              </button>

              {isResearcherOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-xl shadow-lg border border-gray-100 z-50 w-[620px]">
                  <div className="grid grid-cols-2 gap-0 divide-x divide-gray-100 p-6">
                    <div className="pr-6">
                      <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">For Online Stores</span>
                      <div className="mt-3 space-y-1">
                        <Link
                          href="/researcher"
                          onClick={() => setIsResearcherOpen(false)}
                          className="block py-2 group"
                        >
                          <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">How It Works</span>
                          <span className="block text-xs text-gray-500 mt-0.5">See how Grunt Researcher can help you uplift conversion in seconds</span>
                        </Link>
                        <Link
                          href="/case-study/frank-body"
                          onClick={() => setIsResearcherOpen(false)}
                          className="block py-2 group"
                        >
                          <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">See Example</span>
                          <span className="block text-xs text-gray-500 mt-0.5">Real results from Frank Body's online store</span>
                        </Link>
                        <a
                          href="https://app.getgrunt.co/sign-up"
                          onClick={() => setIsResearcherOpen(false)}
                          className="block py-2 group"
                        >
                          <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">Try Researcher</span>
                          <span className="block text-xs text-gray-500 mt-0.5">Get started for free — no credit card required</span>
                        </a>
                      </div>
                    </div>
                    <div className="pl-6">
                      <span className="text-xs font-medium text-gray-400 uppercase tracking-wider flex items-center gap-2">
                        For Physical Stores
                        <span className="text-[9px] font-semibold bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full leading-none">Coming Soon</span>
                      </span>
                      <div className="mt-3 space-y-1">
                        <Link
                          href="/researcher/enterprise"
                          onClick={() => setIsResearcherOpen(false)}
                          className="block py-2 group"
                        >
                          <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">Enterprise Solution</span>
                          <span className="block text-xs text-gray-500 mt-0.5">Deploy Grunt Researcher in your storefront to understand customers and increase sales</span>
                        </Link>
                        <a
                          href="https://app.getgrunt.co/sign-up"
                          onClick={() => setIsResearcherOpen(false)}
                          className="block py-2 group"
                        >
                          <span className="block text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">Book a Demo</span>
                          <span className="block text-xs text-gray-500 mt-0.5">Talk to our team about your retail needs</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/case-studies" className="text-gray-700 hover:text-gray-900 font-medium">
              Customer Stories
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
                <div className="pb-4 pl-4">
                  <Link href="/how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-xs font-medium text-gray-400 uppercase tracking-wider hover:text-primary transition-colors">Learn About Grunt</Link>
                  <div className="mt-2 space-y-1">
                    {featuresLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <span className="text-lg font-medium text-gray-700">{item.label}</span>
                        <span className="block text-sm text-gray-400 mt-0.5">{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                  <Link href="/why-grunt" onClick={() => setIsMobileMenuOpen(false)} className="text-xs font-medium text-gray-400 uppercase tracking-wider mt-4 block hover:text-primary transition-colors">Why We're Better</Link>
                  <div className="mt-2 space-y-1">
                    {whyBetterLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block py-2"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <span className="text-lg font-medium text-gray-700">{item.label}</span>
                        <span className="block text-sm text-gray-400 mt-0.5">{item.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-b border-gray-100">
              <button
                onClick={() => setIsMobileResearcherOpen(!isMobileResearcherOpen)}
                className="flex items-center justify-between w-full py-4"
              >
                <span className="text-2xl font-semibold text-gray-900 flex items-center gap-2">Researcher <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full leading-none">New</span></span>
                <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isMobileResearcherOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileResearcherOpen && (
                <div className="pb-4 pl-4">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">For Online Stores</span>
                  <div className="mt-2 space-y-1">
                    <Link href="/researcher" className="block py-2" onClick={() => setIsMobileMenuOpen(false)}>
                      <span className="text-lg font-medium text-gray-700">How It Works</span>
                      <span className="block text-sm text-gray-400 mt-0.5">See how Researcher can help you uplift conversion</span>
                    </Link>
                    <Link href="/case-study/frank-body" className="block py-2" onClick={() => setIsMobileMenuOpen(false)}>
                      <span className="text-lg font-medium text-gray-700">See Example</span>
                      <span className="block text-sm text-gray-400 mt-0.5">Real results from Frank Body's online store</span>
                    </Link>
                    <a href="https://app.getgrunt.co/sign-up" className="block py-2" onClick={() => setIsMobileMenuOpen(false)}>
                      <span className="text-lg font-medium text-gray-700">Try Researcher</span>
                      <span className="block text-sm text-gray-400 mt-0.5">Get started for free</span>
                    </a>
                  </div>
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider mt-4 flex items-center gap-2">
                    For Physical Stores
                    <span className="text-[9px] font-semibold bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full leading-none">Coming Soon</span>
                  </span>
                  <div className="mt-2 space-y-1">
                    <Link href="/researcher/enterprise" className="block py-2" onClick={() => setIsMobileMenuOpen(false)}>
                      <span className="text-lg font-medium text-gray-700">Enterprise Solution</span>
                      <span className="block text-sm text-gray-400 mt-0.5">Deploy Researcher in your storefront to increase sales</span>
                    </Link>
                    <a href="https://app.getgrunt.co/sign-up" className="block py-2" onClick={() => setIsMobileMenuOpen(false)}>
                      <span className="text-lg font-medium text-gray-700">Book a Demo</span>
                      <span className="block text-sm text-gray-400 mt-0.5">Talk to our team about your retail needs</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <Link 
              href="/case-studies" 
              className="flex items-center justify-between py-4 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <span className="text-2xl font-semibold text-gray-900">Customer Stories</span>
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
