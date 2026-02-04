import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Copy, CheckCircle2, TrendingUp, Sparkles } from "lucide-react";
import { Link } from "wouter";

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

  const generatePitch = () => {
    const { productName, targetAudience, mainProblem, keySolution, uniqueBenefit } = formData;
    
    const templates = [
      `**The Problem**
${targetAudience || "Most businesses"} struggle with ${mainProblem || "inefficient processes that waste time and money"}.

**The Solution**
${productName || "Our product"} ${keySolution || "solves this by automating the entire workflow"}.

**Why Us?**
Unlike other solutions, ${uniqueBenefit || "we deliver results 3x faster at half the cost"}.

**The Ask**
Let me show you how ${productName || "we"} can help ${targetAudience || "your team"} achieve the same results. How does Thursday at 2pm work for a quick demo?`,

      `You know how ${targetAudience || "companies"} often ${mainProblem || "waste hours on manual tasks that could be automated"}?

Well, ${productName || "we"} ${keySolution || "eliminate that pain completely"}.

Here's what makes us different: ${uniqueBenefit || "We're the only solution that guarantees results in 30 days or your money back"}.

${targetAudience || "Teams"} who use ${productName || "our solution"} typically see a 40% boost in productivity within the first month.

Interested in seeing how this could work for you?`,

      `**For** ${targetAudience || "busy professionals"}
**Who** ${mainProblem || "struggle to keep up with growing demands"}
**${productName || "Our product"} is** ${keySolution || "an all-in-one solution that handles everything automatically"}
**Unlike** traditional approaches
**We** ${uniqueBenefit || "deliver 10x the results with half the effort"}

**Proof Point:** Companies using ${productName || "our solution"} report saving 15+ hours per week.

**Next Step:** 15-minute call to show you exactly how it works?`,
    ];

    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    setGeneratedPitch(randomTemplate);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedPitch);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
              <h1 className="font-serif text-3xl md:text-4xl text-gray-900">Sales Pitch Generator</h1>
              <p className="text-gray-600">Create compelling sales pitches in seconds</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Input Form */}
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
                    placeholder="e.g., we're the only AI that finds ready-to-buy customers hidden in your list"
                    value={formData.uniqueBenefit}
                    onChange={(e) => setFormData({ ...formData, uniqueBenefit: e.target.value })}
                    rows={2}
                  />
                </div>
                
                <Button onClick={generatePitch} className="w-full bg-gray-900 hover:bg-gray-800">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Pitch
                </Button>
              </div>
            </div>

            {/* Output */}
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
              
              {generatedPitch && (
                <div className="mt-4">
                  <Button onClick={generatePitch} variant="outline" className="w-full">
                    Generate Another Version
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
