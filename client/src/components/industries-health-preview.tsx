import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, DollarSign, Send } from "lucide-react";

interface IndustriesHealthPreviewProps {
  isHovered?: boolean;
}

export function IndustriesHealthPreview({ isHovered = false }: IndustriesHealthPreviewProps) {
  const [showResponse, setShowResponse] = useState(false);
  const [typingDots, setTypingDots] = useState(0);

  useEffect(() => {
    if (!isHovered) {
      setShowResponse(false);
      setTypingDots(0);
      return;
    }

    const typingInterval = setInterval(() => {
      setTypingDots(prev => (prev + 1) % 4);
    }, 400);

    const responseTimer = setTimeout(() => {
      setShowResponse(true);
    }, 1500);

    return () => {
      clearInterval(typingInterval);
      clearTimeout(responseTimer);
    };
  }, [isHovered]);

  return (
    <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Revenue Insights</span>
      </div>
      
      <div className="p-3">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl p-3 mb-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-green-100 text-[10px] uppercase tracking-wide">Revenue Recovered</span>
            <TrendingUp className="w-3 h-3 text-green-200" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-white">$47,250</span>
            <span className="text-green-200 text-[10px]">+23%</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-start gap-2">
            <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-[8px] font-medium text-gray-600">You</span>
            </div>
            <div className="bg-gray-100 rounded-xl rounded-tl-sm px-2 py-1.5">
              <p className="text-[10px] text-gray-700">Show unfinished treatments</p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!showResponse && isHovered ? (
              <motion.div 
                key="typing"
                className="flex items-start gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <div className="bg-emerald-50 rounded-xl rounded-tl-sm px-2 py-1.5 border border-emerald-100">
                  <p className="text-[10px] text-gray-500">
                    Typing{'.'.repeat(typingDots)}
                  </p>
                </div>
              </motion.div>
            ) : showResponse ? (
              <motion.div 
                key="response"
                className="bg-emerald-50 rounded-xl p-2 border border-emerald-100"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-start gap-2">
                  <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-gray-700 mb-2">
                      Found <span className="font-semibold text-emerald-700">312 patients</span>:
                    </p>
                    <div className="space-y-1">
                      <motion.div 
                        className="flex items-center justify-between p-1.5 bg-white rounded-lg"
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <span className="text-[9px] text-gray-600">Orthodontics</span>
                        <span className="text-[10px] font-bold text-green-600">$89K</span>
                      </motion.div>
                      <motion.div 
                        className="flex items-center justify-between p-1.5 bg-white rounded-lg"
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <span className="text-[9px] text-gray-600">Implants</span>
                        <span className="text-[10px] font-bold text-green-600">$67K</span>
                      </motion.div>
                      <motion.div 
                        className="flex items-center justify-between p-1.5 bg-white rounded-lg"
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <span className="text-[9px] text-gray-600">Crowns</span>
                        <span className="text-[10px] font-bold text-green-600">$35K</span>
                      </motion.div>
                    </div>
                    <motion.div 
                      className="mt-2 pt-2 border-t border-emerald-200 flex items-center justify-between"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <span className="text-[9px] text-gray-600">Total recoverable</span>
                      <span className="text-xs font-bold text-emerald-700">$191K</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="flex items-center gap-2 p-2 bg-white rounded-xl border border-gray-200">
            <div className="w-5 h-5 bg-emerald-100 rounded-md flex items-center justify-center">
              <DollarSign className="w-3 h-3 text-emerald-600" />
            </div>
            <span className="flex-1 text-[10px] text-gray-400">Ask about revenue...</span>
            <div className="w-5 h-5 bg-emerald-500 rounded-md flex items-center justify-center">
              <Send className="w-2.5 h-2.5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
