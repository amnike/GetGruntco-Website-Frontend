import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Users, MessageSquare, BarChart3, Home, Zap, Lightbulb, Settings, ChevronLeft, Plus, Download, Paperclip, ChevronDown, Search, SlidersHorizontal, AlertTriangle, Pause, Rocket, Radio, FileText, CreditCard } from "lucide-react";

type Contact = {
  name: string;
  company: string;
  email: string;
  phone: string;
  status: "pending";
  hasWarning?: boolean;
};

const contacts: Contact[] = [
  { name: "Ana Lopez", company: "BankTech", email: "ana3@test.com", phone: "+5215554003333", status: "pending" },
  { name: "Ana Lopez", company: "CloudPay", email: "ana33@test.com", phone: "+5215554036663", status: "pending" },
  { name: "Ana Lopez", company: "BankTech", email: "ana63@test.com", phone: "+5215554069993", status: "pending" },
  { name: "Ana Lopez", company: "BankTech", email: "ana78@test.com", phone: "—", status: "pending", hasWarning: true },
  { name: "Ana Ramirez", company: "LatamFinance", email: "ana18@test.com", phone: "+5215554019998", status: "pending" },
  { name: "Ana Ramirez", company: "MoneyTech", email: "ana48@test.com", phone: "+5215554053328", status: "pending" },
  { name: "Ana Ramirez", company: "LatamFinance", email: "ana93@test.com", phone: "—", status: "pending", hasWarning: true },
  { name: "Carlos Garcia", company: "FastPago", email: "carlos30@test.com", phone: "+5215554033330", status: "pending" },
  { name: "Carlos Garcia", company: "PayLatam", email: "carlos60@test.com", phone: "+5215554066660", status: "pending" },
  { name: "Carlos Gonzalez", company: "PaySmart", email: "carlos15@test.com", phone: "+5215554016665", status: "pending" },
  { name: "Carlos Gonzalez", company: "NeoBank", email: "carlos45@test.com", phone: "+5215554049995", status: "pending" },
  { name: "Carlos Gonzalez", company: "PaySmart", email: "carlos75@test.com", phone: "+5215554083325", status: "pending" },
  { name: "Carlos Gonzalez", company: "PaySmart", email: "carlos90@test.com", phone: "—", status: "pending", hasWarning: true },
];

type Message = {
  id: string;
  from: "human" | "agent";
  content: string;
  time: string;
};

const conversationFlow: Message[] = [
  { id: "1", from: "agent", content: "Hey Test! Before we begin, could you tell me a little more about your campaign goals and objectives?", time: "10:55 PM" },
  { id: "2", from: "human", content: "Find fintech companies struggling with payment costs", time: "10:56 PM" },
  { id: "3", from: "agent", content: "I can help create a strategic campaign plan to identify fintech companies dealing with payment cost challenges. Looking at your contact list, you have 100 contacts", time: "10:56 PM" },
];

