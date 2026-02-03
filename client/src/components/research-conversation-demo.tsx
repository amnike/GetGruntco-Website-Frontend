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
  { id: "1", from: "Agent", content: "Hey! Hope you don't mind me reaching out. We're researching how people learn languages. Got a few minutes?" },
  { id: "2", from: "Customer", label: "Mike", content: "Sure, I've tried a bunch of apps actually. Happy to share." },
  { id: "3", from: "Agent", content: "Perfect. So what made you want to learn Spanish in the first place?" },
  { id: "4", from: "Customer", label: "Mike", content: "I've always said I'd learn. Figured it would be useful for travel, maybe work." },
  { id: "5", from: "Action", content: "Logged: Vague motivation — \"always said I would\"", isAction: true },
  { id: "6", from: "Agent", content: "Makes sense. When you were using Duolingo, what kept you coming back?" },
  { id: "7", from: "Customer", label: "Mike", content: "Honestly? The streak. I had a 140-day streak going. Felt good to keep it alive." },
  { id: "8", from: "Action", content: "Logged: Engagement driver was streak, not learning progress", isAction: true },
  { id: "9", from: "Agent", content: "And when you stopped... what happened?" },
  { id: "10", from: "Customer", label: "Mike", content: "Missed one day on vacation. Streak broke. Never opened it again." },
  { id: "11", from: "Agent", content: "Interesting. Do you feel like you actually learned Spanish?" },
  { id: "12", from: "Customer", label: "Mike", content: "Barely. Can't hold a conversation. But keeping that streak made me feel like I was improving myself, you know? Like I had my life together." },
  { id: "13", from: "Action", content: "Logged: Didn't want to learn Spanish — wanted to feel like someone who's improving", isAction: true },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function ResearchConversationDemo() {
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
