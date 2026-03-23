import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Copy, CheckCircle2, MessageSquare, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

const templateCategories = [
  {
    id: "first-contact",
    name: "First Contact",
    templates: [
      {
        title: "Warm Introduction",
        content: `Hi [Name]! 👋

I'm [Your Name] from [Company]. I noticed [specific observation about them or their company].

We help businesses like yours [value proposition].

Would you be open to a quick chat to see if we might be a good fit?`,
      },
      {
        title: "Referral Mention",
        content: `Hi [Name],

[Mutual connection] suggested I reach out to you. They mentioned you might be interested in [topic/solution].

I'd love to share how we've helped similar companies [specific benefit].

Do you have 10 minutes this week for a quick call?`,
      },
      {
        title: "Event Follow-up",
        content: `Hi [Name]! 

Great meeting you at [event name]! I really enjoyed our conversation about [topic].

As promised, here's more info on [what you discussed]: [link or details]

Let me know if you'd like to continue the conversation!`,
      },
    ],
  },
  {
    id: "follow-up",
    name: "Follow-up Messages",
    templates: [
      {
        title: "Gentle Nudge",
        content: `Hi [Name],

Just wanted to follow up on my previous message. I know you're busy!

Is this something you'd like to explore, or should I check back at a better time?`,
      },
      {
        title: "Value-Add Follow-up",
        content: `Hi [Name],

Thought you might find this interesting: [relevant article, case study, or insight].

It relates to what we discussed about [topic]. Let me know if you'd like to chat more!`,
      },
      {
        title: "Final Follow-up",
        content: `Hi [Name],

I haven't heard back, so I'll assume the timing isn't right.

I'll close this out for now, but feel free to reach out anytime if your situation changes. Wishing you all the best! 🙏`,
      },
    ],
  },
  {
    id: "sales",
    name: "Sales Messages",
    templates: [
      {
        title: "Product Demo Offer",
        content: `Hi [Name]! 👋

I wanted to show you how [Product] can help you [specific benefit].

We've helped companies like [similar company] achieve [specific result].

Would you like a quick 15-min demo?`,
      },
      {
        title: "Limited Time Offer",
        content: `Hi [Name],

Quick heads up — we're running a special offer this week: [offer details].

This could be perfect for [their specific situation].

Interested in learning more?`,
      },
      {
        title: "Case Study Share",
        content: `Hi [Name],

Thought you'd find this relevant: We just helped [similar company] achieve [specific result].

Here's the quick summary: [1-2 sentences or link]

Would something similar work for [their company]?`,
      },
    ],
  },
  {
    id: "customer-service",
    name: "Customer Service",
    templates: [
      {
        title: "Order Confirmation",
        content: `Hi [Name]! 🎉

Thanks for your order! Here are your details:
📦 Order #: [number]
📅 Expected delivery: [date]

Track your order here: [link]

Questions? Just reply to this message!`,
      },
      {
        title: "Appointment Reminder",
        content: `Hi [Name],

Just a friendly reminder about your appointment:
📅 Date: [date]
⏰ Time: [time]
📍 Location: [location/link]

Reply YES to confirm or let me know if you need to reschedule.`,
      },
      {
        title: "Feedback Request",
        content: `Hi [Name]! 👋

Hope you're enjoying [product/service]!

We'd love to hear your feedback. Could you take 1 minute to share your thoughts?

[feedback link]

Thanks so much! 🙏`,
      },
    ],
  },
];

export default function WhatsAppTemplates() {
  const [selectedCategory, setSelectedCategory] = useState("first-contact");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [pendingCopyIndex, setPendingCopyIndex] = useState<number | null>(null);
  const [pendingContent, setPendingContent] = useState<string>("");

  const handleCopyClick = (content: string, index: number) => {
    if (!hasUnlocked) {
      setPendingCopyIndex(index);
      setPendingContent(content);
      setShowModal(true);
    } else {
      copyToClipboard(content, index);
    }
  };

  const handleLeadSubmit = async (name: string, email: string) => {
    setIsLoading(true);
    try {
      await apiRequest("POST", "/api/tools/capture-lead", {
        name,
        email,
        toolName: "whatsapp-templates",
        locale: "en",
      });
      setHasUnlocked(true);
      setShowModal(false);
      if (pendingContent && pendingCopyIndex !== null) {
        copyToClipboard(pendingContent, pendingCopyIndex);
      }
    } catch (error) {
      console.error("Lead capture error:", error);
    } finally {
      setIsLoading(false);
      setPendingCopyIndex(null);
      setPendingContent("");
    }
  };

  const copyToClipboard = async (content: string, index: number) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      // Fallback for when clipboard API is not available
      const textArea = document.createElement("textarea");
      textArea.value = content;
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

  const currentCategory = templateCategories.find((c) => c.id === selectedCategory);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f8f6f1" }}>
      <Navbar />
      
      <section className="pt-32 pb-8 px-8">
        <div className="max-w-5xl mx-auto">
          <Link href="/tools" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Free Tools
          </Link>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900">WhatsApp Message Templates</h1>
              <p className="text-gray-600">Ready-to-use templates for sales and customer engagement</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap gap-2 mb-8">
            {templateCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? "bg-gray-900 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentCategory?.templates.map((template, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 border border-gray-100">
                <h3 className="font-semibold text-gray-900 mb-4">{template.title}</h3>
                <div className="bg-gray-50 rounded-xl p-4 mb-4 min-h-[200px]">
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">{template.content}</pre>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => handleCopyClick(template.content, index)}
                  disabled={isLoading && pendingCopyIndex === index}
                >
                  {isLoading && pendingCopyIndex === index ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Loading...
                    </>
                  ) : copiedIndex === index ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 mr-2" />
                      Copy Template
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <LeadCaptureModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setPendingCopyIndex(null);
          setPendingContent("");
        }}
        onSubmit={handleLeadSubmit}
        isLoading={isLoading}
        toolName="WhatsApp Templates"
        locale="en"
      />

      <FooterGeneral />
    </div>
  );
}
