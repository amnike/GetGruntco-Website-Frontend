import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Upload, MessageSquare, DollarSign, TrendingUp, Sparkles, ArrowLeft, Check, Target, Clock } from "lucide-react";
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
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-lg">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-medium text-emerald-600 mb-1">الخطوة {step}</div>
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

function ImportLeadsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="border-2 border-dashed border-emerald-200 rounded-xl p-8 text-center bg-emerald-50/50">
          <Upload className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 mb-2">استورد العملاء المهتمين</p>
          <div className="flex justify-center gap-2">
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-500 border border-gray-200">leads.csv</span>
            <span className="px-3 py-1 bg-emerald-100 rounded-full text-xs text-emerald-600 border border-emerald-200">+ ١،٢٣٤ عميل</span>
          </div>
        </div>
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="absolute -bottom-2 -left-2 bg-green-500 text-white rounded-full p-2 shadow-lg"
        >
          <Check className="w-4 h-4" />
        </motion.div>
      </div>
    </div>
  );
}

function SetObjectiveMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Target className="w-4 h-4 text-emerald-500" />
            <span>هدف المبيعات</span>
          </div>
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-100">
            <p className="text-sm text-gray-700 italic">"تابع مع العملاء اللي بينوا اهتمام بس كان عندهم مخاوف من السعر. اعرض خطة الدفع الجديدة..."</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 bg-emerald-100 rounded-full text-xs text-emerald-700">مقنع</span>
            <span className="px-3 py-1 bg-teal-100 rounded-full text-xs text-teal-700">رد على الاعتراضات</span>
            <span className="px-3 py-1 bg-amber-100 rounded-full text-xs text-amber-700">واتساب</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConversationMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tl from-emerald-100 to-teal-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
            <span className="text-xs font-medium text-emerald-600 mb-1 block">Grunt AI</span>
            <p className="text-sm text-gray-800">مساء الخير أحمد! لاحظنا إنك كنت مهتم بمنتجنا. عندنا دلوقتي خطة دفع جديدة ممكن تناسبك...</p>
          </div>
          <div className="bg-gray-100 rounded-xl p-3 mr-6">
            <span className="text-xs text-gray-500 mb-1 block">أحمد</span>
            <p className="text-sm text-gray-800">آه فعلاً كنت محتار بسبب السعر. إيه الجديد؟</p>
          </div>
          <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
            <span className="text-xs font-medium text-emerald-600 mb-1 block">Grunt AI</span>
            <p className="text-sm text-gray-800">دلوقتي تقدر تقسط على ٦ شهور من غير فوايد! ده بيخلي الدفعة الشهرية أقل بكتير...</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CloseMoreDealsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-bl from-emerald-100 to-green-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span>نتائج التحويل</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-4 border border-emerald-100 text-center"
            >
              <div className="text-2xl font-bold text-emerald-700">٤٧</div>
              <div className="text-xs text-emerald-600">جاهزين للشراء</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-4 border border-teal-100 text-center"
            >
              <div className="text-2xl font-bold text-teal-700">١٥٠ ألف</div>
              <div className="text-xs text-teal-600">قيمة Pipeline</div>
            </motion.div>
          </div>
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>٢٣ عميل ساخن للمتابعة الفورية</span>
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

export default function ProductSalesEg() {
  const steps = [
    {
      step: 1,
      icon: Upload,
      title: "استورد العملاء المهتمين",
      description: "ارفع قائمة العملاء اللي أبدوا اهتمام بس ماشتروش لسه. من الـ CRM أو ملف CSV أو أي مصدر.",
      mockup: <ImportLeadsMockup />
    },
    {
      step: 2,
      icon: Target,
      title: "حدد هدف المبيعات",
      description: "وصف بلغة بسيطة إيه اللي عايز تحققه. تابع على السعر؟ اعرض منتج جديد؟ أغلق الصفقة؟",
      mockup: <SetObjectiveMockup />
    },
    {
      step: 3,
      icon: MessageSquare,
      title: "محادثات مقنعة",
      description: "Grunt بيبدأ محادثات طبيعية عبر واتساب. بيرد على الاعتراضات، بيوضح القيمة، وبيقرب العميل من القرار.",
      mockup: <ConversationMockup />
    },
    {
      step: 4,
      icon: DollarSign,
      title: "أغلق صفقات أكتر",
      description: "خد تقارير مفصلة عن العملاء الجاهزين للشراء. كل عميل معاه ملخص المحادثة واحتمالية الإغلاق.",
      mockup: <CloseMoreDealsMockup />
    }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }} dir="rtl">
      <NavbarAr region="eg" />
      
      <main className="pt-24 pb-16">
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              وكيل المبيعات الذكي
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
              حوّل العملاء المهتمين
              <span className="block text-gray-400 italic">لمشترين فعليين</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Grunt بيعمل محادثات مقنعة مع العملاء المهتمين، بيرد على اعتراضاتهم، وبيغلق الصفقات على نطاق واسع.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                <ArrowLeft className="ml-2 h-4 w-4" />
                ابدأ البيع
              </Button>
              <Link href="/eg/sales/use-cases">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="border-gray-300 text-gray-700 rounded-full px-8 bg-white hover:bg-gray-100"
                >
                  شوف حالات الاستخدام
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
              <p className="text-gray-600 max-w-2xl mx-auto">أربع خطوات بسيطة لتحويل العملاء المهتمين لمشترين فعليين.</p>
            </div>
            <div className="space-y-16">
              {steps.map((step) => (
                <StepCard key={step.step} {...step} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 bg-gradient-to-br from-emerald-600 to-teal-700 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-6">جاهز تزود مبيعاتك؟</h2>
            <p className="text-emerald-100 mb-8 max-w-2xl mx-auto">
              ابدأ في تحويل العملاء المهتمين لمشترين فعليين النهارده.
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
