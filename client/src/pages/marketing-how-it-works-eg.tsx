import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Megaphone, ArrowLeft, ArrowDown, MessageSquare, CheckCircle, Send, Sparkles, MessageCircle, RefreshCw, Lightbulb, TrendingUp, Database, Users, BarChart3 } from "lucide-react";
import { SiShopify, SiHubspot, SiSalesforce } from "react-icons/si";

function BrandLogoPill({ name, Logo, bgColor, delay }: { name: string; Logo: any; bgColor: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.3 }}
      className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl ${bgColor} shadow-sm border border-gray-100`}
    >
      <Logo className="w-5 h-5" />
      <span className="text-xs font-medium text-gray-700">{name}</span>
    </motion.div>
  );
}

function ConversationExample() {
  const [step, setStep] = useState(0);
  const chatRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => (prev + 1) % 6);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [step]);

  const messages = [
    { from: "grunt", text: "أهلاً أحمد! شوفنا إنك اشتريت القهوة الإثيوبية من أسبوعين. عجبتك؟" },
    { from: "customer", name: "أحمد", text: "آه حلوة بس كانت حادقة شوية ليا" },
    { from: "grunt", text: "شكراً للصراحة! كنت بتفضل حاجة أخف أو أكثر حلاوة؟" },
    { from: "customer", name: "أحمد", text: "أيوه بالظبط، حاجة زي القهوة الكولومبية" },
    { from: "grunt", text: "فهمت! لو جربنا مزيج أخف المرة الجاية هتكون مهتم؟" },
    { from: "customer", name: "أحمد", text: "أكيد، وخصوصاً لو فيه عرض" },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-5 max-w-md" dir="rtl">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <span className="text-sm font-medium text-gray-700">وكيل البحث</span>
        <span className="flex items-center gap-1 text-xs text-purple-600">
          <span className="w-2 h-2 rounded-full bg-purple-500"></span>
          بيجمع رؤى
        </span>
      </div>
      
      <div ref={chatRef} className="space-y-3 h-64 overflow-y-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {messages.slice(0, step + 1).map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {msg.from === 'grunt' ? (
              <div className="bg-purple-50 rounded-xl p-3 border border-purple-100">
                <span className="text-xs font-medium text-purple-600 mb-1 block">Grunt AI</span>
                <p className="text-sm text-gray-800">{msg.text}</p>
              </div>
            ) : (
              <div className="bg-gray-800 rounded-xl p-3 mr-6">
                <span className="text-xs text-gray-400 mb-1 block">{msg.name}</span>
                <p className="text-sm text-white">{msg.text}</p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
      
      <div className="mt-5 pt-4 border-t border-gray-100">
        {step >= 5 ? (
          <span className="text-sm text-purple-600 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            رؤية: العملاء يفضلوا المزيج الأخف
          </span>
        ) : (
          <div className="flex items-center justify-between text-gray-400">
            <span className="text-sm">بيجمع الملاحظات...</span>
            <Send className="w-4 h-4" />
          </div>
        )}
      </div>
    </div>
  );
}

function SimpleFlowDiagram() {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6" dir="rtl">
      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mb-2">
            <Database className="w-8 h-8 text-gray-600" />
          </div>
          <p className="text-sm font-medium text-gray-900">قائمة العملاء</p>
          <p className="text-xs text-gray-500">CRM أو ملف CSV</p>
        </div>
        
        <ArrowLeft className="w-6 h-6 text-gray-300 hidden md:block" />
        <ArrowDown className="w-6 h-6 text-gray-300 md:hidden" />
        
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-purple-100 flex items-center justify-center mb-2 ring-2 ring-purple-400 ring-offset-2">
            <Sparkles className="w-8 h-8 text-purple-600" />
          </div>
          <p className="text-sm font-medium text-gray-900">Grunt AI</p>
          <p className="text-xs text-gray-500">بيسأل أسئلة ذكية</p>
        </div>
        
        <ArrowLeft className="w-6 h-6 text-gray-300 hidden md:block" />
        <ArrowDown className="w-6 h-6 text-gray-300 md:hidden" />
        
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center mb-2">
            <MessageCircle className="w-8 h-8 text-green-600" />
          </div>
          <p className="text-sm font-medium text-gray-900">محادثات حقيقية</p>
          <p className="text-xs text-gray-500">واتساب، SMS</p>
        </div>
        
        <ArrowLeft className="w-6 h-6 text-gray-300 hidden md:block" />
        <ArrowDown className="w-6 h-6 text-gray-300 md:hidden" />
        
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center mb-2">
            <BarChart3 className="w-8 h-8 text-amber-600" />
          </div>
          <p className="text-sm font-medium text-gray-900">رؤى ملخصة</p>
          <p className="text-xs text-gray-500">جاهزة للتنفيذ</p>
        </div>
      </div>
    </div>
  );
}

export default function MarketingHowItWorksEg() {
  const insights = [
    { icon: Lightbulb, text: "٦٨٪ من العملاء بيفضلوا القهوة الأخف - الحادقة مش عاجباهم", color: "text-amber-600 bg-amber-50" },
    { icon: TrendingUp, text: "العملاء مستعدين يدفعوا ١٥٪ أكتر لو المزيج مخصص ليهم", color: "text-emerald-600 bg-emerald-50" },
    { icon: CheckCircle, text: "أضف خيار 'مزيج خفيف' وقدمه للعملاء اللي اشتكوا من الحدة", color: "text-blue-600 bg-blue-50" },
  ];

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="rtl">
      <NavbarAr region="eg" />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Megaphone className="w-4 h-4" />
              لفرق التسويق
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              إزاي بيشتغل
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              شوف إزاي Grunt بيجمع رؤى حقيقية من آلاف العملاء من خلال محادثات طبيعية.
            </p>
          </section>

          <section className="mb-16">
            <SimpleFlowDiagram />
          </section>

          <section className="mb-16">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <h2 className="font-bold tracking-tight text-3xl text-gray-900">
                  اربط قاعدة العملاء بتاعتك
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  ارفع قائمة العملاء من الـ CRM بتاعك أو ملف CSV. Grunt بيفهم السياق ويبدأ محادثات شخصية.
                </p>
                <div className="flex flex-wrap gap-2">
                  <BrandLogoPill name="Shopify" Logo={SiShopify} bgColor="bg-green-50" delay={0} />
                  <BrandLogoPill name="HubSpot" Logo={SiHubspot} bgColor="bg-orange-50" delay={0.1} />
                  <BrandLogoPill name="Salesforce" Logo={SiSalesforce} bgColor="bg-blue-50" delay={0.2} />
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-purple-700">رؤى مستخرجة</span>
                </div>
                <div className="space-y-2">
                  {insights.map((insight, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.2 }}
                      className={`text-xs px-3 py-3 rounded-xl flex items-start gap-2 ${insight.color}`}
                    >
                      <insight.icon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>{insight.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="order-2 lg:order-1">
                <ConversationExample />
              </div>
              <div className="order-1 lg:order-2 space-y-6">
                <h2 className="font-bold tracking-tight text-3xl text-gray-900">
                  محادثات بتكشف الحقيقة
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  الذكاء الاصطناعي بيسأل أسئلة متابعة بناءً على الردود. بيحفر أعمق لما حاجة مثيرة تطلع. بيجمع رؤى مش هتلاقيها في أي استبيان.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">أسئلة شخصية لكل عميل</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">متابعة ذكية بناءً على الردود</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-gray-700">تلخيص أوتوماتيكي للرؤى</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-8 md:p-12 text-white">
              <h2 className="font-bold tracking-tight text-3xl mb-6">النتائج بتتكلم</h2>
              <div className="grid md:grid-cols-3 gap-8 text-center">
                <div>
                  <p className="text-4xl font-bold tracking-tight mb-2">٩٢٪</p>
                  <p className="text-purple-100">معدل استجابة</p>
                </div>
                <div>
                  <p className="text-4xl font-bold tracking-tight mb-2">٥٠٠+</p>
                  <p className="text-purple-100">محادثة في ساعات</p>
                </div>
                <div>
                  <p className="text-4xl font-bold tracking-tight mb-2">١٠x</p>
                  <p className="text-purple-100">أسرع من الاستبيانات</p>
                </div>
              </div>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">جاهز تفهم العملاء بتوعك؟</h2>
            <p className="text-gray-600 mb-8">ابدأ تجمع رؤى حقيقية النهارده.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/eg/marketing">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-8">
                  <ArrowLeft className="w-4 h-4 ml-2" />
                  ابدأ الآن
                </Button>
              </Link>
              <Link href="/eg/marketing/use-cases">
                <Button size="lg" variant="outline" className="rounded-xl px-8">
                  شوف حالات الاستخدام
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <FooterAr region="eg" />
    </div>
  );
}
