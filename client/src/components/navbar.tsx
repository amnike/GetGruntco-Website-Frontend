import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";
import { MessageSquare } from "lucide-react";
import { Link, useLocation } from "wouter";

interface NavbarProps {
  onScrollToDemo?: () => void;
}

export function Navbar({ onScrollToDemo }: NavbarProps) {
  const { t, language, setLanguage } = useLanguage();
  const [location] = useLocation();

  const handleDemoClick = () => {
    if (location === '/') {
      onScrollToDemo?.();
    } else {
      // Navigate to home page and scroll to demo
      window.location.href = '/#demo-section';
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
              <span className="text-lg sm:text-xl font-bold text-gray-900">{t("brand")}</span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-gray-600 hover:text-gray-900 font-medium">
              Platform
            </Link>
            <Link href="/resellers" className="text-gray-600 hover:text-gray-900 font-medium">
              Partners
            </Link>
            <button
              onClick={handleDemoClick}
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              Demo
            </button>
          </div>
          
          <div className="flex items-center space-x-2 sm:space-x-4">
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
            <Button 
              onClick={handleDemoClick}
              size="sm"
              className="bg-primary text-white hover:bg-primary-dark text-xs sm:text-sm px-3 sm:px-4 py-2"
            >
              {t("cta-header")}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}