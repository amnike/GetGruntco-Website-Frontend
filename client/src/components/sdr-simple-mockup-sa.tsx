import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Users, MessageSquare, BarChart3, Settings, Paperclip, Search, Radio, Zap, Download } from "lucide-react";

type Contact = {
  name: string;
  company: string;
  status: "pending" | "high_intent" | "action";
};

const contacts: Contact[] = [
  { name: "محمد الأحمد", company: "بنك الراجحي", status: "pending" },
  { name: "سارة الحسن", company: "stc", status: "pending" },
  { name: "أحمد العلي", company: "البنك الأهلي", status: "pending" },
  { name: "نورة المحمود", company: "موبايلي", status: "pending" },
  { name: "كريم السمير", company: "زين السعودية", status: "pending" },
  { name: "هدى الإبراهيم", company: "بنك الرياض", status: "pending" },
  { name: "يوسف الخالد", company: "البنك السعودي الفرنسي", status: "pending" },
  { name: "فاطمة العمر", company: "بنك البلاد", status: "pending" },
  { name: "عمر الفاروق", company: "بنك الجزيرة", status: "pending" },
  { name: "مريم الحسين", company: "مدى", status: "pending" },
];

const HIGH_INTENT_ROWS = [0, 2, 5, 8];
const CAUTION_ROW = 5;

type Message = {
  id: string;
  from: "human" | "agent";
  content: string;
  time: string;
};

