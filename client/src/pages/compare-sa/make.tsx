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

export default function CompareMakeSa() {
  useEffect(() => {
    document.title = "Grunt AI ضد Make.com - محادثات ذكية ضد سير عمل الأتمتة";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="rtl">
      <NavbarAr region="sa" />
      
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
              Make.com يبني أتمتة جميلة. Grunt AI يبني علاقات مع العملاء.
              <br />
              <span className="text-gray-900 font-medium">نفس الهدف—منهج مختلف تماماً.</span>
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
                  <p className="text-gray-500 text-sm">منشئ أتمتة مرئي</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                Make (سابقاً Integromat) منصة أتمتة مرئية قوية. تسحب وتفلت الوحدات عشان تنشئ سير عمل معقد ينقل البيانات بين التطبيقات.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">مصمم عشان:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  بناء أتمتة معقدة متعددة الفروع
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  تحويل البيانات وتكاملات API
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  أتمتة العمليات الخلفية
                </li>
                <li className="flex items-start gap-2">
                  <Layers className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  الفرق التقنية اللي تحب المخططات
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
                Grunt AI وكيل ذكي يكلم عملائك زي مندوب مبيعات حقيقي. يفهم السياق، يعالج الاعتراضات، ويجيب إيرادات—بدون مخططات.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">مصمم عشان:</h3>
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
                  تأهيل العملاء من خلال الحوار
                </li>
                <li className="flex items-start gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  توليد إيرادات على الطيار الآلي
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
                <h3 className="font-medium text-lg text-gray-900 mb-2">Make يتطلب بناء</h3>
                <p className="text-gray-600">
                  تصمم سيناريوهات، تربط حقول البيانات، تعالج الأخطاء، تختبر الفروع. قوي—بس شغل.
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  تحتاج مهارات تقنية عشان تستفيد.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI يشتغل مباشرة</h3>
                <p className="text-gray-600">
                  قله إيش تبيع، مين عملائك، وإيش شكل النجاح. الذكاء الاصطناعي يكتشف الباقي.
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  بدون بناء. بدون مخططات. بس نتائج.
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
                <div className="p-4 text-gray-600">السعر الابتدائي</div>
                <div className="p-4 text-center border-r border-gray-100">$9/شهر (Core)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 font-medium text-green-600">مجاني</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">نموذج التسعير</div>
                <div className="p-4 text-center border-r border-gray-100">قائم على الرصيد (10K عملية = $9)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">محادثات غير محدودة</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">مشغلات الاستطلاع</div>
                <div className="p-4 text-center border-r border-gray-100">
                  <span className="text-red-600">تحرق رصيد حتى بدون بيانات</span>
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">
                  <span className="text-green-600">ما ينطبق</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">تكلفة الرصيد الإضافي</div>
                <div className="p-4 text-center border-r border-gray-100 text-sm text-gray-500">
                  25% زيادة على التجاوز
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 text-sm">
                  سعر شهري ثابت
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              Make.com ممتاز للأتمتة الخلفية. بس ما يقدر يسوي محادثات تجيب إيرادات. Grunt AI مجاني.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *الأسعار ممكن تختلف. راجع موقع كل منصة للأسعار الحالية.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              قيود Make.com الرئيسية للمبيعات والتسويق
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">يتطلب إعداد تقني</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  بناء سيناريوهات فعالة يتطلب فهم هياكل البيانات، APIs، ومنطق الأتمتة. أغلب أصحاب البزنس ما عندهم وقت لهذا.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">ما يفهم اللغة الطبيعية</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Make.com يعالج بيانات—ما يفهم إيش يقولون العملاء. ما يقدر يفسر النية، يعالج الفروق الدقيقة، أو يرد بشكل طبيعي.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">الرصيد يخلص بسرعة</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  كل عملية تكلف رصيد. إجراءات الذكاء الاصطناعي تكلف 50+ رصيد لكل واحدة. الرسائل بكثرة ممكن تخلص رصيدك قبل نهاية الشهر.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">ما مصمم للمحادثات</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Make.com متفوق في خطوط نقل البيانات، مو الحوار. بناء تجربة محادثة يتطلب حلول التفافية تنهار بسهولة.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              متى تستخدم كل واحد
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Puzzle className="w-5 h-5 text-purple-600" />
                  استخدم Make.com لما تحتاج:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    بناء تحويلات بيانات معقدة
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    ربط APIs ما عندها تكاملات جاهزة
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    إنشاء سير عمل متفرع بشروط
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                    معالجة البيانات على دفعات
                  </li>
                </ul>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  استخدم Grunt AI لما تحتاج:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    التكلم مع العملاء على نطاق واسع
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    إعادة تفعيل العملاء الخاملين
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تأهيل الاستفسارات الواردة 24/7
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    توليد إيرادات بدون توظيف
                  </li>
                </ul>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mt-8">
              <span className="font-medium">نصيحة:</span> كثير من الفرق تستخدم Make.com للعمليات الخلفية
              و Grunt AI لمحادثات العملاء. الأفضل من العالمين.
            </p>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              جاهز تبدأ محادثات حقيقية؟
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              شوف كيف Grunt AI يقدر يلقى العملاء الجاهزين ويقفل الصفقات لك—بدون ما تبني أي أتمتة.
            </p>
            <Link href="/sa">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 font-medium px-8">
                شوفه وهو يشتغل
                <ArrowLeft className="w-4 h-4 mr-2" />
              </Button>
            </Link>
          </section>

        </div>
      </main>

      <FooterAr region="sa" />
    </div>
  );
}
