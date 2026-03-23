import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Copy, CheckCircle2, FileText, Sparkles, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function BusinessPlanGenerator() {
  const [formData, setFormData] = useState({
    businessName: "",
    industry: "",
    businessModel: "",
    targetMarket: "",
    uniqueValue: "",
    initialInvestment: "",
    timeline: "1-year",
  });
  const [generatedPlan, setGeneratedPlan] = useState("");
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
        toolName: "business-plan",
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
    const { businessName, industry, businessModel, targetMarket, uniqueValue, initialInvestment, timeline } = formData;
    
    const prompt = `Create a comprehensive business plan outline for:

Business Name: ${businessName || "New Venture"}
Industry: ${industry || "General"}
Business Model: ${businessModel || "B2C"}
Target Market: ${targetMarket || "General consumers"}
Unique Value Proposition: ${uniqueValue || "Quality products/services"}
Initial Investment Budget: ${initialInvestment || "Not specified"}
Planning Timeline: ${timeline}

Generate a detailed business plan with these sections:

# EXECUTIVE SUMMARY
- Business concept overview
- Mission statement
- Vision statement
- Key objectives

# COMPANY DESCRIPTION
- Business structure
- Location strategy
- Company history/background

# MARKET ANALYSIS
- Industry overview
- Target market demographics
- Market size and trends
- Competitor analysis

# PRODUCTS/SERVICES
- Detailed offering description
- Unique selling points
- Pricing strategy

# MARKETING STRATEGY
- Brand positioning
- Marketing channels
- Customer acquisition plan
- Sales strategy

# OPERATIONS PLAN
- Day-to-day operations
- Technology needs
- Suppliers/partners
- Key milestones

# FINANCIAL PROJECTIONS
- Startup costs breakdown
- Revenue projections (${timeline})
- Break-even analysis
- Funding requirements

# RISK ANALYSIS
- Potential challenges
- Mitigation strategies

Make it actionable with specific recommendations.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "business-plan",
        locale: "en",
      });
      const data = await response.json();
      if (data.success && data.content) {
        setGeneratedPlan(data.content);
      } else {
        setGeneratedPlan(generateFallbackPlan());
      }
    } catch (error) {
      console.error("AI generation error:", error);
      setGeneratedPlan(generateFallbackPlan());
    } finally {
      setIsGenerating(false);
    }
  };

  const generateFallbackPlan = () => {
    const { businessName, industry, targetMarket } = formData;
    return `# BUSINESS PLAN: ${businessName || "Your Business"}

## EXECUTIVE SUMMARY

**Business Concept:** ${businessName || "Our company"} will operate in the ${industry || "chosen"} industry, providing exceptional value to ${targetMarket || "our target customers"}.

**Mission:** To deliver outstanding products/services that solve real problems for our customers.

**Vision:** To become a market leader recognized for quality, innovation, and customer satisfaction.

**Key Objectives:**
- Launch operations within 90 days
- Achieve profitability within 12 months
- Build a loyal customer base of 1,000+ customers in year one

## MARKET ANALYSIS

**Industry Overview:**
The ${industry || "target"} industry continues to show strong growth potential with increasing demand for quality solutions.

**Target Market:**
- Primary: ${targetMarket || "Consumers seeking quality solutions"}
- Demographics: Varied based on offering
- Buying behavior: Value-conscious but willing to pay for quality

**Competitive Advantage:**
- Superior customer service
- Innovative approach
- Strong value proposition

## MARKETING STRATEGY

**Brand Positioning:** Premium quality at competitive prices

**Marketing Channels:**
1. Digital marketing (social media, SEO, content)
2. Email marketing campaigns
3. Referral program
4. Strategic partnerships

## FINANCIAL PROJECTIONS

**Startup Costs:**
- Initial inventory/equipment: Variable
- Marketing budget: 15-20% of revenue
- Operations: 30-40% of revenue
- Reserve fund: 3-6 months expenses

**Revenue Targets:**
- Month 1-3: Focus on customer acquisition
- Month 4-6: Achieve consistent revenue growth
- Month 7-12: Scale operations and optimize

## NEXT STEPS

1. Finalize business registration
2. Set up operations infrastructure
3. Launch marketing campaigns
4. Begin customer acquisition
5. Monitor and optimize performance

---
*This is a starter template. Customize each section with specific details about your business.*`;
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPlan);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      const textArea = document.createElement("textarea");
      textArea.value = generatedPlan;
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
        <div className="max-w-5xl mx-auto">
          <Link href="/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Free Tools
          </Link>

          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl" style={{ backgroundColor: "#95c11f" }}>
              <FileText className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">Business Plan Generator</h1>
              <p className="text-gray-600 mt-1">Create a comprehensive business plan outline in minutes</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-fit">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">Business Details</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="businessName" className="text-sm font-medium text-gray-700">Business Name</Label>
                  <Input
                    id="businessName"
                    placeholder="Your business name"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="industry" className="text-sm font-medium text-gray-700">Industry</Label>
                  <Input
                    id="industry"
                    placeholder="e.g., E-commerce, SaaS, Restaurant"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="businessModel" className="text-sm font-medium text-gray-700">Business Model</Label>
                  <Input
                    id="businessModel"
                    placeholder="e.g., B2B, B2C, Subscription"
                    value={formData.businessModel}
                    onChange={(e) => setFormData({ ...formData, businessModel: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="targetMarket" className="text-sm font-medium text-gray-700">Target Market</Label>
                  <Input
                    id="targetMarket"
                    placeholder="e.g., Small businesses, Young professionals"
                    value={formData.targetMarket}
                    onChange={(e) => setFormData({ ...formData, targetMarket: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="uniqueValue" className="text-sm font-medium text-gray-700">Unique Value Proposition</Label>
                  <Textarea
                    id="uniqueValue"
                    placeholder="What makes your business different?"
                    value={formData.uniqueValue}
                    onChange={(e) => setFormData({ ...formData, uniqueValue: e.target.value })}
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div>
                  <Label htmlFor="initialInvestment" className="text-sm font-medium text-gray-700">Initial Investment</Label>
                  <Input
                    id="initialInvestment"
                    placeholder="e.g., $10,000 - $50,000"
                    value={formData.initialInvestment}
                    onChange={(e) => setFormData({ ...formData, initialInvestment: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700">Planning Timeline</Label>
                  <Select value={formData.timeline} onValueChange={(value) => setFormData({ ...formData, timeline: value })}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="6-months">6 Months</SelectItem>
                      <SelectItem value="1-year">1 Year</SelectItem>
                      <SelectItem value="3-years">3 Years</SelectItem>
                      <SelectItem value="5-years">5 Years</SelectItem>
                    </SelectContent>
                  </Select>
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
                      Generating Plan...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate Business Plan
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="md:col-span-3 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-gray-900">Your Business Plan</h2>
                {generatedPlan && (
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

              {generatedPlan ? (
                <div className="prose prose-sm max-w-none">
                  <div className="bg-gray-50 rounded-lg p-6 whitespace-pre-wrap text-sm text-gray-800 max-h-[600px] overflow-y-auto">
                    {generatedPlan}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-96 text-gray-400">
                  <FileText className="w-16 h-16 mb-4 opacity-50" />
                  <p className="text-center text-lg">Fill in your business details and click<br />"Generate Business Plan" to get started</p>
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
        toolName="Business Plan Generator"
        isLoading={isGenerating}
        locale="en"
      />

      <FooterGeneral />
    </div>
  );
}
