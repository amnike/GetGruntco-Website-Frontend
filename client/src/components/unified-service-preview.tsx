import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  id: string;
  from: string;
  dept?: string;
  content: string;
};

const conversation: Message[] = [
  { id: "1", from: "Customer", content: "I need to know if my visa application was approved" },
  { id: "2", from: "AI", dept: "Immigration", content: "Your visa was approved on Dec 15. Reference: VIS-2024-8847. Valid for 90 days." },
  { id: "3", from: "Customer", content: "What about my payment? Did it go through?" },
  { id: "4", from: "AI", dept: "Finance", content: "Payment of $450 confirmed on Dec 14. Receipt #REC-9921 sent to your email." },
  { id: "5", from: "Customer", content: "When is my appointment scheduled?" },
  { id: "6", from: "AI", dept: "Scheduling", content: "Your appointment is Dec 28 at 10:00 AM, Room 204. Dr. Hassan will see you." },
];

const deptColors: Record<string, { bg: string; text: string }> = {
  "Immigration": { bg: "bg-amber-50", text: "text-amber-700" },
  "Finance": { bg: "bg-emerald-50", text: "text-emerald-700" },
  "Scheduling": { bg: "bg-blue-50", text: "text-blue-700" },
};

interface UnifiedServicePreviewProps {
  isHovered?: boolean;
}

export function UnifiedServicePreview({ isHovered = false }: UnifiedServicePreviewProps) {
  const [visibleCount, setVisibleCount] = useState(2);
  const indexRef = useRef(2);

  useEffect(() => {
    if (!isHovered) {
      setVisibleCount(2);
      indexRef.current = 2;
      return;
    }

    const interval = setInterval(() => {
      if (indexRef.current < conversation.length) {
        indexRef.current += 1;
        setVisibleCount(indexRef.current);
      } else {
        indexRef.current = 2;
        setVisibleCount(2);
      }
    }, 1400);

    return () => clearInterval(interval);
  }, [isHovered]);

  const visibleMessages = conversation.slice(0, visibleCount);

  return (
    <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Unified Assistant</span>
      </div>
      <div className="space-y-3 min-h-[200px]">
        <AnimatePresence mode="popLayout">
          {visibleMessages.map((msg) => {
            const isCustomer = msg.from === "Customer";
            const deptStyle = msg.dept ? deptColors[msg.dept] : null;
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${isCustomer ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[85%] p-3 rounded-xl ${isCustomer ? "bg-gray-900 text-white" : "bg-white border border-gray-200"}`}>
                  {!isCustomer && deptStyle && (
                    <span className={`text-[10px] px-2 py-0.5 ${deptStyle.bg} ${deptStyle.text} rounded-full mb-2 inline-block font-medium`}>
                      via {msg.dept}
                    </span>
                  )}
                  <p className={`text-sm leading-relaxed ${isCustomer ? "text-white" : "text-gray-800"}`}>{msg.content}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
