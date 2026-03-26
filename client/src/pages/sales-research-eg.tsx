import { useEffect, useRef } from "react";
import { Link } from "wouter";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { ConsultationModal } from "@/components/consultation-modal";
import { ResearchConversationDemoEg } from "@/components/research-conversation-demo-eg";
import { MarketingCampaignMockupEg } from "@/components/marketing-campaign-mockup-eg";
import { SDRSimpleMockupEg } from "@/components/sdr-simple-mockup-eg";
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
      <NavbarAr region="eg" />

      {/* Hero Section - Clay inspired */}
      <section className="pt-32 pb-16 lg:pt-44 lg:pb-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-normal text-gray-900 tracking-tight leading-[1.15] mb-6">
            التكلم مع العملاء صعب
            <br />
            <span className="text-gray-400">— إحنا خلّيناه سهل</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-10">
            شغّل محادثات مبيعات وأبحاث تسويقية على نطاق واسع مع عملاء حقيقيين. حوّل الأفكار لأفعال.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg"
              onClick={() => window.location.href = 'https://app.getgrunt.co/'}
              className="bg-gray-900 hover:bg-gray-800 text-white font-medium px-8 py-6 text-base rounded-full inline-flex items-center gap-2"
            >
              ابدأ مجاناً
              <ArrowLeft className="w-4 h-4" />
            </Button>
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
            <img loading="lazy" decoding="async" src={decathlonLogo} alt="Decathlon" className="h-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img loading="lazy" decoding="async" src={femsaLogo} alt="FEMSA" className="h-7 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img loading="lazy" decoding="async" src={clinicaAlemanaLogo} alt="Clinica Alemana" className="h-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            <img loading="lazy" decoding="async" src={cencosudLogo} alt="Cencosud" className="h-10 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
          </div>
        </div>
      </section>

      {/* Did You Know Section */}
      <section className="py-12 sm:py-16 bg-white border-y border-gray-100 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8">
          {/* Mobile: Simple centered layout */}
          <div className="md:hidden text-center">
            <div className="flex justify-center gap-2 mb-4">
              <div className="w-6 h-6 rounded-lg bg-green-500 shadow-md"></div>
              <div className="w-6 h-6 rounded-full bg-yellow-400 shadow-md"></div>
              <div className="w-6 h-6 rounded-lg bg-blue-500 shadow-md"></div>
              <div className="w-6 h-6 rounded-lg bg-pink-400 shadow-md"></div>
              <div className="w-6 h-6 rounded-full bg-purple-500 shadow-md"></div>
            </div>
            <p className="text-base text-gray-600 leading-relaxed">
              <span className="font-semibold text-gray-900">عارف إن</span> ٨٠٪ من التجارة العالمية بتحصل على واتساب و SMS وإنستجرام؟
            </p>
            <p className="text-sm text-gray-500 mt-2">طب ليه فريقك لسه بيشتغل بالطرق القديمة؟</p>
          </div>

          {/* Desktop: Full layout with side icons */}
          <div className="hidden md:flex items-center justify-center gap-8 lg:gap-16">
            {/* Right decorative icons (flipped for RTL) */}
            <div className="flex items-end gap-3">
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-green-500 shadow-lg"></div>
                <div className="w-10 h-10 rounded-lg bg-blue-500 shadow-lg"></div>
                <div className="w-8 h-8 rounded-lg bg-pink-400 shadow-lg"></div>
              </div>
              <div className="flex flex-col items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-full bg-yellow-400 shadow-lg"></div>
                <div className="w-8 h-8 rounded-lg bg-purple-500 shadow-lg"></div>
              </div>
            </div>

            {/* Text content */}
            <div className="text-center flex-1">
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                <span className="font-semibold text-gray-900">عارف إن</span> ٨٠٪ من التجارة العالمية بتحصل على واتساب و SMS وإنستجرام؟
                <br />
                <span className="text-gray-500">طب ليه فريقك لسه بيشتغل بالطرق القديمة؟</span>
              </p>
            </div>

            {/* Left decorative icons (flipped for RTL) */}
            <div className="flex items-end gap-3">
              <div className="flex flex-col items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-orange-400 shadow-lg"></div>
                <div className="w-6 h-6 rounded-full bg-cyan-400 shadow-lg"></div>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-red-400 shadow-lg"></div>
                <div className="w-10 h-10 rounded-lg bg-indigo-500 shadow-lg"></div>
                <div className="w-8 h-8 rounded-lg bg-emerald-400 shadow-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature 1 - Campaign Dashboard */}
      <section ref={demoRef} className="py-20 lg:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
            <div className="order-2 lg:order-1 h-[420px] md:h-[400px] overflow-hidden">
              <ResearchConversationDemoEg />
            </div>
            <div className="order-1 lg:order-2 flex flex-col justify-center">
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight font-normal text-gray-900 tracking-tight leading-tight mb-6">
                إيه أحسن من إنك تتكلم<br className="hidden sm:block" /> مع عملاء حقيقيين؟
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                الاستبيانات والاستطلاعات مش دقيقة. إنت محتاج محادثات حقيقية تقدر تتعمق فيها أكتر بناءً على اللي العملاء بيقولوه فعلاً.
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

      {/* Feature 2 - AI Analyst */}
      <section className="py-20 lg:py-32 bg-[#f8f6f1] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8 overflow-hidden">
          <div className="grid lg:grid-cols-[1fr,1.4fr] gap-10 items-center overflow-hidden">
            <div className="lg:order-1">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-normal text-gray-900 tracking-tight leading-tight mb-6">
                احصل على بيانات مبيعات وتسويق حقيقية.
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                اتكلم مع محلل الـ AI بتاعك عشان تبني حملات، تحلل الأداء، وتعمل استراتيجيات تواصل بسهولة.
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">من الفكرة للتنفيذ:</strong> اتكلم عشان تعمل حملات، تحلل بيانات، وتدير جهات الاتصال.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">غيّر بين الوكلاء:</strong> اتنقل بين وكيل التحليل ووكيل التواصل بسلاسة.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-gray-900 font-medium">•</span>
                  <span><strong className="text-gray-900">جيب السياق بتاعك:</strong> اربط بالـ CRM بتاعك، أو الجداول، أو أي مصدر بيانات.</span>
                </li>
              </ul>
            </div>
            <div className="lg:order-2 min-w-0 overflow-hidden h-[560px] md:h-[480px]">
              <MarketingCampaignMockupEg />
            </div>
          </div>
        </div>
      </section>

      {/* Feature 3 - Full Platform */}
      <section className="py-12 px-8 bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-[1.5fr,1fr] gap-10 items-center overflow-hidden">
            <div className="order-2 lg:order-1 min-w-0 overflow-hidden h-[560px] md:h-[480px]">
              <SDRSimpleMockupEg />
            </div>
            <div className="order-1 lg:order-2 space-y-5">
              <div>
                <h2 className="font-bold tracking-tight text-3xl text-gray-900 mb-2">
                  شغّل حملات مبيعات وتسويق على نطاق واسع.
                </h2>
                <p className="text-lg md:text-base text-gray-600">
                  اجمع جهات الاتصال والمحادثات وبيانات الـ CRM. قرر مين تتواصل معاه، وفعّل الإجراءات تلقائياً.
                </p>
              </div>
              
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-medium">•</span>
                  <span className="text-sm"><strong className="text-gray-900">اتصرف على البيانات:</strong> زامن آلاف جهات الاتصال مع إشارات من محادثات حقيقية.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-medium">•</span>
                  <span className="text-sm"><strong className="text-gray-900">ابني جماهير ديناميكية:</strong> اجمع الإشارات وأنشئ شرائح مشترين عالية النية.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-gray-900 font-medium">•</span>
                  <span className="text-sm"><strong className="text-gray-900">وقّت التواصل صح:</strong> نبّه المندوبين أو أطلق حملات بناءً على إشارات الشراء.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What Grunt Does Section */}
      <section className="py-20 lg:py-28 bg-[#f8f6f1]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight font-normal text-gray-900 mb-4">
              Grunt بيعمل إيه
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Grunt مش CRM تاني. هو بيشتغل <em>مع</em> الـ CRM بتاعك.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Marketing Research Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="bg-[#f8f6f1] rounded-xl p-4 mb-6 h-[200px] flex items-center justify-center">
                <div className="space-y-3 w-full">
                  <div className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MessageSquare className="w-2.5 h-2.5 text-purple-600" />
                    </div>
                    <div className="bg-gray-100 rounded-lg px-3 py-2 text-xs text-gray-700">
                      إيه أصعب حاجة في صباحك؟
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <div className="bg-purple-100 rounded-lg px-3 py-2 text-xs text-purple-800 max-w-[85%]">
                      تجهيز العيال. مفيش وقت آكل فيه.
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                      <Lightbulb className="w-2.5 h-2.5 text-amber-600" />
                    </div>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-1.5 text-[11px] text-amber-800">
                      فكرة محتملة: → "وجبات فطار للأهالي المشغولين"
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">أبحاث التسويق</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                خلّي Grunt يتكلم مع عملاءك أو العملاء المحتملين تلقائياً ويسألهم الأسئلة الصح عشان تكتشف هم محتاجين إيه فعلاً — عشان تبني اللي بيتباع.
              </p>
              <Link href="/eg/product/research" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background px-3 h-9 hover:bg-gray-100 hover:text-gray-900 transition-colors">
                  شوف إزاي بيشتغل
              </Link>
            </div>

            {/* Helps You Sell Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="bg-[#f8f6f1] rounded-xl p-4 mb-6 h-[200px] flex items-center justify-center">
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
                      آه كده تمام. يلا نعملها.
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                      <Send className="w-2.5 h-2.5 text-emerald-600" />
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5 text-[11px] text-emerald-700">
                      → الـ AI بيبعت لينك الدفع...
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">بيساعدك تبيع</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                بيشتغل ٢٤/٧ وإنت نايم. زي أحسن سيلز عندك اللي بيفهم كل عميل ومش بيستسلم لحد ما الصفقة تتم.
              </p>
              <Link href="/eg/product/sales" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background px-3 h-9 hover:bg-gray-100 hover:text-gray-900 transition-colors">
                  شوف إزاي بيشتغل
              </Link>
            </div>

            {/* SDR Agents Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="bg-[#f8f6f1] rounded-xl p-4 mb-6 h-[200px] flex items-start justify-center overflow-hidden">
                <div className="space-y-2 w-full">
                  <div className="text-[10px] text-gray-500 mb-1">Grunt AI أهّل ٣ عملاء محتملين النهارده</div>
                  <div className="space-y-1.5">
                    <div className="bg-white border border-gray-200 rounded-lg px-2.5 py-2">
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
                    <div className="bg-white border border-gray-200 rounded-lg px-2.5 py-2">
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
                    <div className="bg-white border border-gray-200 rounded-lg px-2.5 py-2">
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
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                بيلاقي ويأهّل العملاء المحتملين لفريق المبيعات بتاعك عن طريق التكلم معاهم مباشرة — عشان المبيعات بتوعك يصرفوا وقتهم على الناس الجاهزة بس.
              </p>
              <Link href="/eg/product/sdr" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium border border-input bg-background px-3 h-9 hover:bg-gray-100 hover:text-gray-900 transition-colors">
                  شوف إزاي بيشتغل
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Two Column Features */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-8 lg:p-10">
              <div className="bg-white rounded-2xl p-4 shadow-lg mb-8">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-blue-500"></div>
                    <span>حدد صانعي القرار</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-purple-500"></div>
                    <span>أهّل نية الشراء</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-green-500"></div>
                    <span>وجّه لفريق المبيعات</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">أبحاث المبيعات</p>
              <h3 className="text-2xl lg:text-3xl font-bold tracking-tight font-normal text-gray-900 mb-4">
                أهّل العملاء المحتملين<br />بالـ AI في ثواني
              </h3>
              <p className="text-gray-600 leading-relaxed">
                استخدم الـ AI عشان تحدد صانعي القرار، تفهم نقاط الألم، وتوجّه العملاء ذوي النية العالية لفريقك تلقائياً.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 lg:p-10">
              <div className="bg-white rounded-2xl p-4 shadow-lg mb-8">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-orange-500"></div>
                    <span>شغّل سير عمل شرطية</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-red-500"></div>
                    <span>من غير هندسة</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-4 h-4 rounded bg-yellow-500"></div>
                    <span>خطط بديلة مدمجة</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">أتمتة الـ AI</p>
              <h3 className="text-2xl lg:text-3xl font-bold tracking-tight font-normal text-gray-900 mb-4">
                شغّل خطوات شرطية —<br />من غير هندسة
              </h3>
              <p className="text-gray-600 leading-relaxed">
                شغّل سير عمل بناءً على أي منطق. استخدم استراتيجيات مختلفة لشركات مختلفة، مع خطط بديلة مدمجة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-gray-900">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight font-normal text-white tracking-tight leading-tight mb-6">
            بطّل تخمين.<br />ابدأ اعرف.
          </h2>
          <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
            انضم للفرق اللي بتستخدم Grunt عشان تفتح رؤى العملاء على نطاق واسع.
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = 'https://app.getgrunt.co/'}
            className="bg-white hover:bg-gray-100 text-gray-900 font-medium px-10 py-6 text-lg rounded-full"
          >
            ابدأ مجاناً
            <ArrowLeft className="w-5 h-5 mr-2" />
          </Button>
        </div>
      </section>

      <FooterAr 
        region="eg"
        onScrollToIntegrations={() => {}}
        onScrollToPricing={() => {}}
        onScrollToDemo={scrollToDemo}
        onScrollToTestimonials={() => {}}
        onScrollToFAQ={() => {}}
      />
    </div>
  );
}
