import { useEffect } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  Zap, 
  DollarSign, 
  Clock, 
  Users, 
  ArrowLeft, 
  Check, 
  X,
  Bot,
  Workflow,
  ShoppingCart,
  Target
} from "lucide-react";

export default function CompareZapierSa() {
  useEffect(() => {
    document.title = "Grunt AI ضد Zapier - محادثات ذكية ضد أتمتة بسيطة";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="rtl">
      <NavbarAr region="sa" />
      
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              مقارنة المنصات
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              Grunt AI ضد Zapier
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              كلهم يساعدونك في الأتمتة—بس بطرق مختلفة تماماً.
              <br />
              <span className="text-gray-900 font-medium">واحد يربط تطبيقاتك. والثاني يكلم عملائك.</span>
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <Zap className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">Zapier</h2>
                  <p className="text-gray-500 text-sm">منصة أتمتة</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                Zapier يربط تطبيقاتك ببعض. لما يصير شي في تطبيق، يسوي إجراء في تطبيق ثاني. هو زي خط تجميع رقمي لبياناتك.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">مصمم عشان:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Workflow className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  نقل البيانات بين التطبيقات أوتوماتيكياً
                </li>
                <li className="flex items-start gap-2">
                  <Workflow className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  إنشاء سيناريوهات "إذا صار هذا، سوي ذاك"
                </li>
                <li className="flex items-start gap-2">
                  <Workflow className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  مزامنة السجلات عبر أنظمتك التقنية
                </li>
                <li className="flex items-start gap-2">
                  <Workflow className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  أتمتة العمليات الداخلية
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
                Grunt AI يسوي محادثات حقيقية مع عملائك. ما يرسل رسائل بس—يفهم، يرد، يؤهل، ويقفل الصفقات على واتساب و SMS.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">مصمم عشان:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  محادثات حقيقية مع العملاء
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  إيجاد العملاء الجاهزين للشراء بشكل استباقي
                </li>
                <li className="flex items-start gap-2">
                  <Users className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  تأهيل العملاء المحتملين من خلال حوار طبيعي
                </li>
                <li className="flex items-start gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  إتمام الصفقات—إرسال روابط الدفع، جمع المعلومات
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              الفرق الجوهري
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center p-6 bg-orange-50 rounded-xl">
                <Zap className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Zapier ينقل البيانات</h3>
                <p className="text-gray-600">
                  "لما يجي نموذج جديد، ضيف جهة الاتصال في الـCRM وارسل إيميل ترحيب."
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  هذي أتمتة. قوية، بس سلبية.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI يسوي محادثات</h3>
                <p className="text-gray-600">
                  "أهلاً سارة! لاحظت إنك شفتي مجموعتنا الصيفية. الفستان اللي عجبك رجع متوفر—تبيني أحجز لك واحد؟"
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  هذا ذكاء وكيلي. استباقي وجذاب.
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
                <div className="p-4 font-medium text-gray-900 text-center border-r border-gray-100">Zapier</div>
                <div className="p-4 font-medium text-blue-600 text-center border-r border-gray-100 bg-blue-50">Grunt AI</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">السعر الابتدائي</div>
                <div className="p-4 text-center border-r border-gray-100">$29.99/شهر</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 font-medium text-green-600">مجاني</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">نموذج التسعير</div>
                <div className="p-4 text-center border-r border-gray-100">حسب المهمة (750 مهمة = $30)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">محادثات غير محدودة</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">تكاليف التجاوز</div>
                <div className="p-4 text-center border-r border-gray-100">
                  <span className="text-red-600">نعم - فوترة تلقائية</span>
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">
                  <span className="text-green-600">بدون مفاجآت</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">تكاليف مخفية</div>
                <div className="p-4 text-center border-r border-gray-100 text-sm text-gray-500">
                  تحديث كل 15 دقيقة في المجاني، تطبيقات إضافية بفلوس
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 text-sm">
                  رسوم WhatsApp Business API (أسعار قياسية)
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              Zapier ممتاز للعمليات الداخلية—بس ما يقدر يبيع لك. Grunt AI مجاني ومصمم للمحادثات.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *الأسعار ممكن تختلف. راجع موقع كل منصة للأسعار الحالية.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              قيود Zapier الرئيسية للمبيعات والتسويق
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">ما في محادثات حقيقية</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Zapier يقدر يرسل رسالة، بس ما يقدر يسوي حوار متبادل.
                  لما يرد العميل، إنت لحالك.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">سيناريوهات خطية فقط</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Zapier يشتغل بخطوط مستقيمة: مشغل ← إجراء ← انتهى.
                  محادثات البيع الحقيقية تتفرع، ترجع، وتتكيف.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">ما يفهم السياق</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Zapier ما يفهم إيش يقولون العملاء. بس يتفاعل مع المشغلات،
                  ما يفسر المعنى أو المشاعر.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">ما يقدر يقفل صفقات</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Zapier ممكن يرسل رابط دفع، بس ما يقدر يتفاوض، يعالج الاعتراضات،
                  أو يوجه شخص خلال عملية الشراء بالحوار.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              متى تستخدم كل واحد
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-orange-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-600" />
                  استخدم Zapier لما تحتاج:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    مزامنة العملاء المحتملين من النماذج للـCRM
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    إرسال إشعارات Slack لما تُغلق صفقة
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    تحديث الجداول أوتوماتيكياً
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    ربط أدواتك الداخلية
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
                    إيجاد عملاء جاهزين للشراء الحين
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    محادثات حقيقية على واتساب/SMS
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تأهيل العملاء بدون توظيف ناس زيادة
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    إقفال صفقات وإنت نايم
                  </li>
                </ul>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mt-8">
              <span className="font-medium">الحلو إنهم</span> يشتغلون مع بعض ممتاز.
              استخدم Zapier لسير العمل الخلفي، و Grunt AI للمحادثات مع العملاء.
            </p>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              جاهز تبدأ محادثات حقيقية؟
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              شوف كيف Grunt AI يقدر يلقى العملاء الجاهزين ويقفل الصفقات لك—أوتوماتيكياً.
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
