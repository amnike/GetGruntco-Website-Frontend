import { useEffect } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  MessageSquare, 
  Code, 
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
  Server,
  Terminal
} from "lucide-react";

export default function CompareN8NSa() {
  useEffect(() => {
    document.title = "Grunt AI ضد N8N - محادثات ذكية ضد أتمتة مفتوحة المصدر";
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="rtl">
      <NavbarAr region="sa" />
      
      <main className="pt-32 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Code className="w-4 h-4" />
              مقارنة المنصات
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              Grunt AI ضد N8N
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              N8N للمطورين اللي يبون يبنون. Grunt AI للبزنس اللي يبي يبيع.
              <br />
              <span className="text-gray-900 font-medium">واحد صندوق أدوات. والثاني زميل عمل.</span>
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <Terminal className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="font-bold tracking-tight text-2xl text-gray-900">N8N</h2>
                  <p className="text-gray-500 text-sm">أتمتة مفتوحة المصدر</p>
                </div>
              </div>
              
              <p className="text-gray-600 mb-6">
                N8N أداة أتمتة مفتوحة المصدر يحبها المطورين. استضفها بنفسك مجاناً، أو استخدم السحابة. ابني أي شي تتخيله—إذا عندك المهارات.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">مصمم عشان:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <Server className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  الفرق التقنية اللي تبي تحكم كامل
                </li>
                <li className="flex items-start gap-2">
                  <Server className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  تطوير سير عمل مخصص
                </li>
                <li className="flex items-start gap-2">
                  <Server className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  أتمتة كبيرة الحجم
                </li>
                <li className="flex items-start gap-2">
                  <Server className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                  استضافة ذاتية للتحكم بالتكاليف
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
                Grunt AI جاهز يكلم عملائك اليوم. بدون تطوير. بس قله عن بزنسك وشاهده يبدأ محادثات تقفل صفقات.
              </p>
              
              <h3 className="font-medium text-gray-900 mb-3">مصمم عشان:</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start gap-2">
                  <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  محادثات فورية مع العملاء
                </li>
                <li className="flex items-start gap-2">
                  <Target className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  إيجاد المشترين في قائمة جهات اتصالك
                </li>
                <li className="flex items-start gap-2">
                  <Users className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  فرق المبيعات والتسويق (بدون مطورين)
                </li>
                <li className="flex items-start gap-2">
                  <ShoppingCart className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                  توليد إيرادات من اليوم الأول
                </li>
              </ul>
            </div>
          </section>

          <section className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              الفرق الجوهري
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center p-6 bg-green-50 rounded-xl">
                <Code className="w-12 h-12 text-green-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">N8N منصة</h3>
                <p className="text-gray-600">
                  أساس قوي. إنت تجيب الرؤية، الكود، البنية التحتية، والصيانة.
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  ممتاز للمطورين. مو لفرق المبيعات.
                </p>
              </div>
              
              <div className="text-center p-6 bg-blue-50 rounded-xl">
                <Bot className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                <h3 className="font-medium text-lg text-gray-900 mb-2">Grunt AI حل جاهز</h3>
                <p className="text-gray-600">
                  مبني، مدرب، وجاهز. إنت تجيب قائمة جهات الاتصال وأهدافك. إحنا نجيب المحادثات.
                </p>
                <p className="text-sm text-blue-600 mt-4 font-medium">
                  إطلاق في ساعات، مو أسابيع.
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
                <div className="p-4 font-medium text-gray-900 text-center border-r border-gray-100">N8N</div>
                <div className="p-4 font-medium text-blue-600 text-center border-r border-gray-100 bg-blue-50">Grunt AI</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">استضافة ذاتية</div>
                <div className="p-4 text-center border-r border-gray-100">مجاني (+ تكاليف البنية)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">مُدار بالكامل</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">سعر السحابة</div>
                <div className="p-4 text-center border-r border-gray-100">من $24/شهر (2,500 تنفيذ)</div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 font-medium text-green-600">مجاني</div>
              </div>
              
              <div className="grid grid-cols-3 border-b border-gray-100">
                <div className="p-4 text-gray-600">التكلفة الحقيقية للاستضافة الذاتية</div>
                <div className="p-4 text-center border-r border-gray-100">
                  <span className="text-orange-600">$200-500/شهر (بنية + صيانة)</span>
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50">
                  <span className="text-green-600">كلها شاملة</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3">
                <div className="p-4 text-gray-600">المتطلبات التقنية</div>
                <div className="p-4 text-center border-r border-gray-100 text-sm text-gray-500">
                  DevOps، Docker، PostgreSQL، Redis
                </div>
                <div className="p-4 text-center border-r border-gray-100 bg-blue-50 text-sm">
                  ما في
                </div>
              </div>
            </div>
            
            <p className="text-center text-gray-500 text-sm mt-4">
              الاستضافة الذاتية "المجانية" لـ N8N تتراكم بسرعة. Grunt AI مجاني للبداية ويولد إيرادات فعلاً.
            </p>
            <p className="text-center text-gray-400 text-xs mt-2">
              *الأسعار ممكن تختلف. راجع موقع كل منصة للأسعار الحالية.
            </p>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              قيود N8N الرئيسية للمبيعات والتسويق
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">يتطلب مطورين</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  N8N مبني للمستخدمين التقنيين. إعداد تدفقات الرسائل، معالجة الأخطاء، وصيانة البنية التحتية يحتاج وقت تطوير حقيقي.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">ما في ذكاء محادثات مدمج</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  تقدر تربط N8N بـ GPT، بس بناء تجربة محادثة متماسكة مع ذاكرة، سياق، ومنطق مبيعات؟ ذا عليك.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">عبء البنية التحتية</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  الاستضافة الذاتية تعني سيرفرات، قواعد بيانات، نسخ احتياطية، تحديثات أمان، وتوسع. لما تنهار الأمور الساعة 2 الفجر، إنت المسؤول.
                </p>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <h3 className="font-medium text-gray-900">وقت الفائدة شهور</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  بناء نظام أتمتة مبيعات في N8N مشروع—مو منتج. خصص أسابيع من التطوير قبل ما تشوف نتائج.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-8 text-center">
              متى تستخدم كل واحد
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="font-medium text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-green-600" />
                  استخدم N8N لما:
                </h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    عندك مطورين في الفريق
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    تبي تبني أدوات داخلية مخصصة
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    تحتاج تحكم كامل على الـstack
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    عندك احتياجات أتمتة خلفية كبيرة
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
                    تحتاج نتائج الحين، مو الربع الجاي
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تبي ذكاء اصطناعي يبيع، مو بس يؤتمت
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    ما عندك (أو ما تبي) فريق تطوير
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    تهتم بالإيرادات، مو البنية التحتية
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center text-white">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-4">
              خلي البناء. ابدأ البيع.
            </h2>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              شوف كيف Grunt AI يقدر يسوي محادثات تولد إيرادات لك—بدون مطورين.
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
