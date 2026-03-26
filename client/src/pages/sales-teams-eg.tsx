import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageSquare, CheckCircle2, Users, Zap, CreditCard, Percent } from "lucide-react";
import { SalesActionPanelEg } from "@/components/sales-action-panel-eg";
import { SDRCommandMockupEg } from "@/components/sdr-command-mockup-eg";
import { Link } from "wouter";
import decathlonLogo from "@assets/logo-decathlon_1769455711249.png";
import femsaLogo from "@assets/logo-femsa_1769455714789.png";
import clinicaAlemanaLogo from "@assets/logo-clinica-alemana_1769455707713.png";
import cencosudLogo from "@assets/logo-cencosud_1769455703982.png";

export default function SalesTeamsEg() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="rtl">
      <NavbarAr region="eg" />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            البيع صعب
            <span className="block text-gray-400 italic">إحنا عدّينا بده</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            شغّل حملات SDR ذكية على نطاق واسع عبر واتساب وSMS وإنستجرام. لاقي العملاء الجاهزين للشراء المختبيين في قائمة العملاء المحتملين بتاعتك.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              onClick={() => window.location.href = 'https://app.getgrunt.co/'}
              className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
            >
              <ArrowLeft className="ml-2 h-4 w-4" />
              ابدأ البناء مجاناً
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-gray-300 text-gray-700 rounded-full px-8 bg-white hover:bg-gray-100"
            >
              شوفه شغّال
            </Button>
          </div>
        </div>
      </section>

      {/* SDR Command Demo */}
      <section className="pb-16 px-8 -mt-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-5xl mx-auto h-[600px] md:h-[520px] overflow-hidden">
          <SDRCommandMockupEg />
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="pt-8 border-t border-gray-300">
            <p className="text-xs uppercase tracking-wider text-gray-400 mb-6">موثوق من فرق المبيعات الرائدة</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              <img loading="lazy" decoding="async" src={decathlonLogo} alt="Decathlon" className="h-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
              <img loading="lazy" decoding="async" src={femsaLogo} alt="FEMSA" className="h-7 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
              <img loading="lazy" decoding="async" src={clinicaAlemanaLogo} alt="Clinica Alemana" className="h-8 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
              <img loading="lazy" decoding="async" src={cencosudLogo} alt="Cencosud" className="h-10 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all" />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-6">
            ذكاء اصطناعي بيلاقي العملاء الجاهزين للشراء
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            الوكلاء بتوعنا بيعملوا محادثات حقيقية مع العملاء المحتملين بتوعك—على القنوات اللي بيستخدموها بالفعل—عشان يظهروا مين مهتم، إيه اللي عايزه، وامتى مستعد يتحرك.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 text-right">
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">محادثات حقيقية</h3>
              <p className="text-gray-600 text-sm">مش استبيانات. مش رسائل جماعية. تواصل طبيعي ذهاب وإياب يبني الاهتمام ويكشف النية.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">على نطاق ضخم</h3>
              <p className="text-gray-600 text-sm">١٠، ١٠٠٠، أو ١٠٠،٠٠٠ عميل محتمل. كل واحد بياخد محادثة شخصية. كلهم مرة واحدة.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-amber-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">نتائج قابلة للتنفيذ</h3>
              <p className="text-gray-600 text-sm">مش بس بيانات. بتاخد قوائم مرتبة حسب الأولوية، ومشترين جاهزين للدفع، وصفقات للإغلاق.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Action Panel Demo */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-6">
              بيرجع بصفقات، مش جداول بيانات
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              الذكاء الاصطناعي بيعمل الشغل، بعدين بيرجع بخطوات قابلة للتنفيذ. إنت بتوافق. هو بينفذ.
            </p>
          </div>

          <SalesActionPanelEg />
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-6">
              من فوضى العملاء المحتملين لصفقات مغلقة
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-600" />
                أغلق في المحادثة
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                لما حد يكون مستعد، الذكاء الاصطناعي يقدر يبعت رابط دفع هناك في المحادثة.
              </p>
              <p className="text-xs text-gray-500 italic">"١٢ مستخدم عايزين يشتروا — أبعت روابط دفع؟"</p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Percent className="w-5 h-5 text-amber-600" />
                تفاوض ذكي
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                صفقات متوقفة؟ بيطلب إذن قبل ما يعرض خصومات، بحدودك.
              </p>
              <p className="text-xs text-gray-500 italic">"أعرض لحد ٥٪؟ هبدأ بـ ٢٪ وبس هزود لو محتاج."</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                تقسيم العملاء المحتملين
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                منتجات مختلفة؟ بيكتشف مين عايز إيه وبينظم قوائمك.
              </p>
              <p className="text-xs text-gray-500 italic">"٤٧ عايزين المنتج أ، ٢٣ عايزين المنتج ب، ١٥ مستعدين دلوقتي."</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl p-6 border border-purple-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-purple-600" />
                تسليم بشري
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                صفقة مؤسسية؟ سؤال معقد؟ بيعلّمه ليك عشان تتولى.
              </p>
              <p className="text-xs text-gray-500 italic">"عميل محتمل عالي القيمة عايز مكالمة — ده كل اللي ناقشناه."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Flow */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-12">
            إزاي بيشتغل
          </h2>

          <div className="space-y-6 text-right">
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <p className="text-gray-700 flex-1">ارفع العملاء المحتملين بتوعك وقول للذكاء الاصطناعي إنت بتبيع إيه</p>
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">١</div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <p className="text-gray-700 flex-1">الذكاء الاصطناعي بيتواصل على واتساب أو SMS أو إنستجرام ويعمل محادثات مبيعات حقيقية</p>
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">٢</div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <p className="text-gray-700 flex-1">بتاخد قائمة بالمشترين المستعدين، والصفقات المتوقفة، والخطوات المقترحة</p>
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">٣</div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <p className="text-gray-700 flex-1">وافق، أو تولى، أو خلي الذكاء الاصطناعي يغلق — قرارك</p>
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">٤</div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-8 bg-gray-900 text-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-bold tracking-tight mb-2">آلاف</p>
              <p className="text-gray-400">المحادثات<br /><span className="text-sm">شغالة في نفس الوقت</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold tracking-tight mb-2">٢٤/٧</p>
              <p className="text-gray-400">دايماً شغال<br /><span className="text-sm">في كل المناطق الزمنية</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold tracking-tight mb-2">إنت</p>
              <p className="text-gray-400">تفضل متحكم<br /><span className="text-sm">توافق على كل صفقة</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-6">
            بطّل تخمن. ابدأ تغلق.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            خلي الذكاء الاصطناعي يلاقي المشترين بتوعك. إنت ركّز على الإغلاق.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/eg/checkout">
              <Button 
                size="lg" 
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                <ArrowLeft className="ml-2 h-4 w-4" />
                لاقي المشترين بتوعك
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <FooterAr region="eg" />
    </div>
  );
}
