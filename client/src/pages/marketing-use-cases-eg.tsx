import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Megaphone, ShoppingBag, Rocket, RefreshCw, Target, Sparkles, ArrowLeft, CheckCircle, AlertTriangle, Lightbulb, TrendingUp, Zap, MessageCircle, Users } from "lucide-react";

function UseCaseCard({ 
  icon: Icon, 
  iconColor,
  title, 
  frustration,
  reality,
  withGrunt,
  result 
}: { 
  icon: any;
  iconColor: string;
  title: string;
  frustration: string;
  reality: string;
  withGrunt: string;
  result: string;
}) {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden"
      layout
    >
      <div 
        className="p-6 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start gap-4">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`}>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="font-bold tracking-tight text-xl text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{frustration}</p>
          </div>
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${iconColor}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
      </div>
      
      {expanded && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-6 pb-6 pt-2 border-t border-gray-100"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-red-50 rounded-xl p-5 border border-red-100">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <span className="text-sm font-semibold text-red-800">الواقع</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{reality}</p>
            </div>
            <div className="bg-green-50 rounded-xl p-5 border border-green-100">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-4 h-4 text-green-600" />
                <span className="text-sm font-semibold text-green-800">مع Grunt</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">{withGrunt}</p>
            </div>
          </div>
          <div className="mt-4 bg-purple-50 rounded-xl p-4 border border-purple-100">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-gray-800"><strong>النتيجة:</strong> {result}</p>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

function MiniConversationDemo() {
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setStep(prev => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const flow = [
    { icon: Users, text: "العميل: لسه اشترى", color: "bg-green-100 text-green-700" },
    { icon: MessageCircle, text: "Grunt: 'إيه اللي خلاك تختارنا؟'", color: "bg-purple-100 text-purple-700" },
    { icon: MessageCircle, text: "العميل: 'الفيديوهات التعليمية!'", color: "bg-gray-100 text-gray-700" },
    { icon: Lightbulb, text: "رؤية: ابدأ بالتعليمات", color: "bg-yellow-100 text-yellow-700" },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircle className="w-4 h-4 text-purple-600" />
        <span className="text-xs font-medium text-gray-600">بحث مباشر</span>
      </div>
      <div className="space-y-2">
        {flow.slice(0, step + 1).map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            layout={false}
            className={`text-xs px-3 py-2 rounded-lg flex items-center gap-2 ${item.color}`}
          >
            <item.icon className="w-3 h-3" />
            <span>{item.text}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function FounderStory() {
  return (
    <div className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-3xl p-8 md:p-12 text-white mb-16">
      <div className="grid lg:grid-cols-5 gap-8 items-center">
        <div className="lg:col-span-3">
          <p className="text-purple-300 text-sm mb-4">الكلام ده ممكن يكون مألوف...</p>
          <blockquote className="font-bold tracking-tight text-2xl md:text-3xl leading-relaxed mb-6">
            "بدأت أبيع العسل لأني بحبه. بس مكنش عندي فكرة العملاء فعلاً عايزين إيه. جربت 'عضوي'، جربت 'خام'، جربت 'محلي'. مفيش حاجة نجحت. كنت هستسلم لما أخيراً... سألتهم. طلع عايزين يعرفوا اسم النحّال الفعلي. مين كان يعرف؟"
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-lg font-bold">🍯</span>
            </div>
            <div>
              <p className="font-medium">مؤسس مشروع صغير</p>
              <p className="text-purple-300 text-sm">اكتشف التمركز من خلال رؤى العملاء</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2">
          <MiniConversationDemo />
        </div>
      </div>
    </div>
  );
}

export default function MarketingUseCasesEg() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="rtl">
      <NavbarAr region="eg" />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Megaphone className="w-4 h-4" />
              لفرق التسويق والمؤسسين
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              ألم إنك مش عارف<br />إيه اللي العملاء عايزينه
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              مش غبي. مش كسلان. بس مفيش وقت تتكلم مع ٥٠٠ عميل. فبتخمن. وأحياناً التخمين بيكلفك كل حاجة.
            </p>
          </section>

          <FounderStory />

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-2 text-center">الكلام ده مألوف؟</h2>
            <p className="text-gray-600 text-center mb-8">اضغط على كل سيناريو عشان تشوف إزاي بيتطور</p>
            
            <div className="space-y-4">
              <UseCaseCard 
                icon={Megaphone}
                iconColor="bg-purple-100 text-purple-600"
                title="معضلة إعادة التمركز"
                frustration="عايز تغير تمركز منتجك بس مش عارف إيه اللي هيخلي الناس يشتروا."
                reality="بتقضي شهور في مجموعات التركيز واستبيانات ما بتديك إجابات واضحة. بتحصل على آراء متضاربة ومش عارف مين تصدق."
                withGrunt="Grunt بيسأل مئات العملاء الفعليين عن تجربتهم، إيه اللي جذبهم، وإيه اللي كان هيخليهم مايشتروش."
                result="بتفهم بالظبط إيه الكلمات والتمركز اللي بيتردد صداه. بتوقف التخمين وتبدأ تعمل حملات بثقة."
              />
              
              <UseCaseCard 
                icon={ShoppingBag}
                iconColor="bg-pink-100 text-pink-600"
                title="لغز ولاء العملاء"
                frustration="العملاء بتاعك بيرجعوا، بس مش فاهم ليه بيفضلوك على المنافسين."
                reality="التحليلات بتوريك إنهم بيشتروا، بس مش بتقولك ليه. مش عارف إيه اللي تقويه أو تحافظ عليه."
                withGrunt="Grunt بيعمل محادثات مع العملاء الموالين عشان يفهم إيه اللي بيخليهم يرجعوا - وإيه اللي ممكن يخليهم يمشوا."
                result="بتكتشف المميزات والخدمات الخفية اللي بتخلي العملاء موالين وتقدر تبني عليها."
              />
              
              <UseCaseCard 
                icon={Rocket}
                iconColor="bg-blue-100 text-blue-600"
                title="تسعير المنتج الجديد"
                frustration="هتطلق منتج جديد بس مش عارف السعر اللي السوق مستعد يدفعه."
                reality="بتقارن بالمنافسين أو بتخمن. ممكن تسعر أقل وتخسر فلوس، أو أعلى وتفقد العملاء."
                withGrunt="Grunt بيسأل العملاء المحتملين عن استعدادهم للدفع، وإيه اللي يبرر السعر الأعلى ليهم."
                result="بتطلق بسعر مدعوم ببيانات فعلية مش تخمينات، وبتعرف إيه الميزات اللي تستاهل الـ premium."
              />
              
              <UseCaseCard 
                icon={RefreshCw}
                iconColor="bg-green-100 text-green-600"
                title="إعادة تنشيط العملاء النايمين"
                frustration="عندك عملاء اشتروا مرة ومرجعوش. مش عارف ليه أو إزاي ترجعهم."
                reality="بتبعت إيميلات عامة مش بتجيب نتيجة. كل عميل ممكن يكون مشي لسبب مختلف."
                withGrunt="Grunt بيسأل العملاء النايمين إيه اللي حصل وإيه اللي ممكن يرجعهم - بمحادثة طبيعية مش استبيان."
                result="بتفهم أنماط الـ churn الحقيقية وبتقدر تعمل حملات مستهدفة ترجع العملاء المناسبين."
              />
              
              <UseCaseCard 
                icon={Target}
                iconColor="bg-amber-100 text-amber-600"
                title="تحسين الحملات الإعلانية"
                frustration="الإعلانات بتجيب clicks بس مش conversions. مش فاهم إيه اللي الناس بتتوقعه لما بتضغط."
                reality="A/B testing بيقولك إيه أحسن بس مش ليه. بتفضل تخمن التحسين اللي ممكن يشتغل."
                withGrunt="Grunt بيسأل الناس اللي ضغطت على الإعلان إيه اللي توقعوه، وإيه اللي خيب أملهم لما وصلوا."
                result="بتفهم الفجوة بين وعد الإعلان والتجربة الفعلية، وبتعرف إزاي تسدها."
              />
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-8 md:p-12 text-white">
              <h2 className="font-bold tracking-tight text-3xl mb-6">بنينا ده لأننا كنا محتاجينه</h2>
              <p className="text-purple-100 max-w-3xl mb-6 leading-relaxed">
                كنا بنعمل نفس الأخطاء. بنطلق حملات بناءً على حدس. بنبني ميزات محدش طلبها. بنسعر منتجات بالتخمين. كنا نعرف إن الإجابات موجودة عند العملاء - بس مفيش وقت نسأل كل واحد.
              </p>
              <p className="text-purple-100 max-w-3xl mb-6 leading-relaxed">
                فبنينا أداة تعمل ده. تسأل آلاف العملاء بمحادثات حقيقية، وتلخص الإجابات في رؤى واضحة وقابلة للتنفيذ.
              </p>
              <p className="text-white font-medium max-w-3xl">
                ده اللي Grunt بيعمله. ونفتكر ممكن يساعدك كمان.
              </p>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">جاهز تبطل تخمن؟</h2>
            <p className="text-gray-600 mb-8">يلا نتكلم إزاي Grunt ممكن يساعد في وضعك المحدد.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/eg/marketing">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-8">
                  <ArrowLeft className="w-4 h-4 ml-2" />
                  ابدأ الآن
                </Button>
              </Link>
              <Link href="/eg/marketing/how-it-works">
                <Button size="lg" variant="outline" className="rounded-xl px-8">
                  شوف إزاي بيشتغل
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
