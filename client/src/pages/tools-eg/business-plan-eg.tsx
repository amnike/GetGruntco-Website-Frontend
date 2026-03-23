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

export default function BusinessPlanGeneratorEg() {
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
        locale: "eg",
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
    
    const timelineLabels: Record<string, string> = {
      "6-months": "6 شهور",
      "1-year": "سنة",
      "3-years": "3 سنين",
      "5-years": "5 سنين",
    };

    const prompt = `Create a comprehensive business plan outline in Egyptian Arabic (Masri dialect) for:

Business Name: ${businessName || "مشروع جديد"}
Industry: ${industry || "عام"}
Business Model: ${businessModel || "B2C"}
Target Market: ${targetMarket || "مستهلكين عموم"}
Unique Value Proposition: ${uniqueValue || "منتجات/خدمات عالية الجودة"}
Initial Investment Budget: ${initialInvestment || "مش محدد"}
Planning Timeline: ${timelineLabels[timeline] || timeline}

Generate a detailed business plan with these sections (write everything in Egyptian Arabic):

# الملخص التنفيذي
- نظرة عامة على فكرة المشروع
- بيان الرسالة
- بيان الرؤية
- الأهداف الرئيسية

# وصف الشركة
- هيكل العمل
- استراتيجية الموقع
- خلفية الشركة

# تحليل السوق
- نظرة عامة على المجال
- ديموغرافية السوق المستهدف
- حجم السوق والاتجاهات
- تحليل المنافسين

# المنتجات/الخدمات
- وصف تفصيلي للعرض
- نقاط البيع الفريدة
- استراتيجية التسعير

# استراتيجية التسويق
- وضع البراند
- قنوات التسويق
- خطة اكتساب العملاء
- استراتيجية المبيعات

# خطة العمليات
- العمليات اليومية
- الاحتياجات التقنية
- الموردين/الشركاء
- المعالم الرئيسية

# التوقعات المالية
- تفصيل تكاليف البداية
- توقعات الإيرادات
- تحليل نقطة التعادل
- متطلبات التمويل

# تحليل المخاطر
- التحديات المحتملة
- استراتيجيات التخفيف

اعمله عملي مع توصيات محددة.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "business-plan",
        locale: "eg",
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
    return `# خطة العمل: ${businessName || "شركتك"}

## الملخص التنفيذي

**فكرة المشروع:** ${businessName || "شركتنا"} هتشتغل في مجال ${industry || "المختار"}، وهتقدم قيمة استثنائية لـ ${targetMarket || "عملائنا المستهدفين"}.

**الرسالة:** تقديم منتجات/خدمات متميزة بتحل مشاكل حقيقية لعملائنا.

**الرؤية:** نبقى رائدين في السوق ومعروفين بالجودة والابتكار ورضا العملاء.

**الأهداف الرئيسية:**
- إطلاق العمليات خلال 90 يوم
- تحقيق الربحية خلال 12 شهر
- بناء قاعدة عملاء مخلصين من 1000+ عميل في السنة الأولى

## تحليل السوق

**نظرة عامة على المجال:**
مجال ${industry || "المستهدف"} بيظهر إمكانية نمو قوية مع طلب متزايد على حلول عالية الجودة.

**السوق المستهدف:**
- الأساسي: ${targetMarket || "مستهلكين بيدوروا على حلول عالية الجودة"}
- الديموغرافيا: متنوعة بناءً على العرض
- سلوك الشراء: واعين بالقيمة لكن مستعدين يدفعوا للجودة

**الميزة التنافسية:**
- خدمة عملاء متفوقة
- نهج ابتكاري
- عرض قيمة قوي

## استراتيجية التسويق

**وضع البراند:** جودة عالية بأسعار تنافسية

**قنوات التسويق:**
1. التسويق الرقمي (سوشيال ميديا، SEO، محتوى)
2. حملات إيميل ماركتنج
3. برنامج إحالة
4. شراكات استراتيجية

## التوقعات المالية

**تكاليف البداية:**
- المخزون/المعدات الأولية: متغير
- ميزانية التسويق: 15-20% من الإيرادات
- العمليات: 30-40% من الإيرادات
- صندوق الاحتياطي: 3-6 شهور مصاريف

**أهداف الإيرادات:**
- الشهر 1-3: التركيز على اكتساب العملاء
- الشهر 4-6: تحقيق نمو إيرادات مستمر
- الشهر 7-12: توسيع العمليات والتحسين

## الخطوات الجاية

1. إنهاء تسجيل العمل
2. إعداد البنية التحتية للعمليات
3. إطلاق حملات التسويق
4. البدء في اكتساب العملاء
5. المتابعة والتحسين

---
*ده قالب بداية. خصص كل قسم بتفاصيل محددة عن شركتك.*`;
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
      <NavbarAr region="eg" />
      
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-5xl mx-auto">
          <Link href="/eg/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowRight className="w-4 h-4" />
            رجوع للأدوات المجانية
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#95c11f" }}>
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">مولّد خطة العمل</h1>
              <p className="text-gray-600 mt-1">اعمل خطة عمل شاملة في دقايق</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-fit">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">تفاصيل البيزنس</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="businessName" className="text-sm font-medium text-gray-700">اسم البيزنس</Label>
                  <Input
                    id="businessName"
                    placeholder="اسم شركتك"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="industry" className="text-sm font-medium text-gray-700">المجال</Label>
                  <Input
                    id="industry"
                    placeholder="مثلاً: تجارة إلكترونية، SaaS، مطعم"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="businessModel" className="text-sm font-medium text-gray-700">نموذج العمل</Label>
                  <Input
                    id="businessModel"
                    placeholder="مثلاً: B2B، B2C، اشتراك"
                    value={formData.businessModel}
                    onChange={(e) => setFormData({ ...formData, businessModel: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="targetMarket" className="text-sm font-medium text-gray-700">السوق المستهدف</Label>
                  <Input
                    id="targetMarket"
                    placeholder="مثلاً: شركات صغيرة، شباب محترفين"
                    value={formData.targetMarket}
                    onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="uniqueValue" className="text-sm font-medium text-gray-700">عرض القيمة الفريد</Label>
                  <Textarea
                    id="uniqueValue"
                    placeholder="إيه اللي بيميز شركتك؟"
                    value={formData.uniqueValue}
                    onChange={(e) => setFormData({ ...formData, uniqueValue: e.target.value })}
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div>
                  <Label htmlFor="initialInvestment" className="text-sm font-medium text-gray-700">الاستثمار المبدئي</Label>
                  <Input
                    id="initialInvestment"
                    placeholder="مثلاً: 50,000 - 200,000 جنيه"
                    value={formData.initialInvestment}
                    onChange={(e) => setFormData({ ...formData, initialInvestment: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700">الجدول الزمني</Label>
                  <Select value={formData.timeline} onValueChange={(value) => setFormData({ ...formData, timeline: value })}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6-months">6 شهور</SelectItem>
                      <SelectItem value="1-year">سنة</SelectItem>
                      <SelectItem value="3-years">3 سنين</SelectItem>
                      <SelectItem value="5-years">5 سنين</SelectItem>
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
                      جاري توليد الخطة...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 ml-2" />
                      ولّد خطة العمل
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="md:col-span-3 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-gray-900">خطة العمل بتاعتك</h2>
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
                  <p className="text-center text-lg">املأ تفاصيل البيزنس واضغط<br />"ولّد خطة العمل" عشان تبدأ</p>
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
        locale="eg"
      />

      <FooterAr region="eg" />
    </div>
  );
}
