import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";

type Message = {
  id: string;
  from: string;
  dept?: string;
  content: string;
};

const script: Message[] = [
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

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

interface UnifiedServicePreviewProps {
  isHovered?: boolean;
}

export function UnifiedServicePreview({ isHovered = false }: UnifiedServicePreviewProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const cancelRef = useRef(false);
  const runningRef = useRef(false);

  useEffect(() => {
    if (!isHovered) {
      cancelRef.current = true;
      runningRef.current = false;
      setMessages([]);
      setTypingText("");
      return;
    }

    cancelRef.current = false;

    const runConversation = async () => {
      if (runningRef.current) return;
      runningRef.current = true;

      while (!cancelRef.current) {
        setMessages([]);
        setTypingText("");

        for (const msg of script) {
          if (cancelRef.current) break;

          if (msg.from === "Employee") {
            for (let i = 0; i <= msg.content.length; i++) {
              if (cancelRef.current) break;
              setTypingText(msg.content.slice(0, i));
              await sleep(50);
            }
            
            if (cancelRef.current) break;
            await sleep(300);
            
            setTypingText("");
            setMessages(prev => [...prev, msg]);
            await sleep(600);
          } else {
            if (cancelRef.current) break;
            await sleep(800);
            setMessages(prev => [...prev, msg]);
            await sleep(1200);
          }
        }

        if (!cancelRef.current) {
          await sleep(3000);
        }
      }

      runningRef.current = false;
    };

    runConversation();

    return () => {
      cancelRef.current = true;
    };
  }, [isHovered]);

  const displayMessages = messages.slice(-4);

  return (
    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Internal Assistant</span>
      </div>
      
      <div className="h-[200px] flex flex-col justify-end overflow-hidden mb-4">
        <div className="space-y-2.5">
          {displayMessages.map((msg) => {
            const isEmployee = msg.from === "Employee";
            const deptStyle = msg.dept ? deptColors[msg.dept] : null;
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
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
        </div>
      </div>

      {/* Chat Input */}
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2">
        <input 
          type="text"
          value={typingText}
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
