import { useState } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Copy, CheckCircle2, Lightbulb, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function BusinessIdeaGeneratorSA() {
  const [formData, setFormData] = useState({
    skills: "",
    interests: "",
    budget: "low",
    timeCommitment: "part-time",
    preferredModel: "",
    location: "",
  });
  const [generatedIdeas, setGeneratedIdeas] = useState("");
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
        toolName: "business-idea",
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
    const { skills, interests, budget, timeCommitment, preferredModel, location } = formData;
    
    const budgetDescriptions: Record<string, string> = {
      "low": "أقل من 5,000 ريال",
      "medium": "5,000 - 50,000 ريال",
      "high": "50,000 - 200,000 ريال",
      "investment": "أكثر من 200,000 ريال",
    };

    const prompt = `اسوي 5 أفكار تجارية فريدة وقابلة للتنفيذ باللهجة السعودية بناءً على ملف هالشخص:

المهارات والخبرة: ${skills || "مهارات تجارية عامة"}
الاهتمامات والشغف: ${interests || "اهتمامات متنوعة"}
الميزانية المتاحة: ${budgetDescriptions[budget]}
الالتزام بالوقت: ${timeCommitment}
نموذج العمل المفضل: ${preferredModel || "مفتوح للاقتراحات"}
الموقع/السوق: ${location || "أي موقع"}

لكل فكرة تجارية، قدم:

## [اسم فكرة العمل]

**المفهوم:**
وصف واضح من 2-3 جمل للعمل.

**ليش تناسبك:**
كيف تتوافق مع مهاراتك واهتماماتك.

**متطلبات البدء:**
- تقدير الاستثمار الأولي
- الموارد الرئيسية المطلوبة
- تقدير الوقت للإطلاق

**إمكانية الإيرادات:**
- نطاق الإيرادات الشهرية المتوقعة (واقعي)
- نظرة مستقبلية للتوسع

**أول 3 خطوات للبدء:**
1. [خطوة قابلة للتنفيذ]
2. [خطوة قابلة للتنفيذ]
3. [خطوة قابلة للتنفيذ]

**تحديات يجب مراعاتها:**
العقبات الرئيسية وكيف تتغلب عليها.

---

اسوي أفكار متنوعة من الآمنة/المثبتة للمبتكرة/الفريدة. تأكد إن كل فكرة واقعية وقابلة للتنفيذ.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "business-idea",
        locale: "sa",
      });
      const data = await response.json();
      if (data.success && data.content) {
        setGeneratedIdeas(data.content);
      } else {
        setGeneratedIdeas(generateFallbackIdeas());
      }
    } catch (error) {
      console.error("AI generation error:", error);
      setGeneratedIdeas(generateFallbackIdeas());
    } finally {
      setIsGenerating(false);
    }
  };

  const generateFallbackIdeas = () => {
    const { skills, interests } = formData;
    return `## 1. خدمة استشارات أونلاين

**المفهوم:**
استغل خبرتك ${skills || "المهنية"} عشان تقدم خدمات استشارية للشركات والأفراد أونلاين. ابدأ بجلسات فردية ووسّع لتدريب جماعي.

**ليش تناسبك:**
تستخدم معرفتك الحالية و${interests || "شغفك"} عشان تساعد غيرك وتبني عمل مرن.

**متطلبات البدء:**
- الاستثمار الأولي: 500-2,000 ريال (موقع، أدوات)
- الموارد الرئيسية: حساب Zoom، برنامج حجز، موقع بسيط
- الوقت للإطلاق: 1-2 أسبوع

**إمكانية الإيرادات:**
- الإيرادات الشهرية: 8,000-40,000+ ريال
- قابل للتوسع بشكل كبير مع البرامج الجماعية والدورات

**أول 3 خطوات:**
1. حدد تخصصك وعميلك المثالي
2. اسوي موقع حجز بسيط
3. تواصل مع شبكتك للحصول على أول العملاء

---

## 2. وكالة صناعة المحتوى

**المفهوم:**
ساعد الشركات في إنشاء محتوى لسوشيال ميديا والمدونات والتسويق. ابدأ لوحدك ووسّع لوكالة.

**ليش تناسبك:**
تجمع الإبداع مع المهارات التجارية، جدول مرن.

**متطلبات البدء:**
- الاستثمار الأولي: 1,000-5,000 ريال
- الموارد الرئيسية: كمبيوتر، أدوات تصميم، بورتفوليو
- الوقت للإطلاق: 2-4 أسابيع

**إمكانية الإيرادات:**
- الإيرادات الشهرية: 12,000-60,000+ ريال
- قابل للتوسع بتوظيف مقاولين

**أول 3 خطوات:**
1. ابني بورتفوليو بأعمال نموذجية
2. اختر تخصصك (فيديو، كتابة، جرافيكس)
3. احصل على أول العملاء من منصات الفريلانس

---

## 3. متجر إلكتروني متخصص

**المفهوم:**
بيع منتجات مختارة في مجال محدد عبر متجر إلكتروني. استخدم الدروب شيبنج أو المخزون.

**ليش تناسبك:**
ابني عمل حول ${interests || "منتجات تحبها"}.

**متطلبات البدء:**
- الاستثمار الأولي: 2,000-10,000 ريال
- الموارد الرئيسية: متجر Shopify/Salla، علاقات موردين
- الوقت للإطلاق: 2-3 أسابيع

**إمكانية الإيرادات:**
- الإيرادات الشهرية: 5,000-80,000+ ريال
- قابل للتوسع مع الإعلانات وتوسيع المنتجات

**أول 3 خطوات:**
1. ابحث وتحقق من مجالك
2. ابحث عن موردين موثوقين
3. ابني متجرك وأطلق بـ10-20 منتج

---

## 4. منتجات رقمية

**المفهوم:**
اسوي وبيع منتجات رقمية مثل القوالب، الدورات، أو الأدوات. إمكانية دخل سلبي.

**ليش تناسبك:**
اسوي مرة وبيع بشكل متكرر. يستخدم خبرتك.

**متطلبات البدء:**
- الاستثمار الأولي: 500-2,000 ريال
- الموارد الرئيسية: أدوات إنشاء المحتوى، منصة دفع
- الوقت للإطلاق: 2-4 أسابيع

**إمكانية الإيرادات:**
- الإيرادات الشهرية: 2,000-40,000+ ريال
- قابل للتوسع بشكل كبير، معظمه سلبي

**أول 3 خطوات:**
1. حدد مشكلة تقدر تحلها بمنتج رقمي
2. اسوي منتج بسيط قابل للتطبيق
3. أطلق على منصات مثل Gumroad أو موقعك الخاص

---

## 5. خدمة محلية

**المفهوم:**
قدم خدمة محلية (تنظيف، صيانة، تنظيم، رعاية حيوانات) في منطقتك. ابدأ صغير ووظف مع النمو.

**ليش تناسبك:**
تكاليف بدء منخفضة، إيرادات فورية، تركيز مجتمعي.

**متطلبات البدء:**
- الاستثمار الأولي: 1,000-5,000 ريال
- الموارد الرئيسية: مستلزمات أساسية، مواصلات، جوال
- الوقت للإطلاق: أسبوع

**إمكانية الإيرادات:**
- الإيرادات الشهرية: 8,000-30,000+ ريال
- قابل للتوسع بتوظيف موظفين

**أول 3 خطوات:**
1. اختر خدمتك وحدد التسعير
2. اسوي مواد تسويقية بسيطة
3. احصل على أول العملاء من الإعلانات المحلية`;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedIdeas);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      const textArea = document.createElement("textarea");
      textArea.value = generatedIdeas;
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
              <Lightbulb className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">مولّد أفكار الأعمال</h1>
              <p className="text-gray-600 mt-1">احصل على أفكار تجارية مخصصة بناءً على مهاراتك واهتماماتك</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-fit">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">قولنا عنك</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="skills" className="text-sm font-medium text-gray-700">مهاراتك وخبرتك</Label>
                  <Textarea
                    id="skills"
                    placeholder="مثال: تسويق، برمجة، تدريس، مبيعات..."
                    value={formData.skills}
                    onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div>
                  <Label htmlFor="interests" className="text-sm font-medium text-gray-700">الاهتمامات والشغف</Label>
                  <Textarea
                    id="interests"
                    placeholder="مثال: لياقة، تقنية، طبخ، حيوانات..."
                    value={formData.interests}
                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700">الميزانية المتاحة</Label>
                  <Select value={formData.budget} onValueChange={(value) => setFormData({ ...formData, budget: value })}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">أقل من 5,000 ريال</SelectItem>
                      <SelectItem value="medium">5,000 - 50,000 ريال</SelectItem>
                      <SelectItem value="high">50,000 - 200,000 ريال</SelectItem>
                      <SelectItem value="investment">أكثر من 200,000 ريال</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700">الالتزام بالوقت</Label>
                  <Select value={formData.timeCommitment} onValueChange={(value) => setFormData({ ...formData, timeCommitment: value })}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="side-hustle">مشروع جانبي (5-10 ساعات/أسبوع)</SelectItem>
                      <SelectItem value="part-time">دوام جزئي (15-25 ساعة/أسبوع)</SelectItem>
                      <SelectItem value="full-time">دوام كامل (40+ ساعة/أسبوع)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="preferredModel" className="text-sm font-medium text-gray-700">نموذج العمل المفضل</Label>
                  <Input
                    id="preferredModel"
                    placeholder="مثال: أونلاين، محلي، خدمة، منتج"
                    value={formData.preferredModel}
                    onChange={(e) => setFormData({ ...formData, preferredModel: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="location" className="text-sm font-medium text-gray-700">الموقع/السوق</Label>
                  <Input
                    id="location"
                    placeholder="مثال: الرياض، أونلاين/عالمي"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="mt-1"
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
                      جاري إنشاء الأفكار...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 ml-2" />
                      اسوي أفكار تجارية
                    </>
                  )}
                </Button>

                {hasUnlocked && generatedIdeas && (
                  <Button
                    onClick={generateWithAI}
                    disabled={isGenerating}
                    variant="outline"
                    className="w-full font-medium py-6"
                  >
                    <RefreshCw className="w-5 h-5 ml-2" />
                    اسوي أفكار أكثر
                  </Button>
                )}
              </div>
            </div>

            <div className="md:col-span-3 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-gray-900">أفكارك التجارية</h2>
                {generatedIdeas && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    className="flex items-center gap-2"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    {copied ? "تم النسخ!" : "نسخ الكل"}
                  </Button>
                )}
              </div>

              {generatedIdeas ? (
                <div className="prose prose-sm max-w-none">
                  <div className="bg-gray-50 rounded-lg p-6 whitespace-pre-wrap text-sm text-gray-800 max-h-[600px] overflow-y-auto">
                    {generatedIdeas}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                  <Lightbulb className="w-16 h-16 mb-4 opacity-50" />
                  <p className="text-center text-lg">قولنا عن مهاراتك واهتماماتك<br />عشان تحصل على أفكار تجارية مخصصة</p>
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
        toolName="مولّد أفكار الأعمال"
        isLoading={isGenerating}
        locale="sa"
      />

      <FooterAr region="sa" />
    </div>
  );
}
