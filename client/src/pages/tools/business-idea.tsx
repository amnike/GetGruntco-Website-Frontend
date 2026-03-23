import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Copy, CheckCircle2, Lightbulb, Sparkles, Loader2, RefreshCw } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function BusinessIdeaGenerator() {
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
    const { skills, interests, budget, timeCommitment, preferredModel, location } = formData;
    
    const budgetDescriptions: Record<string, string> = {
      "low": "Under $1,000",
      "medium": "$1,000 - $10,000",
      "high": "$10,000 - $50,000",
      "investment": "$50,000+",
    };

    const prompt = `Generate 5 unique and viable business ideas based on this person's profile:

Skills & Experience: ${skills || "General business skills"}
Interests & Passions: ${interests || "Various interests"}
Available Budget: ${budgetDescriptions[budget]}
Time Commitment: ${timeCommitment}
Preferred Business Model: ${preferredModel || "Open to suggestions"}
Location/Market: ${location || "Any location"}

For each business idea, provide:

## [Business Idea Name]

**The Concept:**
A clear 2-3 sentence description of the business.

**Why It Fits You:**
How this matches their skills and interests.

**Startup Requirements:**
- Initial investment estimate
- Key resources needed
- Time to launch estimate

**Revenue Potential:**
- Expected monthly revenue range (realistic)
- Scalability outlook

**First 3 Steps to Start:**
1. [Actionable step]
2. [Actionable step]
3. [Actionable step]

**Challenges to Consider:**
Key obstacles and how to overcome them.

---

Generate diverse ideas ranging from safe/proven to innovative/unique. Make sure each idea is realistic and actionable.`;

    try {
      const response = await apiRequest("POST", "/api/tools/generate", {
        prompt,
        type: "business-idea",
        locale: "en",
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
    return `## 1. Online Consulting Service

**The Concept:**
Leverage your ${skills || "professional"} expertise to offer consulting services to businesses and individuals online. Start with 1-on-1 sessions and scale to group coaching.

**Why It Fits You:**
Uses your existing knowledge and ${interests || "passion"} to help others while building a flexible business.

**Startup Requirements:**
- Initial investment: $100-500 (website, tools)
- Key resources: Zoom account, scheduling software, basic website
- Time to launch: 1-2 weeks

**Revenue Potential:**
- Monthly revenue: $2,000-10,000+
- Highly scalable with group programs and courses

**First 3 Steps:**
1. Define your niche and ideal client
2. Set up a simple booking website
3. Reach out to your network for first clients

---

## 2. Content Creation Agency

**The Concept:**
Help businesses create content for social media, blogs, and marketing. Start solo and grow into an agency.

**Why It Fits You:**
Combines creativity with business skills, flexible schedule.

**Startup Requirements:**
- Initial investment: $200-1,000
- Key resources: Computer, design tools, portfolio
- Time to launch: 2-4 weeks

**Revenue Potential:**
- Monthly revenue: $3,000-15,000+
- Can scale by hiring contractors

**First 3 Steps:**
1. Build a portfolio with sample work
2. Choose your specialty (video, writing, graphics)
3. Find first clients on freelance platforms

---

## 3. E-commerce Niche Store

**The Concept:**
Sell curated products in a specific niche through an online store. Use dropshipping or inventory model.

**Why It Fits You:**
Build a business around ${interests || "products you love"}.

**Startup Requirements:**
- Initial investment: $500-2,000
- Key resources: Shopify store, supplier relationships
- Time to launch: 2-3 weeks

**Revenue Potential:**
- Monthly revenue: $1,000-20,000+
- Scalable with advertising and product expansion

**First 3 Steps:**
1. Research and validate your niche
2. Find reliable suppliers
3. Build your store and launch with 10-20 products

---

## 4. Digital Product Business

**The Concept:**
Create and sell digital products like templates, courses, or tools. Passive income potential.

**Why It Fits You:**
Create once, sell repeatedly. Uses your expertise.

**Startup Requirements:**
- Initial investment: $100-500
- Key resources: Content creation tools, payment platform
- Time to launch: 2-4 weeks

**Revenue Potential:**
- Monthly revenue: $500-10,000+
- Highly scalable, mostly passive

**First 3 Steps:**
1. Identify a problem you can solve with a digital product
2. Create a minimum viable product
3. Launch on platforms like Gumroad or your own site

---

## 5. Local Service Business

**The Concept:**
Provide a local service (cleaning, handyman, organizing, pet care) in your area. Start small, hire as you grow.

**Why It Fits You:**
Low startup costs, immediate revenue, community-focused.

**Startup Requirements:**
- Initial investment: $200-1,000
- Key resources: Basic supplies, transportation, phone
- Time to launch: 1 week

**Revenue Potential:**
- Monthly revenue: $2,000-8,000+
- Scalable by hiring employees

**First 3 Steps:**
1. Choose your service and set pricing
2. Create simple marketing materials
3. Get first clients through local advertising`;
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
              <Lightbulb className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-gray-900">Business Idea Generator</h1>
              <p className="text-gray-600 mt-1">Get personalized business ideas based on your skills and interests</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-fit">
              <h2 className="text-xl font-bold tracking-tight text-gray-900 mb-6">Tell Us About You</h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="skills" className="text-sm font-medium text-gray-700">Your Skills & Experience</Label>
                  <Textarea
                    id="skills"
                    placeholder="e.g., Marketing, coding, teaching, sales..."
                    value={formData.skills}
                    onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div>
                  <Label htmlFor="interests" className="text-sm font-medium text-gray-700">Interests & Passions</Label>
                  <Textarea
                    id="interests"
                    placeholder="e.g., Fitness, technology, cooking, pets..."
                    value={formData.interests}
                    onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                    className="mt-1 min-h-[80px]"
                  />
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700">Available Budget</Label>
                  <Select value={formData.budget} onValueChange={(value) => setFormData({ ...formData, budget: value })}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Under $1,000</SelectItem>
                      <SelectItem value="medium">$1,000 - $10,000</SelectItem>
                      <SelectItem value="high">$10,000 - $50,000</SelectItem>
                      <SelectItem value="investment">$50,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm font-medium text-gray-700">Time Commitment</Label>
                  <Select value={formData.timeCommitment} onValueChange={(value) => setFormData({ ...formData, timeCommitment: value })}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="side-hustle">Side Hustle (5-10 hrs/week)</SelectItem>
                      <SelectItem value="part-time">Part-Time (15-25 hrs/week)</SelectItem>
                      <SelectItem value="full-time">Full-Time (40+ hrs/week)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="preferredModel" className="text-sm font-medium text-gray-700">Preferred Business Model</Label>
                  <Input
                    id="preferredModel"
                    placeholder="e.g., Online, Local, Service, Product"
                    value={formData.preferredModel}
                    onChange={(e) => setFormData({ ...formData, preferredModel: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="location" className="text-sm font-medium text-gray-700">Location/Market</Label>
                  <Input
                    id="location"
                    placeholder="e.g., New York, Online/Global"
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
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Generating Ideas...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate Business Ideas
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
                    <RefreshCw className="w-5 h-5 mr-2" />
                    Generate More Ideas
                  </Button>
                )}
              </div>
            </div>

            <div className="md:col-span-3 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-gray-900">Your Business Ideas</h2>
                {generatedIdeas && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    className="flex items-center gap-2"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                    {copied ? "Copied!" : "Copy All"}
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
                  <p className="text-center text-lg">Tell us about your skills and interests<br />to get personalized business ideas</p>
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
        toolName="Business Idea Generator"
        isLoading={isGenerating}
        locale="en"
      />

      <FooterGeneral />
    </div>
  );
}
