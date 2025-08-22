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
  const isResellersPage = location === '/resellers';

  const handleDemoClick = () => {
    if (location === '/general') {
      onScrollToDemo?.();
    } else {
      // Navigate to general page and scroll to demo
      window.location.href = '/general#demo-section';
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4" dir="ltr">
          <div className="flex items-center space-x-2 sm:space-x-3">
            <Link href="/general" className="flex items-center space-x-2 sm:space-x-3">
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
          </div>
        </div>
      </div>
    </header>
  );
}