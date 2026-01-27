import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Users, MessageSquare, BarChart3, Settings, Paperclip, Search, Radio, FileText, Target, Sparkles } from "lucide-react";

type Respondent = {
  name: string;
  segment: string;
  location: string;
  status: "pending" | "contacted" | "responded";
};

const respondents: Respondent[] = [
  { name: "Maria Garcia", segment: "Gen Z", location: "Los Angeles, CA", status: "pending" },
  { name: "James Chen", segment: "Millennials", location: "New York, NY", status: "pending" },
  { name: "Sofia Rodriguez", segment: "Gen Z", location: "Miami, FL", status: "pending" },
  { name: "Michael Brown", segment: "Health Focus", location: "Austin, TX", status: "pending" },
  { name: "Emma Wilson", segment: "Millennials", location: "Chicago, IL", status: "pending" },
  { name: "David Kim", segment: "Fitness", location: "Seattle, WA", status: "pending" },
  { name: "Olivia Taylor", segment: "Gen Z", location: "Denver, CO", status: "pending" },
  { name: "Lucas Martinez", segment: "Health Focus", location: "Phoenix, AZ", status: "pending" },
  { name: "Ava Johnson", segment: "Millennials", location: "Boston, MA", status: "pending" },
  { name: "Noah Davis", segment: "Fitness", location: "Portland, OR", status: "pending" },
];

const INTERESTED_ROWS = [0, 2, 4, 6, 8];

type Message = {
  id: string;
  from: "human" | "agent";
  content: string;
  time: string;
};

