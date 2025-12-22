import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  id: string;
  from: string;
  dept: string;
  content: string;
  response?: string;
};

const initialMessages: Message[] = [
  { id: "1", from: "Customer", dept: "", content: "What's the status of my refund?" },
  { id: "2", from: "AI", dept: "Finance", content: "Your refund of $249 was processed on Dec 18 and should arrive in 2-3 business days." },
  { id: "3", from: "Customer", dept: "", content: "And when will my replacement arrive?" },
  { id: "4", from: "AI", dept: "Shipping", content: "Your replacement shipped today. Tracking: #TRK8847. Expected delivery: Dec 24." },
];

const deptColors: Record<string, { bg: string; text: string }> = {
  "Finance": { bg: "bg-emerald-50", text: "text-emerald-600" },
  "Shipping": { bg: "bg-blue-50", text: "text-blue-600" },
  "Support": { bg: "bg-purple-50", text: "text-purple-600" },
};

interface UnifiedServicePreviewProps {
  isHovered?: boolean;
}

export function UnifiedServicePreview({ isHovered = false }: UnifiedServicePreviewProps) {
  const [visibleCount, setVisibleCount] = useState(1);
  const indexRef = useRef(1);

  useEffect(() => {
    if (!isHovered) {
      setVisibleCount(1);
      indexRef.current = 1;
      return;
    }

    const interval = setInterval(() => {
      if (indexRef.current < initialMessages.length) {
        indexRef.current += 1;
        setVisibleCount(indexRef.current);
      } else {
        indexRef.current = 1;
        setVisibleCount(1);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [isHovered]);

  const visibleMessages = initialMessages.slice(0, visibleCount);

  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Unified Support Chat</span>
      </div>
      <div className="space-y-3 min-h-[180px]">
        <AnimatePresence mode="popLayout">
          {visibleMessages.map((msg) => {
            const isCustomer = msg.from === "Customer";
            const deptStyle = msg.dept ? deptColors[msg.dept] : null;
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className={`flex ${isCustomer ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[85%] p-3 rounded-lg ${isCustomer ? "bg-gray-900 text-white" : "bg-white border border-gray-100"}`}>
                  {!isCustomer && deptStyle && (
                    <span className={`text-[10px] px-2 py-0.5 ${deptStyle.bg} ${deptStyle.text} rounded-full mb-2 inline-block`}>
                      {msg.dept}
                    </span>
                  )}
                  <p className={`text-sm ${isCustomer ? "text-white" : "text-gray-900"}`}>{msg.content}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
