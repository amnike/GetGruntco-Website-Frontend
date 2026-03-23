import { useState } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowRight, Copy, CheckCircle2, Building2, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function BusinessNameGeneratorSA() {
  const [formData, setFormData] = useState({
    industry: "",
    keywords: "",
    style: "",
    targetAudience: "",
    avoidWords: "",
  });
  const [generatedNames, setGeneratedNames] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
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
        toolName: "business-name",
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
    const { industry, keywords, style, targetAudience, avoidWords } = formData;
    
    const prompt = `اسوي 10 أسماء تجارية فريدة ومبدعة ولا تنتسى باللهجة السعودية بناءً على هالمعايير:

المجال: ${industry || "عمل تجاري عام"}
الكلمات/المواضيع المفتاحية: ${keywords || "احترافي، عصري"}
تفضيل الأسلوب: ${style || "عصري واحترافي"}
الجمهور المستهدف: ${targetAudience || "عملاء عموميين"}
كلمات يجب تجنبها: ${avoidWords || "ما في شي محدد"}

متطلبات كل اسم:
1. يكون فريد ولا ينتسى
2. يكون سهل النطق والكتابة
3. يكون مناسب لتسجيل دومين (تأكد إنه يصلح للويب)
4. يعكس المجال/التخصص
5. يجذب الجمهور المستهدف

لكل اسم، قدم:
- اسم العمل التجاري
- شعار مختصر (5-7 كلمات)
- ليش هالاسم يشتغل (جملة وحدة)

نسق كل واحد كذا:
1. **[الاسم]** - "[الشعار]"
   _ليش يشتغل: [السبب]_

اسوي بالضبط 10 خيارات، من الآمن/الاحترافي للمبدع/الجريء.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "business-name",
        locale: "sa",
      });
      const data = await response.json();
      if (data.success && data.content) {
        const names = data.content.split(/\d+\.\s+/).filter((n: string) => n.trim());
        setGeneratedNames(names.length > 0 ? names : [data.content]);
      } else {
        setGeneratedNames(generateFallbackNames());
      }
    } catch (error) {
      console.error("AI generation error:", error);
      setGeneratedNames(generateFallbackNames());
    } finally {
      setIsGenerating(false);
    }
  };

  const generateFallbackNames = (): string[] => {
    const { industry, keywords } = formData;
    const base = industry || keywords || "بزنس";
    return [
      `**${base} هب** - "شريكك الموثوق للنجاح"\n_ليش يشتغل: يجمع التركيز على المجال مع الإحساس المجتمعي_`,
      `**${base} فورج** - "نبني حلول الغد"\n_ليش يشتغل: يوحي بالإبداع والحرفية_`,
      `**أبيكس ${base}** - "نوصل قمم جديدة مع بعض"\n_ليش يشتغل: يقترح إننا في قمة المجال_`,
      `**${base} نيكسس** - "نربط الأفكار بالنتائج"\n_ليش يشتغل: يوحي بالاتصال والأهمية المركزية_`,
      `**برايت ${base}** - "نضيء الإمكانيات"\n_ليش يشتغل: صورة إيجابية ومستقبلية_`,
      `**${base} سبارك** - "نشعل الابتكار"\n_ليش يشتغل: طاقة ودلالة إبداعية_`,
      `**برايم ${base}** - "التميز في كل تفصيلة"\n_ليش يشتغل: يقترح الجودة وإننا الخيار الأول_`,
      `**${base} ويف** - "نركب المستقبل"\n_ليش يشتغل: عصري، ديناميكي، يقترح الزخم_`,
      `**نوفا ${base}** - "نجم جديد في المجال"\n_ليش يشتغل: طازج، مشرق، جاذبية فلكية_`,
      `**${base} كور** - "في قلب اللي يهم"\n_ليش يشتغل: يوحي بالقيمة الأساسية والجوهرية_`,
    ];
  };

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand("copy");
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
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
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">مولّد أسماء الأعمال</h1>
              <p className="text-gray-600 mt-1">احصل على أفكار أسماء إبداعية لعملك بالذكاء الاصطناعي</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">قولنا عن عملك</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="industry" className="text-sm font-medium text-gray-700">المجال/التخصص *</Label>
                  <Input
                    id="industry"
                    placeholder="مثال: شركة تقنية، كوفي شوب، استشارات"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="keywords" className="text-sm font-medium text-gray-700">الكلمات/المواضيع المفتاحية</Label>
                  <Input
                    id="keywords"
                    placeholder="مثال: ابتكار، ثقة، سرعة، صديق للبيئة"
                    value={formData.keywords}
                    onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="style" className="text-sm font-medium text-gray-700">أسلوب الاسم</Label>
                  <Input
                    id="style"
                    placeholder="مثال: عصري، تقليدي، مرح، احترافي"
                    value={formData.style}
                    onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="targetAudience" className="text-sm font-medium text-gray-700">الجمهور المستهدف</Label>
                  <Input
                    id="targetAudience"
                    placeholder="مثال: محترفين شباب، عائلات، شركات"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="avoidWords" className="text-sm font-medium text-gray-700">كلمات يجب تجنبها</Label>
                  <Input
                    id="avoidWords"
                    placeholder="مثال: كلمات عامة، أسماء المنافسين"
                    value={formData.avoidWords}
                    onChange={(e) => setFormData({ ...formData, avoidWords: e.target.value })}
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
                      جاري إنشاء الأسماء...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 ml-2" />
                      اسوي أسماء تجارية
                    </>
                  )}
                </Button>

                {hasUnlocked && generatedNames.length > 0 && (
                  <Button
                    onClick={generateWithAI}
                    disabled={isGenerating}
                    variant="outline"
                    className="w-full font-medium py-6"
                  >
                    <RefreshCw className="w-5 h-5 ml-2" />
                    اسوي أسماء أكثر
                  </Button>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">الأسماء المقترحة</h2>

              {generatedNames.length > 0 ? (
                <div className="space-y-4 max-h-[500px] overflow-y-auto">
                  {generatedNames.map((name, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-4 relative group">
                      <div className="prose prose-sm max-w-none whitespace-pre-wrap text-sm text-gray-800">
                        {name}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(name, index)}
                        className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {copiedIndex === index ? (
                          <CheckCircle2 className="w-4 h-4 text-green-500" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                  <Building2 className="w-12 h-12 mb-4 opacity-50" />
                  <p className="text-center">قولنا عن عملك واضغط<br />"اسوي أسماء تجارية" عشان تحصل على أفكار</p>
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
        toolName="مولّد أسماء الأعمال"
        isLoading={isGenerating}
        locale="sa"
      />

      <FooterAr region="sa" />
    </div>
  );
}
