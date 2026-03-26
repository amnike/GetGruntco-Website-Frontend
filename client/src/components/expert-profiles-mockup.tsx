import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, MessageSquare, BarChart3, Home, Settings, Search, Filter, CheckCircle2, Sparkles, Send, Paperclip } from "lucide-react";
import expert1 from "@/assets/expert-1.jpg";
import expert2 from "@/assets/expert-2.jpg";
import expert3 from "@/assets/expert-3.jpg";
import expert4 from "@/assets/expert-4.jpg";
import expert5 from "@/assets/expert-5.jpg";
import expert6 from "@/assets/expert-6.jpg";

type Expert = {
  id: number;
  src: string;
  name: string;
  role: string;
  company: string;
  industry: string;
};

const experts: Expert[] = [
  { id: 1, src: expert1, name: "Sarah Chen", role: "VP Product", company: "Stripe", industry: "Fintech" },
  { id: 2, src: expert2, name: "Marcus Johnson", role: "Director Eng", company: "Datadog", industry: "DevOps" },
  { id: 3, src: expert3, name: "Emily Wang", role: "Head of Growth", company: "Notion", industry: "SaaS" },
  { id: 4, src: expert4, name: "David Okonkwo", role: "CTO", company: "HealthTech", industry: "Healthcare" },
  { id: 5, src: expert5, name: "Linda Torres", role: "CMO", company: "Retail Co", industry: "Retail" },
  { id: 6, src: expert6, name: "Carlos Rivera", role: "Founder", company: "AI Startup", industry: "AI/ML" },
];

type Message = {
  id: string;
  from: "ai" | "expert";
  text: string;
  time: string;
};

