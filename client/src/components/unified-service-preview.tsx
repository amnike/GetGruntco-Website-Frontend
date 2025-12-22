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
  { id: "1", from: "Employee", content: "What was the margin on the Apex deal last quarter?" },
  { id: "2", from: "AI", dept: "Sales Ops", content: "Apex Corp Q3: $847K revenue, 23.4% margin after the discount Omar approved on Sept 12." },
  { id: "3", from: "Employee", content: "Did we ever resolve the warranty claim from BuildRight?" },
  { id: "4", from: "AI", dept: "Legal", content: "Settled Oct 3 for $12K. Sarah signed off. Docs in Legal > Claims > 2024 > BuildRight." },
  { id: "5", from: "Employee", content: "Who approved the server upgrade budget?" },
  { id: "6", from: "AI", dept: "IT + Finance", content: "Mike (IT) requested $34K on Aug 8. CFO approved Aug 15. PO #4471." },
];

const deptColors: Record<string, { bg: string; text: string }> = {
  "Sales Ops": { bg: "bg-emerald-50", text: "text-emerald-700" },
  "Legal": { bg: "bg-amber-50", text: "text-amber-700" },
  "IT + Finance": { bg: "bg-blue-50", text: "text-blue-700" },
};

interface UnifiedServicePreviewProps {
  isHovered?: boolean;
}

export function UnifiedServicePreview({ isHovered = false }: UnifiedServicePreviewProps) {
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messageIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const phaseRef = useRef<"typing" | "showing" | "pause">("typing");

  useEffect(() => {
    if (!isHovered) {
      setVisibleMessages([]);
      setTypingText("");
      setIsTyping(false);
      messageIndexRef.current = 0;
      charIndexRef.current = 0;
      phaseRef.current = "typing";
      return;
    }

    const interval = setInterval(() => {
      const msgIndex = messageIndexRef.current;
      
      if (msgIndex >= conversation.length) {
        messageIndexRef.current = 0;
        charIndexRef.current = 0;
        phaseRef.current = "typing";
        setVisibleMessages([]);
        setTypingText("");
        setIsTyping(false);
        return;
      }

      const currentMsg = conversation[msgIndex];

      if (currentMsg.from === "Employee") {
        if (phaseRef.current === "typing") {
          setIsTyping(true);
          const text = currentMsg.content;
          
          if (charIndexRef.current <= text.length) {
            setTypingText(text.slice(0, charIndexRef.current));
            charIndexRef.current += 1;
          } else {
            phaseRef.current = "pause";
          }
        } else if (phaseRef.current === "pause") {
          setIsTyping(false);
          setTypingText("");
          setVisibleMessages(prev => [...prev, currentMsg]);
          charIndexRef.current = 0;
          messageIndexRef.current += 1;
          phaseRef.current = "showing";
        }
      } else {
        if (phaseRef.current === "showing") {
          phaseRef.current = "pause";
        } else {
          setVisibleMessages(prev => [...prev, currentMsg]);
          messageIndexRef.current += 1;
          phaseRef.current = "typing";
        }
      }
    }, 120);

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Internal Assistant</span>
      </div>
      
      <div className="h-[200px] overflow-hidden relative mb-4">
        <div className="absolute bottom-0 left-0 right-0 space-y-2.5">
          <AnimatePresence mode="popLayout">
            {visibleMessages.slice(-4).map((msg) => {
              const isEmployee = msg.from === "Employee";
              const deptStyle = msg.dept ? deptColors[msg.dept] : null;
              
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${isEmployee ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[88%] px-3 py-2 rounded-xl ${isEmployee ? "bg-gray-900 text-white" : "bg-white border border-gray-200"}`}>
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
