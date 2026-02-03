import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ConsultationModal } from "@/components/consultation-modal";
import { ResearchConversationDemoEg } from "@/components/research-conversation-demo-eg";
import { SalesConversationDemoEg } from "@/components/sales-conversation-demo-eg";
import { RegionSwitcher } from "@/components/region-switcher";
import { ArrowLeft, MessageSquare, ShoppingCart, Users, Lightbulb, Send } from "lucide-react";
import decathlonLogo from "@assets/logo-decathlon_1769455711249.png";
import femsaLogo from "@assets/logo-femsa_1769455714789.png";
import clinicaAlemanaLogo from "@assets/logo-clinica-alemana_1769455707713.png";
import cencosudLogo from "@assets/logo-cencosud_1769455703982.png";

export default function SalesResearchEg() {
  const demoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = "Grunt AI - وكيل المبيعات والتسويق الذكي";
    window.scrollTo(0, 0);
  }, []);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#f8f6f1]" dir="rtl">
      {/* Simple Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f8f6f1]/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/eg">
            <span className="text-xl font-serif font-bold text-gray-900">Grunt AI</span>
          </Link>
          <ConsultationModal>
            <Button size="sm" className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-6">
              ابدأ مجاناً
            </Button>
          </ConsultationModal>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-normal text-gray-900 tracking-tight leading-[1.15] mb-6">
            التكلم مع العملاء صعب
            <br />
            <span className="text-gray-400">— إحنا خلّيناه سهل</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
            شغّل محادثات مبيعات وأبحاث تسويقية على نطاق واسع مع عملاء حقيقيين. حوّل الأفكار لأفعال.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <ConsultationModal>
              <Button 
                size="lg"
                className="bg-gray-900 hover:bg-gray-800 text-white font-medium px-8 py-6 text-base rounded-full inline-flex items-center gap-2"
              >
                ابدأ مجاناً
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </ConsultationModal>
            <Button 
              size="lg"
              variant="outline"
              onClick={scrollToDemo}
              className="bg-white hover:bg-gray-100 text-gray-900 hover:text-gray-900 border-gray-300 font-medium px-8 py-6 text-base rounded-full"
            >
              شوفها وهي شغالة
            </Button>
          </div>
        </div>

        {/* Trust Section */}
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-8 mt-20 text-center">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-8">
            موثوق من أكبر فرق المبيعات والتسويق
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            <img src={decathlonLogo} alt="Decathlon" className="h-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img src={femsaLogo} alt="FEMSA" className="h-7 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img src={clinicaAlemanaLogo} alt="Clinica Alemana" className="h-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img src={cencosudLogo} alt="Cencosud" className="h-10 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
          </div>
        </div>
      </section>

      {/* Did You Know Section */}
      <section className="py-12 sm:py-16 bg-white border-y border-gray-100 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-lg bg-green-500 shadow-md"></div>
              <div className="w-6 h-6 rounded-full bg-yellow-400 shadow-md"></div>
              <div className="w-6 h-6 rounded-lg bg-blue-500 shadow-md"></div>
              <div className="w-6 h-6 rounded-lg bg-pink-400 shadow-md"></div>
              <div className="w-6 h-6 rounded-full bg-purple-500 shadow-md"></div>
            </div>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              <span className="font-semibold text-gray-900">عارف إن</span> ٨٠٪ من التجارة العالمية بتحصل على واتساب و SMS وإنستجرام؟
            </p>
            <p className="text-sm text-gray-500 mt-2">طب ليه فريقك لسه بيشتغل بالطرق القديمة؟</p>
          </div>
        </div>
      </section>

      {/* Feature 1 - Research Demo */}
      <section ref={demoRef} className="py-20 lg:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
            <div className="order-2 lg:order-2 h-[420px] md:h-[400px] overflow-hidden">
              <ResearchConversationDemoEg />
            </div>
            <div className="order-1 lg:order-1 flex flex-col justify-center">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-serif font-normal text-gray-900 tracking-tight leading-tight mb-6">
                إيه أحسن من إنك تتكلم مع عملاء حقيقيين؟
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                الاستبيانات والاستطلاعات مش دقيقة. إنت محتاج محادثات حقيقية تقدر تتعمق فيها أكتر.
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">ذكاء اصطناعي بيسأل أسئلة متابعة:</strong> وكيلنا بيتعمق تلقائياً لما يلاقي حاجة مهمة.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">بيكتشف "الليه":</strong> مش بس أيوه ولا لأ - بيفهم العملاء فعلاً بيفكروا في إيه.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">مئات المحادثات من غير مجهود:</strong> وسّع أبحاثك من غير ما تتعب.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 2 - Sales Demo */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
            <div className="lg:order-1 flex flex-col justify-center">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-gray-900 tracking-tight leading-tight mb-6">
                بيساعدك تبيع ٢٤/٧
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                بيشتغل وإنت نايم. زي أحسن سيلز عندك اللي بيفهم كل عميل ومش بيستسلم لحد ما يخلص الصفقة.
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">بيتعامل مع الاعتراضات:</strong> بيحل مشاكل السعر والتردد تلقائياً.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">بيبعت لينكات الدفع:</strong> بيخلص الصفقة مباشرة في المحادثة.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">بيتابع تلقائياً:</strong> مش بينسى أي عميل محتمل.</span>
                </li>
              </ul>
            </div>
            <div className="lg:order-2 h-[420px] md:h-[400px] overflow-hidden">
              <SalesConversationDemoEg />
            </div>
          </div>
        </div>
      </section>

      {/* What Grunt Does Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-serif font-normal text-gray-900 mb-4">
              Grunt بيعمل إيه؟
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Grunt مش CRM تاني. هو بيشتغل <em>مع</em> الـ CRM بتاعك.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Marketing Research Card */}
            <div className="bg-[#f8f6f1] rounded-2xl p-6 border border-gray-100">
              <div className="bg-white rounded-xl p-4 mb-6 h-[200px] flex items-center justify-center">
                <div className="space-y-3 w-full">
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MessageSquare className="w-2.5 h-2.5 text-purple-600" />
                    </div>
                    <div className="bg-gray-100 rounded-lg px-3 py-2 text-xs text-gray-700">
                      إيه أصعب حاجة في يومك الصبح؟
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-purple-100 rounded-lg px-3 py-2 text-xs text-purple-800 max-w-[85%]">
                      تجهيز الولاد. مفيش وقت آكل فيه.
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-2.5 h-2.5 text-amber-600" />
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 text-[11px] text-amber-800">
                      فكرة: → "وجبات فطار سريعة للأهالي المشغولين"
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">أبحاث التسويق</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                خلّي Grunt يتكلم مع عملاءك ويسألهم الأسئلة الصح عشان تعرف هم محتاجين إيه فعلاً.
              </p>
            </div>

            {/* Helps You Sell Card */}
            <div className="bg-[#f8f6f1] rounded-2xl p-6 border border-gray-100">
              <div className="bg-white rounded-xl p-4 mb-6 h-[200px] flex items-center justify-center">
                <div className="space-y-2.5 w-full">
                  <div className="flex justify-end">
                    <div className="bg-purple-100 rounded-lg px-3 py-2 text-xs text-purple-800 max-w-[85%]">
                      السعر غالي عليا دلوقتي.
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <ShoppingCart className="w-2.5 h-2.5 text-emerald-600" />
                    </div>
                    <div className="bg-gray-100 rounded-lg px-3 py-2 text-xs text-gray-700">
                      طب لو نقسمها على ٣ دفعات؟
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-purple-100 rounded-lg px-3 py-2 text-xs text-purple-800 max-w-[85%]">
                      آه كده تمام. موافق.
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <Send className="w-2.5 h-2.5 text-emerald-600" />
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5 text-[11px] text-emerald-700">
                      → الذكاء الاصطناعي بيبعت لينك الدفع...
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">بيساعدك تبيع</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                بيشتغل ٢٤/٧ وإنت نايم. زي أحسن سيلز بيفهم كل عميل ومش بيستسلم.
              </p>
            </div>

            {/* SDR Agents Card */}
            <div className="bg-[#f8f6f1] rounded-2xl p-6 border border-gray-100">
              <div className="bg-white rounded-xl p-4 mb-6 h-[200px] flex items-start justify-center overflow-hidden">
                <div className="space-y-2 w-full">
                  <div className="text-[10px] text-gray-500 mb-1">Grunt أهّل ٣ عملاء محتملين النهارده</div>
                  <div className="space-y-1.5">
                    <div className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-2">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                            <Users className="w-2.5 h-2.5 text-blue-600" />
                          </div>
                          <span className="text-[11px] font-medium text-gray-800">سارة م.</span>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded">حار</span>
                      </div>
                      <div className="text-[9px] text-gray-500 pr-7">قالت الميزانية متوفرة • محتاجاه يوم الجمعة</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-2">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                            <Users className="w-2.5 h-2.5 text-blue-600" />
                          </div>
                          <span className="text-[11px] font-medium text-gray-800">أحمد ك.</span>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 bg-amber-100 text-amber-700 rounded">دافي</span>
                      </div>
                      <div className="text-[9px] text-gray-500 pr-7">بيقارن ٣ عروض • القرار الأسبوع الجاي</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-2">
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                            <Users className="w-2.5 h-2.5 text-blue-600" />
                          </div>
                          <span className="text-[11px] font-medium text-gray-800">مريم ل.</span>
                        </div>
                        <span className="text-[9px] px-1.5 py-0.5 bg-emerald-100 text-emerald-700 rounded">حار</span>
                      </div>
                      <div className="text-[9px] text-gray-500 pr-7">سألت عن الأسعار • فريق ٥٠+ شخص</div>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">وكلاء SDR</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                بيلاقي ويأهّل العملاء المحتملين لفريق المبيعات عن طريق التكلم معاهم مباشرة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-serif font-normal mb-6">
            جاهز تبدأ؟
          </h2>
          <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
            انضم لمئات الشركات اللي بتستخدم Grunt عشان تتكلم مع عملاءها.
          </p>
          <ConsultationModal>
            <Button 
              size="lg"
              className="bg-white hover:bg-gray-100 text-gray-900 font-medium px-8 py-6 text-base rounded-full inline-flex items-center gap-2"
            >
              ابدأ مجاناً
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </ConsultationModal>
        </div>
      </section>

      {/* Footer with Region Switcher */}
      <footer className="bg-[#f8f6f1] border-t border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-6">
          <RegionSwitcher />
          <div className="text-center mt-4">
            <p className="text-sm text-gray-500">© 2024 Grunt AI by Move Technologies. كل الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
