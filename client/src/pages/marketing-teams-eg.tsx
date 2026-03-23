import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageSquare, TrendingUp, Lightbulb, Target, Users, Zap } from "lucide-react";
import { MarketingCampaignMockupEg } from "@/components/marketing-campaign-mockup-eg";
import { Link } from "wouter";

export default function MarketingTeamsEg() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="rtl">
      <NavbarAr region="eg" />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-wider text-gray-500 mb-4">لفرق التسويق</p>
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            بطّل تخمّن
            <span className="block text-gray-400 italic">إيه اللي العملاء عايزينه</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            التسويق التقليدي تجربة وخطأ. شغّل حملة، واتمنى تنجح. ابني ميزة، واتمنى الناس تستخدمها. ماذا لو تقدر ببساطة... تسأل الكل؟
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button 
              size="lg" 
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            >
              <ArrowLeft className="ml-2 h-4 w-4" />
              ابدأ التحدث مع العملاء
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-gray-300 text-gray-700 rounded-full px-8 bg-white hover:bg-gray-100"
            >
              شوفه شغّال
            </Button>
          </div>
          
          {/* Trust Bar */}
          <div className="pt-6 border-t border-gray-200">
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-4">موثوق من شركات التصنيع الرائدة</p>
            <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 opacity-60">
              <span className="text-gray-500 font-medium">Carib Brewery</span>
              <span className="text-gray-500 font-medium">Grace Kennedy</span>
              <span className="text-gray-500 font-medium">Angostura</span>
              <span className="text-gray-500 font-medium">WIBISCO</span>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section with Explanation */}
      <section className="py-12 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5 lg:order-2">
              <div>
                <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-2">
                  محادثات حقيقية، رؤى حقيقية
                </h2>
                <p className="text-gray-600">
                  الذكاء الاصطناعي بتاعنا بيتواصل عبر القنوات اللي العملاء بتوعك بيستخدموها. مفيش استبيانات. مفيش نماذج. بس محادثة طبيعية.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">رؤى نوعية عميقة على نطاق واسع</p>
                    <p className="text-gray-600 text-sm">اتكلم مع ١٠،٠٠٠ عميل بنفس عمق المقابلة الفردية.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">استخراج الرؤى تلقائياً</p>
                    <p className="text-gray-600 text-sm">الذكاء الاصطناعي بيسجل إشارات زي الاستعداد للدفع وطلبات الميزات ونقاط الألم.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2"></div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">واتساب، SMS، إنستجرام</p>
                    <p className="text-gray-600 text-sm">٩٠٪+ معدل فتح لأنها محادثة حقيقية، مش إيميل تاني.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:order-1 h-[380px] md:h-[360px] overflow-hidden">
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl p-6 border border-purple-200 h-full flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-900 mb-2">محادثات مباشرة</h3>
                  <p className="text-gray-600 text-sm">بيتواصل مع آلاف العملاء في نفس الوقت</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Setup Section */}
      <section className="py-12 px-8 overflow-hidden" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-[1fr,1.4fr] gap-10 items-center overflow-hidden">
            <div className="space-y-5">
              <div>
                <h2 className="font-bold tracking-tight text-2xl md:text-3xl text-gray-900 mb-2">
                  جهّز حملة في دقايق
                </h2>
                <p className="text-gray-600">
                  قول للذكاء الاصطناعي إيه اللي عايز تتعلمه. هو بيتولى الباقي—بيوصل لآلاف المستهلكين ويلخص ردودهم.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">١</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">حدد سؤال البحث بتاعك</p>
                    <p className="text-gray-600 text-sm">إيه اللي محتاج تفهمه؟ بس وصفه بلغة بسيطة.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">٢</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">اختار جمهورك</p>
                    <p className="text-gray-600 text-sm">استهدف حسب الديموغرافيا، الاهتمامات، أو استخدم قائمة العملاء بتاعتك.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs font-semibold">٣</div>
                  <div>
                    <p className="font-medium text-gray-900 text-sm">خد رؤى قابلة للتنفيذ</p>
                    <p className="text-gray-600 text-sm">نتائج ملخصة مع المواضيع الرئيسية والاقتباسات والمشاعر المحسوبة.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="min-w-0 overflow-hidden h-[560px] md:h-[480px]">
              <MarketingCampaignMockupEg />
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-6">
            الطريقة القديمة مش شغالة بعد كده
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            فرق التسويق بتقضي شهور على حملات تخطئ الهدف. فرق المنتج بتبني ميزات محدش طلبها. دورة الردود متكسرة.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="font-semibold text-gray-900 mb-2">الاستبيانات بتجيب ٢٪ رد</h3>
              <p className="text-gray-600 text-sm">واللي بيردوا مش أحسن عملائك</p>
            </div>
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-semibold text-gray-900 mb-2">مجموعات التركيز صغيرة</h3>
              <p className="text-gray-600 text-sm">٨ أشخاص مش بيمثلوا ١٠،٠٠٠ عميل</p>
            </div>
            <div className="p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="text-4xl mb-4">🔮</div>
              <h3 className="font-semibold text-gray-900 mb-2">التحليلات بتوري إيه، مش ليه</h3>
              <p className="text-gray-600 text-sm">بتشوف الخروج بس مش عارف السبب</p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-6">
              ماذا لو تقدر تتكلم مع كل عميل؟
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              وكلاء الذكاء الاصطناعي بتوعنا بيتواصلوا عبر واتساب، SMS، أو إنستجرام—القنوات اللي العملاء بتوعك فعلاً بيستخدموها—وبيعملوا محادثات حقيقية بتكشف رؤى عميقة.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-emerald-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">محادثات طبيعية، مش استبيانات</h3>
                <p className="text-gray-600">الذكاء الاصطناعي بيسأل أسئلة متابعة بناءً على الردود. بيحفر أعمق لما حاجة مثيرة تطلع.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">رؤى قابلة للتنفيذ</h3>
                <p className="text-gray-600">بتاخد تقارير واضحة عن إيه اللي العملاء عايزينه وليه.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">نتائج سريعة</h3>
                <p className="text-gray-600">بدل ما تستنى أسابيع، بتاخد رؤى في ساعات.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-amber-700" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">على نطاق واسع</h3>
                <p className="text-gray-600">اتكلم مع ألف عميل بنفس سهولة عشرة.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8 bg-gray-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-6">
            جاهز تفهم العملاء بتوعك؟
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            ابدأ تجمع رؤى حقيقية من العملاء الحقيقيين بتوعك النهارده.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-8"
            >
              <ArrowLeft className="ml-2 h-4 w-4" />
              ابدأ الآن
            </Button>
            <Link href="/eg/marketing/use-cases">
              <Button 
                size="lg" 
                variant="outline"
                className="border-gray-600 text-white rounded-full px-8 hover:bg-gray-800"
              >
                شوف حالات الاستخدام
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <FooterAr region="eg" />
    </div>
  );
}
