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
  { name: "Mike Thompson", company: "Heartland Payment", email: "mthompson@heartland.com", phone: "+1 402-555-0147", status: "pending" },
  { name: "Sarah Mitchell", company: "Greenlight Financial", email: "s.mitchell@greenlight.io", phone: "+1 678-555-0234", status: "pending" },
  { name: "David Chen", company: "TrustBank Midwest", email: "dchen@trustbankmw.com", phone: "+1 312-555-0189", status: "pending" },
  { name: "Jennifer Walsh", company: "Cornerstone Credit", email: "jwalsh@cornerstonecr.com", phone: "—", status: "pending", hasWarning: true },
  { name: "Brian Foster", company: "Summit Payments", email: "bfoster@summitpay.com", phone: "+1 614-555-0276", status: "pending" },
  { name: "Lisa Rodriguez", company: "Bluestone Finance", email: "lrodriguez@bluestone.co", phone: "+1 512-555-0198", status: "pending" },
  { name: "Kevin O'Brien", company: "Clearpath Solutions", email: "kobrien@clearpath.io", phone: "—", status: "pending", hasWarning: true },
  { name: "Amanda Price", company: "Riverfront Banking", email: "aprice@riverfrontbnk.com", phone: "+1 816-555-0342", status: "pending" },
  { name: "Robert Kim", company: "Pacific Coast Pay", email: "rkim@pacificcoastpay.com", phone: "+1 503-555-0156", status: "pending" },
  { name: "Michelle Adams", company: "Gateway Merchant", email: "madams@gatewaymerch.com", phone: "+1 314-555-0287", status: "pending" },
  { name: "James Wilson", company: "Prairie State Fin", email: "jwilson@prairiestatefin.com", phone: "+1 217-555-0423", status: "pending" },
  { name: "Emily Carter", company: "Horizon Payments", email: "ecarter@horizonpay.co", phone: "+1 602-555-0198", status: "pending" },
  { name: "Daniel Murphy", company: "Keystone Financial", email: "dmurphy@keystonefin.com", phone: "—", status: "pending", hasWarning: true },
];

type Message = {
  id: string;
  from: "human" | "agent";
  content: string;
  time: string;
};

const conversationFlow: Message[] = [
  { id: "1", from: "agent", content: "Hey there! I'm your SDR agent. Tell me about your goals or give me some instructions — I'm here to help you find and reach the right prospects.", time: "10:32 AM" },
  { id: "2", from: "human", content: "We're a Series B fintech selling treasury management software. I need to find CFOs at mid-market SaaS companies doing $10-50M ARR.", time: "10:33 AM" },
  { id: "3", from: "agent", content: "On it. I found 847 companies in that revenue range. I've pulled 100 verified CFO contacts with direct emails and LinkedIn profiles. Should I prioritize by recent funding activity or companies showing buying signals?", time: "10:33 AM" },
  { id: "4", from: "human", content: "Prioritize recent funding. Also filter for ones still using legacy banking integrations.", time: "10:34 AM" },
  { id: "5", from: "agent", content: "Done! Narrowed to 100 high-intent contacts — 23 raised Series A/B in the last 6 months, 41 are using outdated banking APIs. I've drafted personalized outreach for each. Ready to launch the campaign?", time: "10:34 AM" },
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

        await sleep(1000);

        // Agent asks first question
        setIsAgentTyping(true);
        await sleep(1200);
        setIsAgentTyping(false);
        setVisibleMessages([conversationFlow[0]]);
        setPhase("conversation");

        await sleep(1800);

        // Human types first response
        const humanMsg1 = conversationFlow[1].content;
        for (let i = 0; i <= humanMsg1.length; i++) {
          if (cancelRef.current) break;
          setTypingText(humanMsg1.slice(0, i));
          await sleep(35);
        }
        await sleep(400);
        setTypingText("");
        setVisibleMessages([conversationFlow[0], conversationFlow[1]]);

        await sleep(1200);

        // Agent responds with research results
        setIsAgentTyping(true);
        await sleep(1800);
        setIsAgentTyping(false);
        setVisibleMessages([conversationFlow[0], conversationFlow[1], conversationFlow[2]]);

        await sleep(2000);

        // Human types second response
        const humanMsg2 = conversationFlow[3].content;
        for (let i = 0; i <= humanMsg2.length; i++) {
          if (cancelRef.current) break;
          setTypingText(humanMsg2.slice(0, i));
          await sleep(40);
        }
        await sleep(400);
        setTypingText("");
        setVisibleMessages([conversationFlow[0], conversationFlow[1], conversationFlow[2], conversationFlow[3]]);

        await sleep(1200);

        // Agent final response
        setIsAgentTyping(true);
        await sleep(2000);
        setIsAgentTyping(false);
        setVisibleMessages(conversationFlow);

        await sleep(1500);

        // Show campaign live card
        setShowCampaignLive(true);
        setPhase("live");

        await sleep(6000);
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
      <div className="flex items-center border-b border-gray-100 bg-white">
        {/* Logo section - aligned with sidebar (48px = w-12) */}
        <div style={{ width: '48px' }} className="flex items-center justify-center py-2.5 border-r border-gray-100 bg-gray-50 flex-shrink-0">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-white" />
          </div>
        </div>
        
        {/* Rest of header */}
        <div className="flex items-center gap-3 px-4 py-2.5 flex-1">
          <ChevronLeft className="w-4 h-4 text-gray-400" />
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
            <Zap className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Fintech Final Test</p>
            <p className="text-[10px] text-gray-500">WhatsApp • Sales Research</p>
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
      </div>

      <div className="flex">
        {/* Left Sidebar Icons (48px = w-12, matching header) */}
        <div style={{ width: '48px' }} className="bg-gray-50 border-r border-gray-100 flex flex-col items-center py-3 gap-1 flex-shrink-0">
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
            <div className="grid grid-cols-12 gap-3 text-[10px] text-gray-400 uppercase tracking-wider bg-gray-50 px-3 py-2 border-b border-gray-100 flex-shrink-0">
              <div className="col-span-1 flex items-center gap-2">
                <div className="w-4 h-4 rounded border border-gray-300" />
                <span>#</span>
              </div>
              <div className="col-span-2">Name</div>
              <div className="col-span-2">🏢 Company</div>
              <div className="col-span-2">✉️ Email</div>
              <div className="col-span-3">📞 Phone</div>
              <div className="col-span-2">Status</div>
            </div>

            {/* Contact Rows */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
              {contacts.map((contact, i) => (
                <div 
                  key={i}
                  className="grid grid-cols-12 gap-3 text-[11px] text-gray-700 px-3 py-2 border-b border-gray-50 hover:bg-gray-50 items-center"
                >
                  <div className="col-span-1 flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border border-gray-300" />
                    <span className="text-gray-400">{i + 1}</span>
                  </div>
                  <div className="col-span-2 font-medium truncate">{contact.name}</div>
                  <div className="col-span-2 text-gray-500 truncate">{contact.company}</div>
                  <div className="col-span-2 text-emerald-600 truncate">{contact.email}</div>
                  <div className="col-span-3 text-gray-500 flex items-center gap-1">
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