export function MarketingCampaignMockup() {
  const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");
  const [isAgentTyping, setIsAgentTyping] = useState(false);
  const [highlightedRows, setHighlightedRows] = useState<number[]>([]);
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
        setTypingText(text.slice(0, i));
        await sleep(speed);
      }
      await sleep(400);
      setTypingText("");
    };

    const addAgentMessage = async (content: string, time: string, id: string) => {
      setIsAgentTyping(true);
      await sleep(1500);
      setIsAgentTyping(false);
      setVisibleMessages(prev => [...prev, { id, from: "agent", content, time }]);
    };

    const addHumanMessage = async (content: string, time: string, id: string, typeSpeed: number = 30) => {
      await typeMessage(content, typeSpeed);
      setVisibleMessages(prev => [...prev, { id, from: "human", content, time }]);
    };

    const runAnimation = async () => {
      setVisibleMessages([]);
      setTypingText("");
      setHighlightedRows([]);
      setIsAgentTyping(false);
      userScrolledRef.current = false;

      await sleep(1500);

      await addAgentMessage(
        "Hi! I'm ready to help with your market research. What product or campaign are you exploring?",
        "2:15 PM",
        "1"
      );

      await sleep(2000);

      await addHumanMessage(
        "We're launching a new zero-sugar energy drink. Need to understand what Gen Z and Millennials think about the energy drink market.",
        "2:16 PM",
        "2",
        22
      );

      await sleep(1800);

      await addAgentMessage(
        "Great! What specific insights are you looking for? Brand perception, flavor preferences, purchase drivers?",
        "2:16 PM",
        "3"
      );

      await sleep(2000);

      await addHumanMessage(
        "Focus on: why they choose certain brands, what would make them try something new, and price sensitivity. Also ask about health concerns.",
        "2:17 PM",
        "4",
        25
      );

      await sleep(1800);

      await addAgentMessage(
        "Perfect. I'll start conversations with your panel of 2,500 consumers now. Expect initial insights within hours.",
        "2:17 PM",
        "5"
      );

      await sleep(3000);

      for (const rowIndex of INTERESTED_ROWS) {
        setHighlightedRows(prev => [...prev, rowIndex]);
        await sleep(600);
      }

      await sleep(1500);

      await addAgentMessage(
        "Early signal: 67% say they'd switch brands for a healthier option. Price sensitivity is lower than expected—they'll pay 20% more for 'clean ingredients'.",
        "2:45 PM",
        "6"
      );
    };

    runAnimation();
  }, []);

  return (
    <div style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
      <div className="bg-[#faf9f7] rounded-xl shadow-lg border border-gray-200 flex flex-col md:flex-row h-auto md:h-[400px] md:max-w-2xl mx-auto md:mx-0" style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden md:flex bg-white border-r border-gray-200 flex-col items-center py-3 gap-2 flex-shrink-0" style={{ width: '40px' }}>
          <div className="w-6 h-6 rounded-md bg-purple-600 flex items-center justify-center">
            <Target className="w-3 h-3 text-white" />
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

        {/* Left Panel - Chat - Full width on mobile, fixed width on desktop */}
        <div className="bg-[#faf9f7] border-b md:border-b-0 md:border-r border-gray-200 flex flex-col p-2.5 h-[280px] md:h-auto overflow-hidden min-w-0 w-full md:w-[280px] md:flex-shrink-0">
        <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
          <div className="w-6 h-6 rounded-md bg-red-100 flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-red-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="text-[11px] font-semibold text-gray-900 truncate">Coca-Cola Research</h3>
              <span className="flex items-center gap-0.5 text-[8px] text-green-600 bg-green-50 px-1 py-0.5 rounded-full">
                <Radio className="w-2 h-2" />
                Live
              </span>
            </div>
            <p className="text-[9px] text-gray-500 truncate">New product launch</p>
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
              {typingText || <span className="text-gray-400">Describe your research goals...</span>}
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

        {/* Right Panel - Respondent Table - Stacked below on mobile */}
        <div className="flex flex-1 flex-col bg-white min-h-[180px] md:min-h-0 md:h-auto">
        <div className="px-2.5 py-2 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-gray-500" />
            <span className="text-[11px] font-medium text-gray-900">Consumer Panel</span>
            <span className="text-[9px] text-gray-500 bg-gray-100 px-1 py-0.5 rounded">2,500</span>
          </div>
          <div className="relative">
            <Search className="absolute left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400" />
            <input className="w-20 pl-5 pr-1.5 py-0.5 text-[9px] border border-gray-200 rounded bg-gray-50" placeholder="Search..." />
          </div>
        </div>

        <div className="h-[110px] md:h-auto md:flex-1 overflow-y-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <table className="w-full text-[9px]">
            <thead className="bg-gray-50 sticky top-0">
              <tr className="text-left text-gray-500">
                <th className="px-2 py-1.5 font-medium">Name</th>
                <th className="px-2 py-1.5 font-medium">Segment</th>
                <th className="px-2 py-1.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {respondents.map((respondent, i) => (
                <motion.tr
                  key={i}
                  className={`border-b border-gray-100 ${highlightedRows.includes(i) ? "bg-green-50" : ""}`}
                  animate={{ backgroundColor: highlightedRows.includes(i) ? "#f0fdf4" : "#ffffff" }}
                >
                  <td className="px-2 py-1 text-gray-900">{respondent.name}</td>
                  <td className="px-2 py-1 text-gray-600">{respondent.segment}</td>
                  <td className="px-2 py-1">
                    {highlightedRows.includes(i) ? (
                      <span className="text-green-600 bg-green-100 px-1 py-0.5 rounded text-[8px]">Responded</span>
                    ) : (
                      <span className="text-gray-500 bg-gray-100 px-1 py-0.5 rounded text-[8px]">Pending</span>
                    )}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-2 py-1.5 border-t border-gray-200 bg-gray-50 flex items-center justify-between text-[9px]">
          <span className="text-gray-500"><strong className="text-gray-900">{highlightedRows.length * 500}</strong> responses</span>
          <span className="text-gray-500">Avg: <strong className="text-gray-900">4.2 min</strong></span>
        </div>
      </div>
      </div>
    </div>
  );
}
