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
    { icon: Users, text: "العميل: توه اشترى", color: "bg-green-100 text-green-700" },
    { icon: MessageCircle, text: "Grunt: 'وش اللي خلاك تختارنا؟'", color: "bg-purple-100 text-purple-700" },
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
          <p className="text-purple-300 text-sm mb-4">الكلام هذا ممكن يكون مألوف...</p>
          <blockquote className="font-bold tracking-tight text-2xl md:text-3xl leading-relaxed mb-6">
            "بديت أبيع العسل لأني أحبه. بس ما كان عندي فكرة العملاء فعلاً يبون وش. جربت 'عضوي'، جربت 'خام'، جربت 'محلي'. ما في شي نجح. كنت راح أستسلم لما أخيراً... سألتهم. طلع يبون يعرفون اسم النحّال الفعلي. مين كان يدري؟"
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

export default function MarketingUseCasesSa() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="rtl">
      <NavbarAr region="sa" />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Megaphone className="w-4 h-4" />
              لفرق التسويق والمؤسسين
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              ألم إنك ما تعرف<br />وش اللي العملاء يبونه
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              مو غبي. مو كسلان. بس ما في وقت تتكلم مع ٥٠٠ عميل. فتخمن. وأحياناً التخمين يكلفك كل شي.
            </p>
          </section>

          <FounderStory />

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-2 text-center">الكلام هذا مألوف؟</h2>
            <p className="text-gray-600 text-center mb-8">اضغط على كل سيناريو عشان تشوف كيف يتطور</p>
            
            <div className="space-y-4">
              <UseCaseCard 
                icon={Megaphone}
                iconColor="bg-purple-100 text-purple-600"
                title="معضلة إعادة التمركز"
                frustration="تبي تغير تمركز منتجك بس ما تعرف وش اللي راح يخلي الناس يشترون."
                reality="تقضي شهور في مجموعات التركيز واستبيانات ما تعطيك إجابات واضحة. تحصل على آراء متضاربة وما تعرف مين تصدق."
                withGrunt="Grunt يسأل مئات العملاء الفعليين عن تجربتهم، وش اللي جذبهم، ووش اللي كان راح يخليهم ما يشترون."
                result="تفهم بالضبط وش الكلمات والتمركز اللي يتردد صداه. توقف التخمين وتبدأ تسوي حملات بثقة."
              />
              
              <UseCaseCard 
                icon={ShoppingBag}
                iconColor="bg-pink-100 text-pink-600"
                title="لغز ولاء العملاء"
                frustration="العملاء حقك يرجعون، بس ما تفهم ليش يفضلونك على المنافسين."
                reality="التحليلات توريك إنهم يشترون، بس ما تقولك ليش. ما تعرف وش اللي تقويه أو تحافظ عليه."
                withGrunt="Grunt يسوي محادثات مع العملاء الموالين عشان يفهم وش اللي يخليهم يرجعون - ووش اللي ممكن يخليهم يروحون."
                result="تكتشف المميزات والخدمات الخفية اللي تخلي العملاء موالين وتقدر تبني عليها."
              />
              
              <UseCaseCard 
                icon={Rocket}
                iconColor="bg-blue-100 text-blue-600"
                title="تسعير المنتج الجديد"
                frustration="راح تطلق منتج جديد بس ما تعرف السعر اللي السوق مستعد يدفعه."
                reality="تقارن بالمنافسين أو تخمن. ممكن تسعر أقل وتخسر فلوس، أو أعلى وتفقد العملاء."
                withGrunt="Grunt يسأل العملاء المحتملين عن استعدادهم للدفع، ووش اللي يبرر السعر الأعلى لهم."
                result="تطلق بسعر مدعوم ببيانات فعلية مو تخمينات، وتعرف وش الميزات اللي تستاهل الـ premium."
              />
              
              <UseCaseCard 
                icon={RefreshCw}
                iconColor="bg-green-100 text-green-600"
                title="إعادة تنشيط العملاء النايمين"
                frustration="عندك عملاء اشتروا مرة وما رجعوا. ما تعرف ليش أو كيف ترجعهم."
                reality="ترسل إيميلات عامة ما تجيب نتيجة. كل عميل ممكن يكون راح لسبب مختلف."
                withGrunt="Grunt يسأل العملاء النايمين وش اللي صار ووش اللي ممكن يرجعهم - بمحادثة طبيعية مو استبيان."
                result="تفهم أنماط الـ churn الحقيقية وتقدر تسوي حملات مستهدفة ترجع العملاء المناسبين."
              />
              
              <UseCaseCard 
                icon={Target}
                iconColor="bg-amber-100 text-amber-600"
                title="تحسين الحملات الإعلانية"
                frustration="الإعلانات تجيب clicks بس مو conversions. ما تفهم وش اللي الناس يتوقعونه لما يضغطون."
                reality="A/B testing يقولك وش أحسن بس مو ليش. تظل تخمن التحسين اللي ممكن يشتغل."
                withGrunt="Grunt يسأل الناس اللي ضغطوا على الإعلان وش اللي توقعوه، ووش اللي خيب أملهم لما وصلوا."
                result="تفهم الفجوة بين وعد الإعلان والتجربة الفعلية، وتعرف كيف تسدها."
              />
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-3xl p-8 md:p-12 text-white">
              <h2 className="font-bold tracking-tight text-3xl mb-6">بنينا هذا لأننا كنا نحتاجه</h2>
              <p className="text-purple-100 max-w-3xl mb-6 leading-relaxed">
                كنا نسوي نفس الأخطاء. نطلق حملات بناءً على حدس. نبني ميزات أحد ما طلبها. نسعر منتجات بالتخمين. كنا نعرف إن الإجابات موجودة عند العملاء - بس ما في وقت نسأل كل واحد.
              </p>
              <p className="text-purple-100 max-w-3xl mb-6 leading-relaxed">
                فبنينا أداة تسوي هذا. تسأل آلاف العملاء بمحادثات حقيقية، وتلخص الإجابات في رؤى واضحة وقابلة للتنفيذ.
              </p>
              <p className="text-white font-medium max-w-3xl">
                هذا اللي Grunt يسويه. ونفتكر ممكن يساعدك كمان.
              </p>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">جاهز توقف التخمين؟</h2>
            <p className="text-gray-600 mb-8">خلنا نتكلم كيف Grunt ممكن يساعد في وضعك المحدد.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/sa/marketing">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-8">
                  <ArrowLeft className="w-4 h-4 ml-2" />
                  ابدأ الآن
                </Button>
              </Link>
              <Link href="/sa/marketing/how-it-works">
                <Button size="lg" variant="outline" className="rounded-xl px-8">
                  شوف كيف يشتغل
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <FooterAr region="sa" />
    </div>
  );
}
