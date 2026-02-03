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
  { id: "1", from: "Agent", content: "Hey! We're researching how people learn languages. Mind if I ask a few questions?" },
  { id: "2", from: "Customer", label: "Mike", content: "Sure, I've tried a bunch of apps. Happy to share." },
  { id: "3", from: "Agent", content: "Awesome." },
  { id: "4", from: "Agent", content: "So what made you want to learn Spanish?" },
  { id: "5", from: "Customer", label: "Mike", content: "I've always said I'd learn. Figured it'd be useful someday." },
  { id: "6", from: "Agent", content: "Got it. When you were using Duolingo, what kept you coming back every day?" },
  { id: "7", from: "Customer", label: "Mike", content: "Honestly? The streak." },
  { id: "8", from: "Customer", label: "Mike", content: "I had a 140-day streak. Felt good to keep it alive." },
  { id: "9", from: "Agent", content: "And what happened when you stopped?" },
  { id: "10", from: "Customer", label: "Mike", content: "Missed one day on vacation. Streak broke. Never opened it again." },
  { id: "11", from: "Action", content: "→ Build: Streak recovery feature — let users restore streaks", isAction: true },
  { id: "12", from: "Agent", content: "Interesting. After 140 days... do you feel like you actually learned Spanish?" },
  { id: "13", from: "Customer", label: "Mike", content: "Barely. I can't hold a real conversation." },
  { id: "14", from: "Agent", content: "So why did the streak matter so much?" },
  { id: "15", from: "Customer", label: "Mike", content: "It made me feel like I was improving myself. Like I had my life together, you know?" },
  { id: "16", from: "Action", content: "→ Build: Progress that feels like self-improvement, not just lessons", isAction: true },
  { id: "17", from: "Agent", content: "Last question. What would make you actually stick with it?" },
  { id: "18", from: "Customer", label: "Mike", content: "Honestly? If I could actually talk to someone. That's the whole point, right?" },
  { id: "19", from: "Action", content: "→ Build: Real conversations with native speakers, not just quizzes", isAction: true },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function ResearchConversationDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const [isCustomerTyping, setIsCustomerTyping] = useState(false);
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
        setIsCustomerTyping(false);

        for (const msg of script) {
          if (cancelRef.current) break;

          if (msg.isAction) {
            await sleep(800);
            setMessages(prev => [...prev, msg]);
            await sleep(2000);
          } else if (msg.from === "Agent") {
            for (let i = 0; i <= msg.content.length; i++) {
              if (cancelRef.current) break;
              setTypingText(msg.content.slice(0, i));
              await sleep(50);
            }
            
            if (cancelRef.current) break;
            await sleep(600);
            
            setTypingText("");
            setMessages(prev => [...prev, msg]);
            await sleep(1500);
          } else {
            if (cancelRef.current) break;
            setIsCustomerTyping(true);
            await sleep(2000);
            setIsCustomerTyping(false);
            setMessages(prev => [...prev, msg]);
            await sleep(2000);
          }
        }

        if (!cancelRef.current) {
          await sleep(5000);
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
    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 select-none h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Research Agent</span>
        <span className="text-emerald-500 text-xs ml-1">● Live</span>
      </div>
      
      <div className="flex-1 flex flex-col justify-end overflow-hidden mb-4 h-[280px] max-h-[280px]">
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
                transition={{ duration: 0.3, ease: "easeOut" }}
                layout={false}
                className={`flex ${isAgent ? "justify-start" : "justify-end"}`}
              >
                <div className={`max-w-[88%] px-3 py-2 rounded-xl ${isAgent ? "bg-white border border-gray-200" : "bg-gray-900 text-white"}`}>
                  {isAgent && (
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full mb-1.5 inline-block font-medium">
                      Grunt AI
                    </span>
                  )}
                  {!isAgent && msg.label && (
                    <span className="text-[10px] text-gray-400 mb-1 block">
                      {msg.label}
                    </span>
                  )}
                  <p className={`text-xs leading-relaxed ${isAgent ? "text-gray-800" : "text-white"}`}>{msg.content}</p>
                </div>
              </motion.div>
            );
          })}
          
          {isCustomerTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-end"
            >
              <div className="bg-gray-900 px-4 py-2.5 rounded-xl">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Chat Input */}
      <div className="flex items-start gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2">
        <p className="flex-1 text-xs bg-transparent text-gray-800 min-w-0 break-words whitespace-pre-wrap">
          {typingText || <span className="text-gray-400">Agent is conducting interview...</span>}
        </p>
        <div className="w-6 h-6 bg-gray-900 rounded-lg flex items-center justify-center flex-shrink-0">
          <Send className="w-3 h-3 text-white" />
        </div>
      </div>
    </div>
  );
}
