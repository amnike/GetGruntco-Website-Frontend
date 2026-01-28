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
  { name: "Jennifer Walsh", company: "Cornerstone Credit", email: "jwalsh@cornerstonecr.com", phone: "+1 816-555-0147", status: "pending" },
  { name: "Brian Foster", company: "Summit Payments", email: "bfoster@summitpay.com", phone: "+1 614-555-0276", status: "pending" },
  { name: "Lisa Rodriguez", company: "Bluestone Finance", email: "lrodriguez@bluestone.co", phone: "+1 512-555-0198", status: "pending" },
  { name: "Kevin O'Brien", company: "Clearpath Solutions", email: "kobrien@clearpath.io", phone: "+1 503-555-0342", status: "pending" },
  { name: "Amanda Price", company: "Riverfront Banking", email: "aprice@riverfrontbnk.com", phone: "+1 816-555-0342", status: "pending" },
  { name: "Robert Kim", company: "Pacific Coast Pay", email: "rkim@pacificcoastpay.com", phone: "+1 503-555-0156", status: "pending" },
  { name: "Michelle Adams", company: "Gateway Merchant", email: "madams@gatewaymerch.com", phone: "+1 314-555-0287", status: "pending" },
  { name: "James Wilson", company: "Prairie State Fin", email: "jwilson@prairiestatefin.com", phone: "+1 217-555-0423", status: "pending" },
  { name: "Emily Carter", company: "Horizon Payments", email: "ecarter@horizonpay.co", phone: "+1 602-555-0198", status: "pending" },
  { name: "Daniel Murphy", company: "Keystone Financial", email: "dmurphy@keystonefin.com", phone: "+1 412-555-0198", status: "pending" },
];

const HIGH_INTENT_ROWS = [0, 2, 5, 8, 11];
const DISCOUNT_ROW = 5;

type Message = {
  id: string;
  from: "human" | "agent";
  content: string;
  time: string;
};

