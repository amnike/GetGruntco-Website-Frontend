import { useState, useEffect, useRef } from "react";
import { Bot, User, Database } from "lucide-react";

interface Message {
  type: "agent" | "customer" | "action";
  name?: string;
  text: string;
  time: string;
}

const conversationFlow: Message[] = [
  {
    type: "agent",
    text: "Hi Clara! Thanks for taking the time. What made you decide to try our product initially?",
    time: "10:32 AM"
  },
  {
    type: "customer",
    name: "Clara · OpenAI",
    text: "We were looking for a faster way to qualify leads. The manual process was taking too long.",
    time: "10:33 AM"
  },
  {
    type: "action",
    text: "Logged: Pain point — lead qualification speed",
    time: "10:33 AM"
  },
  {
    type: "agent",
    text: "Interesting — when you say 'too long', what does that look like for your team?",
    time: "10:33 AM"
  },
  {
    type: "customer",
    name: "Clara · OpenAI",
    text: "Our SDRs were spending 3-4 hours daily just on initial outreach. We needed that time back.",
    time: "10:34 AM"
  },
  {
    type: "action",
    text: "Logged: Quantified impact — 3-4 hrs/day",
    time: "10:34 AM"
  },
  {
    type: "agent",
    text: "That's significant. What would your team do with those extra hours?",
    time: "10:34 AM"
  },
  {
    type: "customer",
    name: "Clara · OpenAI",
    text: "More demos, better follow-ups. The high-value stuff that actually closes deals.",
    time: "10:35 AM"
  },
  {
    type: "action",
    text: "Logged: Desired outcome — high-value activities",
    time: "10:35 AM"
  },
  {
    type: "agent",
    text: "Got it. And what's been the biggest blocker preventing that so far?",
    time: "10:35 AM"
  },
  {
    type: "customer",
    name: "Clara · OpenAI",
    text: "Honestly, we didn't have the right tools. Everything was manual — spreadsheets, copy-pasting, no automation.",
    time: "10:36 AM"
  },
  {
    type: "action",
    text: "Logged: Current tools — manual, no automation",
    time: "10:36 AM"
  },
  {
    type: "agent",
    text: "Makes sense. If you could wave a magic wand, what would the ideal solution look like?",
    time: "10:36 AM"
  },
  {
    type: "customer",
    name: "Clara · OpenAI",
    text: "Something that handles the first touch automatically, qualifies leads, and only sends us the good ones.",
    time: "10:37 AM"
  },
  {
    type: "action",
    text: "Logged: Ideal solution — automated qualification",
    time: "10:37 AM"
  },
  {
    type: "agent",
    text: "Perfect. One last question — what would success look like 6 months from now?",
    time: "10:37 AM"
  },
  {
    type: "customer",
    name: "Clara · OpenAI",
    text: "Double the qualified pipeline without adding headcount. That's the goal.",
    time: "10:38 AM"
  },
  {
    type: "action",
    text: "Logged: Success metric — 2x pipeline, same team",
    time: "10:38 AM"
  }
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function AgentConversationDemo() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);
  const runningRef = useRef(false);

  useEffect(() => {
    if (runningRef.current) return;
    runningRef.current = true;

    const runConversation = async () => {
      while (true) {
        setMessages([]);
        await sleep(1000);

        for (const msg of conversationFlow) {
          if (msg.type === "action") {
            await sleep(400);
            setMessages(prev => [...prev, msg]);
            await sleep(1800);
          } else {
            setIsTyping(true);
            await sleep(msg.type === "agent" ? 1600 : 1100);
            setIsTyping(false);
            setMessages(prev => [...prev, msg]);
            await sleep(1400);
          }
        }

        await sleep(5000);
      }
    };

    runConversation();
  }, []);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden h-full flex flex-col" style={{ minHeight: "420px", maxHeight: "420px" }}>
      {/* Header */}
      <div className="bg-gray-900 px-4 py-3 flex items-center gap-3 flex-shrink-0">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <div className="flex-1 text-center">
          <span className="text-white text-sm font-medium">Research Agent</span>
          <span className="text-emerald-400 text-xs ml-2">● Live</span>
        </div>
      </div>

      {/* Chat area - fixed height with scroll */}
      <div ref={chatRef} className="flex-1 p-4 space-y-3 bg-gray-50 overflow-y-auto">
        {messages.map((msg, idx) => {
          if (msg.type === "action") {
            return (
              <div key={idx} className="flex justify-center">
                <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 text-xs px-3 py-1.5 rounded-full">
                  <Database className="w-3 h-3" />
                  <span>{msg.text}</span>
                </div>
              </div>
            );
          }

          return (
            <div key={idx} className={`flex gap-2.5 ${msg.type === "agent" ? "" : "justify-end"}`}>
              {msg.type === "agent" && (
                <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-3.5 h-3.5 text-white" />
                </div>
              )}
              <div className={`max-w-[75%] ${msg.type === "agent" ? "bg-white border border-gray-200" : "bg-blue-500 text-white"} rounded-2xl px-3.5 py-2 shadow-sm`}>
                {msg.type === "customer" && msg.name && (
                  <p className="text-[10px] text-blue-200 mb-0.5 font-medium">{msg.name}</p>
                )}
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p className={`text-[10px] mt-1 ${msg.type === "agent" ? "text-gray-400" : "text-blue-200"}`}>{msg.time}</p>
              </div>
              {msg.type === "customer" && (
                <div className="w-7 h-7 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                  <User className="w-3.5 h-3.5 text-white" />
                </div>
              )}
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex gap-2.5">
            <div className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
              <Bot className="w-3.5 h-3.5 text-white" />
            </div>
            <div className="bg-white border border-gray-200 rounded-2xl px-4 py-2.5 shadow-sm">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 px-4 py-2.5 bg-white flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span>Conducting interview with Clara...</span>
          </div>
          <span className="text-[10px] text-gray-400">Campaign: Product Research Q1</span>
        </div>
      </div>
    </div>
  );
}
