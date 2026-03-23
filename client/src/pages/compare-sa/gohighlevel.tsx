import { useEffect } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  Rocket, 
  DollarSign, 
  Clock, 
  Users, 
  ArrowLeft, 
  Check, 
  X,
  Bot,
  ShoppingCart,
  Target,
  Building2,
  Layers
} from "lucide-react";

export default function CompareGoHighLevelSa() {
  useEffect(() => {
    document.title = "Grunt AI ضد GoHighLevel - محادثات ذكية ضد منصة تسويق";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="rtl">
      <NavbarAr region="sa" />
      
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Rocket className="w-4 h-4" />
              مقارنة المنصات
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              Grunt AI ضد GoHighLevel
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              GoHighLevel يعطيك كل الأدوات. Grunt AI يسوي الشغل.
              <br />
              <span className="text-gray-900 font-medium">واحد منصة. والثاني منفذ.</span>
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <Layers className="w-6 h-6 text-indigo-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">GoHighLevel</h2>
                  <p className="text-gray-500 text-sm">منصة تسويق شاملة</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                GHL سكين سويسري للوكالات—CRM، صفحات هبوط، إيميل، SMS، تقويمات، مواقع، وأكثر.
                مبني للوكالات تبيعه بعلامة تجارية خاصة.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">مصمم عشان:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Building2 className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  وكالات التسويق تبيع للعملاء
                </li>
                <li className="flex items-start gap-2">
                  <Building2 className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  استبدال اشتراكات SaaS متعددة
                </li>
                <li className="flex items-start gap-2">
                  <Building2 className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  بناء صفحات هبوط تسويقية
                </li>
                <li className="flex items-start gap-2">
                  <Building2 className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  إدارة حملات إيميل/SMS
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
                Grunt AI وكيل ذكي يبيع فعلاً. ما يعطيك أدوات تبني حملات—يسوي محادثات تحول العملاء المحتملين لعملاء.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">مصمم عشان:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  محادثات مبيعات طبيعية
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  تواصل استباقي مع العملاء
                </li>
                <li className="flex items-start gap-2">
                  <Users className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  تأهيل العملاء على نطاق واسع
                </li>
                <li className="flex items-start gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  إيرادات على الطيار الآلي
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              الفرق الجوهري
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center p-6 bg-indigo-50 rounded-xl">
                <Layers className="w-12 h-12 text-indigo-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">GHL صندوق أدوات</h3>
                <p className="text-gray-600">
                  يعطيك كل ما تحتاج لبناء حملات وصفحات وأتمتة.
                  إنت (أو فريقك) لا زال تسوي الشغل.
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  ميزات أكثر = تعقيد أكثر.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI عامل</h3>
                <p className="text-gray-600">
                  ما يعطيك أدوات—يستخدم الذكاء عشان يسوي محادثات تحول.
                  إنت تحدد الأهداف، الذكاء الاصطناعي يسوي الباقي.
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  أبسط. مركز. مدفوع بالإيرادات.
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
                <div className="p-4 font-medium text-gray-900 text-center border-r border-gray-100">GoHighLevel</div>
                <div className="p-4 font-medium text-blue-600 text-center border-r border-gray-100 bg-blue-50">Grunt AI</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">السعر الابتدائي</div>
                <div className="p-4 text-center border-r border-gray-100">$97/شهر (Starter)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 font-medium text-green-600">مجاني</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">الخطة الشائعة</div>
                <div className="p-4 text-center border-r border-gray-100">$297/شهر (Unlimited)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">يتوسع حسب الاحتياج</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">تكاليف SMS/اتصال</div>
                <div className="p-4 text-center border-r border-gray-100">
                  <span className="text-orange-600">إضافية: $0.0079/SMS، $0.014/دقيقة</span>
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">
                  <span className="text-orange-600">رسوم WhatsApp API تنطبق</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">ميزات الذكاء الاصطناعي</div>
                <div className="p-4 text-center border-r border-gray-100">$97/شهر إضافية للـAI</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">
                  <span className="text-green-600">الـAI هو المنتج</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">منحنى التعلم</div>
                <div className="p-4 text-center border-r border-gray-100 text-sm text-red-600">
                  صعب (أسابيع للإتقان)
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 text-sm text-green-600">
                  بسيط (ساعات للإطلاق)
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              سعر GHL المنخفض خادع. ضيف SMS، AI، هاتف، ووقتك—يتراكم بسرعة.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *الأسعار ممكن تختلف. راجع موقع كل منصة للأسعار الحالية.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              قيود GoHighLevel الرئيسية للمبيعات المحادثية
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">تعقيد هائل</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  GHL يحاول يسوي كل شي. CRM، صفحات، مواقع، إيميل، SMS، تقويمات...
                  أغلب المستخدمين يستخدمون 20% من الميزات—بس يدفعون 100%.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">الـAI إضافة، مو أساس</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  "Employee AI" عندهم مضاف بـ$97/شهر إضافية. مو مدمج بعمق—
                  هو فكرة لاحقة لمنتجهم الرئيسي.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">مبني للوكالات، مو للبزنس</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  نموذج GHL الحقيقي هو العلامة التجارية البيضاء. إذا ما تبيع للعملاء،
                  تدفع لميزات ما راح تستخدمها.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">يتطلب وقت إعداد كبير</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  بناء سير عمل فعال في GHL ياخذ أسابيع تعلم وتكوين.
                  وقت ممكن تقضيه تتكلم مع العملاء.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              متى تستخدم كل واحد
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-indigo-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-indigo-600" />
                  استخدم GoHighLevel لما:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    تدير وكالة تسويق
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    تبي تسوي علامة بيضاء وتبيع
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    تحتاج حل شامل
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                    عندك وقت تتعلم المنصة
                  </li>
                </ul>
              </div>
              
              <div className="bg-blue-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  استخدم Grunt AI لما:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تبي محادثات مبيعات أكثر بس
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    عندك CRM تحبه
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تحتاج نتائج بسرعة
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تبي ذكاء اصطناعي يبيع فعلاً
                  </li>
                </ul>
              </div>
            </div>
            
            <p className="text-center text-gray-600 mt-8">
              <span className="font-medium">الحقيقة الصريحة:</span> GHL مجموعة تسويق كاملة.
              إذا تبي بس ذكاء اصطناعي يتكلم مع العملاء، Grunt AI مركز على ذا بالضبط.
            </p>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              خلي الإعداد. ابدأ المحادثات.
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              شوف كيف Grunt AI يقدر يسوي محادثات تولد إيرادات لك—بدون ما تتعلم منصة ثانية.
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
