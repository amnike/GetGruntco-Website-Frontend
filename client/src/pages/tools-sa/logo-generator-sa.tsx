import { useState } from "react";
import { NavbarAr } from "@/components/navbar-ar";
import { FooterAr } from "@/components/footer-ar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Copy, CheckCircle2, Palette, Sparkles, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

interface LogoConcept {
  name: string;
  icon: string;
  colors: string[];
  fontStyle: string;
  description: string;
}

export default function LogoGeneratorSA() {
  const [formData, setFormData] = useState({
    businessName: "",
    industry: "",
    style: "modern",
    primaryColor: "#95c11f",
    mood: "professional",
  });
  const [generatedLogos, setGeneratedLogos] = useState<LogoConcept[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);

  const styleLabels: Record<string, string> = {
    modern: "عصري وبسيط",
    classic: "كلاسيكي وأنيق",
    playful: "مرح وممتع",
    bold: "جريء وقوي",
    tech: "تقني ومستقبلي",
  };

  const moodLabels: Record<string, string> = {
    professional: "احترافي",
    friendly: "ودود",
    luxurious: "فاخر",
    energetic: "حيوي",
    trustworthy: "موثوق",
  };

  const handleGenerateClick = () => {
    if (!hasUnlocked) {
      setShowModal(true);
    } else {
      generateLogos();
    }
  };

  const handleLeadSubmit = async (name: string, email: string) => {
    setIsGenerating(true);
    try {
      await apiRequest("POST", "/api/tools/capture-lead", {
        name,
        email,
        toolName: "logo-generator",
        locale: "sa",
      });
      setHasUnlocked(true);
      setShowModal(false);
      await generateLogos();
    } catch (error) {
      console.error("Lead capture error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateLogos = async () => {
    setIsGenerating(true);
    const { businessName, industry, style, primaryColor, mood } = formData;

    const icons = ["◆", "●", "■", "▲", "★", "◈", "⬡", "◐", "⬢", "◉"];
    const fonts = ["serif", "sans-serif", "monospace", "cursive"];
    const colorSchemes = [
      [primaryColor, "#333333", "#ffffff"],
      [primaryColor, "#1a1a1a", "#f5f5f5"],
      ["#2d3748", primaryColor, "#ffffff"],
      [primaryColor, "#4a5568", "#edf2f7"],
      ["#1a202c", "#667eea", primaryColor],
    ];

    const logos: LogoConcept[] = [];
    for (let i = 0; i < 6; i++) {
      logos.push({
        name: businessName || "علامتك التجارية",
        icon: icons[Math.floor(Math.random() * icons.length)],
        colors: colorSchemes[i % colorSchemes.length],
        fontStyle: fonts[i % fonts.length],
        description: `تصميم ${styleLabels[style]} ${moodLabels[mood]} مع خط ${fonts[i % fonts.length]}`,
      });
    }

    setGeneratedLogos(logos);
    setIsGenerating(false);
  };

  const copyToClipboard = async (concept: LogoConcept, index: number) => {
    const text = `مفهوم الشعار لـ ${concept.name}:
- الأسلوب: ${concept.description}
- الأيقونة: ${concept.icon}
- الألوان: ${concept.colors.join(", ")}
- الخط: ${concept.fontStyle}`;
    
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
        <div className="max-w-5xl mx-auto">
          <Link href="/sa/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowRight className="w-4 h-4" />
            رجوع للأدوات المجانية
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#95c11f" }}>
              <Palette className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">مولّد مفاهيم الشعار</h1>
              <p className="text-gray-600 mt-1">احصل على مفاهيم شعار فورية وأفكار تصميم لعلامتك التجارية</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
            <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">تفاصيل العلامة التجارية</h2>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="businessName" className="text-sm font-medium text-gray-700">اسم العمل *</Label>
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
                  placeholder="مثال: تقنية، طعام، أزياء"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  className="mt-1"
                />
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">الأسلوب</Label>
                <Select value={formData.style} onValueChange={(value) => setFormData({ ...formData, style: value })}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="modern">عصري وبسيط</SelectItem>
                    <SelectItem value="classic">كلاسيكي وأنيق</SelectItem>
                    <SelectItem value="playful">مرح وممتع</SelectItem>
                    <SelectItem value="bold">جريء وقوي</SelectItem>
                    <SelectItem value="tech">تقني ومستقبلي</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-sm font-medium text-gray-700">المزاج</Label>
                <Select value={formData.mood} onValueChange={(value) => setFormData({ ...formData, mood: value })}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">احترافي</SelectItem>
                    <SelectItem value="friendly">ودود</SelectItem>
                    <SelectItem value="luxurious">فاخر</SelectItem>
                    <SelectItem value="energetic">حيوي</SelectItem>
                    <SelectItem value="trustworthy">موثوق</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="primaryColor" className="text-sm font-medium text-gray-700">اللون الأساسي</Label>
                <div className="flex gap-2 mt-1">
                  <Input
                    type="color"
                    id="primaryColor"
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="w-14 h-10 p-1 cursor-pointer"
                  />
                  <Input
                    value={formData.primaryColor}
                    onChange={(e) => setFormData({ ...formData, primaryColor: e.target.value })}
                    className="flex-1"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="flex items-end">
                <Button
                  onClick={handleGenerateClick}
                  disabled={isGenerating || !formData.businessName}
                  className="w-full text-white font-medium py-5"
                  style={{ backgroundColor: "#95c11f" }}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                      جاري الإنشاء...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 ml-2" />
                      اسوي مفاهيم شعار
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {generatedLogos.length > 0 && (
            <div>
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">مفاهيم الشعار</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {generatedLogos.map((logo, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group relative">
                    <div 
                      className="h-40 flex items-center justify-center"
                      style={{ backgroundColor: logo.colors[2] }}
                    >
                      <div className="text-center">
                        <div 
                          className="text-5xl mb-2"
                          style={{ color: logo.colors[0] }}
                        >
                          {logo.icon}
                        </div>
                        <div 
                          className="text-2xl font-bold"
                          style={{ 
                            color: logo.colors[1],
                            fontFamily: logo.fontStyle
                          }}
                        >
                          {logo.name}
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      <p className="text-sm text-gray-600 mb-3">{logo.description}</p>
                      <div className="flex gap-2">
                        {logo.colors.map((color, ci) => (
                          <div
                            key={ci}
                            className="w-6 h-6 rounded-full border border-gray-200"
                            style={{ backgroundColor: color }}
                            title={color}
                          />
                        ))}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyToClipboard(logo, index)}
                      className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/80"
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
              <p className="text-center text-gray-500 mt-6 text-sm">
                هذي معاينات مفاهيمية. للشعارات الإنتاجية، فكر في التعاون مع مصمم محترف.
              </p>
            </div>
          )}

          {generatedLogos.length === 0 && (
            <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100">
              <div className="flex flex-col items-center justify-center text-gray-400">
                <Palette className="w-16 h-16 mb-4 opacity-50" />
                <p className="text-center text-lg">ادخل اسم عملك واضغط<br />"اسوي مفاهيم شعار" عشان تشوف الأفكار</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <LeadCaptureModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleLeadSubmit}
        toolName="مولّد الشعار"
        isLoading={isGenerating}
        locale="sa"
      />

      <FooterAr region="sa" />
    </div>
  );
}
