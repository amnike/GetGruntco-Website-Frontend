import { useState, useEffect } from "react";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Menu, X, MessageSquare } from "lucide-react";

interface NavbarProps {
  onScrollToDemo: () => void;
}

export function RealEstateNavbar({ onScrollToDemo }: NavbarProps) {
  const { t, language, setLanguage } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing');
    pricingSection?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <MessageSquare className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-gray-900">
                SalesAgent AI
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={onScrollToDemo}
              className="text-gray-700 hover:text-primary transition-colors"
            >
              {t("cta-primary")}
            </button>
            <button
              onClick={scrollToPricing}
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Pricing
            </button>
            <a
              href="/resellers"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Partners
            </a>
            <Button
              onClick={scrollToPricing}
              className="bg-green-600 text-white hover:bg-green-700"
            >
              Start Free Trial
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white shadow-lg rounded-lg mt-2">
              <button
                onClick={() => {
                  onScrollToDemo();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-primary transition-colors"
              >
                {t("cta-primary")}
              </button>
              <button
                onClick={scrollToPricing}
                className="block w-full text-left px-3 py-2 text-gray-700 hover:text-primary transition-colors"
              >
                Pricing
              </button>
              <a
                href="/resellers"
                className="block px-3 py-2 text-gray-700 hover:text-primary transition-colors"
              >
                Partners
              </a>
              <div className="px-3 py-2">
                <Button
                  onClick={scrollToPricing}
                  className="w-full bg-green-600 text-white hover:bg-green-700"
                >
                  Start Free Trial
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}