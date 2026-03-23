import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Copy, CheckCircle2, TrendingUp, Sparkles, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function SalesPitchGenerator() {
  const [formData, setFormData] = useState({
    productName: "",
    targetAudience: "",
    mainProblem: "",
    keySolution: "",
    uniqueBenefit: "",
  });
  const [generatedPitch, setGeneratedPitch] = useState("");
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
        toolName: "sales-pitch",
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
    const { productName, targetAudience, mainProblem, keySolution, uniqueBenefit } = formData;
    
    const prompt = `Create a compelling sales pitch with these details:
- Product/Service Name: ${productName || "our solution"}
- Target Audience: ${targetAudience || "business professionals"}
- Main Problem: ${mainProblem || "inefficient processes"}
- Solution: ${keySolution || "automated workflow optimization"}
- Unique Benefit: ${uniqueBenefit || "guaranteed results"}

Write a persuasive sales pitch that:
1. Opens with a powerful hook that resonates with the target audience
2. Clearly articulates the problem and pain points
3. Presents the solution with specific benefits
4. Highlights the unique differentiator
5. Ends with a compelling call to action

Format with clear sections and make it conversational yet professional.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "sales-pitch",
        locale: "en",
      });
      const data = await response.json();
      if (data.success && data.content) {
        setGeneratedPitch(data.content);
      } else {
        setGeneratedPitch(generateFallbackPitch());
      }
    } catch (error) {
      console.error("AI generation error:", error);
      setGeneratedPitch(generateFallbackPitch());
    } finally {
      setIsGenerating(false);
    }
  };

  const generateFallbackPitch = () => {
    const { productName, targetAudience, mainProblem, keySolution, uniqueBenefit } = formData;
    
    return `**The Problem**
${targetAudience || "Most businesses"} struggle with ${mainProblem || "inefficient processes that waste time and money"}.

**The Solution**
${productName || "Our product"} ${keySolution || "solves this by automating the entire workflow"}.

**Why Us?**
Unlike other solutions, ${uniqueBenefit || "we deliver results 3x faster at half the cost"}.

**The Ask**
Let me show you how ${productName || "we"} can help ${targetAudience || "your team"} achieve the same results. How does Thursday at 2pm work for a quick demo?`;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPitch);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for when clipboard API is not available
      const textArea = document.createElement("textarea");
      textArea.value = generatedPitch;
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
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }}>
      <Navbar />
      
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/tools" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Free Tools
          </Link>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900">Sales Pitch Generator</h1>
              <p className="text-gray-600">Create compelling sales pitches in seconds</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-semibold text-lg mb-6">Describe Your Offering</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="productName">Product/Service Name</Label>
                  <Input
                    id="productName"
                    placeholder="e.g., Grunt AI"
                    value={formData.productName}
                    onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="targetAudience">Target Audience</Label>
                  <Input
                    id="targetAudience"
                    placeholder="e.g., B2B sales teams"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="mainProblem">Main Problem You Solve</Label>
                  <Textarea
                    id="mainProblem"
                    placeholder="e.g., spend too much time on manual outreach"
                    value={formData.mainProblem}
                    onChange={(e) => setFormData({ ...formData, mainProblem: e.target.value })}
                    rows={2}
                  />
                </div>
                
                <div>
                  <Label htmlFor="keySolution">Your Solution</Label>
                  <Textarea
                    id="keySolution"
                    placeholder="e.g., automates personalized outreach at scale"
                    value={formData.keySolution}
                    onChange={(e) => setFormData({ ...formData, keySolution: e.target.value })}
                    rows={2}
                  />
                </div>
                
                <div>
                  <Label htmlFor="uniqueBenefit">Unique Benefit / Differentiator</Label>
                  <Textarea
                    id="uniqueBenefit"
                    placeholder="e.g., we're the only AI that finds ready-to-buy customers"
                    value={formData.uniqueBenefit}
                    onChange={(e) => setFormData({ ...formData, uniqueBenefit: e.target.value })}
                    rows={2}
                  />
                </div>
                
                <Button 
                  onClick={handleGenerateClick} 
                  className="w-full bg-gray-900 hover:bg-gray-800"
                  disabled={isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Pitch
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold text-lg">Your Sales Pitch</h2>
                {generatedPitch && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    className="flex items-center gap-2"
                  >
                    {copied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </Button>
                )}
              </div>
              
              {generatedPitch ? (
                <div className="bg-gray-50 rounded-xl p-4 min-h-[350px]">
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">{generatedPitch}</pre>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-xl p-4 min-h-[350px] flex items-center justify-center">
                  <p className="text-gray-400 text-center">
                    Describe your offering and click "Generate Pitch" to create a compelling sales pitch
                  </p>
                </div>
              )}
              
              {generatedPitch && hasUnlocked && (
                <div className="mt-4">
                  <Button onClick={generateWithAI} variant="outline" className="w-full" disabled={isGenerating}>
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      "Generate Another Version"
                    )}
                  </Button>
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
        isLoading={isGenerating}
        toolName="Sales Pitch Generator"
        locale="en"
      />

      <FooterGeneral />
    </div>
  );
}
