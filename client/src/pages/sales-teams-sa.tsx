import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageSquare, CheckCircle2, Users, Zap, CreditCard, Percent } from "lucide-react";
import { SalesActionPanelSa } from "@/components/sales-action-panel-sa";
import { SDRCommandMockupSa } from "@/components/sdr-command-mockup-sa";
import { Link } from "wouter";
import decathlonLogo from "@assets/logo-decathlon_1769455711249.png";
import femsaLogo from "@assets/logo-femsa_1769455714789.png";
import clinicaAlemanaLogo from "@assets/logo-clinica-alemana_1769455707713.png";
import cencosudLogo from "@assets/logo-cencosud_1769455703982.png";

export default function SalesTeamsSa() {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: "#f8f6f1" }} dir="rtl">
      <NavbarAr region="sa" />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
            البيع صعب
            <span className="block text-gray-400 italic">مرينا بهذا</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            شغّل حملات SDR ذكية على نطاق واسع عبر واتساب وSMS وإنستقرام. لقى العملاء الجاهزين للشراء المختبيين في قائمة العملاء المحتملين حقتك.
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
          <SDRCommandMockupSa />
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
            ذكاء اصطناعي يلقى العملاء الجاهزين للشراء
          </h2>
          <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
            الوكلاء حقنا يسوون محادثات حقيقية مع العملاء المحتملين حقك—على القنوات اللي يستخدمونها فعلاً—عشان يظهرون مين مهتم، وش يبي، ومتى مستعد يتحرك.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 text-right">
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-emerald-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">محادثات حقيقية</h3>
              <p className="text-gray-600 text-sm">مو استبيانات. مو رسائل جماعية. تواصل طبيعي ذهاب وإياب يبني الاهتمام ويكشف النية.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">على نطاق ضخم</h3>
              <p className="text-gray-600 text-sm">١٠، ١٠٠٠، أو ١٠٠،٠٠٠ عميل محتمل. كل واحد ياخذ محادثة شخصية. كلهم مرة وحدة.</p>
            </div>
            
            <div className="bg-gray-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-amber-700" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">نتائج قابلة للتنفيذ</h3>
              <p className="text-gray-600 text-sm">مو بس بيانات. تاخذ قوائم مرتبة حسب الأولوية، ومشترين جاهزين للدفع، وصفقات للإغلاق.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Action Panel Demo */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-6">
              يرجع بصفقات، مو جداول بيانات
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              الذكاء الاصطناعي يسوي الشغل، بعدين يرجع بخطوات قابلة للتنفيذ. أنت توافق. هو ينفذ.
            </p>
          </div>

          <SalesActionPanelSa />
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
                لما أحد يكون مستعد، الذكاء الاصطناعي يقدر يرسل رابط دفع هناك في المحادثة.
              </p>
              <p className="text-xs text-gray-500 italic">"١٢ مستخدم يبون يشترون — أرسل روابط دفع؟"</p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Percent className="w-5 h-5 text-amber-600" />
                تفاوض ذكي
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                صفقات متوقفة؟ يطلب إذن قبل ما يعرض خصومات، بحدودك.
              </p>
              <p className="text-xs text-gray-500 italic">"أعرض لين ٥٪؟ بأبدأ بـ ٢٪ وبس بزيد لو محتاج."</p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                تقسيم العملاء المحتملين
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                منتجات مختلفة؟ يكتشف مين يبي وش وينظم قوائمك.
              </p>
              <p className="text-xs text-gray-500 italic">"٤٧ يبون المنتج أ، ٢٣ يبون المنتج ب، ١٥ مستعدين الحين."</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-fuchsia-50 rounded-2xl p-6 border border-purple-100">
              <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-purple-600" />
                تسليم بشري
              </h3>
              <p className="text-gray-600 text-sm mb-3">
                صفقة مؤسسية؟ سؤال معقد؟ يعلّمه لك عشان تتولى.
              </p>
              <p className="text-xs text-gray-500 italic">"عميل محتمل عالي القيمة يبي مكالمة — هذا كل اللي ناقشناه."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Simple Flow */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-12">
            كيف يشتغل
          </h2>

          <div className="space-y-6 text-right">
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <p className="text-gray-700 flex-1">ارفع العملاء المحتملين حقك وقول للذكاء الاصطناعي أنت تبيع وش</p>
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">١</div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <p className="text-gray-700 flex-1">الذكاء الاصطناعي يتواصل على واتساب أو SMS أو إنستقرام ويسوي محادثات مبيعات حقيقية</p>
              <div className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center font-semibold text-sm flex-shrink-0">٢</div>
            </div>
            
            <div className="bg-white rounded-xl p-5 border border-gray-200 flex items-center gap-4">
              <p className="text-gray-700 flex-1">تاخذ قائمة بالمشترين المستعدين، والصفقات المتوقفة، والخطوات المقترحة</p>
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
              <p className="text-gray-400">المحادثات<br /><span className="text-sm">شغالة بنفس الوقت</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold tracking-tight mb-2">٢٤/٧</p>
              <p className="text-gray-400">دايم شغال<br /><span className="text-sm">في كل المناطق الزمنية</span></p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold tracking-tight mb-2">أنت</p>
              <p className="text-gray-400">تظل متحكم<br /><span className="text-sm">توافق على كل صفقة</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-8" style={{ backgroundColor: "#f8f6f1" }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-6">
            وقف التخمين. ابدأ تغلق.
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            خلي الذكاء الاصطناعي يلقى المشترين حقك. أنت ركّز على الإغلاق.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/sa/checkout">
              <Button 
                size="lg" 
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                <ArrowLeft className="ml-2 h-4 w-4" />
                لقى المشترين حقك
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <FooterAr region="sa" />
    </div>
  );
}
