import { useState } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Copy, CheckCircle2, FileText, Sparkles, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function BusinessPlanGeneratorSA() {
  const [formData, setFormData] = useState({
    businessName: "",
    industry: "",
    businessModel: "",
    targetMarket: "",
    uniqueValue: "",
    initialInvestment: "",
    timeline: "1-year",
  });
  const [generatedPlan, setGeneratedPlan] = useState("");
  const [copied, setCopied] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);

  const handleGenerateClick = () => {
    if (!hasUnlocked) {
      setShowModal(true);
    } else {
      generateWithAI();
    }
  };

  const handleLeadSubmit = async (name: string, email: string) => {
    setIsGenerating(true);
    try {
      await apiRequest("POST", "/api/tools/capture-lead", {
        name,
        email,
        toolName: "business-plan",
        locale: "sa",
      });
      setHasUnlocked(true);
      setShowModal(false);
      await generateWithAI();
    } catch (error) {
      console.error("Lead capture error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateWithAI = async () => {
    setIsGenerating(true);
    const { businessName, industry, businessModel, targetMarket, uniqueValue, initialInvestment, timeline } = formData;
    
    const prompt = `اسوي مخطط خطة عمل شامل باللهجة السعودية لـ:

اسم العمل: ${businessName || "مشروع جديد"}
المجال: ${industry || "عام"}
نموذج العمل: ${businessModel || "B2C"}
السوق المستهدف: ${targetMarket || "عملاء عموميين"}
عرض القيمة الفريد: ${uniqueValue || "منتجات/خدمات ممتازة"}
ميزانية الاستثمار الأولي: ${initialInvestment || "ما تم تحديدها"}
مدة التخطيط: ${timeline}

اسوي خطة عمل مفصلة بهالأقسام:

# الملخص التنفيذي
- نظرة عامة على مفهوم العمل
- بيان الرسالة
- بيان الرؤية
- الأهداف الرئيسية

# وصف الشركة
- هيكل العمل
- استراتيجية الموقع
- تاريخ/خلفية الشركة

# تحليل السوق
- نظرة عامة على المجال
- ديموغرافيات السوق المستهدف
- حجم السوق والاتجاهات
- تحليل المنافسين

# المنتجات/الخدمات
- وصف تفصيلي للعروض
- نقاط البيع الفريدة
- استراتيجية التسعير

# استراتيجية التسويق
- تموضع العلامة التجارية
- قنوات التسويق
- خطة اكتساب العملاء
- استراتيجية المبيعات

# خطة العمليات
- العمليات اليومية
- الاحتياجات التقنية
- الموردين/الشركاء
- المعالم الرئيسية

# التوقعات المالية
- تفصيل تكاليف البدء
- توقعات الإيرادات (${timeline})
- تحليل نقطة التعادل
- متطلبات التمويل

# تحليل المخاطر
- التحديات المحتملة
- استراتيجيات التخفيف

اجعلها قابلة للتنفيذ مع توصيات محددة.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "business-plan",
        locale: "sa",
      });
      const data = await response.json();
      if (data.success && data.content) {
        setGeneratedPlan(data.content);
      } else {
        setGeneratedPlan(generateFallbackPlan());
      }
    } catch (error) {
      console.error("AI generation error:", error);
      setGeneratedPlan(generateFallbackPlan());
    } finally {
      setIsGenerating(false);
    }
  };

  const generateFallbackPlan = () => {
    const { businessName, industry, targetMarket } = formData;
    return `# خطة العمل: ${businessName || "عملك"}

## الملخص التنفيذي

**مفهوم العمل:** ${businessName || "شركتنا"} بتشتغل في مجال ${industry || "المختار"}، وتقدم قيمة استثنائية لـ${targetMarket || "عملائنا المستهدفين"}.

**الرسالة:** تقديم منتجات/خدمات متميزة تحل مشاكل حقيقية لعملائنا.

**الرؤية:** نصير رواد السوق المعروفين بالجودة والابتكار ورضا العملاء.

**الأهداف الرئيسية:**
- إطلاق العمليات خلال 90 يوم
- تحقيق الربحية خلال 12 شهر
- بناء قاعدة عملاء وفية تتجاوز 1,000+ عميل في السنة الأولى

## تحليل السوق

**نظرة عامة على المجال:**
مجال ${industry || "المستهدف"} يستمر في إظهار إمكانات نمو قوية مع زيادة الطلب على الحلول الممتازة.

**السوق المستهدف:**
- الأساسي: ${targetMarket || "عملاء يبحثون عن حلول ممتازة"}
- الديموغرافيات: متنوعة بناءً على العروض
- سلوك الشراء: واعين بالقيمة لكن مستعدين للدفع مقابل الجودة

**الميزة التنافسية:**
- خدمة عملاء ممتازة
- نهج مبتكر
- عرض قيمة قوي

## استراتيجية التسويق

**تموضع العلامة التجارية:** جودة عالية بأسعار تنافسية

**قنوات التسويق:**
1. التسويق الرقمي (سوشيال ميديا، SEO، محتوى)
2. حملات التسويق بالإيميل
3. برنامج الإحالات
4. الشراكات الاستراتيجية

## التوقعات المالية

**تكاليف البدء:**
- المخزون/المعدات الأولية: متغير
- ميزانية التسويق: 15-20% من الإيرادات
- العمليات: 30-40% من الإيرادات
- صندوق احتياطي: 3-6 أشهر نفقات

**أهداف الإيرادات:**
- الشهر 1-3: التركيز على اكتساب العملاء
- الشهر 4-6: تحقيق نمو إيرادات مستمر
- الشهر 7-12: توسيع العمليات والتحسين

## الخطوات التالية

1. إنهاء تسجيل العمل
2. تجهيز البنية التحتية للعمليات
3. إطلاق الحملات التسويقية
4. بدء اكتساب العملاء
5. المراقبة والتحسين

---
*هذا نموذج أولي. خصص كل قسم بتفاصيل محددة عن عملك.*`;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPlan);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      const textArea = document.createElement("textarea");
      textArea.value = generatedPlan;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (e) {
        console.error("Copy failed:", e);
      }
      document.body.removeChild(textArea);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }} dir="rtl">
      <NavbarAr region="sa" />
      
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-5xl mx-auto">
          <Link href="/sa/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowRight className="w-4 h-4" />
            رجوع للأدوات المجانية
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#95c11f" }}>
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">مولّد خطة العمل</h1>
              <p className="text-gray-600 mt-1">اسوي مخطط خطة عمل شامل في دقايق</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-fit">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">تفاصيل العمل</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="businessName" className="text-sm font-medium text-gray-700">اسم العمل</Label>
                  <Input
                    id="businessName"
                    placeholder="اسم عملك"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="industry" className="text-sm font-medium text-gray-700">المجال</Label>
                  <Input
                    id="industry"
                    placeholder="مثال: تجارة إلكترونية، SaaS، مطعم"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="businessModel" className="text-sm font-medium text-gray-700">نموذج العمل</Label>
                  <Input
                    id="businessModel"
                    placeholder="مثال: B2B, B2C, اشتراكات"
                    value={formData.businessModel}
                    onChange={(e) => setFormData({ ...formData, businessModel: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="targetMarket" className="text-sm font-medium text-gray-700">السوق المستهدف</Label>
                  <Input
                    id="targetMarket"
                    placeholder="مثال: شركات صغيرة، محترفين شباب"
                    value={formData.targetMarket}
                    onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="uniqueValue" className="text-sm font-medium text-gray-700">عرض القيمة الفريد</Label>
                  <Textarea
                    id="uniqueValue"
                    placeholder="ايش اللي يخلي عملك مختلف؟"
                    value={formData.uniqueValue}
                    onChange={(e) => setFormData({ ...formData, uniqueValue: e.target.value })}
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div>
                  <Label htmlFor="initialInvestment" className="text-sm font-medium text-gray-700">الاستثمار الأولي</Label>
                  <Input
                    id="initialInvestment"
                    placeholder="مثال: 50,000 - 200,000 ريال"
                    value={formData.initialInvestment}
                    onChange={(e) => setFormData({ ...formData, initialInvestment: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700">مدة التخطيط</Label>
                  <Select value={formData.timeline} onValueChange={(value) => setFormData({ ...formData, timeline: value })}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6-months">6 أشهر</SelectItem>
                      <SelectItem value="1-year">سنة</SelectItem>
                      <SelectItem value="3-years">3 سنوات</SelectItem>
                      <SelectItem value="5-years">5 سنوات</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={handleGenerateClick}
                  disabled={isGenerating}
                  className="w-full text-white font-medium py-6"
                  style={{ backgroundColor: "#95c11f" }}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                      جاري إنشاء الخطة...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 ml-2" />
                      اسوي خطة العمل
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="md:col-span-3 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-gray-900">خطة عملك</h2>
                {generatedPlan && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    className="flex items-center gap-2"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    {copied ? "تم النسخ!" : "نسخ"}
                  </Button>
                )}
              </div>

              {generatedPlan ? (
                <div className="prose prose-sm max-w-none">
                  <div className="bg-gray-50 rounded-lg p-6 whitespace-pre-wrap text-sm text-gray-800 max-h-[600px] overflow-y-auto">
                    {generatedPlan}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                  <FileText className="w-16 h-16 mb-4 opacity-50" />
                  <p className="text-center text-lg">عبّي تفاصيل عملك واضغط<br />"اسوي خطة العمل" عشان تبدأ</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <LeadCaptureModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleLeadSubmit}
        toolName="مولّد خطة العمل"
        isLoading={isGenerating}
        locale="sa"
      />

      <FooterAr region="sa" />
    </div>
  );
}
