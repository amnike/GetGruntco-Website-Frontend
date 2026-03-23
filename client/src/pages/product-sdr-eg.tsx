import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Upload, MessageSquare, Users, Filter, Sparkles, ArrowLeft, Check, Target, CheckCircle, XCircle, Clock } from "lucide-react";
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
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-lg">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-medium text-blue-600 mb-1">الخطوة {step}</div>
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

function ImportProspectsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="border-2 border-dashed border-blue-200 rounded-xl p-8 text-center bg-blue-50/50">
          <Upload className="w-10 h-10 text-blue-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 mb-2">ارفع قائمة العملاء المحتملين</p>
          <div className="flex justify-center gap-2">
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-500 border border-gray-200">prospects.csv</span>
            <span className="px-3 py-1 bg-blue-100 rounded-full text-xs text-blue-600 border border-blue-200">+ ٥،٠٠٠ جهة اتصال</span>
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

function SetCriteriaMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Target className="w-4 h-4 text-blue-500" />
            <span>معايير التأهيل</span>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
            <p className="text-sm text-gray-700 italic">"لاقي الشركات اللي عندها ١٠+ موظفين، بتوظف حالياً، وعايزة تأتمت خدمة العملاء..."</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 bg-blue-100 rounded-full text-xs text-blue-700">مؤهل من الميزانية</span>
            <span className="px-3 py-1 bg-indigo-100 rounded-full text-xs text-indigo-700">صانع قرار</span>
            <span className="px-3 py-1 bg-purple-100 rounded-full text-xs text-purple-700">جاهز للشراء</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function QualifyAtScaleMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tl from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">تقدم التأهيل</span>
            <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full">بيأهل...</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg border border-green-100">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">شركة التكنولوجيا</p>
                <p className="text-xs text-gray-500">١٥ موظف، بتوظف، الميزانية متاحة</p>
              </div>
              <span className="text-xs text-green-600 font-medium">مؤهل</span>
            </div>
            <div className="flex items-center gap-3 p-2 bg-red-50 rounded-lg border border-red-100">
              <XCircle className="w-5 h-5 text-red-400" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">ستارتاب جديد</p>
                <p className="text-xs text-gray-500">٣ موظفين، مفيش ميزانية الربع ده</p>
              </div>
              <span className="text-xs text-red-500 font-medium">مش جاهز</span>
            </div>
            <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg border border-green-100">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">خدمات عالمية</p>
                <p className="text-xs text-gray-500">٥٠+ موظف، صانع القرار متفاعل</p>
              </div>
              <span className="text-xs text-green-600 font-medium">مؤهل</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GetQualifiedLeadsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden" dir="rtl">
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-bl from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Users className="w-4 h-4 text-blue-500" />
            <span>العملاء المؤهلين جاهزين للمبيعات</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3 border border-blue-100 text-center"
            >
              <div className="text-2xl font-bold text-blue-700">٨٤٧</div>
              <div className="text-xs text-blue-600">مؤهلين</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-3 border border-indigo-100 text-center"
            >
              <div className="text-2xl font-bold text-indigo-700">٩٢٪</div>
              <div className="text-xs text-indigo-600">دقة</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3 border border-purple-100 text-center"
            >
              <div className="text-2xl font-bold text-purple-700">٢ ساعة</div>
              <div className="text-xs text-purple-600">بدل أسابيع</div>
            </motion.div>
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

export default function ProductSDREg() {
  const steps = [
    {
      step: 1,
      icon: Upload,
      title: "استورد العملاء المحتملين",
      description: "ارفع قائمة العملاء المحتملين من أي مصدر—ملفات CSV، CRM، أو حتى جداول بيانات. Grunt بيفهم البيانات ويجهزها للتأهيل.",
      mockup: <ImportProspectsMockup />
    },
    {
      step: 2,
      icon: Filter,
      title: "حدد معايير التأهيل",
      description: "وصف بلغة بسيطة إيه اللي بيخلي العميل المحتمل مؤهل لعملك. الذكاء الاصطناعي بيفهم ويطبق المعايير دي على كل عميل.",
      mockup: <SetCriteriaMockup />
    },
    {
      step: 3,
      icon: MessageSquare,
      title: "أهّل على نطاق واسع",
      description: "Grunt بيبدأ محادثات عبر واتساب أو SMS. بيسأل الأسئلة الصح، بيفهم الردود، وبيأهل العملاء أوتوماتيكياً.",
      mockup: <QualifyAtScaleMockup />
    },
    {
      step: 4,
      icon: Users,
      title: "احصل على عملاء مؤهلين",
      description: "خد قائمة بالعملاء المؤهلين جاهزة لفريق المبيعات. كل عميل معاه سبب التأهيل وملخص المحادثة.",
      mockup: <GetQualifiedLeadsMockup />
    }
  ];

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }} dir="rtl">
      <NavbarAr region="eg" />
      
      <main className="pt-24 pb-16">
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              وكيل SDR ذكي
            </div>
            <h1 className="font-bold tracking-tight text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-6">
              أهّل آلاف العملاء المحتملين
              <span className="block text-gray-400 italic">في ساعات مش أسابيع</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Grunt بيعمل محادثات حقيقية مع العملاء المحتملين عشان يفهم احتياجاتهم ويأهلهم بناءً على معاييرك.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => window.location.href = 'https://app.getgrunt.co/sign-up'}
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8"
              >
                <ArrowLeft className="ml-2 h-4 w-4" />
                ابدأ التأهيل
              </Button>
              <Link href="/eg/sales/how-it-works">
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
              <p className="text-gray-600 max-w-2xl mx-auto">أربع خطوات بسيطة لتحويل قائمة العملاء المحتملين لعملاء مؤهلين جاهزين للمبيعات.</p>
            </div>
            <div className="space-y-16">
              {steps.map((step) => (
                <StepCard key={step.step} {...step} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-4 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-bold tracking-tight text-3xl md:text-4xl mb-6">جاهز تبدأ تأهيل العملاء؟</h2>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              ابدأ في تحويل قائمة العملاء المحتملين لعملاء مؤهلين النهارده.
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
