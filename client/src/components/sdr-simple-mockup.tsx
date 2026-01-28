import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Users, MessageSquare, BarChart3, Settings, Paperclip, Search, Radio, Zap, Download } from "lucide-react";

type Contact = {
  name: string;
  company: string;
  status: "pending" | "high_intent" | "action";
};

const contacts: Contact[] = [
  { name: "Mike Thompson", company: "Heartland Payment", status: "pending" },
  { name: "Sarah Mitchell", company: "Greenlight Financial", status: "pending" },
  { name: "David Chen", company: "TrustBank Midwest", status: "pending" },
  { name: "Jennifer Walsh", company: "Cornerstone Credit", status: "pending" },
  { name: "Brian Foster", company: "Summit Payments", status: "pending" },
  { name: "Lisa Rodriguez", company: "Bluestone Finance", status: "pending" },
  { name: "Kevin O'Brien", company: "Clearpath Solutions", status: "pending" },
  { name: "Amanda Price", company: "Riverfront Banking", status: "pending" },
  { name: "Robert Kim", company: "Pacific Coast Pay", status: "pending" },
  { name: "Michelle Adams", company: "Gateway Merchant", status: "pending" },
];

const HIGH_INTENT_ROWS = [0, 2, 5, 8];
const CAUTION_ROW = 5;

type Message = {
  id: string;
  from: "human" | "agent";
  content: string;
  time: string;
};

