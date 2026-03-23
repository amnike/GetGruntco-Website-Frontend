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

export default function ShopifyFixToolSA() {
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
    const { storeUrl, storeNiche, mainProducts, currentIssues, targetAudience } = formData;
    
    const prompt = `أنت خبير في التجارة الإلكترونية وشوبيفاي. حلل هالمتجر وقدم توصيات تفصيلية للتحسين باللهجة السعودية:

رابط المتجر: ${storeUrl || "ما تم تحديده"}
مجال المتجر: ${storeNiche || "تجارة إلكترونية عامة"}
المنتجات الرئيسية: ${mainProducts || "منتجات متنوعة"}
المشاكل/المخاوف الحالية: ${currentIssues || "أبي تحسينات عامة"}
الجمهور المستهدف: ${targetAudience || "عملاء عموميين"}

قدم تدقيق شامل للمتجر مع توصيات قابلة للتنفيذ في هالفئات:

1. **الصفحة الرئيسية والانطباع الأول**
   - فعالية قسم الهيرو
   - عناصر الثقة والإثبات الاجتماعي
   - وضوح التصفح

2. **صفحات المنتجات**
   - وصف المنتجات
   - الصور والوسائط
   - عرض الأسعار
   - تحسين زر الإضافة للسلة

3. **تحسين التحويل**
   - نقاط الاحتكاك في الدفع
   - استراتيجيات استرجاع السلة المتروكة
   - فرص البيع الإضافي

4. **تحسين محركات البحث والتسويق**
   - أوصاف الميتا
   - تحسين SEO للمنتجات
   - أفكار تسويق المحتوى

5. **تجربة الجوال**
   - توصيات الأولوية للجوال
   - تحسين السرعة

6. **مكاسب سريعة**
   - 5 إجراءات فورية يقدر يسويها اليوم

نسق مع عناوين واضحة ونقاط. كن محدد وقابل للتنفيذ.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "shopify-fix",
        locale: "sa",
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
    return `# تقرير تدقيق متجر شوبيفاي

## 1. الصفحة الرئيسية والانطباع الأول
- **قسم الهيرو**: تأكد إن صورة الهيرو حقتك تعرض أفضل ${mainProducts || "منتجاتك"} مع عرض قيمة واضح
- **عناصر الثقة**: أضف تقييمات العملاء، شارات الأمان، وشارات ضمان استرجاع الفلوس فوق الطي
- **التصفح**: خل عناصر القائمة 5-7 كحد أقصى، استخدم فئات واضحة لـ${storeNiche || "مجالك"}

## 2. صفحات المنتجات
- **الأوصاف**: اكتب نص يركز على الفوائد، مو بس المواصفات. جاوب "ليش لازم أشتري هذا؟"
- **الصور**: استخدم على الأقل 5-6 صور عالية الجودة لكل منتج، بما فيها صور نمط الحياة
- **التسعير**: اعرض الأسعار الأصلية مشطوبة عشان تبرز الخصومات

## 3. تحسين التحويل
- **الدفع**: فعّل الدفع كزائر، قلل حقول النموذج للأساسيات بس
- **استرجاع السلة**: اسوي رسائل إيميل تلقائية للسلات المتروكة (عادة سلسلة 3 رسائل)
- **البيع الإضافي**: أضف أقسام "يُشترى معاً عادة"

## 4. تحسين SEO والتسويق
- **أوصاف الميتا**: اكتب أوصاف ميتا فريدة ومقنعة لكل منتج
- **محتوى المدونة**: اسوي أدلة شراء ومحتوى تعليمي لـ${storeNiche || "منتجاتك"}

## 5. مكاسب سريعة (اسويها اليوم!)
1. أضف زر "أضف للسلة" ثابت على الجوال
2. فعّل تقييمات العملاء على كل المنتجات
3. أضف عناصر استعجال مثل "باقي X بس في المخزون"
4. اسوي بوب أب يقدم 10% خصم لأول شراء
5. أضف قسم أسئلة شائعة عشان تقلل تردد الشراء`;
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
      <NavbarAr region="sa" />
      
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/sa/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowRight className="w-4 h-4" />
            رجوع للأدوات المجانية
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#95c11f" }}>
              <Store className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">أصلح متجر شوبيفاي حقك</h1>
              <p className="text-gray-600 mt-1">احصل على توصيات ذكية عشان تحسن معدلات التحويل في متجرك</p>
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
                  <Label htmlFor="storeNiche" className="text-sm font-medium text-gray-700">مجال المتجر/الصناعة</Label>
                  <Input
                    id="storeNiche"
                    placeholder="مثال: أزياء، إلكترونيات، تجميل"
                    value={formData.storeNiche}
                    onChange={(e) => setFormData({ ...formData, storeNiche: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="mainProducts" className="text-sm font-medium text-gray-700">المنتجات الرئيسية</Label>
                  <Input
                    id="mainProducts"
                    placeholder="مثال: ملابس نسائية، اكسسوارات جوال"
                    value={formData.mainProducts}
                    onChange={(e) => setFormData({ ...formData, mainProducts: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="targetAudience" className="text-sm font-medium text-gray-700">الجمهور المستهدف</Label>
                  <Input
                    id="targetAudience"
                    placeholder="مثال: نساء 25-40، هواة التقنية"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="currentIssues" className="text-sm font-medium text-gray-700">المشاكل/المخاوف الحالية</Label>
                  <Textarea
                    id="currentIssues"
                    placeholder="مثال: معدل تحويل ضعيف، معدل ارتداد عالي، مبيعات قليلة..."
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
                      احصل على تدقيق المتجر
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-gray-900">تقرير تدقيق المتجر</h2>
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
                  <p className="text-center">عبّي تفاصيل متجرك واضغط<br />"احصل على تدقيق المتجر" عشان تحصل على التوصيات</p>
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
        toolName="تدقيق متجر شوبيفاي"
        isLoading={isGenerating}
        locale="sa"
      />

      <FooterAr region="sa" />
    </div>
  );
}
