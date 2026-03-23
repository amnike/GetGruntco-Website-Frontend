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

export default function BusinessNameGeneratorEg() {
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
    const { industry, keywords, style, targetAudience, avoidWords } = formData;
    
    const prompt = `Generate 10 unique, creative, and memorable business names based on these criteria. Write your response in Egyptian Arabic (Masri dialect):

Industry: ${industry || "General business"}
Keywords/Themes: ${keywords || "professional, modern"}
Style Preference: ${style || "Modern and professional"}
Target Audience: ${targetAudience || "General consumers"}
Words to Avoid: ${avoidWords || "None specified"}

Requirements for each name:
1. Be unique and memorable
2. Be easy to pronounce and spell
3. Be suitable for domain name registration
4. Reflect the industry/niche
5. Appeal to the target audience

For each name, provide (in Egyptian Arabic):
- The business name
- A brief tagline (5-7 words)
- Why this name works (1 sentence)

Format each as:
1. **[Name]** - "[Tagline in Arabic]"
   _ليه الاسم ده مناسب: [السبب]_

Generate exactly 10 options, ranging from safe/professional to creative/bold.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "business-name",
        locale: "eg",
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
    const base = industry || keywords || "بيزنس";
    return [
      `**${base} هب** - "شريكك الموثوق للنجاح"\n_ليه الاسم ده مناسب: بيجمع بين التركيز على المجال والإحساس بالمجتمع_`,
      `**${base} فورج** - "بنبني حلول بكرة"\n_ليه الاسم ده مناسب: بيدل على الإبداع والحرفية_`,
      `**أبيكس ${base}** - "بنوصل لقمم جديدة مع بعض"\n_ليه الاسم ده مناسب: بيقترح إنك في القمة في المجال_`,
      `**${base} نيكسس** - "بنربط الأفكار بالنتايج"\n_ليه الاسم ده مناسب: بيدل على الربط والأهمية المركزية_`,
      `**برايت ${base}** - "بننور الإمكانيات"\n_ليه الاسم ده مناسب: صورة إيجابية وتفكير للمستقبل_`,
      `**${base} سبارك** - "بنشعل الابتكار"\n_ليه الاسم ده مناسب: طاقة وإبداع_`,
      `**برايم ${base}** - "التميز في كل تفصيلة"\n_ليه الاسم ده مناسب: بيقترح الجودة وإنك الاختيار الأول_`,
      `**${base} ويف** - "راكبين موجة المستقبل"\n_ليه الاسم ده مناسب: عصري وديناميكي وبيدل على الزخم_`,
      `**نوفا ${base}** - "نجمة جديدة في المجال"\n_ليه الاسم ده مناسب: جديد ومشرق وجاذب_`,
      `**${base} كور** - "في قلب اللي مهم"\n_ليه الاسم ده مناسب: بيدل على القيمة الأساسية والضرورية_`,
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
      <NavbarAr region="eg" />
      
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/eg/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowRight className="w-4 h-4" />
            رجوع للأدوات المجانية
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#95c11f" }}>
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">مولّد أسماء البيزنس</h1>
              <p className="text-gray-600 mt-1">احصل على أفكار أسماء إبداعية لشركتك بالذكاء الاصطناعي</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">قولنا عن شركتك</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="industry" className="text-sm font-medium text-gray-700">المجال/النيش *</Label>
                  <Input
                    id="industry"
                    placeholder="مثلاً: شركة تكنولوجيا، كافيه، استشارات"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="keywords" className="text-sm font-medium text-gray-700">كلمات مفتاحية/ثيمات</Label>
                  <Input
                    id="keywords"
                    placeholder="مثلاً: ابتكار، ثقة، سرعة، صديق للبيئة"
                    value={formData.keywords}
                    onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="style" className="text-sm font-medium text-gray-700">أسلوب الاسم</Label>
                  <Input
                    id="style"
                    placeholder="مثلاً: عصري، تقليدي، مرح، احترافي"
                    value={formData.style}
                    onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="targetAudience" className="text-sm font-medium text-gray-700">الجمهور المستهدف</Label>
                  <Input
                    id="targetAudience"
                    placeholder="مثلاً: شباب محترفين، عيلات، شركات"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="avoidWords" className="text-sm font-medium text-gray-700">كلمات تتجنبها</Label>
                  <Input
                    id="avoidWords"
                    placeholder="مثلاً: مصطلحات عامة، أسماء المنافسين"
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
                      جاري توليد الأسماء...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 ml-2" />
                      ولّد أسماء للبيزنس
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
                    ولّد أسماء أكتر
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
                  <p className="text-center">قولنا عن شركتك واضغط<br />"ولّد أسماء للبيزنس" عشان تاخد أفكار</p>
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
        toolName="مولّد أسماء البيزنس"
        isLoading={isGenerating}
        locale="eg"
      />

      <FooterAr region="eg" />
    </div>
  );
}