export function ExpertProfilesMockup() {
  const [selectedExperts, setSelectedExperts] = useState<number[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [phase, setPhase] = useState<"selecting" | "chatting" | "insights">("selecting");
  const [typingText, setTypingText] = useState("");
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

    const typeText = async (text: string) => {
      for (let i = 0; i <= text.length; i++) {
        setTypingText(text.slice(0, i));
        await sleep(25);
      }
      await sleep(300);
      setTypingText("");
    };

    const runDemo = async () => {
      await sleep(1000);

      // Select experts
      for (let i = 0; i < 4; i++) {
        await sleep(400);
        setSelectedExperts(prev => [...prev, i]);
      }

      await sleep(800);
      setPhase("chatting");
      await sleep(500);

      // Type question
      await typeText("What's your biggest pain with current solutions?");
      
      // AI message
      setMessages([{ id: "1", from: "ai", text: "What's your biggest pain with current solutions?", time: "10:32 AM" }]);
      await sleep(1800);

      // Expert responds
      setMessages(prev => [...prev, { id: "2", from: "expert", text: "Integration takes months. Last provider took 6 months to go live.", time: "10:33 AM" }]);
      await sleep(2000);

      // AI follow-up
      setIsTyping(true);
      await sleep(1000);
      setIsTyping(false);
      setMessages(prev => [...prev, { id: "3", from: "ai", text: "What timeline would work for you?", time: "10:33 AM" }]);
      await sleep(1500);

      // Expert responds
      setMessages(prev => [...prev, { id: "4", from: "expert", text: "2-4 weeks max. We'd pay premium for faster setup.", time: "10:34 AM" }]);
      await sleep(1500);

      setPhase("insights");
    };

    runDemo();
  }, []);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div className="w-full overflow-hidden">
      <div className="bg-[#faf9f7] rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col md:flex-row h-[500px] md:h-[480px] max-w-full md:max-w-2xl mx-auto md:mx-0">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden md:flex w-12 bg-white border-r border-gray-200 flex-col items-center py-4 gap-3">
        <div className="w-7 h-7 rounded-lg bg-purple-600 flex items-center justify-center">
          <Users className="w-4 h-4 text-white" />
        </div>
        <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 cursor-pointer">
          <MessageSquare className="w-4 h-4" />
        </div>
        <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 cursor-pointer">
          <BarChart3 className="w-4 h-4" />
        </div>
        <div className="mt-auto">
          <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 cursor-pointer">
            <Settings className="w-4 h-4" />
          </div>
        </div>
      </div>

        {/* Left Panel - Chat - Full width on mobile, stacked */}
        <div className="w-full md:w-[320px] bg-[#faf9f7] border-b md:border-b-0 md:border-r border-gray-200 flex flex-col p-3 md:p-4 h-[220px] md:h-auto">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-purple-600" />
          </div>
          <div>
            <h3 className="text-[13px] font-semibold text-gray-900">Market Research</h3>
            <p className="text-[10px] text-gray-500">AI-powered expert conversations</p>
          </div>
        </div>

        <div ref={messagesRef} className="flex-1 space-y-3 overflow-y-auto" style={{ maxHeight: 'calc(100% - 80px)' }}>
          <AnimatePresence mode="sync">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                layout={false}
              >
                {msg.from === "ai" ? (
                  <>
                    <div className="bg-purple-100 text-gray-800 rounded-2xl rounded-tl-sm p-3 max-w-full">
                      <p className="text-[12px] leading-relaxed break-words whitespace-pre-wrap">{msg.text}</p>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1">{msg.time}</p>
                  </>
                ) : (
                  <>
                    <div className="flex justify-end">
                      <div className="bg-emerald-500 text-white rounded-2xl rounded-tr-sm p-3 max-w-[95%]">
                        <p className="text-[12px] leading-relaxed break-words whitespace-pre-wrap">{msg.text}</p>
                      </div>
                    </div>
                    <p className="text-[10px] text-gray-400 text-right mt-1">{msg.time}</p>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <div className="bg-purple-100 rounded-2xl rounded-tl-sm px-4 py-3 inline-block">
              <div className="flex gap-1">
                <motion.div className="w-2 h-2 rounded-full bg-purple-400" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                <motion.div className="w-2 h-2 rounded-full bg-purple-400" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }} />
                <motion.div className="w-2 h-2 rounded-full bg-purple-400" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }} />
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 flex-shrink-0">
          <div className="bg-white rounded-xl border border-gray-200 px-3 py-2 flex items-start gap-2 min-h-[40px]">
            <p className="flex-1 text-[12px] text-gray-400 min-w-0 break-words whitespace-pre-wrap">
              {typingText || "Ask your research question..."}
              {typingText && <motion.span className="inline-block w-0.5 h-3 bg-gray-800 ml-0.5 align-middle" animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity }} />}
            </p>
            <button className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center">
              <Paperclip className="w-3.5 h-3.5 text-gray-500" />
            </button>
            <button className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center">
              <Send className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>
      </div>

        {/* Right Panel - Expert Grid - Stacked below on mobile */}
        <div className="flex p-3 md:p-4 bg-white flex-col h-[280px] md:flex-1 md:h-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[13px] font-semibold text-gray-900">Expert Panel</h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-400" />
              <input className="w-32 pl-7 pr-2 py-1.5 text-[11px] border border-gray-200 rounded-lg bg-gray-50" placeholder="Search..." />
            </div>
            <button className="p-1.5 border border-gray-200 rounded-lg">
              <Filter className="w-3 h-3 text-gray-500" />
            </button>
          </div>
        </div>

        {phase === "insights" ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-[12px] font-medium text-green-800">4 conversations completed</span>
              </div>
              <p className="text-[11px] text-green-700">Insights synthesized and ready</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xl font-semibold text-gray-900">75%</p>
                <p className="text-[11px] text-gray-600">cite integration as top pain</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xl font-semibold text-gray-900">2-4 wks</p>
                <p className="text-[11px] text-gray-600">ideal setup timeline</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 col-span-2">
                <p className="text-xl font-semibold text-gray-900">Premium</p>
                <p className="text-[11px] text-gray-600">willing to pay for faster onboarding</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-3 gap-3 flex-1 content-start">
            {experts.map((expert, i) => (
              <motion.div
                key={expert.id}
                className={`bg-gray-50 rounded-xl p-3 text-center cursor-pointer transition-all ${
                  selectedExperts.includes(i) ? "ring-2 ring-green-500 bg-green-50" : "hover:bg-gray-100"
                }`}
                animate={{ scale: selectedExperts.includes(i) ? 1.02 : 1 }}
              >
                <div className="relative w-12 h-12 mx-auto mb-2">
                  <img loading="lazy" decoding="async" src={expert.src} alt={expert.name} className="w-full h-full rounded-full object-cover" />
                  {selectedExperts.includes(i) && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
                    >
                      <CheckCircle2 className="w-3 h-3 text-white" />
                    </motion.div>
                  )}
                </div>
                <p className="text-[11px] font-medium text-gray-900 truncate">{expert.name}</p>
                <p className="text-[10px] text-gray-500 truncate">{expert.role}</p>
                <p className="text-[9px] text-gray-400 truncate">{expert.industry}</p>
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500">
          <span><strong className="text-gray-900">{selectedExperts.length}</strong> selected</span>
          <span>72,500+ experts available</span>
        </div>
      </div>
      </div>
    </div>
  );
}
