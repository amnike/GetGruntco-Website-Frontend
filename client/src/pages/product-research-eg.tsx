import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Upload, MessageSquare, Search, BarChart3, Sparkles, ArrowLeft, Check, Target, Lightbulb, FileText, Users } from "lucide-react";
import { SiHubspot, SiSalesforce, SiZoho, SiNotion, SiAirtable, SiShopify, SiMailchimp, SiZendesk } from "react-icons/si";

const crmLogos = [
  { name: "HubSpot", Icon: SiHubspot, color: "#FF7A59" },
  { name: "Salesforce", Icon: SiSalesforce, color: "#00A1E0" },
  { name: "Zoho", Icon: SiZoho, color: "#C8202B" },
  { name: "Zendesk", Icon: SiZendesk, color: "#03363D" },
  { name: "Notion", Icon: SiNotion, color: "#000000" },
  { name: "Airtable", Icon: SiAirtable, color: "#18BFFF" },
  { name: "Shopify", Icon: SiShopify, color: "#7AB55C" },
  { name: "Mailchimp", Icon: SiMailchimp, color: "#FFE01B" },
];

function StepCard({ step, icon: Icon, title, description, mockup }: { 
  step: number; 
  icon: any; 
  title: string; 
  description: string; 
  mockup: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: step * 0.1 }}
      viewport={{ once: true }}
      className="relative"
    >
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className={`order-2 ${step % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white shadow-lg">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-medium text-purple-600 mb-1">الخطوة {step}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Georgia, serif' }}>{title}</h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
          </div>
        </div>
        <div className={`order-1 ${step % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
          {mockup}
        </div>
      </div>
    </motion.div>
  );
}

function DefineQuestionMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Search className="w-4 h-4 text-purple-500" />
            <span>سؤال البحث</span>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-100">
            <p className="text-sm text-gray-700 italic">"ليه العملاء اللي زاروا صفحة المنتج ماشتروش؟ إيه اللي خلاهم يترددوا؟ إيه اللي كان ممكن يقنعهم؟"</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 bg-purple-100 rounded-full text-xs text-purple-700">سلوك العملاء</span>
            <span className="px-3 py-1 bg-indigo-100 rounded-full text-xs text-indigo-700">أسباب التردد</span>
            <span className="px-3 py-1 bg-pink-100 rounded-full text-xs text-pink-700">فرص التحسين</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectAudienceMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Users className="w-4 h-4 text-purple-500" />
            <span>اختار جمهورك</span>
          </div>
          <div className="border-2 border-dashed border-purple-200 rounded-xl p-6 text-center bg-purple-50/50">
            <Upload className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-2">ارفع قائمة العملاء</p>
            <div className="flex justify-center gap-2">
              <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-500 border border-gray-200">customers.csv</span>
              <span className="px-3 py-1 bg-purple-100 rounded-full text-xs text-purple-600 border border-purple-200">+ ٣،٥٠٠ عميل</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CollectInsightsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tl from-purple-100 to-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="bg-purple-50 rounded-xl p-3 border border-purple-100">
            <span className="text-xs font-medium text-purple-600 mb-1 block">Grunt AI</span>
            <p className="text-sm text-gray-800">أهلاً سارة! شوفنا إنك زرتي صفحة الشنطة الجلد بس ماكملتيش الطلب. إيه اللي خلاكي تترددي؟</p>
          </div>
          <div className="bg-gray-100 rounded-xl p-3 mr-6">
            <span className="text-xs text-gray-500 mb-1 block">سارة</span>
            <p className="text-sm text-gray-800">صراحة مش عارفة الحجم الفعلي. الصور مش واضحة كفاية.</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-3 border border-purple-100">
            <span className="text-xs font-medium text-purple-600 mb-1 block">Grunt AI</span>
            <p className="text-sm text-gray-800">فهمت! لو كان فيه فيديو يوضح الحجم بالنسبة لحاجات معروفة، ده كان هيساعد؟</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function GetReportMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-bl from-purple-100 to-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <BarChart3 className="w-4 h-4 text-purple-500" />
            <span>ملخص الرؤى</span>
          </div>
          <div className="space-y-2">
            <div className="bg-amber-50 rounded-lg p-3 border-r-4 border-amber-400">
              <div className="flex items-center gap-2 mb-1">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-semibold text-amber-800">٧١٪ مش فاهمين الحجم</span>
              </div>
              <p className="text-xs text-gray-600">الصور مش بتوضح المقياس الفعلي</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-3 border-r-4 border-purple-400">
              <div className="flex items-center gap-2 mb-1">
                <FileText className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-semibold text-purple-800">٤٣٪ عايزين مقارنة</span>
              </div>
              <p className="text-xs text-gray-600">"مناسبة لرحلة ٣ أيام" أو "بتاخد لابتوب"</p>
            </div>
            <div className="bg-green-50 rounded-lg p-3 border-r-4 border-green-400">
              <div className="flex items-center gap-2 mb-1">
                <Check className="w-4 h-4 text-green-600" />
                <span className="text-xs font-semibold text-green-800">التوصية</span>
              </div>
              <p className="text-xs text-gray-600">أضف فيديو مقارنة الحجم + وصف بأسلوب الحياة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollingCRMLogos() {
  const duplicatedLogos = [...crmLogos, ...crmLogos, ...crmLogos];
  
  return (
    <div className="relative overflow-hidden py-8">
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <motion.div
        animate={{ x: [0, 1200] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
        className="flex gap-12 items-center"
      >
        {duplicatedLogos.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex-shrink-0 flex items-center gap-3 px-6 py-3 bg-gray-50 rounded-xl border border-gray-100 opacity-60 hover:opacity-100 transition-opacity"
          >
            <logo.Icon className="w-8 h-8" style={{ color: logo.color }} />
            <span className="text-sm font-medium text-gray-600">{logo.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function ProductResearchEg() {
  const steps = [
    {
      step: 1,
      icon: Search,
      title: "حدد سؤال البحث",
      description: "وصف بلغة بسيطة إيه اللي عايز تفهمه. ليه العملاء مش بيشتروا؟ إيه اللي ناقصهم؟ إيه اللي يقنعهم؟",
      mockup: <DefineQuestionMockup />
    },
    {
      step: 2,
      icon: Users,
      title: "اختار جمهورك",
      description: "ارفع قائمة العملاء اللي عايز تسألهم. زوار الموقع، العملاء النايمين، أو أي شريحة تهمك.",
      mockup: <SelectAudienceMockup />
    },
    {
      step: 3,
      icon: MessageSquare,
      title: "اجمع الرؤى",
      description: "Grunt بيبدأ محادثات طبيعية عبر واتساب. بيسأل الأسئلة الصح ويحفر أعمق لما يلاقي حاجة مثيرة.",
      mockup: <CollectInsightsMockup />
    },
    {
      step: 4,
      icon: BarChart3,
      title: "خد تقرير شامل",
      description: "خد ملخص واضح بالرؤى الرئيسية، الأنماط المتكررة، والتوصيات القابلة للتنفيذ.",
      mockup: <GetReportMockup />
    }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }} dir="rtl">
      <NavbarAr region="eg" />
      
      <main className="pt-24 pb-16">
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              وكيل البحث الذكي
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
              افهم العملاء بتوعك
              <span className="block text-gray-400 italic">على نطاق واسع</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Grunt بيعمل محادثات حقيقية مع آلاف العملاء عشان يجيبلك رؤى مش هتلاقيها في أي استبيان.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                <ArrowLeft className="ml-2 h-4 w-4" />
                ابدأ البحث
              </Button>
              <Link href="/eg/marketing/how-it-works">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-gray-300 text-gray-700 rounded-full px-8 bg-white hover:bg-gray-100"
                >
                  شوف إزاي بيشتغل
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-8 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <p className="text-center text-xs uppercase tracking-wider text-gray-400 mb-4">بيتكامل مع أدواتك المفضلة</p>
            <ScrollingCRMLogos />
          </div>
        </section>

        <section className="py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900 mb-4">إزاي بيشتغل</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">أربع خطوات بسيطة للحصول على رؤى عميقة من العملاء بتوعك.</p>
            </div>
            <div className="space-y-16">
              {steps.map((step) => (
                <StepCard key={step.step} {...step} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 bg-gradient-to-br from-purple-600 to-indigo-700 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-6">جاهز تفهم العملاء بتوعك؟</h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              ابدأ في جمع رؤى حقيقية من العملاء الحقيقيين النهارده.
            </p>
            <Button 
              size="lg" 
              onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
              className="bg-white hover:bg-gray-100 text-gray-900 rounded-full px-8"
            >
              <ArrowLeft className="ml-2 h-4 w-4" />
              ابدأ الآن
            </Button>
          </div>
        </section>
      </main>

      <FooterAr region="eg" />
    </div>
  );
}
