import { useState } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowRight, Copy, CheckCircle2, Store, Sparkles, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function ShopifyFixToolEg() {
  const [formData, setFormData] = useState({
    storeUrl: "",
    storeNiche: "",
    mainProducts: "",
    currentIssues: "",
    targetAudience: "",
  });
  const [generatedAnalysis, setGeneratedAnalysis] = useState("");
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
        toolName: "shopify-fix",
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
    const { storeUrl, storeNiche, mainProducts, currentIssues, targetAudience } = formData;
    
    const prompt = `You are a Shopify e-commerce expert. Analyze this store and provide detailed improvement recommendations in Egyptian Arabic (Masri dialect):

Store URL: ${storeUrl || "Not provided"}
Store Niche: ${storeNiche || "General e-commerce"}
Main Products: ${mainProducts || "Various products"}
Current Issues/Concerns: ${currentIssues || "Looking for general improvements"}
Target Audience: ${targetAudience || "General consumers"}

Provide a comprehensive store audit with actionable recommendations in these categories (write in Egyptian Arabic):

1. **الصفحة الرئيسية والانطباع الأول**
   - فعالية قسم الهيرو
   - علامات الثقة والدليل الاجتماعي
   - وضوح التنقل

2. **صفحات المنتجات**
   - وصف المنتجات
   - الصور والميديا
   - عرض الأسعار
   - تحسين زرار الإضافة للسلة

3. **تحسين معدل التحويل**
   - نقاط الاحتكاك في الدفع
   - استراتيجيات السلات المتروكة
   - فرص البيع الإضافي

4. **SEO والتسويق**
   - وصف الميتا
   - SEO المنتجات
   - أفكار التسويق بالمحتوى

5. **تجربة الموبايل**
   - توصيات الموبايل أولاً
   - تحسين السرعة

6. **مكاسب سريعة**
   - 5 خطوات يقدر يعملها دلوقتي

Format with clear headings and bullet points. Be specific and actionable. Write everything in Egyptian Arabic dialect.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "shopify-fix",
        locale: "eg",
      });
      const data = await response.json();
      if (data.success && data.content) {
        setGeneratedAnalysis(data.content);
      } else {
        setGeneratedAnalysis(generateFallbackAnalysis());
      }
    } catch (error) {
      console.error("AI generation error:", error);
      setGeneratedAnalysis(generateFallbackAnalysis());
    } finally {
      setIsGenerating(false);
    }
  };

  const generateFallbackAnalysis = () => {
    const { storeNiche, mainProducts } = formData;
    return `# تقرير تحليل متجر Shopify

## 1. الصفحة الرئيسية والانطباع الأول
- **قسم الهيرو**: تأكد إن صورة الهيرو بتعرض أحسن ${mainProducts || "منتجاتك"} مع عرض قيمة واضح
- **علامات الثقة**: ضيف تقييمات العملاء وشارات الأمان وشارات ضمان استرداد الفلوس فوق الطية
- **التنقل**: خلي عناصر القايمة من 5-7 بالكتير، استخدم فئات واضحة لـ ${storeNiche || "مجالك"}

## 2. صفحات المنتجات
- **الأوصاف**: اكتب نسخ تركز على الفوايد مش بس المميزات. جاوب على "ليه لازم أشتري ده؟"
- **الصور**: استخدم على الأقل 5-6 صور عالية الجودة لكل منتج، بما فيها صور لايف ستايل
- **التسعير**: اعرض الأسعار الأصلية مشطوبة عشان تبين الخصومات

## 3. تحسين معدل التحويل
- **الدفع**: فعّل الدفع كضيف، قلل حقول النموذج للضروري بس
- **استرداد السلة**: اعمل إيميلات أوتوماتيك للسلات المتروكة (عادة سلسلة من 3 إيميلات)
- **البيع الإضافي**: ضيف أقسام "بيشتروا مع بعض"

## 4. SEO والتسويق
- **وصف الميتا**: اكتب وصف ميتا فريد ومقنع لكل منتج
- **محتوى المدونة**: اعمل أدلة شراء ومحتوى إزاي تستخدم لـ ${storeNiche || "منتجاتك"}

## 5. مكاسب سريعة (اعملها دلوقتي!)
1. ضيف زرار "إضافة للسلة" ثابت على الموبايل
2. فعّل تقييمات العملاء على كل المنتجات
3. ضيف عناصر الإلحاح زي "باقي X بس في المخزون"
4. اعمل بوب أب يقدم 10% خصم على أول طلب
5. ضيف قسم الأسئلة الشائعة عشان تقلل القلق من الشراء`;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedAnalysis);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      const textArea = document.createElement("textarea");
      textArea.value = generatedAnalysis;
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
        <div className="max-w-4xl mx-auto">
          <Link href="/eg/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowRight className="w-4 h-4" />
            رجوع للأدوات المجانية
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#95c11f" }}>
              <Store className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">إصلاح متجر Shopify بتاعك</h1>
              <p className="text-gray-600 mt-1">احصل على توصيات بالذكاء الاصطناعي لتحسين تحويلات متجرك</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">تفاصيل المتجر</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="storeUrl" className="text-sm font-medium text-gray-700">رابط المتجر</Label>
                  <Input
                    id="storeUrl"
                    placeholder="https://yourstore.myshopify.com"
                    value={formData.storeUrl}
                    onChange={(e) => setFormData({ ...formData, storeUrl: e.target.value })}
                    className="mt-1"
                    dir="ltr"
                  />
                </div>

                <div>
                  <Label htmlFor="storeNiche" className="text-sm font-medium text-gray-700">مجال المتجر</Label>
                  <Input
                    id="storeNiche"
                    placeholder="مثلاً: أزياء، إلكترونيات، تجميل"
                    value={formData.storeNiche}
                    onChange={(e) => setFormData({ ...formData, storeNiche: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="mainProducts" className="text-sm font-medium text-gray-700">المنتجات الرئيسية</Label>
                  <Input
                    id="mainProducts"
                    placeholder="مثلاً: ملابس حريمي، إكسسوارات موبايل"
                    value={formData.mainProducts}
                    onChange={(e) => setFormData({ ...formData, mainProducts: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="targetAudience" className="text-sm font-medium text-gray-700">الجمهور المستهدف</Label>
                  <Input
                    id="targetAudience"
                    placeholder="مثلاً: ستات 25-40، محبي التكنولوجيا"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="currentIssues" className="text-sm font-medium text-gray-700">المشاكل الحالية</Label>
                  <Textarea
                    id="currentIssues"
                    placeholder="مثلاً: معدل تحويل قليل، معدل ارتداد عالي، مبيعات قليلة..."
                    value={formData.currentIssues}
                    onChange={(e) => setFormData({ ...formData, currentIssues: e.target.value })}
                    className="mt-1 min-h-[100px]"
                  />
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
                      جاري تحليل المتجر...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 ml-2" />
                      احصل على تقرير التحليل
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-gray-900">تقرير تحليل المتجر</h2>
                {generatedAnalysis && (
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

              {generatedAnalysis ? (
                <div className="prose prose-sm max-w-none">
                  <div className="bg-gray-50 rounded-lg p-4 whitespace-pre-wrap text-sm text-gray-800 max-h-[500px] overflow-y-auto">
                    {generatedAnalysis}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                  <Store className="w-12 h-12 mb-4 opacity-50" />
                  <p className="text-center">املأ تفاصيل متجرك واضغط<br />"احصل على تقرير التحليل" لتلقي التوصيات</p>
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
        toolName="تحليل متجر Shopify"
        isLoading={isGenerating}
        locale="eg"
      />

      <FooterAr region="eg" />
    </div>
  );
}
