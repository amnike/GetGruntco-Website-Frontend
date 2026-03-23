import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Building2, Briefcase, Landmark, Heart, ArrowLeft, CheckCircle, TrendingUp, AlertTriangle, Zap, Target, MessageCircle, ShoppingCart } from "lucide-react";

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
          <div className="mt-4 bg-blue-50 rounded-xl p-4 border border-blue-100">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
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
    { icon: ShoppingCart, text: "Shopify: سلة متروكة", color: "bg-yellow-100 text-yellow-700" },
    { icon: MessageCircle, text: "Grunt: 'أهلاً، محتاج مساعدة؟'", color: "bg-blue-100 text-blue-700" },
    { icon: MessageCircle, text: "العميل: 'سؤال عن المقاس'", color: "bg-gray-100 text-gray-700" },
    { icon: CheckCircle, text: "تم الشراء!", color: "bg-green-100 text-green-700" },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircle className="w-4 h-4 text-blue-600" />
        <span className="text-xs font-medium text-gray-600">إعادة تفاعل مباشر</span>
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

function StoryBlock() {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white mb-16">
      <div className="grid lg:grid-cols-5 gap-8 items-center">
        <div className="lg:col-span-3">
          <p className="text-gray-400 text-sm mb-4">قصة ممكن تعرفها...</p>
          <blockquote className="font-bold tracking-tight text-2xl md:text-3xl leading-relaxed mb-6">
            "كان عندنا ٢٠٠٠ عميل محتمل من معرض تجاري. فريقنا قضى ٤ شهور بيشتغل عليهم. أغلقنا ٦ صفقات. ست. من ٢٠٠٠. كنا عارفين إن فيه مشترين أكتر هناك، بس مش قادرين نلاقيهم بسرعة كافية."
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-lg font-bold">VP</span>
            </div>
            <div>
              <p className="font-medium">نائب رئيس المبيعات</p>
              <p className="text-gray-400 text-sm">شركة برمجيات B2B</p>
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

export default function SalesUseCasesEg() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="rtl">
      <NavbarAr region="eg" />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              لفرق المبيعات
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              مش لوحدك في المعاناة دي
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              كل فريق مبيعات عنده نفس المشكلة: جبل من العملاء المحتملين، مفيش فكرة مين فيهم مستعد، ومفيش طريقة تعالجهم كلهم بسرعة كافية.
            </p>
          </section>

          <StoryBlock />

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-2 text-center">الكلام ده مألوف؟</h2>
            <p className="text-gray-600 text-center mb-8">اضغط على كل سيناريو عشان تشوف إزاي بيتطور</p>
            
            <div className="space-y-4">
              <UseCaseCard 
                icon={Building2}
                iconColor="bg-blue-100 text-blue-600"
                title="مقبرة عملاء المعارض التجارية"
                frustration="رجعت من مؤتمر ومعاك ٥٠٠ كارت بزنس. بعد تلات شهور، لسه قاعدين في درج لأن مفيش حد عنده وقت يتابع."
                reality="فريقك بيختار العملاء 'الأحسن شكلاً' ويتجاهل الباقي. بس المشترين الحقيقيين غالباً هما اللي مش باينين مثيرين من الأول. مش هتعرف أبداً إيه اللي فاتك."
                withGrunt="Grunt بيتواصل مع كل الـ ٥٠٠ عميل عن طريق واتساب أو SMS. بيعمل محادثات حقيقية، بيسأل بيدوروا على إيه، وبيحدد الـ ١٥-٢٠ اللي فعلاً في السوق."
                result="بطلت تخسر صفقات للمنافسين اللي تابعوا أسرع. العملاء اللي دفعت آلاف عشان تجيبهم فعلاً بيتحولوا لمبيعات."
              />
              
              <UseCaseCard 
                icon={Briefcase}
                iconColor="bg-purple-100 text-purple-600"
                title="الـ CRM الميت المليان 'ممكن لاحقاً'"
                frustration="الـ CRM بتاعك فيه ١٠٠٠٠ عميل. معظمهم متعلمين 'متابعة' أو 'مش دلوقتي'. بس مش عارف مين فيهم غير رأيه."
                reality="العملاء دول بيقدموا. بعضهم مستعد يشتري دلوقتي بس مش عارف. ومش تقدر تخلي فريقك يشتغل على ١٠٠٠٠ عميل قديم وعندهم عملاء جداد."
                withGrunt="Grunt بيعيد تفعيل كل قاعدة البيانات بتاعتك بمحادثات شخصية. بيسأل إيه اللي اتغير، إيه التحديات اللي بيواجهوها دلوقتي، وبيظهر مين أخيراً مستعد يتكلم."
                result="قاعدة البيانات النايمة بتاعتك بتبقى أحسن مصدر للعملاء المؤهلين. الناس دي بالفعل يعرفوك - أسهل في الإغلاق من التواصل البارد."
              />
              
              <UseCaseCard 
                icon={Landmark}
                iconColor="bg-green-100 text-green-600"
                title="قائمة عملاء المنافس"
                frustration="عارف بالظبط أنهي شركات بتستخدم منافسك. بس مفيش طريقة تعرف مين فيهم مش راضي أو بيدور يغير."
                reality="فريقك بيبعت رسائل عامة بتتجاهل. العملاء المحبطين فعلاً مش بيردوا لأن رسالتك زي كل الناس."
                withGrunt="Grunt بيعمل محادثات حقيقية عن وضعهم الحالي - بيسأل عن التحديات والإحباطات وإيه اللي كانوا يتمنوا يكون مختلف. بيلاقي الـ ٥٪ اللي فعلاً مفتوحين لبدائل."
                result="بتاخد معلومات مش كنت تقدر تجيبها بأي طريقة تانية. والعملاء اللي بتتواصل معاهم أصلاً قالولك بالظبط إيه اللي محبطهم."
              />
              
              <UseCaseCard 
                icon={Target}
                iconColor="bg-orange-100 text-orange-600"
                title="جبل السلات المتروكة"
                frustration="مئات العملاء بيضيفوا منتجات لسلتهم كل أسبوع بس ما بيكملوش الشراء. بتسيب فلوس على الطاولة."
                reality="الإيميلات الأوتوماتيك بتتجاهل. مش عارف ليه سابوها - السعر؟ الشحن؟ اتشتتوا؟ كل واحدة لغز."
                withGrunt="Grunt بيتواصل على واتساب أو SMS ويسأل إيه اللي حصل. بيجاوب أسئلتهم، بيعالج المخاوف، وبيساعدهم يكملوا الشراء - كله من خلال محادثة طبيعية."
                result="السلات اللي كانت هتتسيب للأبد بتتحول لمبيعات مكتملة. وبتتعلم بالظبط ليه العملاء بيترددوا."
              />
              
              <UseCaseCard 
                icon={Heart}
                iconColor="bg-pink-100 text-pink-600"
                title="قائمة مخاطر التجديد"
                frustration="عارف أنهي عملاء بيجددوا خلال ٩٠ يوم. بس مش عارف مين فيهم فعلاً في خطر يلغي."
                reality="فريق خدمة العملاء بيتعامل مع الكل بنفس الطريقة. بيفوتهم علامات التحذير. لما العميل يقول 'هنمشي'، بيكون فات الأوان تنقذه."
                withGrunt="Grunt بيتابع مع العملاء قبل التجديد - بيعمل محادثات حقيقية عن إزاي الأمور ماشية، إيه اللي محبطهم، إيه اللي كانوا يتمنوا يكون مختلف. بيظهر المخاطر قبل ما تبقى إلغاءات."
                result="بتنقذ حسابات كانت هتروح. بتعمل upsell لحسابات مبسوطة فعلاً. بتعرف مين محتاج اهتمام قبل ما تبقى أزمة."
              />
            </div>
          </section>

          <section className="mb-16">
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white">
              <h2 className="font-bold tracking-tight text-3xl mb-6">بنينا ده لأننا كنا محتاجينه</h2>
              <p className="text-blue-100 max-w-3xl mb-6 leading-relaxed">
                كان عندنا نفس المشكلة. قوائم عملاء بتقدم. SDRs بيحترقوا. صفقات بتروح للمنافسين اللي صادف اتصلوا في الوقت الصح. كنا عارفين إن المشترين مستخبيين في الـ pipeline بتاعنا - بس مش قادرين نلاقيهم بسرعة كافية.
              </p>
              <p className="text-blue-100 max-w-3xl mb-6 leading-relaxed">
                فبنينا حاجة تعمل المحادثات دي بدالنا. مش عشان نستبدل فريق المبيعات بتاعنا - بس عشان نلاقي الناس اللي تستاهل نتكلم معاهم. نبطل نضيع وقت على عملاء محتملين مش كانوا هيتحولوا أصلاً، ونركز على اللي مستعدين.
              </p>
              <p className="text-white font-medium max-w-3xl">
                ده اللي Grunt بيعمله. ونفتكر ممكن يساعدك كمان.
              </p>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-4">أنهي سيناريو شبهك؟</h2>
            <p className="text-gray-600 mb-8">يلا نتكلم إزاي Grunt ممكن يساعد في وضعك المحدد.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/eg/sales">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8">
                  <ArrowLeft className="w-4 h-4 ml-2" />
                  ابدأ الآن
                </Button>
              </Link>
              <Link href="/eg/sales/how-it-works">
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
