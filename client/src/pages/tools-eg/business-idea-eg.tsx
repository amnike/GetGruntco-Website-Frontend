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

export default function BusinessIdeaGeneratorEg() {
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
    const { skills, interests, budget, timeCommitment, preferredModel, location } = formData;
    
    const budgetDescriptions: Record<string, string> = {
      "low": "أقل من 5,000 جنيه",
      "medium": "5,000 - 50,000 جنيه",
      "high": "50,000 - 200,000 جنيه",
      "investment": "أكتر من 200,000 جنيه",
    };

    const timeLabels: Record<string, string> = {
      "side-hustle": "مشروع جانبي (5-10 ساعات/أسبوع)",
      "part-time": "بارت تايم (15-25 ساعة/أسبوع)",
      "full-time": "فول تايم (40+ ساعة/أسبوع)",
    };

    const prompt = `Generate 5 unique and viable business ideas in Egyptian Arabic (Masri dialect) based on this person's profile:

Skills & Experience: ${skills || "مهارات بيزنس عامة"}
Interests & Passions: ${interests || "اهتمامات متنوعة"}
Available Budget: ${budgetDescriptions[budget]}
Time Commitment: ${timeLabels[timeCommitment] || timeCommitment}
Preferred Business Model: ${preferredModel || "مفتوح للاقتراحات"}
Location/Market: ${location || "أي مكان"}

For each business idea, provide (write everything in Egyptian Arabic):

## [اسم فكرة المشروع]

**الفكرة:**
وصف واضح من 2-3 جمل للمشروع.

**ليه مناسب ليك:**
إزاي الفكرة دي بتتناسب مع مهاراتك واهتماماتك.

**متطلبات البداية:**
- تقدير الاستثمار المبدئي
- الموارد الأساسية المطلوبة
- الوقت المتوقع للإطلاق

**إمكانية الإيرادات:**
- نطاق الإيرادات الشهرية المتوقع (واقعي)
- نظرة على قابلية التوسع

**أول 3 خطوات للبداية:**
1. [خطوة عملية]
2. [خطوة عملية]
3. [خطوة عملية]

**تحديات لازم تفكر فيها:**
العقبات الرئيسية وإزاي تتغلب عليها.

---

ولّد أفكار متنوعة من الآمنة/المثبتة للمبتكرة/الفريدة. تأكد إن كل فكرة واقعية وقابلة للتنفيذ.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "business-idea",
        locale: "eg",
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

**الفكرة:**
استخدم خبرتك في ${skills || "المجال بتاعك"} عشان تقدم خدمات استشارية للشركات والأفراد أونلاين. ابدأ بجلسات فردية وكبّر لبرامج جماعية.

**ليه مناسب ليك:**
بتستخدم معرفتك الحالية و${interests || "شغفك"} عشان تساعد الناس وفي نفس الوقت تبني بيزنس مرن.

**متطلبات البداية:**
- الاستثمار المبدئي: 500-2,000 جنيه (موقع، أدوات)
- الموارد الأساسية: حساب Zoom، برنامج حجز، موقع بسيط
- الوقت للإطلاق: 1-2 أسبوع

**إمكانية الإيرادات:**
- الإيرادات الشهرية: 10,000-50,000+ جنيه
- قابل للتوسع مع برامج جماعية وكورسات

**أول 3 خطوات:**
1. حدد النيش بتاعك والعميل المثالي
2. اعمل موقع حجز بسيط
3. تواصل مع شبكتك عشان تجيب أول عملاء

---

## 2. وكالة إنشاء محتوى

**الفكرة:**
ساعد الشركات تعمل محتوى للسوشيال ميديا والمدونات والتسويق. ابدأ لوحدك وكبّر لوكالة.

**ليه مناسب ليك:**
بتجمع بين الإبداع ومهارات البيزنس، جدول مرن.

**متطلبات البداية:**
- الاستثمار المبدئي: 1,000-5,000 جنيه
- الموارد الأساسية: كمبيوتر، أدوات تصميم، بورتفوليو
- الوقت للإطلاق: 2-4 أسابيع

**إمكانية الإيرادات:**
- الإيرادات الشهرية: 15,000-75,000+ جنيه
- ممكن تكبّر بتوظيف فريلانسرز

**أول 3 خطوات:**
1. ابني بورتفوليو بأعمال نموذجية
2. اختار تخصصك (فيديو، كتابة، جرافيك)
3. لاقي أول عملاء على منصات الفريلانس

---

## 3. متجر إلكتروني في نيش محدد

**الفكرة:**
بيع منتجات منتقاة في نيش محدد من خلال متجر أونلاين. استخدم الدروبشيبينج أو المخزون.

**ليه مناسب ليك:**
ابني بيزنس حول ${interests || "المنتجات اللي بتحبها"}.

**متطلبات البداية:**
- الاستثمار المبدئي: 2,500-10,000 جنيه
- الموارد الأساسية: متجر شوبيفاي، علاقات مع موردين
- الوقت للإطلاق: 2-3 أسابيع

**إمكانية الإيرادات:**
- الإيرادات الشهرية: 5,000-100,000+ جنيه
- قابل للتوسع مع الإعلانات وتوسيع المنتجات

**أول 3 خطوات:**
1. ابحث وتحقق من النيش بتاعك
2. لاقي موردين موثوقين
3. ابني متجرك وأطلق بـ 10-20 منتج

---

## 4. بيزنس منتجات رقمية

**الفكرة:**
اعمل وبيع منتجات رقمية زي القوالب والكورسات والأدوات. دخل سلبي محتمل.

**ليه مناسب ليك:**
اعملها مرة واحدة، بيعها مرات كتير. بتستخدم خبرتك.

**متطلبات البداية:**
- الاستثمار المبدئي: 500-2,500 جنيه
- الموارد الأساسية: أدوات إنشاء محتوى، منصة دفع
- الوقت للإطلاق: 2-4 أسابيع

**إمكانية الإيرادات:**
- الإيرادات الشهرية: 2,500-50,000+ جنيه
- قابل للتوسع جداً، سلبي في الغالب

**أول 3 خطوات:**
1. حدد مشكلة تقدر تحلها بمنتج رقمي
2. اعمل منتج بسيط قابل للتطبيق
3. أطلق على منصات زي Gumroad أو موقعك

---

## 5. بيزنس خدمات محلية

**الفكرة:**
قدم خدمة محلية (تنظيف، صيانة، تنظيم، رعاية حيوانات) في منطقتك. ابدأ صغير، وظف وانت بتكبر.

**ليه مناسب ليك:**
تكاليف بداية قليلة، إيرادات فورية، تركيز على المجتمع.

**متطلبات البداية:**
- الاستثمار المبدئي: 1,000-5,000 جنيه
- الموارد الأساسية: مستلزمات أساسية، مواصلات، موبايل
- الوقت للإطلاق: أسبوع

**إمكانية الإيرادات:**
- الإيرادات الشهرية: 10,000-40,000+ جنيه
- قابل للتوسع بتوظيف ناس

**أول 3 خطوات:**
1. اختار خدمتك وحدد الأسعار
2. اعمل مواد تسويقية بسيطة
3. جيب أول عملاء من خلال الإعلان المحلي`;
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
      <NavbarAr region="eg" />
      
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-5xl mx-auto">
          <Link href="/eg/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowRight className="w-4 h-4" />
            رجوع للأدوات المجانية
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#95c11f" }}>
              <Lightbulb className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">مولّد أفكار المشاريع</h1>
              <p className="text-gray-600 mt-1">احصل على أفكار مشاريع مخصصة بناءً على مهاراتك واهتماماتك</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-fit">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">قولنا عن نفسك</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="skills" className="text-sm font-medium text-gray-700">مهاراتك وخبرتك</Label>
                  <Textarea
                    id="skills"
                    placeholder="مثلاً: تسويق، برمجة، تدريس، مبيعات..."
                    value={formData.skills}
                    onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div>
                  <Label htmlFor="interests" className="text-sm font-medium text-gray-700">اهتماماتك وشغفك</Label>
                  <Textarea
                    id="interests"
                    placeholder="مثلاً: فيتنس، تكنولوجيا، طبخ، حيوانات..."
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
                      <SelectItem value="low">أقل من 5,000 جنيه</SelectItem>
                      <SelectItem value="medium">5,000 - 50,000 جنيه</SelectItem>
                      <SelectItem value="high">50,000 - 200,000 جنيه</SelectItem>
                      <SelectItem value="investment">أكتر من 200,000 جنيه</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700">التزام الوقت</Label>
                  <Select value={formData.timeCommitment} onValueChange={(value) => setFormData({ ...formData, timeCommitment: value })}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="side-hustle">مشروع جانبي (5-10 ساعات/أسبوع)</SelectItem>
                      <SelectItem value="part-time">بارت تايم (15-25 ساعة/أسبوع)</SelectItem>
                      <SelectItem value="full-time">فول تايم (40+ ساعة/أسبوع)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="preferredModel" className="text-sm font-medium text-gray-700">نموذج العمل المفضل</Label>
                  <Input
                    id="preferredModel"
                    placeholder="مثلاً: أونلاين، محلي، خدمات، منتجات"
                    value={formData.preferredModel}
                    onChange={(e) => setFormData({ ...formData, preferredModel: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="location" className="text-sm font-medium text-gray-700">الموقع/السوق</Label>
                  <Input
                    id="location"
                    placeholder="مثلاً: القاهرة، أونلاين/عالمي"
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
                      جاري توليد الأفكار...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 ml-2" />
                      ولّد أفكار مشاريع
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
                    ولّد أفكار أكتر
                  </Button>
                )}
              </div>
            </div>

            <div className="md:col-span-3 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-gray-900">أفكار المشاريع بتاعتك</h2>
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
                  <p className="text-center text-lg">قولنا عن مهاراتك واهتماماتك<br />عشان تاخد أفكار مشاريع مخصصة</p>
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
        toolName="مولّد أفكار المشاريع"
        isLoading={isGenerating}
        locale="eg"
      />

      <FooterAr region="eg" />
    </div>
  );
}
