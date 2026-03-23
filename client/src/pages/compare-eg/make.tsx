import { useEffect } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  Puzzle, 
  DollarSign, 
  Clock, 
  Users, 
  ArrowLeft, 
  Check, 
  X,
  Bot,
  Workflow,
  ShoppingCart,
  Target,
  Layers
} from "lucide-react";

export default function CompareMakeEg() {
  useEffect(() => {
    document.title = "Grunt AI vs Make.com - محادثات ذكية ضد الأتمتة المرئية";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="rtl">
      <NavbarAr region="eg" />
      
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Puzzle className="w-4 h-4" />
              مقارنة المنصات
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              Grunt AI ضد Make.com
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Make.com بيبني أتمتة جميلة. Grunt AI بيبني علاقات مع العملاء.
              <br />
              <span className="text-gray-900 font-medium">نفس الهدف—طريقة مختلفة تماماً.</span>
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Puzzle className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">Make.com</h2>
                  <p className="text-gray-500 text-sm">بناء أتمتة مرئي</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                Make (كان اسمه Integromat) منصة أتمتة مرئية قوية. بتسحب وتفلت موديولات عشان تبني workflows معقدة بتنقل البيانات بين التطبيقات.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">اتصمم لإيه:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  بناء أتمتة معقدة ومتفرعة
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  تحويل البيانات وربط الـAPIs
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  أتمتة العمليات الخلفية
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  الفرق التقنية اللي بتحب الـflowcharts
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border-2 border-blue-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">Grunt AI</h2>
                  <p className="text-blue-600 text-sm font-medium">منصة محادثات ذكية</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                Grunt AI وكيل ذكاء اصطناعي بيتكلم مع عملائك زي مندوب مبيعات حقيقي. بيفهم السياق، بيتعامل مع الاعتراضات، وبيجيب مبيعات—من غير flowcharts.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">اتصمم لإيه:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  محادثات طبيعية مع العملاء
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  تواصل استباقي على نطاق واسع
                </li>
                <li className="flex items-start gap-2">
                  <Users className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  تأهيل العملاء بالحوار
                </li>
                <li className="flex items-start gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  إيرادات أوتوماتيك
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              الفرق الجوهري
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center p-6 bg-purple-50 rounded-xl">
                <Workflow className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Make محتاج بناء</h3>
                <p className="text-gray-600">
                  بتصمم سيناريوهات، بتربط حقول البيانات، بتتعامل مع الأخطاء، بتختبر الفروع. قوي—بس شغل.
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  محتاج مهارات تقنية عشان تستفيد.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI بيشتغل على طول</h3>
                <p className="text-gray-600">
                  قوله بتبيع إيه، مين عملائك، وإيه النجاح عندك. الـAI هيعرف الباقي لوحده.
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  مفيش بناء. مفيش flowcharts. نتائج بس.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              مقارنة الأسعار
            </h2>
            
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
              <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-100">
                <div className="p-4 font-medium text-gray-900"></div>
                <div className="p-4 font-medium text-gray-900 text-center border-r border-gray-100">Make.com</div>
                <div className="p-4 font-medium text-blue-600 text-center border-r border-gray-100 bg-blue-50">Grunt AI</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">سعر البداية</div>
                <div className="p-4 text-center border-r border-gray-100">$9/شهر (Core)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 font-medium text-green-600">مجاني</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">نموذج التسعير</div>
                <div className="p-4 text-center border-r border-gray-100">بالكريديت (10K عملية = $9)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">محادثات بلا حدود</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">Polling triggers</div>
                <div className="p-4 text-center border-r border-gray-100">
                  <span className="text-red-600">بتحرق كريديت حتى لو مفيش بيانات</span>
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">
                  <span className="text-green-600">مش موجود</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">الكريديت الزيادة</div>
                <div className="p-4 text-center border-r border-gray-100 text-sm text-gray-500">
                  25% زيادة على الإضافي
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 text-sm">
                  سعر شهري ثابت
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              Make.com ممتاز للأتمتة الخلفية. بس مش هيقدر يعمل محادثات تجيب فلوس. Grunt AI مجاني.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *الأسعار ممكن تتغير. راجع موقع كل منصة للأسعار الحالية.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              قيود Make.com الأساسية للمبيعات والتسويق
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">محتاج إعداد تقني</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  بناء سيناريوهات فعالة محتاج فهم هياكل البيانات والـAPIs ومنطق الأتمتة. معظم أصحاب البيزنس مش عندهم وقت لده.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">مفيش فهم للغة الطبيعية</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Make.com بيعالج البيانات—مش بيفهم إيه اللي العملاء بيقولوه. مش بيقدر يفسر النية أو يتعامل مع الفروق أو يرد بشكل طبيعي.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">الكريديت بتخلص بسرعة</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  كل عملية بتكلف كريديت. عمليات الـAI بتكلف 50+ كريديت. الرسائل الكتير ممكن تخلص الكريديت قبل نهاية الشهر.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">مش مصمم للمحادثات</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Make.com ممتاز في خطوط البيانات، مش في الحوار. بناء تجربة محادثة محتاج حلول ملتوية وبتبوظ بسهولة.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              امتى تستخدم كل واحد
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Puzzle className="w-5 h-5 text-purple-600" />
                  استخدم Make.com لما محتاج:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    بناء تحويلات بيانات معقدة
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    ربط APIs مفيهاش تكاملات جاهزة
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    عمل workflows متفرعة بشروط
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    معالجة البيانات بالجملة
                  </li>
                </ul>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  استخدم Grunt AI لما محتاج:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تتكلم مع العملاء على نطاق واسع
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    إعادة تفعيل العملاء النايمين
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تأهيل الاستفسارات الجديدة 24/7
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تحقيق إيرادات من غير موظفين زيادة
                  </li>
                </ul>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mt-8">
              <span className="font-medium">نصيحة:</span> فرق كتير بتستخدم Make.com للعمليات الخلفية 
              وGrunt AI لمحادثات العملاء. أحسن حاجتين مع بعض.
            </p>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              مستعد تبدأ محادثات حقيقية؟
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              شوف إزاي Grunt AI يقدر يلاقيلك عملاء مستعدين ويقفل صفقات—من غير ما تبني أتمتة واحدة.
            </p>
            <Link href="/eg">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-medium px-8">
                شوفه وهو شغال
                <ArrowLeft className="w-4 h-4 mr-2" />
              </Button>
            </Link>
          </section>

        </div>
      </main>

      <FooterAr region="eg" />
    </div>
  );
}