export function SDRSimpleMockupSa() {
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
        "هلا! أنا جاهز أساعدك. وش تبي أعرفه من جهات الاتصال حقتك اليوم؟",
        "١٠:٣٢ ص",
        "1"
      );

      await sleep(2500);

      await addHumanMessage(
        "نحن نبيع برامج معالجة المدفوعات. تواصل مع المدراء الماليين هذولا واعرف مين مو راضي عن معالج المدفوعات الحالي ومستعد يغير.",
        "١٠:٣٣ ص",
        "2",
        25
      );

      await sleep(2000);

      await addAgentMessage(
        "تمام. في نقاط ألم معينة تبيني أركز عليها؟ مثل الرسوم العالية، التسويات البطيئة، أو مشاكل التكامل؟",
        "١٠:٣٣ ص",
        "3"
      );

      await sleep(2500);

      await addHumanMessage(
        "ركّز على الرسوم ومشاكل التكامل. كمان شوف لو يخططون لأي تغييرات في البرامج قريب.",
        "١٠:٣٤ ص",
        "4",
        30
      );

      await sleep(2000);

      await addAgentMessage(
        "تمام. بأبدأ محادثات مع كل الـ ١٠٠ جهة اتصال الحين. استنى لحظة...",
        "١٠:٣٤ ص",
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
        "خلصت! تكلمت مع ٣٠ جهة اتصال لين الحين. علّمت ٤ بنية عالية — زهقانين من الرسوم ومستعدين يغيرون.",
        "١٠:٤١ ص",
        "6"
      );

      await sleep(3000);

      await addHumanMessage(
        "هذا مشروع تجريبي. ما يضايقني لو تتعامل مع المبيعات بنفسك.",
        "١٠:٤٢ ص",
        "7",
        35
      );

      await sleep(2000);

      await addAgentMessage(
        "بأبدأ حالاً. بأبدأ محادثات مبيعات مع العملاء ذوي النية العالية الحين...",
        "١٠:٤٢ ص",
        "8"
      );

      await sleep(5000);

      setCautionRow(CAUTION_ROW);

      await sleep(1000);

      const discountContact = contacts[CAUTION_ROW];
      await addAgentMessage(
        `${discountContact.name} من ${discountContact.company} يبي يلتزم، بس يطلب خصم. وش أقصى نسبة خصم مسموح لي أعرضها؟`,
        "١٠:٤٨ ص",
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
    <div style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }} dir="rtl">
      <div className="bg-[#faf9f7] rounded-xl shadow-lg border border-gray-200 flex flex-col md:flex-row h-[560px] md:h-[400px] md:max-w-2xl mx-auto md:mx-0" style={{ width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden md:flex bg-white border-l border-gray-200 flex-col items-center py-3 gap-2 flex-shrink-0 order-last" style={{ width: '40px' }}>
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
        <div className="bg-[#faf9f7] border-b md:border-b-0 md:border-l border-gray-200 flex flex-col p-2.5 h-[280px] md:h-full overflow-hidden min-w-0 w-full md:w-[280px] md:flex-shrink-0">
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
            <div className="w-6 h-6 rounded-md bg-emerald-100 flex items-center justify-center">
              <Zap className="w-3 h-3 text-emerald-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="text-[11px] font-semibold text-gray-900 truncate">حملة Q4 الصادرة</h3>
                <span className="flex items-center gap-0.5 text-[8px] text-green-600 bg-green-50 px-1 py-0.5 rounded-full">
                  <Radio className="w-2 h-2" />
                  مباشر
                </span>
              </div>
              <p className="text-[9px] text-gray-500 truncate">برامج الدفع • التواصل مع المدراء الماليين</p>
            </div>
          </div>

          <div 
            ref={messagesContainerRef}
            onScroll={handleScroll}
            className="flex-1 space-y-2.5 overflow-y-auto overflow-x-hidden min-h-0 w-full scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', maxHeight: 'calc(100% - 80px)' }}
          >
            <AnimatePresence mode="sync">
              {visibleMessages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  layout={false}
                  className="w-full overflow-hidden"
                >
                  {msg.from === "agent" ? (
                    <>
                      <div className="bg-purple-100 text-gray-800 rounded-2xl rounded-tr-sm p-2.5" style={{ maxWidth: '100%', wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                        <p className="text-[11px] leading-relaxed" style={{ wordBreak: 'break-word', overflowWrap: 'break-word', whiteSpace: 'normal' }}>{msg.content}</p>
                      </div>
                      <p className="text-[9px] text-gray-400 mt-0.5">{msg.time}</p>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-start">
                        <div className="bg-emerald-500 text-white rounded-2xl rounded-tl-sm p-2.5" style={{ maxWidth: '95%', wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                          <p className="text-[11px] leading-relaxed" style={{ wordBreak: 'break-word', overflowWrap: 'break-word', whiteSpace: 'normal' }}>{msg.content}</p>
                        </div>
                      </div>
                      <p className="text-[9px] text-gray-400 text-left mt-0.5">{msg.time}</p>
                    </>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isAgentTyping && (
              <div className="bg-purple-100 rounded-2xl rounded-tr-sm px-3 py-2 inline-block">
                <div className="flex gap-1">
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-purple-400" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0 }} />
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-purple-400" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }} />
                  <motion.div className="w-1.5 h-1.5 rounded-full bg-purple-400" animate={{ y: [0, -3, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="mt-2 flex-shrink-0">
            <div className="bg-white rounded-xl border border-gray-200 px-2.5 py-1.5 flex items-start gap-2 min-h-[36px]">
              <button className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                <Send className="w-3 h-3 text-white" />
              </button>
              <button className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                <Paperclip className="w-3 h-3 text-gray-500" />
              </button>
              <p className="flex-1 text-[11px] text-gray-800 min-w-0 break-words whitespace-pre-wrap text-right">
                {typingText || <span className="text-gray-400">عط تعليمات لوكيل SDR حقك...</span>}
                {typingText && <motion.span className="inline-block w-0.5 h-3 bg-gray-800 mr-0.5 align-middle" animate={{ opacity: [1, 0] }} transition={{ duration: 0.5, repeat: Infinity }} />}
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel - Contacts Table */}
        <div className="flex flex-col bg-white h-[280px] md:flex-1 md:h-auto">
          <div className="px-2.5 py-2 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-gray-500" />
              <span className="text-[11px] font-medium text-gray-900">جهات الاتصال</span>
              <span className="text-[9px] text-gray-500 bg-gray-100 px-1 py-0.5 rounded">١٠٠</span>
            </div>
            <div className="relative">
              <Search className="absolute right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 text-gray-400" />
              <input className="w-20 pr-5 pl-1.5 py-0.5 text-[9px] border border-gray-200 rounded bg-gray-50" placeholder="بحث..." />
            </div>
          </div>

          <div className="flex-1 overflow-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <table className="w-full text-[9px]">
              <thead className="bg-gray-50 sticky top-0">
                <tr className="text-right text-gray-500">
                  <th className="px-2 py-1.5 font-medium">الاسم</th>
                  <th className="px-2 py-1.5 font-medium">الشركة</th>
                  <th className="px-2 py-1.5 font-medium">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact, i) => {
                  const isHighIntent = highlightedRows.includes(i);
                  const isCaution = cautionRow === i;
                  
                  return (
                    <motion.tr
                      key={i}
                      className={`border-b border-gray-100 ${
                        isCaution ? "bg-amber-50" : isHighIntent ? "bg-green-50" : ""
                      }`}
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
                          <span className="text-amber-600 bg-amber-100 px-1 py-0.5 rounded text-[8px]">يحتاج إجراء</span>
                        ) : isHighIntent ? (
                          <span className="text-green-600 bg-green-100 px-1 py-0.5 rounded text-[8px]">نية عالية</span>
                        ) : (
                          <span className="text-gray-500 bg-gray-100 px-1 py-0.5 rounded text-[8px]">معلق</span>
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
              تصدير
            </button>
            <span className="text-gray-300">|</span>
            <span>{highlightedRows.length} نية عالية</span>
            <span className="text-gray-300">|</span>
            <span>{cautionRow !== null ? '١ يحتاج إجراء' : '٠ يحتاج إجراء'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
