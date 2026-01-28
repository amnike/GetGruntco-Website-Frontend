import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Send, Database } from "lucide-react";

type Message = {
  id: string;
  from: string;
  label?: string;
  content: string;
  isAction?: boolean;
};

const script: Message[] = [
  { id: "1", from: "Agent", content: "Hi Marcus! Quick question — what made you choose our product over others?" },
  { id: "2", from: "Customer", label: "Marcus · Shopify", content: "Honestly, the onboarding was way simpler. Other tools had too many steps." },
  { id: "3", from: "Action", content: "Logged: Differentiator — simple onboarding", isAction: true },
  { id: "4", from: "Agent", content: "Interesting! What about the other tools felt overwhelming?" },
  { id: "5", from: "Customer", label: "Marcus · Shopify", content: "Too many features upfront. I just wanted to get started without a 30-min setup." },
  { id: "6", from: "Action", content: "Logged: Competitor weakness — complex setup", isAction: true },
  { id: "7", from: "Agent", content: "Got it. What's one thing you wish our product did better?" },
  { id: "8", from: "Customer", label: "Marcus · Shopify", content: "Better reporting. I need to show ROI to my boss but the current reports are basic." },
  { id: "9", from: "Action", content: "Logged: Feature request — advanced reporting for ROI", isAction: true },
  { id: "10", from: "Agent", content: "Would you pay more for better reporting?" },
  { id: "11", from: "Customer", label: "Marcus · Shopify", content: "Definitely. It would save me hours of manual spreadsheet work every week." },
  { id: "12", from: "Action", content: "Logged: Willingness to pay — yes, saves hours/week", isAction: true },
  { id: "13", from: "Agent", content: "How would you describe us to a colleague who's never heard of us?" },
  { id: "14", from: "Customer", label: "Marcus · Shopify", content: "The easiest way to automate outreach without needing a dev team." },
  { id: "15", from: "Action", content: "Logged: Positioning — easy, no-code automation", isAction: true },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function MarketingConversationDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const cancelRef = useRef(false);
  const runningRef = useRef(false);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;
    cancelRef.current = false;

    const runConversation = async () => {
      if (runningRef.current) return;
      runningRef.current = true;

      while (!cancelRef.current) {
        setMessages([]);
        setTypingText("");

        for (const msg of script) {
          if (cancelRef.current) break;

          if (msg.isAction) {
            await sleep(400);
            setMessages(prev => [...prev, msg]);
            await sleep(1200);
          } else if (msg.from === "Agent") {
            for (let i = 0; i <= msg.content.length; i++) {
              if (cancelRef.current) break;
              setTypingText(msg.content.slice(0, i));
              await sleep(35);
            }
            
            if (cancelRef.current) break;
            await sleep(400);
            
            setTypingText("");
            setMessages(prev => [...prev, msg]);
            await sleep(800);
          } else {
            if (cancelRef.current) break;
            await sleep(1000);
            setMessages(prev => [...prev, msg]);
            await sleep(1200);
          }
        }

        if (!cancelRef.current) {
          await sleep(4000);
        }
      }

      runningRef.current = false;
    };

    runConversation();

    return () => {
      cancelRef.current = true;
    };
  }, []);

  const displayMessages = messages.slice(-5);

  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 select-none h-[340px] flex flex-col w-full">
      <div className="flex items-center gap-1.5 mb-3 flex-shrink-0">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-400"></div>
        <span className="ml-2 text-[10px] text-gray-400">Marketing Research</span>
        <span className="text-emerald-500 text-[10px] ml-1">● Live</span>
      </div>
      
      <div className="flex-1 flex flex-col justify-end overflow-hidden h-[220px] max-h-[220px]">
        <div className="space-y-2.5">
          {displayMessages.map((msg) => {
            if (msg.isAction) {
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  layout={false}
                  className="flex justify-center"
                >
                  <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 text-amber-700 text-[10px] px-2.5 py-1 rounded-full">
                    <Database className="w-3 h-3" />
                    <span>{msg.content}</span>
                  </div>
                </motion.div>
              );
            }

            const isAgent = msg.from === "Agent";
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                layout={false}
                className={`flex ${isAgent ? "justify-start" : "justify-end"}`}
              >
                <div className={`max-w-[88%] px-2.5 py-1.5 rounded-lg ${isAgent ? "bg-white border border-gray-200" : "bg-gray-900 text-white"}`}>
                  {isAgent && (
                    <span className="text-[9px] px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-full mb-1 inline-block font-medium">
                      Grunt AI
                    </span>
                  )}
                  {!isAgent && msg.label && (
                    <span className="text-[9px] text-gray-400 mb-0.5 block">
                      {msg.label}
                    </span>
                  )}
                  <p className={`text-[11px] leading-relaxed ${isAgent ? "text-gray-800" : "text-white"}`}>{msg.content}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Chat Input */}
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-2.5 py-1.5 mt-auto flex-shrink-0">
        <input 
          type="text"
          value={typingText}
          readOnly
          placeholder="Agent is conducting interview..."
          className="flex-1 text-[10px] bg-transparent outline-none text-gray-800 placeholder-gray-400"
        />
        <div className="w-5 h-5 bg-gray-900 rounded flex items-center justify-center">
          <Send className="w-2.5 h-2.5 text-white" />
        </div>
      </div>
    </div>
  );
}