export function SDRCommandMockup() {
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [highlightedRows, setHighlightedRows] = useState<number[]>([]);
  const [cautionRow, setCautionRow] = useState<number | null>(null);
  const cancelRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const userScrolledRef = useRef(false);

  const scrollToBottom = () => {
    if (!userScrolledRef.current && messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  const handleScroll = () => {
    if (messagesContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
      const isAtBottom = scrollHeight - scrollTop - clientHeight < 50;
      userScrolledRef.current = !isAtBottom;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [visibleMessages, isAgentTyping]);

  useEffect(() => {
    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    const typeMessage = async (text: string, speed: number = 30) => {
      for (let i = 0; i <= text.length; i++) {
        if (cancelRef.current) break;
        setTypingText(text.slice(0, i));
        await sleep(speed);
      }
      await sleep(400);
      setTypingText("");
    };

    const addAgentMessage = async (content: string, time: string, id: string) => {
      setIsAgentTyping(true);
      await sleep(2000);
      setIsAgentTyping(false);
      setVisibleMessages(prev => [...prev, { id, from: "agent", content, time }]);
    };

    const addHumanMessage = async (content: string, time: string, id: string, typeSpeed: number = 30) => {
      await typeMessage(content, typeSpeed);
      setVisibleMessages(prev => [...prev, { id, from: "human", content, time }]);
    };

    const runAnimation = async () => {
      if (cancelRef.current) return;
      
      setVisibleMessages([]);
      setTypingText("");
      setHighlightedRows([]);
      setCautionRow(null);
      setIsAgentTyping(false);
      userScrolledRef.current = false;

      await sleep(1500);

        await addAgentMessage(
          "Hey! I'm ready to help. What would you like me to find out from your contacts today?",
          "10:32 AM",
          "1"
        );

        await sleep(2500);

        await addHumanMessage(
          "We sell payment processing software. Reach out to these CFOs and find out who's unhappy with their current processor and looking to switch.",
          "10:33 AM",
          "2",
          25
        );

        await sleep(2000);

        await addAgentMessage(
          "Got it. Any specific pain points I should dig into? Like high fees, slow settlements, or integration issues?",
          "10:33 AM",
          "3"
        );

        await sleep(2500);

        await addHumanMessage(
          "Focus on fees and integration problems. Also check if they're planning any software changes soon.",
          "10:34 AM",
          "4",
          30
        );

        await sleep(2000);

        await addAgentMessage(
          "Perfect. I'll start conversations with all 100 contacts now. Give me a moment...",
          "10:34 AM",
          "5"
        );

        await sleep(4000);

        for (const rowIndex of HIGH_INTENT_ROWS) {
          if (cancelRef.current) break;
          setHighlightedRows(prev => [...prev, rowIndex]);
          await sleep(600);
        }

        await sleep(1500);

        await addAgentMessage(
          "Done! I've spoken with 30 contacts so far. I've highlighted 5 with high intent — they're frustrated with fees and open to switching. Want me to send this list to your sales team, or should I take it further and start selling them on your product?",
          "10:41 AM",
          "6"
        );

        await sleep(3000);

        await addHumanMessage(
          "This is an experiment project. I don't mind you handling the sales for us.",
          "10:42 AM",
          "7",
          35
        );

        await sleep(2000);

        await addAgentMessage(
          "I'll get on it right away. Starting sales conversations with the high-intent prospects now...",
          "10:42 AM",
          "8"
        );

        await sleep(5000);

        setCautionRow(DISCOUNT_ROW);

        await sleep(1000);

        const discountContact = contacts[DISCOUNT_ROW];
        await addAgentMessage(
          `${discountContact.name} at ${discountContact.company} wants to commit, but they're asking for a discount. What's the maximum % discount I'm allowed to offer?`,
          "10:48 AM",
          "9"
        );

      await sleep(8000);
    };

    runAnimation();

    return () => {
      cancelRef.current = true;
    };
  }, []);

  return (
    <div className="w-full overflow-hidden">
      <div className="bg-[#faf9f7] rounded-xl shadow-lg border border-gray-200 overflow-hidden md:max-w-2xl mx-auto md:mx-0" style={{ width: '100%', maxWidth: '100%' }}>
      {/* Top Header Bar */}
      <div className="flex items-center border-b border-gray-100 bg-white overflow-hidden">
        <div className="hidden md:flex items-center justify-center py-2.5 border-r border-gray-100 bg-gray-50 flex-shrink-0" style={{ width: '48px' }}>
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-white" />
          </div>
        </div>
        
        <div className="flex items-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 flex-1 min-w-0">
          <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
            <Zap className="w-3.5 h-3.5 md:w-4 md:h-4 text-emerald-600" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs md:text-sm font-semibold text-gray-900 truncate">Q4 Outbound Campaign</p>
            <p className="text-[9px] md:text-[10px] text-gray-500 truncate">Payment Software • CFO Outreach</p>
          </div>
          <span className="text-[9px] md:text-[10px] px-1.5 md:px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full flex items-center gap-1 flex-shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Active
          </span>
        </div>

        <div className="hidden md:flex items-center gap-2 px-4">
          <button className="p-1.5 hover:bg-gray-100 rounded-lg">
            <Pause className="w-4 h-4 text-gray-400" />
          </button>
          <button className="flex items-center gap-1 px-3 py-1.5 bg-gray-900 text-white rounded-lg text-xs font-medium">
            <Plus className="w-3.5 h-3.5" />
            New Campaign
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden md:flex bg-gray-50 border-r border-gray-100 flex-col items-center py-3 gap-4 h-[480px] flex-shrink-0" style={{ width: '48px' }}>
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
            <Home className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button className="p-2 text-primary bg-primary/10 rounded-lg">
            <Rocket className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
            <Radio className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
            <Lightbulb className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
            <FileText className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
            <CreditCard className="w-5 h-5" strokeWidth={1.5} />
          </button>
          <div className="flex-1" />
          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg">
            <Settings className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Chat Panel - Full width on mobile, stacked */}
        <div className="w-full md:w-[340px] border-b md:border-b-0 md:border-r border-gray-100 p-3 md:p-4 bg-gray-50/50 h-[280px] md:h-[480px] flex flex-col">
          <div className="flex items-start gap-3 mb-4 flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
              <span className="text-lg">🤖</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-gray-900">SDR Agent</p>
                <span className="text-[10px] px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Working
                </span>
              </div>
              <p className="text-[11px] text-gray-500 leading-tight mt-0.5">Conversations, qualification, and sales outreach.</p>
            </div>
          </div>

          <div 
            ref={messagesContainerRef}
            onScroll={handleScroll}
            className="flex-1 space-y-3 overflow-y-auto overflow-x-hidden min-h-0"
            style={{ maxHeight: 'calc(100% - 100px)' }}
          >
            <AnimatePresence mode="sync">
              {visibleMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  layout={false}
                >
                  {msg.from === "agent" ? (
                    <>
                      <div className="bg-purple-100 text-gray-800 rounded-2xl rounded-tl-sm p-3 mb-1 max-w-full">
                        <p className="text-[12px] leading-relaxed break-words whitespace-pre-wrap">{msg.content}</p>
                      </div>
                      <p className="text-[10px] text-gray-400 mb-3">{msg.time}</p>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-end">
                        <div className="bg-emerald-500 text-white rounded-2xl rounded-tr-sm p-3 max-w-[95%] relative">
                          <p className="text-[12px] leading-relaxed break-words whitespace-pre-wrap pr-6">{msg.content}</p>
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
            <div ref={messagesEndRef} />
          </div>

          <div className="mt-3 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-200 px-3 py-2 flex items-start gap-2 min-h-[40px]">
              <div className="flex-1 min-w-0">
                <p className="text-[12px] text-gray-400 break-words whitespace-pre-wrap">
                  {typingText || "Give instructions to your SDR agent..."}
                  {typingText && (
                    <motion.span
                      className="inline-block w-0.5 h-3 bg-gray-800 ml-0.5 align-middle"
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    />
                  )}
                </p>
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

        {/* Right Panel - Contacts Table - Stacked below on mobile */}
        <div className="flex p-3 md:p-4 bg-white h-[320px] md:flex-1 md:h-[480px] flex-col">
          <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <div className="flex items-center gap-1">
              <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-1.5">
                <Users className="w-3.5 h-3.5 text-gray-600" />
                <span className="text-xs font-medium text-gray-700">Contacts (100)</span>
              </div>
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 text-gray-400">
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="text-xs">Conversations</span>
              </div>
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 text-gray-400 relative">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span className="text-xs">Needs Action</span>
                {cautionRow !== null && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-white text-[9px] rounded-full flex items-center justify-center">1</span>
                )}
              </div>
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 text-gray-400">
                <BarChart3 className="w-3.5 h-3.5" />
                <span className="text-xs">Analytics</span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2">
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

          <div className="border border-gray-100 rounded-xl overflow-hidden flex-1 flex flex-col min-h-0">
            <div className="grid grid-cols-10 md:grid-cols-12 gap-2 md:gap-3 text-[10px] text-gray-400 uppercase tracking-wider bg-gray-50 px-3 py-2 border-b border-gray-100 flex-shrink-0">
              <div className="col-span-1 flex items-center gap-2">
                <div className="w-4 h-4 rounded border border-gray-300 hidden md:block" />
                <span>#</span>
              </div>
              <div className="col-span-3 md:col-span-2">Name</div>
              <div className="col-span-3 md:col-span-2">Company</div>
              <div className="hidden md:block col-span-2">Email</div>
              <div className="col-span-3 md:col-span-3">Phone</div>
              <div className="hidden md:block col-span-2">Status</div>
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {contacts.map((contact, i) => {
                const isHighIntent = highlightedRows.includes(i);
                const isCaution = cautionRow === i;
                const isMobileVisible = HIGH_INTENT_ROWS.includes(i);
                
                return (
                  <motion.div 
                    key={i}
                    className={`grid grid-cols-10 md:grid-cols-12 gap-2 md:gap-3 text-[11px] text-gray-700 px-3 py-2 border-b border-gray-50 items-center transition-colors ${
                      isCaution 
                        ? 'bg-amber-50' 
                        : isHighIntent 
                          ? 'bg-emerald-50' 
                          : 'hover:bg-gray-50'
                    } ${!isMobileVisible ? 'hidden md:grid' : ''}`}
                    animate={isCaution ? { 
                      backgroundColor: ['rgb(255 251 235)', 'rgb(254 243 199)', 'rgb(255 251 235)']
                    } : {}}
                    transition={isCaution ? { duration: 1.5, repeat: Infinity } : {}}
                  >
                    <div className="col-span-1 flex items-center gap-1 md:gap-2">
                      <div className={`w-4 h-4 rounded-full border hidden md:block ${
                        isCaution 
                          ? 'border-amber-400 bg-amber-100' 
                          : isHighIntent 
                            ? 'border-emerald-400 bg-emerald-100' 
                            : 'border-gray-300'
                      }`} />
                      <span className="text-gray-400">{i + 1}</span>
                    </div>
                    <div className="col-span-3 md:col-span-2 font-medium truncate">{contact.name}</div>
                    <div className="col-span-3 md:col-span-2 text-gray-500 truncate">{contact.company}</div>
                    <div className="hidden md:block col-span-2 text-emerald-600 truncate">{contact.email}</div>
                    <div className="col-span-3 text-gray-500 flex items-center gap-1">
                      {contact.phone}
                    </div>
                    <div className="hidden md:block col-span-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                        isCaution 
                          ? 'bg-amber-100 text-amber-700' 
                          : isHighIntent 
                            ? 'bg-emerald-100 text-emerald-700' 
                            : 'bg-gray-100 text-gray-600'
                      }`}>
                        {isCaution ? 'needs action' : isHighIntent ? 'high intent' : 'pending'}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-6 mt-3 text-xs text-gray-500 flex-shrink-0">
            <button className="flex items-center gap-1.5 hover:text-gray-700">
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
            <span className="text-gray-300">|</span>
            <span>{highlightedRows.length} high intent</span>
            <span className="text-gray-300">|</span>
            <span>{cautionRow !== null ? '1 needs action' : '0 needs action'}</span>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}
