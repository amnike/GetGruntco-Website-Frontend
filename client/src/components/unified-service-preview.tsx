import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send } from "lucide-react";

type Message = {
  id: string;
  from: string;
  dept?: string;
  content: string;
};

const conversation: Message[] = [
  { id: "1", from: "Employee", content: "Where can I find the Q3 sales report?" },
  { id: "2", from: "AI", dept: "Finance", content: "Q3 Sales Report is in Drive > Reports > 2024 > Q3. Revenue: $2.4M, up 12% from Q2." },
  { id: "3", from: "Employee", content: "How many vacation days do I have left?" },
  { id: "4", from: "AI", dept: "HR", content: "You have 8 days remaining. 3 must be used by Dec 31 or they expire." },
  { id: "5", from: "Employee", content: "Is meeting room B available tomorrow at 2pm?" },
  { id: "6", from: "AI", dept: "Facilities", content: "Room B is booked. Room C is available 2-4pm. Want me to reserve it?" },
];

const deptColors: Record<string, { bg: string; text: string }> = {
  "Finance": { bg: "bg-emerald-50", text: "text-emerald-700" },
  "HR": { bg: "bg-blue-50", text: "text-blue-700" },
  "Facilities": { bg: "bg-purple-50", text: "text-purple-700" },
};

interface UnifiedServicePreviewProps {
  isHovered?: boolean;
}

export function UnifiedServicePreview({ isHovered = false }: UnifiedServicePreviewProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [typingText, setTypingText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const indexRef = useRef(0);
  const charIndexRef = useRef(0);

  useEffect(() => {
    if (!isHovered) {
      setVisibleCount(0);
      setTypingText("");
      setIsTyping(false);
      indexRef.current = 0;
      charIndexRef.current = 0;
      return;
    }

    const runAnimation = () => {
      const currentMsg = conversation[indexRef.current];
      
      if (!currentMsg) {
        indexRef.current = 0;
        charIndexRef.current = 0;
        setVisibleCount(0);
        setTypingText("");
        return;
      }

      if (currentMsg.from === "Employee") {
        setIsTyping(true);
        const text = currentMsg.content;
        
        if (charIndexRef.current <= text.length) {
          setTypingText(text.slice(0, charIndexRef.current));
          charIndexRef.current += 1;
        } else {
          setIsTyping(false);
          setTypingText("");
          charIndexRef.current = 0;
          setVisibleCount(prev => prev + 1);
          indexRef.current += 1;
        }
      } else {
        setTimeout(() => {
          setVisibleCount(prev => prev + 1);
          indexRef.current += 1;
        }, 400);
      }
    };

    const interval = setInterval(runAnimation, 60);
    return () => clearInterval(interval);
  }, [isHovered]);

  const visibleMessages = conversation.slice(0, visibleCount);

  return (
    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Internal Assistant</span>
      </div>
      
      <div className="space-y-2.5 min-h-[180px] mb-4">
        <AnimatePresence mode="popLayout">
          {visibleMessages.map((msg) => {
            const isEmployee = msg.from === "Employee";
            const deptStyle = msg.dept ? deptColors[msg.dept] : null;
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex ${isEmployee ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[85%] px-3 py-2 rounded-xl ${isEmployee ? "bg-gray-900 text-white" : "bg-white border border-gray-200"}`}>
                  {!isEmployee && deptStyle && (
                    <span className={`text-[10px] px-2 py-0.5 ${deptStyle.bg} ${deptStyle.text} rounded-full mb-1.5 inline-block font-medium`}>
                      {msg.dept}
                    </span>
                  )}
                  <p className={`text-xs leading-relaxed ${isEmployee ? "text-white" : "text-gray-800"}`}>{msg.content}</p>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Chat Input */}
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2">
        <input 
          type="text"
          value={isTyping ? typingText : ""}
          readOnly
          placeholder="Ask anything..."
          className="flex-1 text-xs bg-transparent outline-none text-gray-800 placeholder-gray-400"
        />
        <div className="w-6 h-6 bg-gray-900 rounded-lg flex items-center justify-center">
          <Send className="w-3 h-3 text-white" />
        </div>
      </div>
    </div>
  );
}
