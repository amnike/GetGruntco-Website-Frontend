import { useState, useEffect, useCallback } from "react";

type Message = {
  id: string;
  from: "Agent" | "Customer" | "Action";
  label?: string;
  content: string;
  isAction?: boolean;
};

const script: Message[] = [
  { id: "1", from: "Agent", content: "أهلاً سارة! إيه أخبار برنامج الفيتنس اللي كنتي مهتمة بيه؟" },
  { id: "2", from: "Customer", label: "سارة", content: "أهلاً! أنا عايزاه بس ٢٩٩ دولار كتير عليا دلوقتي..." },
  { id: "3", from: "Agent", content: "فاهم طبعاً. طب لو نقسمها على ٣ شهور؟ يعني حوالي ١٠٠ دولار في الشهر." },
  { id: "4", from: "Customer", label: "سارة", content: "آه كده حلو! أيوه موافقة." },
  { id: "5", from: "Action", content: "💡 تم حل الاعتراض: السعر ← خطة تقسيط", isAction: true },
  { id: "6", from: "Agent", content: "تمام! استنيني أعملك لينك الدفع..." },
  { id: "7", from: "Action", content: "🔗 بيتم إنشاء لينك الدفع...", isAction: true },
  { id: "8", from: "Agent", content: "اتفضلي: pay.grunt.co/sarah-fitness-plan" },
  { id: "9", from: "Customer", label: "سارة", content: "خلاص دفعت! 🎉" },
  { id: "10", from: "Action", content: "💰 تم استلام الدفع: ١٠٠ دولار (١ من ٣)", isAction: true },
  { id: "11", from: "Agent", content: "تمام وصلني! هتلاقي الإيميل فيه كل حاجة 💪" },
  { id: "12", from: "Action", content: "✅ تم الطلب — إيميل الترحيب اتبعت", isAction: true },
];

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export function SalesConversationDemoEg() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [typingText, setTypingText] = useState("");

  const runDemo = useCallback(async () => {
    setMessages([]);
    setTypingText("");
    await sleep(800);

    for (let i = 0; i < script.length; i++) {
      const msg = script[i];

      if (msg.from === "Agent") {
        for (let j = 0; j <= msg.content.length; j++) {
          setTypingText(msg.content.slice(0, j));
          await sleep(18);
        }
        await sleep(200);
        setTypingText("");
      }

      setMessages(prev => [...prev, msg]);
      
      if (msg.isAction) {
        await sleep(600);
      } else {
        await sleep(msg.from === "Agent" ? 700 : 900);
      }
    }

    await sleep(2500);
    runDemo();
  }, []);

  useEffect(() => {
    runDemo();
    return () => {
      setMessages([]);
      setTypingText("");
    };
  }, []);

  const displayMessages = messages.slice(-5);

  return (
    <div className="bg-gray-50 rounded-2xl p-5 border border-gray-200 select-none h-[420px] flex flex-col overflow-hidden" dir="rtl">
      <div className="flex items-center gap-2 mb-4 flex-shrink-0">
        <div className="w-3 h-3 rounded-full bg-red-400"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
        <div className="w-3 h-3 rounded-full bg-green-400"></div>
        <span className="mr-2 text-xs text-gray-400">وكيل المبيعات</span>
        <span className="text-emerald-500 text-xs mr-1">● مباشر</span>
      </div>
      
      <div className="flex-1 flex flex-col justify-end overflow-hidden mb-4">
        <div className="space-y-2.5">
          {displayMessages.map((msg) => {
            if (msg.isAction) {
              return (
                <div key={msg.id} className="flex justify-center">
                  <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 text-xs text-amber-800">
                    {msg.content}
                  </div>
                </div>
              );
            }
            
            const isAgent = msg.from === "Agent";
            return (
              <div key={msg.id} className={`flex ${isAgent ? "justify-start" : "justify-end"}`}>
                <div className={`max-w-[80%] ${isAgent ? "order-2" : "order-1"}`}>
                  {!isAgent && msg.label && (
                    <div className="text-[10px] text-gray-400 mb-0.5 text-left">{msg.label}</div>
                  )}
                  <div className={`rounded-2xl px-3.5 py-2 text-sm ${
                    isAgent 
                      ? "bg-gray-200 text-gray-800 rounded-tr-sm" 
                      : "bg-emerald-500 text-white rounded-tl-sm"
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-start gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 flex-shrink-0">
        <p className="flex-1 text-xs bg-transparent text-gray-800 min-w-0 break-words whitespace-pre-wrap text-right">
          {typingText || <span className="text-gray-400">الوكيل بيتم الصفقة...</span>}
        </p>
        <div className="w-6 h-6 bg-gray-900 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 mt-3 flex-shrink-0">
        <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center">
          <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          </svg>
        </div>
        <span className="text-[10px] text-gray-400">واتساب</span>
      </div>
    </div>
  );
}
