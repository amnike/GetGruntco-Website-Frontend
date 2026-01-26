import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, CheckCircle2, MessageSquare, Send, Sparkles } from "lucide-react";
import expert1 from "@/assets/expert-1.jpg";
import expert2 from "@/assets/expert-2.jpg";
import expert3 from "@/assets/expert-3.jpg";
import expert4 from "@/assets/expert-4.jpg";
import expert5 from "@/assets/expert-5.jpg";
import expert6 from "@/assets/expert-6.jpg";

const experts = [
  { src: expert1, name: "Sarah C.", role: "VP Product", selected: false },
  { src: expert2, name: "Marcus J.", role: "Director Eng", selected: false },
  { src: expert3, name: "Emily R.", role: "Head of Growth", selected: false },
  { src: expert4, name: "David K.", role: "CTO", selected: false },
  { src: expert5, name: "James W.", role: "Founder", selected: false },
  { src: expert6, name: "Amara O.", role: "CMO", selected: false },
];

export function ExpertProfilesMockup() {
  const [step, setStep] = useState(0);
  const [selectedExperts, setSelectedExperts] = useState<number[]>([]);
  const [messages, setMessages] = useState<{from: string; text: string}[]>([]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const runAnimation = async () => {
      await sleep(1500);
      
      // Step 1: Select experts one by one
      setStep(1);
      for (let i = 0; i < 4; i++) {
        await sleep(600);
        setSelectedExperts(prev => [...prev, i]);
      }
      
      await sleep(1000);
      
      // Step 2: Show conversation
      setStep(2);
      await sleep(800);
      
      // AI asks question
      setIsTyping(true);
      await sleep(1200);
      setIsTyping(false);
      setMessages([{ from: "ai", text: "What's your biggest challenge with current payment solutions?" }]);
      
      await sleep(2000);
      
      // Expert responds
      setMessages(prev => [...prev, { from: "expert", text: "Integration complexity. We spent 6 months on our last payment provider." }]);
      
      await sleep(2500);
      
      // AI follows up
      setIsTyping(true);
      await sleep(1000);
      setIsTyping(false);
      setMessages(prev => [...prev, { from: "ai", text: "What would an ideal integration timeline look like?" }]);
      
      await sleep(2000);
      
      // Expert responds
      setMessages(prev => [...prev, { from: "expert", text: "2-4 weeks max. We'd pay premium for that." }]);
      
      await sleep(2000);
      
      // Step 3: Show insights
      setStep(3);
    };

    runAnimation();
  }, []);

  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden max-w-4xl mx-auto">
      {/* Header */}
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <div className="text-sm text-gray-500">Grunt Marketplace</div>
        <div></div>
      </div>

      <div className="p-6">
        {/* Step Indicators */}
        <div className="flex items-center justify-center gap-4 mb-8">
          {["Select Experts", "AI Conversations", "Get Insights"].map((label, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                step > i ? "bg-green-500 text-white" : 
                step === i ? "bg-gray-900 text-white" : 
                "bg-gray-200 text-gray-500"
              }`}>
                {step > i ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
              </div>
              <span className={`text-sm ${step >= i ? "text-gray-900" : "text-gray-400"}`}>{label}</span>
              {i < 2 && <div className="w-12 h-px bg-gray-200 ml-2"></div>}
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div className="min-h-[320px]">
          <AnimatePresence mode="wait">
            {/* Step 0 & 1: Expert Selection */}
            {step <= 1 && (
              <motion.div
                key="select"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Search Bar */}
                <div className="flex gap-3 mb-6">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <div className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-400">
                      Fintech professionals, 10+ years experience...
                    </div>
                  </div>
                  <button className="px-4 py-2.5 border border-gray-200 rounded-xl flex items-center gap-2 text-sm text-gray-600">
                    <Filter className="w-4 h-4" />
                    Filters
                  </button>
                </div>

                {/* Expert Grid */}
                <div className="grid grid-cols-6 gap-4">
                  {experts.map((expert, i) => (
                    <motion.div
                      key={i}
                      className="text-center"
                      animate={{
                        scale: selectedExperts.includes(i) ? 1.05 : 1,
                      }}
                    >
                      <div className={`relative w-16 h-16 mx-auto mb-2 rounded-full overflow-hidden transition-all ${
                        selectedExperts.includes(i) ? "ring-4 ring-green-500" : "ring-2 ring-gray-200"
                      }`}>
                        <img src={expert.src} alt="" className="w-full h-full object-cover" />
                        {selectedExperts.includes(i) && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute inset-0 bg-green-500/20 flex items-center justify-center"
                          >
                            <CheckCircle2 className="w-6 h-6 text-green-600" />
                          </motion.div>
                        )}
                      </div>
                      <p className="text-xs font-medium text-gray-900">{expert.name}</p>
                      <p className="text-[10px] text-gray-500">{expert.role}</p>
                    </motion.div>
                  ))}
                </div>

                {selectedExperts.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-center"
                  >
                    <span className="text-sm text-gray-600">
                      <span className="font-semibold text-green-600">{selectedExperts.length}</span> experts selected
                    </span>
                  </motion.div>
                )}
              </motion.div>
            )}

            {/* Step 2: Conversation */}
            {step === 2 && (
              <motion.div
                key="conversation"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-lg mx-auto"
              >
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                  <img src={expert1} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Conversation with Sarah C.</p>
                    <p className="text-xs text-gray-500">VP Product • Fintech</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-xs text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    Live
                  </div>
                </div>

                <div className="space-y-4 mb-4">
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.from === "ai" ? "justify-start" : "justify-end"}`}
                    >
                      <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                        msg.from === "ai" 
                          ? "bg-gray-100 text-gray-800" 
                          : "bg-green-500 text-white"
                      }`}>
                        {msg.from === "ai" && (
                          <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                            <Sparkles className="w-3 h-3" />
                            AI Agent
                          </div>
                        )}
                        {msg.text}
                      </div>
                    </motion.div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Step 3: Insights */}
            {step === 3 && (
              <motion.div
                key="insights"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center"
              >
                <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <CheckCircle2 className="w-4 h-4" />
                  4 conversations completed
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Key Insights</h3>
                
                <div className="grid grid-cols-3 gap-4 text-left">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-2xl font-semibold text-gray-900 mb-1">75%</p>
                    <p className="text-sm text-gray-600">cite integration time as #1 pain point</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-2xl font-semibold text-gray-900 mb-1">2-4 wks</p>
                    <p className="text-sm text-gray-600">ideal integration timeline</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-4">
                    <p className="text-2xl font-semibold text-gray-900 mb-1">Premium</p>
                    <p className="text-sm text-gray-600">willing to pay for speed</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
