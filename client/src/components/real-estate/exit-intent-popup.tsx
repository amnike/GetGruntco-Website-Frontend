import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export function RealEstateExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const hasShownRef = useRef(false);
  const hasClickedCTA = useRef(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('re-exit-popup-shown');
    if (hasSeenPopup) {
      hasShownRef.current = true;
      return;
    }

    const showPopup = () => {
      if (!hasShownRef.current && !hasClickedCTA.current) {
        setIsVisible(true);
        hasShownRef.current = true;
        sessionStorage.setItem('re-exit-popup-shown', 'true');
      }
    };

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) {
        showPopup();
      }
    };

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const clientHeight = window.innerHeight;
      
      if (scrollTop + clientHeight >= scrollHeight - 200) {
        showPopup();
      }
    };

    const trackCTAClicks = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a[href="/real-estate/signup"]') || 
          target.closest('button[data-testid*="signup"]') ||
          target.closest('button[data-testid*="trial"]')) {
        hasClickedCTA.current = true;
        sessionStorage.setItem('re-exit-popup-shown', 'true');
      }
    };

    const timer = setTimeout(() => {
      document.addEventListener('mouseleave', handleMouseLeave);
      window.addEventListener('scroll', handleScroll);
    }, 3000);
    
    document.addEventListener('click', trackCTAClicks);
    
    return () => {
      clearTimeout(timer);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', trackCTAClicks);
    };
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            className="relative w-full max-w-sm bg-white rounded-xl shadow-2xl overflow-hidden"
          >
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
            
            <div className="p-6">
              <div className="text-center mb-5">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 mb-1">
                  Stop chasing tire-kickers
                </h2>
                <p className="text-sm text-gray-500">
                  Let AI qualify your leads so you only meet serious buyers
                </p>
              </div>
              
              <div className="space-y-2 mb-5">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>Pre-qualify leads automatically</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>Book showings on autopilot</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  <span>Close more deals, faster</span>
                </div>
              </div>
              
              <Link href="/real-estate/signup" onClick={handleClose}>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-sm font-medium">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              
              <p className="text-xs text-gray-400 text-center mt-4">
                Trusted by agents at Keller Williams, RE/MAX & more
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
