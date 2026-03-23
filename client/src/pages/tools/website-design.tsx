import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Globe, Sparkles, Loader2, CheckCircle2, ExternalLink } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

interface DesignConcept {
  style: string;
  colorScheme: string[];
  layout: string;
  features: string[];
  mockupDescription: string;
}

export default function WebsiteDesign() {
  const [formData, setFormData] = useState({
    businessName: "",
    industry: "",
    description: "",
    style: "modern",
  });
  const [designConcept, setDesignConcept] = useState<DesignConcept | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);

  const handleGenerateClick = () => {
    if (!hasUnlocked) {
      setShowModal(true);
    } else {
      generateDesign();
    }
  };

  const handleLeadSubmit = async (name: string, email: string) => {
    setIsGenerating(true);
    try {
      await apiRequest("POST", "/api/tools/capture-lead", {
        name,
        email,
        toolName: "website-design",
        locale: "en",
      });
      setHasUnlocked(true);
      setShowModal(false);
      await generateDesign();
    } catch (error) {
      console.error("Lead capture error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateDesign = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 2000));

    const styles: Record<string, DesignConcept> = {
      modern: {
        style: "Modern Minimalist",
        colorScheme: ["#1a1a2e", "#16213e", "#0f3460", "#e94560"],
        layout: "Clean single-column hero with bold typography, card-based sections, and subtle animations",
        features: ["Full-width hero section", "Floating navigation", "Card-based services", "Testimonial slider", "Contact form with map"],
        mockupDescription: "A sleek, dark-themed website with vibrant accent colors. The hero section features your business name in large serif typography with a gradient background."
      },
      professional: {
        style: "Corporate Professional",
        colorScheme: ["#2c3e50", "#34495e", "#3498db", "#ecf0f1"],
        layout: "Traditional multi-section layout with clear hierarchy and trust indicators",
        features: ["Logo-centered navigation", "About section with team photos", "Services grid", "Client logos", "Professional footer"],
        mockupDescription: "A trustworthy corporate design with blue accents. Clean white sections separated by subtle dividers, featuring professional photography placeholders."
      },
      creative: {
        style: "Bold Creative",
        colorScheme: ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96e6a1"],
        layout: "Asymmetrical design with overlapping elements and dynamic scroll effects",
        features: ["Animated hero", "Portfolio gallery", "Creative testimonials", "Interactive elements", "Unique footer design"],
        mockupDescription: "An eye-catching design with vibrant colors and playful asymmetry. Features overlapping images, bold typography, and smooth scroll animations."
      },
      elegant: {
        style: "Elegant Luxury",
        colorScheme: ["#1a1a1a", "#d4af37", "#f5f5dc", "#8b7355"],
        layout: "Sophisticated design with generous whitespace and refined typography",
        features: ["Full-screen imagery", "Serif typography", "Subtle gold accents", "Elegant transitions", "Premium feel"],
        mockupDescription: "A luxurious design with black and gold accents. Large, high-quality imagery with sophisticated serif fonts and refined spacing throughout."
      },
    };

    setDesignConcept(styles[formData.style] || styles.modern);
    setIsGenerating(false);
  };

  const isFormValid = formData.businessName && formData.industry;

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Tools
          </Link>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-sky-100 rounded-xl flex items-center justify-center">
                <Globe className="w-7 h-7 text-sky-600" />
              </div>
              <div>
                <h1 className="font-bold tracking-tight text-2xl text-gray-900">Free Website Design</h1>
                <p className="text-gray-600">Get a professional design concept for your business</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="businessName" className="text-gray-700">Business Name</Label>
                  <Input
                    id="businessName"
                    placeholder="Your Business Name"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="industry" className="text-gray-700">Industry</Label>
                  <Input
                    id="industry"
                    placeholder="e.g., Dental, Real Estate, Retail"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="mt-1"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description" className="text-gray-700">Brief Description (optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Tell us about your business and what you want to achieve with your website..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="mt-1"
                  rows={3}
                />
              </div>

              <div>
                <Label className="text-gray-700">Design Style</Label>
                <Select value={formData.style} onValueChange={(value) => setFormData({ ...formData, style: value })}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="modern">Modern Minimalist</SelectItem>
                    <SelectItem value="professional">Corporate Professional</SelectItem>
                    <SelectItem value="creative">Bold Creative</SelectItem>
                    <SelectItem value="elegant">Elegant Luxury</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={handleGenerateClick}
                disabled={!isFormValid || isGenerating}
                className="w-full bg-sky-600 hover:bg-sky-700 text-white"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Generating Design Concept...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Design Concept
                  </>
                )}
              </Button>
            </div>
          </div>

          {designConcept && (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
              <div className="flex items-center gap-2 mb-6">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <h2 className="font-bold tracking-tight text-xl text-gray-900">Your Design Concept</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Style</h3>
                  <p className="text-lg text-gray-900">{designConcept.style}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Color Palette</h3>
                  <div className="flex gap-2">
                    {designConcept.colorScheme.map((color, i) => (
                      <div key={i} className="flex flex-col items-center gap-1">
                        <div 
                          className="w-12 h-12 rounded-lg shadow-sm border border-gray-200" 
                          style={{ backgroundColor: color }}
                        />
                        <span className="text-xs text-gray-500">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Layout</h3>
                  <p className="text-gray-700">{designConcept.layout}</p>
                </div>

                <div>
                  <h3 className="text-sm font-medium text-gray-500 mb-2">Key Features</h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {designConcept.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2 text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-sky-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-sky-50 rounded-xl p-4 border border-sky-100">
                  <h3 className="text-sm font-medium text-gray-900 mb-2">Design Description</h3>
                  <p className="text-gray-600 text-sm">{designConcept.mockupDescription}</p>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-600 mb-4">
                    Like this concept? Let us build it for you!
                  </p>
                  <Link href="/#demo-section">
                    <Button className="bg-primary hover:bg-primary/90">
                      Get Started <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <FooterGeneral />
      
      <LeadCaptureModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleLeadSubmit}
        toolName="Website Design"
        isLoading={isGenerating}
      />
    </div>
  );
}
