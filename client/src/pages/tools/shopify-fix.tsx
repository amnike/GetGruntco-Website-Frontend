import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Copy, CheckCircle2, Store, Sparkles, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function ShopifyFixTool() {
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
    const { storeUrl, storeNiche, mainProducts, currentIssues, targetAudience } = formData;
    
    const prompt = `You are a Shopify e-commerce expert. Analyze this store and provide detailed improvement recommendations:

Store URL: ${storeUrl || "Not provided"}
Store Niche: ${storeNiche || "General e-commerce"}
Main Products: ${mainProducts || "Various products"}
Current Issues/Concerns: ${currentIssues || "Looking for general improvements"}
Target Audience: ${targetAudience || "General consumers"}

Provide a comprehensive store audit with actionable recommendations in these categories:

1. **Homepage & First Impressions**
   - Hero section effectiveness
   - Trust signals and social proof
   - Navigation clarity

2. **Product Pages**
   - Product descriptions
   - Images and media
   - Pricing presentation
   - Add to cart optimization

3. **Conversion Optimization**
   - Checkout friction points
   - Abandoned cart strategies
   - Upselling opportunities

4. **SEO & Marketing**
   - Meta descriptions
   - Product SEO
   - Content marketing ideas

5. **Mobile Experience**
   - Mobile-first recommendations
   - Speed optimization

6. **Quick Wins**
   - 5 immediate actions they can take today

Format with clear headings and bullet points. Be specific and actionable.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "shopify-fix",
        locale: "en",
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
    return `# Shopify Store Audit Report

## 1. Homepage & First Impressions
- **Hero Section**: Ensure your hero image showcases your best ${mainProducts || "products"} with a clear value proposition
- **Trust Signals**: Add customer reviews, security badges, and money-back guarantee badges above the fold
- **Navigation**: Keep menu items to 5-7 max, use clear categories for ${storeNiche || "your niche"}

## 2. Product Pages
- **Descriptions**: Write benefit-focused copy, not just features. Answer "Why should I buy this?"
- **Images**: Use at least 5-6 high-quality images per product, including lifestyle shots
- **Pricing**: Show crossed-out original prices to highlight discounts

## 3. Conversion Optimization
- **Checkout**: Enable guest checkout, reduce form fields to essentials only
- **Cart Recovery**: Set up automated abandoned cart emails (typically 3-email sequence)
- **Upsells**: Add "Frequently bought together" sections

## 4. SEO & Marketing
- **Meta Descriptions**: Write unique, compelling meta descriptions for each product
- **Blog Content**: Create buying guides and how-to content for ${storeNiche || "your products"}

## 5. Quick Wins (Do These Today!)
1. Add a sticky "Add to Cart" button on mobile
2. Enable customer reviews on all products
3. Add urgency elements like "Only X left in stock"
4. Create a pop-up offering 10% off first purchase
5. Add a FAQ section to reduce purchase anxiety`;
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
              <Store className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">Fix My Shopify Store</h1>
              <p className="text-gray-600 mt-1">Get AI-powered recommendations to improve your store's conversions</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">Store Details</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="storeUrl" className="text-sm font-medium text-gray-700">Store URL</Label>
                  <Input
                    id="storeUrl"
                    placeholder="https://yourstore.myshopify.com"
                    value={formData.storeUrl}
                    onChange={(e) => setFormData({ ...formData, storeUrl: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="storeNiche" className="text-sm font-medium text-gray-700">Store Niche/Industry</Label>
                  <Input
                    id="storeNiche"
                    placeholder="e.g., Fashion, Electronics, Beauty"
                    value={formData.storeNiche}
                    onChange={(e) => setFormData({ ...formData, storeNiche: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="mainProducts" className="text-sm font-medium text-gray-700">Main Products</Label>
                  <Input
                    id="mainProducts"
                    placeholder="e.g., Women's clothing, Phone accessories"
                    value={formData.mainProducts}
                    onChange={(e) => setFormData({ ...formData, mainProducts: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="targetAudience" className="text-sm font-medium text-gray-700">Target Audience</Label>
                  <Input
                    id="targetAudience"
                    placeholder="e.g., Women 25-40, Tech enthusiasts"
                    value={formData.targetAudience}
                    onChange={(e) => setFormData({ ...formData, targetAudience: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="currentIssues" className="text-sm font-medium text-gray-700">Current Issues/Concerns</Label>
                  <Textarea
                    id="currentIssues"
                    placeholder="e.g., Low conversion rate, high bounce rate, not enough sales..."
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
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Analyzing Store...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Get Store Audit
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-gray-900">Store Audit Report</h2>
                {generatedAnalysis && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    className="flex items-center gap-2"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copied!" : "Copy"}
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
                  <p className="text-center">Fill in your store details and click<br />"Get Store Audit" to receive recommendations</p>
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
        toolName="Shopify Store Audit"
        isLoading={isGenerating}
        locale="en"
      />

      <FooterGeneral />
    </div>
  );
}
