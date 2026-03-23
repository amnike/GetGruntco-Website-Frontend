import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Copy, CheckCircle2, Building2, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function BusinessNameGenerator() {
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
        locale: "en",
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
    
    const prompt = `Generate 10 unique, creative, and memorable business names based on these criteria:

Industry: ${industry || "General business"}
Keywords/Themes: ${keywords || "professional, modern"}
Style Preference: ${style || "Modern and professional"}
Target Audience: ${targetAudience || "General consumers"}
Words to Avoid: ${avoidWords || "None specified"}

Requirements for each name:
1. Be unique and memorable
2. Be easy to pronounce and spell
3. Be suitable for domain name registration (check if it sounds web-friendly)
4. Reflect the industry/niche
5. Appeal to the target audience

For each name, provide:
- The business name
- A brief tagline (5-7 words)
- Why this name works (1 sentence)

Format each as:
1. **[Name]** - "[Tagline]"
   _Why it works: [Reason]_

Generate exactly 10 options, ranging from safe/professional to creative/bold.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "business-name",
        locale: "en",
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
    const base = industry || keywords || "Business";
    return [
      `**${base}Hub** - "Your trusted partner for success"\n_Why it works: Combines industry focus with community feel_`,
      `**${base}Forge** - "Building tomorrow's solutions"\n_Why it works: Implies creation and craftsmanship_`,
      `**Apex${base}** - "Reaching new heights together"\n_Why it works: Suggests being at the top of the industry_`,
      `**${base}Nexus** - "Connecting ideas to results"\n_Why it works: Implies connection and central importance_`,
      `**Bright${base}** - "Illuminating possibilities"\n_Why it works: Positive, forward-thinking imagery_`,
      `**${base}Spark** - "Igniting innovation"\n_Why it works: Energetic and creative connotation_`,
      `**Prime${base}** - "Excellence in every detail"\n_Why it works: Suggests quality and being first-choice_`,
      `**${base}Wave** - "Riding the future"\n_Why it works: Modern, dynamic, suggests momentum_`,
      `**Nova${base}** - "A new star in the industry"\n_Why it works: Fresh, bright, astronomical appeal_`,
      `**${base}Core** - "At the heart of what matters"\n_Why it works: Implies essential, fundamental value_`,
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
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }}>
      <Navbar />
      
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Free Tools
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#95c11f" }}>
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">Business Name Generator</h1>
              <p className="text-gray-600 mt-1">Get AI-powered creative name ideas for your business</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">Tell Us About Your Business</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="industry" className="text-sm font-medium text-gray-700">Industry/Niche *</Label>
                  <Input
                    id="industry"
                    placeholder="e.g., Tech startup, Coffee shop, Consulting"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="keywords" className="text-sm font-medium text-gray-700">Keywords/Themes</Label>
                  <Input
                    id="keywords"
                    placeholder="e.g., Innovation, Trust, Speed, Eco-friendly"
                    value={formData.keywords}
                    onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="style" className="text-sm font-medium text-gray-700">Name Style</Label>
                  <Input
                    id="style"
                    placeholder="e.g., Modern, Traditional, Playful, Professional"
                    value={formData.style}
                    onChange={(e) => setFormData({ ...formData, style: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="targetAudience" className="text-sm font-medium text-gray-700">Target Audience</Label>
                  <Input
                    id="targetAudience"
                    placeholder="e.g., Young professionals, Families, Enterprises"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="avoidWords" className="text-sm font-medium text-gray-700">Words to Avoid</Label>
                  <Input
                    id="avoidWords"
                    placeholder="e.g., Generic terms, competitor names"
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
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Generating Names...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate Business Names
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
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Generate More Names
                  </Button>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">Generated Names</h2>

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
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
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
                  <p className="text-center">Tell us about your business and click<br />"Generate Business Names" to get ideas</p>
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
        toolName="Business Name Generator"
        isLoading={isGenerating}
        locale="en"
      />

      <FooterGeneral />
    </div>
  );
}
