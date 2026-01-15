import { useState, useEffect } from "react";
import { Link } from "wouter";
import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { Menu, X, MessageSquare } from "lucide-react";
import { FreeTrialModal } from "@/components/real-estate/free-trial-modal";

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
    <header className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4" dir="ltr">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center">
              <MessageSquare className="text-white w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-lg sm:text-xl font-bold text-gray-900">Grunt AI</span>
              <span className="text-xs sm:text-sm text-gray-500 font-medium">by Move Technologies</span>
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
            <Link
              href="/resellers"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Partners
            </Link>
            <FreeTrialModal>
              <Button className="bg-green-600 text-white hover:bg-green-700">
                Start Free Trial
              </Button>
            </FreeTrialModal>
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
              <Link
                href="/resellers"
                className="block px-3 py-2 text-gray-700 hover:text-primary transition-colors"
              >
                Partners
              </Link>
              <div className="px-3 py-2">
                <FreeTrialModal>
                  <Button className="w-full bg-green-600 text-white hover:bg-green-700">
                    Start Free Trial
                  </Button>
                </FreeTrialModal>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}