export function SDRSimpleMockup() {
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
        "Done! I've spoken with 30 contacts so far. I've highlighted 4 with high intent — they're frustrated with fees and open to switching.",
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

      setCautionRow(CAUTION_ROW);

      await sleep(1000);

      const discountContact = contacts[CAUTION_ROW];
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
    <div style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
      <div className="bg-[#faf9f7] rounded-xl shadow-lg border border-gray-200 flex flex-col md:flex-row h-auto md:h-[400px] md:max-w-2xl mx-auto md:mx-0" style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden md:flex bg-white border-r border-gray-200 flex-col items-center py-3 gap-2 flex-shrink-0" style={{ width: '40px' }}>
          <div className="w-6 h-6 rounded-md bg-emerald-600 flex items-center justify-center">
            <Zap className="w-3 h-3 text-white" />
          </div>
          <div className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-gray-400">
            <MessageSquare className="w-3 h-3" />
          </div>
          <div className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-gray-400">
            <BarChart3 className="w-3 h-3" />
          </div>
          <div className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-gray-400">
            <Users className="w-3 h-3" />
          </div>
          <div className="mt-auto">
            <div className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-gray-400">
              <Settings className="w-3 h-3" />
            </div>
          </div>
        </div>

        {/* Left Panel - Chat */}
        <div className="bg-[#faf9f7] border-b md:border-b-0 md:border-r border-gray-200 flex flex-col p-2.5 h-[280px] md:h-auto overflow-hidden min-w-0 w-full md:w-[280px] md:flex-shrink-0">
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
            <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center">
              <Zap className="w-3 h-3 text-emerald-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="text-[11px] font-semibold text-gray-900 truncate">Q4 Outbound Campaign</h3>
                <span className="flex items-center gap-0.5 text-[8px] text-green-600 bg-green-50 px-1 py-0.5 rounded-full">
                  <Radio className="w-2 h-2" />
                  Live
                </span>
              </div>
              <p className="text-[9px] text-gray-500 truncate">Payment Software • CFO Outreach</p>
            </div>
          </div>

          <div 
            ref={messagesContainerRef}
            onScroll={handleScroll}
            className="flex-1 space-y-2.5 overflow-y-auto overflow-x-hidden min-h-0 max-h-full w-full scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <AnimatePresence mode="popLayout">
              {visibleMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="w-full overflow-hidden"
                >
                  {msg.from === "agent" ? (
                    <>
                      <div className="bg-purple-100 text-gray-800 rounded-2xl rounded-tl-sm p-2.5" style={{ maxWidth: '100%', wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                        <p className="text-[11px] leading-relaxed" style={{ wordBreak: 'break-word', overflowWrap: 'break-word', whiteSpace: 'normal' }}>{msg.content}</p>
                      </div>
                      <p className="text-[9px] text-gray-400 mt-0.5">{msg.time}</p>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-end">
                        <div className="bg-emerald-500 text-white rounded-2xl rounded-tr-sm p-2.5" style={{ maxWidth: '95%', wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                          <p className="text-[11px] leading-relaxed" style={{ wordBreak: 'break-word', overflowWrap: 'break-word', whiteSpace: 'normal' }}>{msg.content}</p>
                        </div>
                      </div>
                      <p className="text-[9px] text-gray-400 text-right mt-0.5">{msg.time}</p>
                    </>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isAgentTyping && (
              <div className="bg-purple-100 rounded-2xl rounded-tl-sm px-3 py-2 inline-block">
                <div className="flex gap-1">
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-purple-400" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-purple-400" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }} />
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-purple-400" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="mt-2">
            <div className="bg-white rounded-xl border border-gray-200 px-2.5 py-1.5 flex items-start gap-2">
              <p className="flex-1 text-[11px] text-gray-800 min-w-0" style={{ wordBreak: 'break-word', overflowWrap: 'break-word', whiteSpace: 'pre-wrap' }}>
                {typingText || <span className="text-gray-400">Give instructions to your SDR agent...</span>}
                {typingText && <motion.span className="inline-block w-0.5 h-3 bg-gray-800 ml-0.5 align-middle" animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity }} />}
              </p>
              <button className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                <Paperclip className="w-3 h-3 text-gray-500" />
              </button>
              <button className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                <Send className="w-3 h-3 text-white" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel - Contacts Table */}
        <div className="flex flex-1 flex-col bg-white min-h-[280px] md:min-h-0 md:h-auto">
          <div className="px-2.5 py-2 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-gray-500" />
              <span className="text-[11px] font-medium text-gray-900">Contacts</span>
              <span className="text-[9px] text-gray-500 bg-gray-100 px-1 py-0.5 rounded">100</span>
            </div>
            <div className="relative">
              <Search className="absolute left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400" />
              <input className="w-20 pl-5 pr-1.5 py-0.5 text-[9px] border border-gray-200 rounded bg-gray-50" placeholder="Search..." />
            </div>
          </div>

          <div className="flex-1 overflow-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <table className="w-full text-[9px]">
              <thead className="bg-gray-50 sticky top-0">
                <tr className="text-left text-gray-500">
                  <th className="px-2 py-1.5 font-medium">Name</th>
                  <th className="px-2 py-1.5 font-medium">Company</th>
                  <th className="px-2 py-1.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact, i) => {
                  const isHighIntent = highlightedRows.includes(i);
                  const isCaution = cautionRow === i;
                  const isMobileVisible = HIGH_INTENT_ROWS.includes(i) || i === 1;
                  
                  return (
                    <motion.tr
                      key={i}
                      className={`border-b border-gray-100 ${
                        isCaution ? "bg-amber-50" : isHighIntent ? "bg-green-50" : ""
                      } ${!isMobileVisible ? "hidden md:table-row" : ""}`}
                      animate={{ 
                        backgroundColor: isCaution 
                          ? "#fffbeb" 
                          : isHighIntent 
                            ? "#f0fdf4" 
                            : "#ffffff" 
                      }}
                    >
                      <td className="px-2 py-1 text-gray-900">{contact.name}</td>
                      <td className="px-2 py-1 text-gray-600">{contact.company}</td>
                      <td className="px-2 py-1">
                        {isCaution ? (
                          <span className="text-amber-600 bg-amber-100 px-1 py-0.5 rounded text-[8px]">needs action</span>
                        ) : isHighIntent ? (
                          <span className="text-green-600 bg-green-100 px-1 py-0.5 rounded text-[8px]">high intent</span>
                        ) : (
                          <span className="text-gray-500 bg-gray-100 px-1 py-0.5 rounded text-[8px]">pending</span>
                        )}
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="px-2 py-1.5 border-t border-gray-200 bg-gray-50 flex items-center gap-4 text-[9px] text-gray-500">
            <button className="flex items-center gap-1 hover:text-gray-700">
              <Download className="w-3 h-3" />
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
  );
}
