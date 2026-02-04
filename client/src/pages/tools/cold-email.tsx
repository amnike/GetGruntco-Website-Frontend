import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Copy, CheckCircle2, Mail, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function ColdEmailGenerator() {
  const [formData, setFormData] = useState({
    prospectName: "",
    prospectCompany: "",
    prospectRole: "",
    yourName: "",
    yourCompany: "",
    valueProposition: "",
    callToAction: "",
  });
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [copied, setCopied] = useState(false);

  const generateEmail = () => {
    const { prospectName, prospectCompany, prospectRole, yourName, yourCompany, valueProposition, callToAction } = formData;
    
    const templates = [
      `Hi ${prospectName || "[Name]"},

I noticed ${prospectCompany || "[Company]"} has been ${prospectRole ? `growing its ${prospectRole} team` : "expanding recently"} — congrats on the momentum.

${valueProposition || "We help companies like yours save 10+ hours per week on sales outreach while booking 3x more meetings."}

${callToAction || "Would you be open to a quick 15-minute call this week to see if this could help your team?"}

Best,
${yourName || "[Your Name]"}
${yourCompany || "[Your Company]"}`,

      `${prospectName || "[Name]"},

Quick question: How is ${prospectCompany || "[Company]"} currently handling ${prospectRole ? prospectRole.toLowerCase() : "sales outreach"}?

${valueProposition || "Most teams we talk to are spending 60% of their time on manual follow-ups. We've built something that automates the entire process."}

${callToAction || "Mind if I share a 2-minute video on how it works?"}

${yourName || "[Your Name]"}
${yourCompany || "[Your Company]"}`,

      `Hi ${prospectName || "[Name]"},

I'll keep this short — I know ${prospectRole ? `${prospectRole}s` : "leaders"} at ${prospectCompany || "[Company]"} are busy.

${valueProposition || "We've helped 50+ companies in your space increase response rates by 40% using AI-powered outreach."}

${callToAction || "Is this something worth a conversation?"}

Cheers,
${yourName || "[Your Name]"}
${yourCompany || "[Your Company]"}`,
    ];

    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    setGeneratedEmail(randomTemplate);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedEmail);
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
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Mail className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="font-serif text-3xl md:text-4xl text-gray-900">Cold Email Generator</h1>
              <p className="text-gray-600">Generate personalized cold emails that get responses</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-semibold text-lg mb-6">Enter Details</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="prospectName">Prospect's Name</Label>
                  <Input
                    id="prospectName"
                    placeholder="John Smith"
                    value={formData.prospectName}
                    onChange={(e) => setFormData({ ...formData, prospectName: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="prospectCompany">Prospect's Company</Label>
                  <Input
                    id="prospectCompany"
                    placeholder="Acme Inc"
                    value={formData.prospectCompany}
                    onChange={(e) => setFormData({ ...formData, prospectCompany: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="prospectRole">Prospect's Role</Label>
                  <Input
                    id="prospectRole"
                    placeholder="VP of Sales"
                    value={formData.prospectRole}
                    onChange={(e) => setFormData({ ...formData, prospectRole: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="yourName">Your Name</Label>
                  <Input
                    id="yourName"
                    placeholder="Your name"
                    value={formData.yourName}
                    onChange={(e) => setFormData({ ...formData, yourName: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="yourCompany">Your Company</Label>
                  <Input
                    id="yourCompany"
                    placeholder="Your company"
                    value={formData.yourCompany}
                    onChange={(e) => setFormData({ ...formData, yourCompany: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="valueProposition">Value Proposition (optional)</Label>
                  <Textarea
                    id="valueProposition"
                    placeholder="What problem do you solve? What results do you deliver?"
                    value={formData.valueProposition}
                    onChange={(e) => setFormData({ ...formData, valueProposition: e.target.value })}
                    rows={3}
                  />
                </div>
                
                <div>
                  <Label htmlFor="callToAction">Call to Action (optional)</Label>
                  <Input
                    id="callToAction"
                    placeholder="Would you be open to a quick call?"
                    value={formData.callToAction}
                    onChange={(e) => setFormData({ ...formData, callToAction: e.target.value })}
                  />
                </div>
                
                <Button onClick={generateEmail} className="w-full bg-gray-900 hover:bg-gray-800">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Email
                </Button>
              </div>
            </div>

            {/* Output */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-semibold text-lg">Generated Email</h2>
                {generatedEmail && (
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
              
              {generatedEmail ? (
                <div className="bg-gray-50 rounded-xl p-4 min-h-[300px]">
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">{generatedEmail}</pre>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-xl p-4 min-h-[300px] flex items-center justify-center">
                  <p className="text-gray-400 text-center">
                    Fill in the details and click "Generate Email" to create your personalized cold email
                  </p>
                </div>
              )}
              
              {generatedEmail && (
                <div className="mt-4">
                  <Button onClick={generateEmail} variant="outline" className="w-full">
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