export function SDRCommandMockup() {
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [showCampaignLive, setShowCampaignLive] = useState(false);
  const [phase, setPhase] = useState<"start" | "conversation" | "live">("start");
  const cancelRef = useRef(false);

  useEffect(() => {
    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const runAnimation = async () => {
      while (!cancelRef.current) {
        // Reset
        setVisibleMessages([]);
        setTypingText("");
        setShowCampaignLive(false);
        setPhase("start");
        setIsAgentTyping(false);

        await sleep(1500);

        // Agent asks first question
        setIsAgentTyping(true);
        await sleep(1500);
        setIsAgentTyping(false);
        setVisibleMessages([conversationFlow[0]]);
        setPhase("conversation");

        await sleep(2000);

        // Human types response
        const humanMsg = conversationFlow[1].content;
        for (let i = 0; i <= humanMsg.length; i++) {
          if (cancelRef.current) break;
          setTypingText(humanMsg.slice(0, i));
          await sleep(50);
        }
        await sleep(500);
        setTypingText("");
        setVisibleMessages([conversationFlow[0], conversationFlow[1]]);

        await sleep(1500);

        // Agent responds
        setIsAgentTyping(true);
        await sleep(2000);
        setIsAgentTyping(false);
        setVisibleMessages([conversationFlow[0], conversationFlow[1], conversationFlow[2]]);

        await sleep(1500);

        // Show campaign live card
        setShowCampaignLive(true);
        setPhase("live");

        await sleep(8000);
      }
    };

    runAnimation();

    return () => {
      cancelRef.current = true;
    };
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden max-w-6xl mx-auto">
      {/* Top Header Bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <ChevronLeft className="w-4 h-4 text-gray-400" />
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
            <Zap className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Fintech Final Test</p>
            <p className="text-[10px] text-gray-500">WhatsApp • Sales Research</p>
          </div>
        </div>
        <span className="ml-2 text-[10px] px-2.5 py-1 bg-emerald-500 text-white rounded font-medium">
          Running
        </span>
        <div className="ml-auto flex items-center gap-4 text-xs text-gray-500">
          <span>247 / 5,000 actions</span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5" />
            20/75
          </span>
          <span>☐ 0</span>
          <span>☐ 0</span>
          <button className="flex items-center gap-1 text-gray-600 hover:text-gray-800">
            <Pause className="w-3.5 h-3.5" />
            Pause
          </button>
          <Settings className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      <div className="flex">
        {/* Left Sidebar Icons */}
        <div className="w-12 bg-gray-50 border-r border-gray-100 flex flex-col items-center">
          {/* Top logo */}
          <div className="w-full py-3 flex justify-center border-b border-gray-100">
            <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
          </div>
          
          {/* Navigation icons */}
          <div className="flex flex-col items-center gap-1 py-3">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 cursor-pointer">
              <Home className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
            </div>
            <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center cursor-pointer">
              <Rocket className="w-5 h-5 text-gray-600" strokeWidth={1.5} />
            </div>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 cursor-pointer">
              <Radio className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
            </div>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 cursor-pointer">
              <Lightbulb className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
            </div>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 cursor-pointer">
              <FileText className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
            </div>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 cursor-pointer">
              <CreditCard className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
            </div>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-gray-100 cursor-pointer">
              <Settings className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Left Panel - AI Analyst */}
        <div className="w-80 border-r border-gray-100 p-4 flex flex-col h-[480px] bg-white">
          {/* AI Analyst Header */}
          <div className="flex items-start gap-3 mb-4 flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
              <span className="text-lg">🤖</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-gray-900">AI Analyst</p>
                <span className="text-[10px] px-2 py-0.5 bg-amber-100 text-amber-700 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  Waiting For You
                </span>
              </div>
              <p className="text-[11px] text-gray-500 leading-tight mt-0.5">Build campaigns, analyze performance, and create outreach strategies.</p>
            </div>
          </div>

          {/* Messages - fixed height with scroll */}
          <div className="flex-1 space-y-3 overflow-y-auto overflow-x-hidden min-h-0">
            <AnimatePresence mode="popLayout">
              {visibleMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {msg.from === "agent" ? (
                    <>
                      <div className="bg-purple-100 text-gray-800 rounded-2xl rounded-tl-sm p-3 mb-1">
                        <p className="text-[12px] leading-relaxed">{msg.content}</p>
                      </div>
                      <p className="text-[10px] text-gray-400 mb-3">{msg.time}</p>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-end">
                        <div className="bg-emerald-500 text-white rounded-2xl rounded-tr-sm p-3 max-w-[90%] relative">
                          <p className="text-[12px] leading-relaxed pr-6">{msg.content}</p>
                          <div className="absolute top-2 right-2">
                            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                              <span className="text-[9px]">👤</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <p className="text-[10px] text-gray-400 text-right mb-3">{msg.time}</p>
                    </>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Agent typing indicator */}
            <AnimatePresence>
              {isAgentTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="bg-purple-100 rounded-2xl rounded-tl-sm px-4 py-3 inline-block">
                    <div className="flex gap-1">
                      <motion.div 
                        className="w-2 h-2 rounded-full bg-purple-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                      />
                      <motion.div 
                        className="w-2 h-2 rounded-full bg-purple-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                      />
                      <motion.div 
                        className="w-2 h-2 rounded-full bg-purple-400"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Campaign Live Card */}
            <AnimatePresence>
              {showCampaignLive && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="mt-2"
                >
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                    <p className="text-[11px] font-semibold text-emerald-800 mb-1">Campaign is live with the Outreach Agent!</p>
                    <p className="text-[10px] text-emerald-700 mb-3">I can help with analytics & results. Switch to Outreach Agent to control messaging.</p>
                    <button className="w-full bg-white border border-gray-200 rounded-lg py-2 text-xs font-medium text-gray-700 flex items-center justify-center gap-2 hover:bg-gray-50">
                      <span className="text-base">↔</span>
                      Switch Agent
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input */}
          <div className="mt-4 pt-3 border-t border-gray-100 flex-shrink-0">
            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-white mb-3">
              <span className="text-xs text-gray-400 flex-1">{typingText || "Talk to the Analyst..."}</span>
            </div>
            
            {/* Agent Type Selector */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <span className="text-gray-400">Agent Type:</span>
                <button className="flex items-center gap-1 font-medium">
                  <span>🤖</span>
                  Analyst
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200">
                  <Paperclip className="w-3.5 h-3.5 text-gray-500" />
                </button>
                <button className="w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center hover:bg-emerald-600">
                  <Send className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Contacts Table */}
        <div className="flex-1 p-4 bg-white h-[480px] flex flex-col">
          {/* Tabs */}
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <div className="flex items-center gap-1">
              <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-1.5">
                <Users className="w-3.5 h-3.5 text-gray-600" />
                <span className="text-xs font-medium text-gray-700">Contacts (100)</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 text-gray-400">
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="text-xs">Campaign Results</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 text-gray-400 relative">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span className="text-xs">Issues</span>
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] rounded-full flex items-center justify-center">1</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 text-gray-400">
                <BarChart3 className="w-3.5 h-3.5" />
                <span className="text-xs">Analytics</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-1.5">
                <Search className="w-3.5 h-3.5 text-gray-400" />
                <span className="text-xs text-gray-400">Search...</span>
              </div>
              <button className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-600">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filter
              </button>
              <button className="flex items-center gap-1.5 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-600">
                Sort
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="border border-gray-100 rounded-xl overflow-hidden flex-1 flex flex-col min-h-0">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-1 text-[10px] text-gray-400 uppercase tracking-wider bg-gray-50 px-3 py-2 border-b border-gray-100 flex-shrink-0">
              <div className="col-span-1 flex items-center gap-2">
                <div className="w-4 h-4 rounded border border-gray-300" />
                <span>#</span>
              </div>
              <div className="col-span-2">Name</div>
              <div className="col-span-2">🏢 Company</div>
              <div className="col-span-3">✉️ Email</div>
              <div className="col-span-2">📞 Phone</div>
              <div className="col-span-2">Status</div>
            </div>

            {/* Contact Rows */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              {contacts.map((contact, i) => (
                <div 
                  key={i}
                  className="grid grid-cols-12 gap-1 text-[11px] text-gray-700 px-3 py-2 border-b border-gray-50 hover:bg-gray-50 items-center"
                >
                  <div className="col-span-1 flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border border-gray-300" />
                    <span className="text-gray-400">{i + 1}</span>
                  </div>
                  <div className="col-span-2 font-medium truncate">{contact.name}</div>
                  <div className="col-span-2 text-gray-500 truncate">{contact.company}</div>
                  <div className="col-span-3 text-emerald-600 truncate">{contact.email}</div>
                  <div className="col-span-2 text-gray-500 truncate flex items-center gap-1">
                    {contact.hasWarning && <AlertTriangle className="w-3 h-3 text-amber-500" />}
                    {contact.phone}
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded font-medium">
                      pending
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center gap-6 mt-3 text-xs text-gray-500 flex-shrink-0">
            <button className="flex items-center gap-1.5 hover:text-gray-700">
              <Plus className="w-3.5 h-3.5" />
              Add contact
            </button>
            <button className="flex items-center gap-1.5 hover:text-gray-700">
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
