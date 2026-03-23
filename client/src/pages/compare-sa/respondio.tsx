import { useEffect } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  Inbox, 
  DollarSign, 
  Clock, 
  Users, 
  ArrowLeft, 
  Check, 
  X,
  Bot,
  ShoppingCart,
  Target,
  Headphones,
  MessagesSquare
} from "lucide-react";

export default function CompareRespondioSa() {
  useEffect(() => {
    document.title = "Grunt AI ضد Respond.io - مبيعات ذكية ضد إدارة صندوق الوارد";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="rtl">
      <NavbarAr region="sa" />
      
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Inbox className="w-4 h-4" />
              مقارنة المنصات
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              Grunt AI ضد Respond.io
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Respond.io يساعد فريقك يدير المحادثات. Grunt AI يسوي المحادثات بدالك.
              <br />
              <span className="text-gray-900 font-medium">واحد صندوق وارد. والثاني مندوب مبيعات ذكي.</span>
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                  <Inbox className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">Respond.io</h2>
                  <p className="text-gray-500 text-sm">صندوق وارد متعدد القنوات</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                Respond.io صندوق وارد مشترك يجمع كل قنوات الرسائل مع بعض. فريقك يقدر يدير واتساب، انستقرام، ماسنجر، وأكثر من لوحة تحكم واحدة.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">مصمم عشان:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Headphones className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  فرق دعم العملاء
                </li>
                <li className="flex items-start gap-2">
                  <Headphones className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  إدارة المحادثات الواردة
                </li>
                <li className="flex items-start gap-2">
                  <Headphones className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  تعاون الفريق على الرسائل
                </li>
                <li className="flex items-start gap-2">
                  <Headphones className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  سير عمل أتمتة بسيط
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
                Grunt AI ما ينتظر المحادثات—يبدأها. وكيل ذكي يتواصل بشكل استباقي، يؤهل العملاء، ويقفل الصفقات بدون تدخل بشري.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">مصمم عشان:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  تواصل مبيعات استباقي
                </li>
                <li className="flex items-start gap-2">
                  <Bot className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  تأهيل عملاء مستقل
                </li>
                <li className="flex items-start gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  محادثات حقيقية (مو ردود جاهزة)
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
              <div className="text-center p-6 bg-teal-50 rounded-xl">
                <MessagesSquare className="w-12 h-12 text-teal-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Respond.io ينظم المحادثات</h3>
                <p className="text-gray-600">
                  أداة ممتازة للفرق اللي مشغولين بالرسائل. بس لازم أحد يسوي الكلام.
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  فريقك لا زال هو العائق.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI يسوي المحادثات</h3>
                <p className="text-gray-600">
                  ذكاء اصطناعي يتكلم زي أفضل مندوب مبيعات عندك—استباقي، مقنع، وما ياخذ إجازة.
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  توسع بدون توظيف.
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
                <div className="p-4 font-medium text-gray-900 text-center border-r border-gray-100">Respond.io</div>
                <div className="p-4 font-medium text-blue-600 text-center border-r border-gray-100 bg-blue-50">Grunt AI</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">السعر الابتدائي</div>
                <div className="p-4 text-center border-r border-gray-100">$79/شهر (Starter)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 font-medium text-green-600">مجاني</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">نموذج التسعير</div>
                <div className="p-4 text-center border-r border-gray-100">حسب جهة الاتصال الشهرية النشطة</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">محادثات غير محدودة</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">خطة النمو</div>
                <div className="p-4 text-center border-r border-gray-100">$159/شهر (1,000 MAC)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">بدون حدود على جهات الاتصال</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">رسوم واتساب</div>
                <div className="p-4 text-center border-r border-gray-100">
                  <span className="text-orange-600">إضافية (رسوم Meta)</span>
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">
                  <span className="text-orange-600">إضافية (رسوم Meta)</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">موظفين مطلوبين</div>
                <div className="p-4 text-center border-r border-gray-100 text-sm">
                  <span className="text-red-600">نعم - البشر يردون</span>
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 text-sm">
                  <span className="text-green-600">لا - الذكاء الاصطناعي يعالج</span>
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              Respond.io تكلفة أداة. Grunt AI محرك إيرادات. لما الذكاء الاصطناعي يقفل صفقات، يدفع تكلفته.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *الأسعار ممكن تختلف. راجع موقع كل منصة للأسعار الحالية.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              قيود Respond.io الرئيسية للمبيعات
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">لا زال يتطلب بشر</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Respond.io يخلي فريقك أكفأ—بس لازم أحد يكتب كل رسالة.
                  قدرتك لا زالت محدودة بعدد الموظفين.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">ردة فعل، مو استباقي</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  مبني للدعم—ينتظر العملاء يتواصلون.
                  المبيعات تتطلب تروح للعملاء.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">أتمتة بسيطة فقط</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  سير العمل عندهم يقدر يرسل رسائل جاهزة ويوجه المحادثات—بس ما يقدر يسوي
                  محادثات مبيعات متقدمة واعية بالسياق.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">تسعير حسب جهة الاتصال يتراكم</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  جهات الاتصال الشهرية النشطة تعني التكاليف تتوسع مع نجاحك.
                  محادثات أكثر = فواتير أعلى.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              متى تستخدم كل واحد
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-teal-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Inbox className="w-5 h-5 text-teal-600" />
                  استخدم Respond.io لما تحتاج:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    تعطي فريق الدعم صندوق وارد واحد
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    توجه المحادثات للموظف المناسب
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    تتبع أداء الفريق على الرسائل
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    تعالج استفسارات دعم كثيرة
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
                    تتواصل مع العملاء المحتملين بشكل استباقي
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تأهل وتحول بدون موظفين
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    توسع الإيرادات، مو عدد الموظفين
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تحول قائمة جهات اتصالك لمبيعات
                  </li>
                </ul>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mt-8">
              <span className="font-medium">السؤال الحقيقي:</span> تحتاج مساعدة في إدارة المحادثات اللي عندك؟
              ولا تحتاج ذكاء اصطناعي ينشئ محادثات مبيعات جديدة؟
            </p>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              جاهز لمحادثات تجيب إيرادات؟
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              شوف كيف Grunt AI يتواصل مع عملائك بشكل استباقي ويقفل صفقات—بدون ما تضيف لفريقك.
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
