import { SpeakToExpertModal } from "@/components/speak-to-expert-modal";
import { NavbarAr } from "@/components/navbar-ar";
import BuildAppDemo from "@/components/demo-components/BuildAppDemo";
import { useSEO } from "@/hooks/use-seo";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowLeft, Zap, Wallet, Gift, ShoppingBag, Star, Bell, Smartphone } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import appScreenshot1 from "@assets/image_1_1774540818998.png";
import appScreenshot2 from "@assets/image_2_1774540819000.png";
import appScreenshot3 from "@assets/image_3_1774540819000.png";
import appScreenshot4 from "@assets/image_4_1774540819001.png";
import appScreenshot5 from "@assets/image_5_1774540819001.png";

const PROMPTS_AR = [
  "مكافآت ولاء لمطعم القهوة",
  "محفظة مسبقة للعملاء",
  "طلبات مسبقة عبر الموبايل",
  "بطاقات هدايا رقمية",
  "مكافآت في الأيام الهادئة",
];

function HeroPromptBoxAr() {
  const [animText, setAnimText] = useState("");
  const [userText, setUserText] = useState("");
  const [focused, setFocused] = useState(false);
  const r = useRef({ exIdx: 0, deleting: false, text: "" });

  const handleSubmit = () => {
    const params = new URLSearchParams({ source: "coffee-shop-ar" });
    if (userText.trim()) params.set("prompt", userText.trim());
    window.open(`https://app.getgrunt.co/?${params.toString()}`, "_blank");
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const s = r.current;
      const target = PROMPTS_AR[s.exIdx];
      if (!s.deleting) {
        if (s.text.length < target.length) {
          s.text = target.slice(0, s.text.length + 1);
          setAnimText(s.text);
          timer = setTimeout(tick, 60);
        } else {
          timer = setTimeout(() => { s.deleting = true; tick(); }, 2400);
        }
      } else {
        if (s.text.length > 0) {
          s.text = s.text.slice(0, -1);
          setAnimText(s.text);
          timer = setTimeout(tick, 35);
        } else {
          s.deleting = false;
          s.exIdx = (s.exIdx + 1) % PROMPTS_AR.length;
          timer = setTimeout(tick, 600);
        }
      }
    };
    timer = setTimeout(tick, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full max-w-lg mx-auto mb-8" dir="rtl">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-4 pt-3 pb-2 border-b border-gray-100">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">احصل على تطبيق لمتجرك</p>
        </div>
        <div className="flex items-center gap-2.5 px-4 py-3 cursor-text" onClick={() => !focused && setFocused(true)}>
          <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
          {focused ? (
            <input
              autoFocus
              type="text"
              value={userText}
              onChange={e => setUserText(e.target.value)}
              onBlur={() => { setFocused(false); setUserText(""); }}
              onKeyDown={e => e.key === "Enter" && handleSubmit()}
              className="flex-1 text-right text-sm text-gray-700 min-w-0 bg-transparent outline-none"
              dir="rtl"
            />
          ) : (
            <p className="flex-1 text-right text-sm text-gray-700 min-w-0 min-h-[1.25rem] overflow-hidden whitespace-nowrap select-none" dir="rtl">
              {animText || "\u00A0"}
              <span className="inline-block w-px h-3.5 bg-gray-600 ml-px align-middle animate-pulse" />
            </p>
          )}
          <button
            onClick={e => { e.stopPropagation(); handleSubmit(); }}
            className="flex-shrink-0 flex items-center gap-1 bg-gray-900 hover:bg-gray-800 text-white rounded-full px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors"
          >
            ابنه
            <Zap className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}

const FEATURES_AR = [
  { icon: Wallet,      title: "رصيد مسبق",        line: "يدفع العملاء قبل دخولهم — المال في جيبك قبل أن يطلبوا." },
  { icon: Gift,        title: "بطاقات هدايا",      line: "كل بطاقة هدية يشتريها أحد لصديق أو فرد من عائلته تجلب لك عميلاً جديداً." },
  { icon: ShoppingBag, title: "طلبات مسبقة",       line: "طلبات أكثر في الساعة. بدون موظفين إضافيين. إنفاق أعلى." },
  { icon: Star,        title: "نقاط الولاء",       line: "امنح عملاءك الأوفياء نقاطاً لتجعلهم يعودون." },
  { icon: Bell,        title: "مكافآت فورية",      line: "املأ أبطأ ساعاتك بعرض واحد. أنت تتحكم من يحصل عليه." },
  { icon: Smartphone,  title: "ترويج المنتجات",    line: "أرسل إشعاراً للموبايل لكل عميل لزيادة المبيعات." },
];

const FAQ_ITEMS_AR = [
  { q: "هل أحتاج إلى معرفة البرمجة؟", a: "لا. صف ما تريد وسيبنيه Grunt. معظم تطبيقات محلات القهوة تكون جاهزة في نفس اليوم." },
  { q: "كيف يصل العملاء إلى التطبيق؟", a: "تطبيقك مدرج في App Store و Google Play — يقوم العملاء بتنزيله تماماً مثل أي تطبيق آخر." },
  { q: "هل يتعامل مع المدفوعات الحقيقية؟", a: "نعم. تمر جميع المدفوعات عبر نقاط البيع ومعالج الدفع الخاص بك — نتكامل مع ما تستخدمه بالفعل." },
  { q: "كم يكلف؟", a: "٩٩ دولار شهرياً بسعر ثابت. بدون رسوم إعداد، بدون عمولة على المبيعات، بدون عقد. إلغاء في أي وقت." },
  { q: "هل يمكنني إرسال عروض للعملاء؟", a: "نعم. مكافآت فورية، أيام مضاعفة النقاط، أو أي عرض — مباشرة إلى عملائك من لوحة تحكم بسيطة." },
];

export default function CoffeeShopAr() {
  const [showModal, setShowModal] = useState(false);

  useSEO({
    title: "تطبيق موبايل لمحلات القهوة | Grunt",
    description: "تطبيقك الخاص بعلامتك التجارية — نقاط الولاء، بطاقات الهدايا، الطلبات عبر الموبايل، الرصيد المسبق، والمكافآت. جاهز خلال 90 دقيقة. 99 دولار/شهر.",
    keywords: "تطبيق محل قهوة, تطبيق ولاء مطعم, طلبات موبايل قهوة, بطاقات هدايا",
    path: "/ar/coffee-shop",
  });

  return (
    <div className="min-h-screen overflow-x-hidden" dir="rtl">
      <NavbarAr region="sa" />

      {/* Hero */}
      <section className="pt-32 pb-16 px-4 sm:px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 bg-gray-900 text-white px-4 py-1.5 rounded-full text-xs font-medium tracking-wide">
              ☕ مصمم لمحلات القهوة
            </div>
          </div>
          <h1 className="font-bold text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-5">
            مطعمك.
            <span className="block text-orange-500">يحتاج تطبيق</span>
          </h1>
          <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">
            المطاعم التي لديها تطبيق خاص بها تحقق أكثر من ٥٠٠,٠٠٠ دولار إيرادات إضافية من الطلبات عبر الموبايل.
          </p>
          <HeroPromptBoxAr />
          <Button variant="outline" onClick={() => setShowModal(true)} className="rounded-full px-8 border-gray-300">
            تحدث مع خبير
          </Button>
        </div>
      </section>

      {/* Feature cards */}
      <section className="py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-bold text-3xl md:text-4xl text-gray-900 mb-3">لماذا يحتاج مطعمك تطبيقاً؟</h2>
            <p className="text-gray-500 text-lg">كل ميزة مصممة لتجعلك تكسب أكثر.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES_AR.map((f) => (
              <div key={f.title} className="bg-[#f8f6f1] rounded-[20px] p-6">
                <div className="w-10 h-10 rounded-xl bg-gray-900 flex items-center justify-center mb-4">
                  <f.icon className="w-5 h-5 text-white" />
                </div>
                <p className="font-semibold text-gray-900 mb-1">{f.title}</p>
                <p className="text-sm text-gray-500">{f.line}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mockup + bullets */}
      <section className="py-16 px-4 sm:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-bold text-3xl md:text-4xl text-gray-900">
                مصمم لمتجرك.<br />جاهز خلال ٩٠ دقيقة.
              </h2>
              <div className="space-y-4">
                {[
                  "شعارك وألوانك واسمك",
                  "متاح على App Store و Google Play",
                  "الدفع مدمج عبر نظام نقاط البيع",
                  "إشعارات طلبات واتساب",
                  "إلغاء في أي وقت",
                ].map((point) => (
                  <div key={point} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
                      <span className="text-orange-600 text-xs font-bold">✓</span>
                    </div>
                    <p className="text-gray-700">{point}</p>
                  </div>
                ))}
              </div>
              <Button
                onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                احصل على تطبيق مطعمك
              </Button>
            </div>
            <div className="rounded-2xl border border-gray-200 shadow-sm overflow-hidden" style={{ height: 420 }}>
              <BuildAppDemo locale="ar" prompts={[
                { text: "يكافئ عملاء القهوة الأوفياء",    app: "MelloRoast",  tagline: "تطبيق مكافآت الولاء",  gradient: "from-amber-500 to-orange-500" },
                { text: "يسمح لمقهاي باستقبال الطلبات",   app: "Sweet & Co.", tagline: "تطبيق الطلبات المسبقة", gradient: "from-pink-500 to-rose-600" },
                { text: "يرسل مكافآت في أبطأ ساعاتنا",   app: "CafeBoost",  tagline: "تطبيق المكافآت الفورية", gradient: "from-orange-500 to-red-500" },
              ]} />
            </div>
          </div>
        </div>
      </section>

      {/* Screenshot marquee */}
      <section className="pt-16 pb-0 px-4 sm:px-8 bg-[#f8f6f1] overflow-hidden">
        <p className="text-center text-xs text-gray-400 uppercase tracking-widest font-medium mb-10">كيف يمكن أن يبدو تطبيقك</p>
        <style>{`
          @keyframes cs-scroll-ar { 0% { transform: translateX(0); } 100% { transform: translateX(50%); } }
          .cs-track-ar { display: flex; width: max-content; animation: cs-scroll-ar 22s linear infinite; }
          .cs-track-ar:hover { animation-play-state: paused; }
        `}</style>
        <div className="overflow-hidden" style={{ height: 390 }}>
          <div className="cs-track-ar gap-4 flex items-end">
            {[0, 1].flatMap((g) =>
              [appScreenshot1, appScreenshot2, appScreenshot3, appScreenshot4, appScreenshot5].map((src, i) => (
                <div key={`${g}-${i}`} className="flex-shrink-0 rounded-t-[28px] overflow-hidden shadow-xl" style={{ width: 220 }}>
                  <img loading="eager" src={src} alt={`App ${i + 1}`} className="w-full block h-auto" />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Dark pricing */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 bg-[#111111]">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-sm font-semibold text-orange-400 mb-4 tracking-wide">قبل وبعد</p>
          <h2 className="font-bold text-4xl sm:text-5xl text-white leading-tight mb-4">
            تخطّ المطوّر.<br /><span className="text-orange-400">٩٩ دولار شهرياً.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">بدون رسوم إعداد. بدون عمولة. إلغاء في أي وقت.</p>

          <div className="bg-white/5 border border-white/10 rounded-[20px] overflow-hidden mb-8">
            <div className="grid grid-cols-3 border-b border-white/10">
              <div className="py-4 px-5" />
              <div className="py-4 px-5 text-center border-r border-white/10">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest">مطوّر خاص</p>
              </div>
              <div className="py-4 px-5 text-center border-r border-white/10 bg-white/5">
                <p className="text-orange-400 text-xs font-semibold uppercase tracking-widest">Grunt</p>
              </div>
            </div>
            {[
              { label: "التكلفة",              dev: "١٠,٠٠٠ – ٥٠,٠٠٠ دولار+",  grunt: "٩٩ دولار/شهر" },
              { label: "وقت الإطلاق",         dev: "٣ – ٦ أشهر",              grunt: "٩٠ دقيقة" },
              { label: "التحديثات",           dev: "ادفع وانتظر",              grunt: "اطلب متى تريد" },
              { label: "نشر على المتاجر",     dev: "أنت المسؤول",              grunt: "نتولى عنك" },
              { label: "الصيانة",             dev: "تكلفة شهرية إضافية",      grunt: "مشمولة" },
              { label: "المهارات التقنية",    dev: "عالية",                    grunt: "لا شيء" },
            ].map(({ label, dev, grunt }, i) => (
              <div key={label} className={`grid grid-cols-3 ${i < 5 ? "border-b border-white/10" : ""}`}>
                <div className="py-4 px-5"><p className="text-gray-400 text-sm">{label}</p></div>
                <div className="py-4 px-5 text-center border-r border-white/10"><p className="text-red-400 text-sm font-medium">{dev}</p></div>
                <div className="py-4 px-5 text-center border-r border-white/10 bg-white/5"><p className="text-emerald-400 text-sm font-semibold">{grunt}</p></div>
              </div>
            ))}
          </div>

          <Button
            onClick={() => window.open("https://app.getgrunt.co/", "_blank")}
            className="bg-white text-gray-900 hover:bg-gray-100 rounded-full px-10 py-3 text-base font-semibold"
          >
            ابدأ الآن — ٩٩ دولار/شهر
            <ArrowLeft className="mr-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-[#f8f6f1]">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-bold text-3xl text-gray-900 mb-8 text-center">أسئلة شائعة</h2>
          <Accordion type="single" collapsible className="space-y-2">
            {FAQ_ITEMS_AR.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-white border border-gray-100 rounded-[16px] px-6 overflow-hidden">
                <AccordionTrigger className="text-right font-medium text-gray-900 py-5 hover:no-underline">{item.q}</AccordionTrigger>
                <AccordionContent className="text-gray-500 pb-5 leading-relaxed text-right">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-8 bg-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-bold text-3xl md:text-4xl text-gray-900 mb-4">
            عملاؤك يستحقون أفضل من بطاقة الطوابع.
          </h2>
          <p className="text-gray-500 text-lg mb-8">جاهز خلال ٩٠ دقيقة. ٩٩ دولار/شهر. بدون عقد.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={() => window.open("https://app.getgrunt.co/", "_blank")} className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 py-3 text-base">
              احصل على تطبيق مطعمك
              <ArrowLeft className="mr-2 h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={() => setShowModal(true)} className="rounded-full px-8 py-3 text-base border-gray-300">
              تحدث مع خبير
            </Button>
          </div>
        </div>
      </section>

      <FooterAr region="sa" />
      {showModal && <SpeakToExpertModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
