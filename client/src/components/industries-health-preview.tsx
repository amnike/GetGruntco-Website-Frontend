import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, AlertTriangle } from "lucide-react";

interface IndustriesHealthPreviewProps {
  isHovered?: boolean;
}

export function IndustriesHealthPreview({ isHovered = false }: IndustriesHealthPreviewProps) {
  const [leaking, setLeaking] = useState(127);
  const [recoverable, setRecoverable] = useState(89);
  const [locationA, setLocationA] = useState(74);
  const [locationB, setLocationB] = useState(52);
  const [locationC, setLocationC] = useState(28);

  useEffect(() => {
    if (!isHovered) {
      setLeaking(127);
      setRecoverable(89);
      setLocationA(74);
      setLocationB(52);
      setLocationC(28);
      return;
    }

    const interval = setInterval(() => {
      setLeaking(prev => {
        const change = Math.random() > 0.5 ? -Math.floor(Math.random() * 8) : Math.floor(Math.random() * 5);
        return Math.max(95, Math.min(150, prev + change));
      });
      setRecoverable(prev => {
        const change = Math.random() > 0.4 ? Math.floor(Math.random() * 6) : -Math.floor(Math.random() * 3);
        return Math.max(70, Math.min(110, prev + change));
      });
      setLocationA(prev => {
        const change = Math.random() > 0.5 ? Math.floor(Math.random() * 4) : -Math.floor(Math.random() * 2);
        return Math.max(60, Math.min(85, prev + change));
      });
      setLocationB(prev => {
        const change = Math.random() > 0.5 ? Math.floor(Math.random() * 5) : -Math.floor(Math.random() * 3);
        return Math.max(40, Math.min(70, prev + change));
      });
      setLocationC(prev => {
        const change = Math.random() > 0.6 ? Math.floor(Math.random() * 4) : -Math.floor(Math.random() * 2);
        return Math.max(20, Math.min(45, prev + change));
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [isHovered]);

  const getBarColor = (value: number) => {
    if (value >= 70) return "bg-green-500";
    if (value >= 50) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getTextColor = (value: number) => {
    if (value >= 70) return "text-green-600";
    if (value >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Revenue Intelligence</span>
      </div>
      
      <div className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-emerald-500" />
          <span className="text-xs font-medium text-gray-500">Live Revenue Tracking</span>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          <motion.div 
            className="bg-red-50 rounded-xl p-3 text-center border border-red-100"
            animate={isHovered ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div 
              className="text-xl font-bold text-red-600"
              key={leaking}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              ${leaking}K
            </motion.div>
            <div className="text-xs text-gray-500">Leaking/mo</div>
          </motion.div>
          <motion.div 
            className="bg-green-50 rounded-xl p-3 text-center border border-green-100"
            animate={isHovered ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            <motion.div 
              className="text-xl font-bold text-green-600"
              key={recoverable}
              initial={{ opacity: 0.5 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              ${recoverable}K
            </motion.div>
            <div className="text-xs text-gray-500">Recoverable</div>
          </motion.div>
        </div>
        
        <div className="space-y-2.5 bg-white rounded-xl p-3 border border-gray-100">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600 font-medium">Location A</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div 
                  className={`h-full ${getBarColor(locationA)} rounded-full`}
                  initial={{ width: "74%" }}
                  animate={{ width: `${locationA}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <motion.span 
                className={`w-8 text-right font-medium ${getTextColor(locationA)}`}
                key={locationA}
              >
                {locationA}%
              </motion.span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600 font-medium">Location B</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div 
                  className={`h-full ${getBarColor(locationB)} rounded-full`}
                  initial={{ width: "52%" }}
                  animate={{ width: `${locationB}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <motion.span 
                className={`w-8 text-right font-medium ${getTextColor(locationB)}`}
                key={locationB}
              >
                {locationB}%
              </motion.span>
            </div>
          </div>
          
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600 font-medium flex items-center gap-1">
              Location C 
              {locationC < 35 && (
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <AlertTriangle className="w-3 h-3 text-red-500" />
                </motion.span>
              )}
            </span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div 
                  className={`h-full ${getBarColor(locationC)} rounded-full`}
                  initial={{ width: "28%" }}
                  animate={{ width: `${locationC}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <motion.span 
                className={`w-8 text-right font-medium ${getTextColor(locationC)}`}
                key={locationC}
              >
                {locationC}%
              </motion.span>
            </div>
          </div>
        </div>
        
        {isHovered && (
          <motion.div 
            className="mt-3 flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div 
              className="w-2 h-2 rounded-full bg-green-500"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="text-xs text-gray-500">AI analyzing opportunities...</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
