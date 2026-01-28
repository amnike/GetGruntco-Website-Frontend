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
  { id: "1", from: "Agent", content: "Hi Clara! What made you decide to try our product initially?" },
  { id: "2", from: "Customer", label: "Clara · OpenAI", content: "We were looking for a faster way to qualify leads. The manual process was taking too long." },
  { id: "3", from: "Action", content: "Logged: Pain point — lead qualification speed", isAction: true },
  { id: "4", from: "Agent", content: "Interesting — when you say 'too long', what does that look like?" },
  { id: "5", from: "Customer", label: "Clara · OpenAI", content: "Our SDRs were spending 3-4 hours daily just on initial outreach." },
  { id: "6", from: "Action", content: "Logged: Quantified impact — 3-4 hrs/day", isAction: true },
  { id: "7", from: "Agent", content: "What would your team do with those extra hours?" },
  { id: "8", from: "Customer", label: "Clara · OpenAI", content: "More demos, better follow-ups. The stuff that actually closes deals." },
  { id: "9", from: "Action", content: "Logged: Desired outcome — high-value activities", isAction: true },
  { id: "10", from: "Agent", content: "What's been the biggest blocker preventing that?" },
  { id: "11", from: "Customer", label: "Clara · OpenAI", content: "No automation. Everything was manual — spreadsheets, copy-pasting." },
  { id: "12", from: "Action", content: "Logged: Current state — manual, no automation", isAction: true },
  { id: "13", from: "Agent", content: "If you could wave a magic wand, what's the ideal solution?" },
  { id: "14", from: "Customer", label: "Clara · OpenAI", content: "Something that qualifies leads automatically and only sends us the good ones." },
  { id: "15", from: "Action", content: "Logged: Ideal solution — automated qualification", isAction: true },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function AgentConversationDemo() {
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
    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 select-none h-[380px] flex flex-col">
      <div className="flex items-center gap-2 mb-4 flex-shrink-0">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <span className="ml-2 text-xs text-gray-400">Research Agent</span>
        <span className="text-emerald-500 text-xs ml-1">● Live</span>
      </div>
      
      <div className="flex-1 flex flex-col justify-end overflow-hidden h-[280px] max-h-[280px]">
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
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 mt-auto flex-shrink-0">
        <input 
          type="text"
          value={typingText}
          readOnly
          placeholder="Agent is conducting interview..."
          className="flex-1 text-xs bg-transparent outline-none text-gray-800 placeholder-gray-400"
        />
        <div className="w-6 h-6 bg-gray-900 rounded-lg flex items-center justify-center">
          <Send className="w-3 h-3 text-white" />
        </div>
      </div>
    </div>
  );
}
