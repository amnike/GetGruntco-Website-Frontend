import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, TrendingUp, CheckCircle, ArrowRight } from "lucide-react";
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
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md sm:max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-4 sm:p-6 text-white relative">
              <button
                onClick={handleClose}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white/80 hover:text-white transition-colors"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm font-medium uppercase tracking-wide">Wait! Before you go...</span>
              </div>
              
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 pr-8">
                You're leaving $12,000+ on the table
              </h2>
              <p className="text-blue-100 text-sm sm:text-base">
                Every month without AI qualification = missed commissions
              </p>
            </div>
            
            <div className="p-4 sm:p-6">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm sm:text-base">30-Day Free Trial</p>
                    <p className="text-xs sm:text-sm text-gray-600">No credit card required</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Stop chasing tire-kickers</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Only meet pre-qualified, serious buyers</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>Close more deals, faster</span>
                  </div>
                </div>
              </div>
              
              <div className="text-center mb-4">
                <p className="text-gray-500 text-xs sm:text-sm mb-1">Setup takes just</p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-900">30 seconds</p>
              </div>
              
              <Link href="/real-estate/signup" onClick={handleClose}>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 sm:py-6 text-base sm:text-lg font-semibold">
                  Start Winning More Commissions
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
                </Button>
              </Link>
              
              <div className="mt-4 sm:mt-6 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-400 text-center mb-2">Trusted by agents at</p>
                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-xs sm:text-sm text-gray-500 font-medium">
                  <span>Keller Williams</span>
                  <span className="text-gray-300">•</span>
                  <span>RE/MAX</span>
                  <span className="text-gray-300">•</span>
                  <span>Coldwell Banker</span>
                  <span className="hidden sm:inline text-gray-300">•</span>
                  <span className="hidden sm:inline">Century 21</span>
                </div>
              </div>
              
              <button
                onClick={handleClose}
                className="w-full mt-3 sm:mt-4 text-xs sm:text-sm text-gray-400 hover:text-gray-600 transition-colors"
              >
                No thanks, I'll keep losing leads
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
