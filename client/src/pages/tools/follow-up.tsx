import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Copy, CheckCircle2, FileText, ChevronDown, ChevronUp, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

const sequences = [
  {
    id: "post-demo",
    name: "Post-Demo Follow-up",
    description: "For leads who attended a demo but haven't decided yet",
    emails: [
      {
        day: "Day 1",
        subject: "Great chatting with you!",
        content: `Hi [Name],

Thanks for taking the time to see [Product] in action today!

As promised, here are the key points we covered:
• [Key feature 1]
• [Key feature 2]
• [Key feature 3]

I've attached [relevant resource] that I think you'll find helpful.

What questions came up after our call? Happy to address anything.

Best,
[Your Name]`,
      },
      {
        day: "Day 3",
        subject: "Quick question",
        content: `Hi [Name],

Had a chance to think about what we discussed?

I wanted to share this case study from [similar company] — they saw [specific result] within [timeframe].

[Link to case study]

Would love to hear your thoughts!

[Your Name]`,
      },
      {
        day: "Day 7",
        subject: "Still interested?",
        content: `Hi [Name],

I know things get busy, so I wanted to check in.

Is [Product] still on your radar, or has something changed on your end?

Either way, I'd love to know so I can help or stop filling your inbox 😊

[Your Name]`,
      },
      {
        day: "Day 14",
        subject: "Before I close your file...",
        content: `Hi [Name],

I haven't heard back, so I'm guessing the timing might not be right.

I'll close out your file for now, but if things change, just reply and we'll pick up where we left off.

Wishing you the best!

[Your Name]`,
      },
    ],
  },
  {
    id: "cold-outreach",
    name: "Cold Outreach Sequence",
    description: "For reaching out to new prospects who don't know you yet",
    emails: [
      {
        day: "Day 1",
        subject: "Quick question about [Company]",
        content: `Hi [Name],

I noticed [specific observation about their company].

We help [target audience] [achieve specific outcome]. Companies like [similar company] have seen [specific result].

Would you be open to a quick 15-minute call to see if this could help [Company]?

Best,
[Your Name]`,
      },
      {
        day: "Day 4",
        subject: "Following up",
        content: `Hi [Name],

Just wanted to make sure my last message didn't get lost in your inbox.

I thought you might find this interesting: [relevant insight or stat about their industry].

Worth a quick chat?

[Your Name]`,
      },
      {
        day: "Day 8",
        subject: "Thought you'd find this useful",
        content: `Hi [Name],

I came across this [article/resource] and immediately thought of [Company]:

[Link]

It covers [topic relevant to their challenges]. Let me know if you'd like to discuss how this applies to your situation.

[Your Name]`,
      },
      {
        day: "Day 15",
        subject: "Am I barking up the wrong tree?",
        content: `Hi [Name],

I've reached out a few times but haven't heard back. Totally understand if the timing isn't right or this isn't a priority.

If there's someone else at [Company] who handles [relevant area], I'd appreciate a point in the right direction.

Either way, I'll stop reaching out for now. Thanks for your time!

[Your Name]`,
      },
    ],
  },
  {
    id: "event-followup",
    name: "Event/Webinar Follow-up",
    description: "For leads who attended your event or webinar",
    emails: [
      {
        day: "Day 1",
        subject: "Thanks for joining us!",
        content: `Hi [Name],

Thanks for attending [Event Name]!

Here's what you requested:
• Recording: [link]
• Slides: [link]
• Resources mentioned: [link]

What was your biggest takeaway? I'd love to hear!

Best,
[Your Name]`,
      },
      {
        day: "Day 3",
        subject: "Your personalized next step",
        content: `Hi [Name],

Based on what we covered in [Event Name], I thought you might be interested in [specific resource or offer].

[Link or details]

Would you like to explore how this applies to [their specific situation]?

[Your Name]`,
      },
      {
        day: "Day 7",
        subject: "Quick check-in",
        content: `Hi [Name],

Hope you found [Event Name] valuable!

I wanted to check if you had any questions about [topic covered] or if there's anything specific you'd like to dive deeper into.

Happy to hop on a quick call if helpful.

[Your Name]`,
      },
    ],
  },
];

export default function FollowUpSequences() {
  const [selectedSequence, setSelectedSequence] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [expandedEmail, setExpandedEmail] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [pendingCopyId, setPendingCopyId] = useState<string | null>(null);
  const [pendingContent, setPendingContent] = useState<string>("");

  const handleCopyClick = (content: string, id: string) => {
    if (!hasUnlocked) {
      setPendingCopyId(id);
      setPendingContent(content);
      setShowModal(true);
    } else {
      copyToClipboard(content, id);
    }
  };

  const handleLeadSubmit = async (name: string, email: string) => {
    setIsLoading(true);
    try {
      await apiRequest("POST", "/api/tools/capture-lead", {
        name,
        email,
        toolName: "follow-up-sequences",
        locale: "en",
      });
      setHasUnlocked(true);
      setShowModal(false);
      if (pendingContent && pendingCopyId) {
        copyToClipboard(pendingContent, pendingCopyId);
      }
    } catch (error) {
      console.error("Lead capture error:", error);
    } finally {
      setIsLoading(false);
      setPendingCopyId(null);
      setPendingContent("");
    }
  };

  const copyToClipboard = async (content: string, id: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedIndex(id);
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
        setCopiedIndex(id);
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
        <div className="max-w-5xl mx-auto">
          <Link href="/tools" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Free Tools
          </Link>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900">Follow-up Sequence Builder</h1>
              <p className="text-gray-600">Pre-built email sequences that nurture leads and close deals</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {sequences.map((seq) => (
              <button
                key={seq.id}
                onClick={() => setSelectedSequence(selectedSequence === seq.id ? null : seq.id)}
                className={`text-left bg-white rounded-2xl p-6 border transition-all ${
                  selectedSequence === seq.id
                    ? "border-gray-900 shadow-lg"
                    : "border-gray-100 hover:border-gray-300"
                }`}
              >
                <h3 className="font-semibold text-gray-900 mb-2">{seq.name}</h3>
                <p className="text-gray-600 text-sm mb-3">{seq.description}</p>
                <p className="text-xs text-gray-400">{seq.emails.length} emails in sequence</p>
              </button>
            ))}
          </div>

          {selectedSequence && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100">
              <h2 className="font-semibold text-lg mb-6">
                {sequences.find((s) => s.id === selectedSequence)?.name} — Email Sequence
              </h2>
              
              <div className="space-y-4">
                {sequences
                  .find((s) => s.id === selectedSequence)
                  ?.emails.map((email, index) => {
                    const emailId = `${selectedSequence}-${index}`;
                    const isExpanded = expandedEmail === emailId;
                    
                    return (
                      <div key={index} className="border border-gray-100 rounded-xl overflow-hidden">
                        <button
                          onClick={() => setExpandedEmail(isExpanded ? null : emailId)}
                          className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
                        >
                          <div className="flex items-center gap-4">
                            <span className="text-xs font-medium bg-gray-100 px-2 py-1 rounded">
                              {email.day}
                            </span>
                            <span className="font-medium text-gray-900">{email.subject}</span>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-gray-400" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400" />
                          )}
                        </button>
                        
                        {isExpanded && (
                          <div className="p-4 pt-0">
                            <div className="bg-gray-50 rounded-xl p-4 mb-3">
                              <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans">
                                {email.content}
                              </pre>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleCopyClick(email.content, emailId)}
                              disabled={isLoading && pendingCopyId === emailId}
                            >
                              {isLoading && pendingCopyId === emailId ? (
                                <>
                                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                  Loading...
                                </>
                              ) : copiedIndex === emailId ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4 mr-2 text-green-600" />
                                  Copied!
                                </>
                              ) : (
                                <>
                                  <Copy className="w-4 h-4 mr-2" />
                                  Copy Email
                                </>
                              )}
                            </Button>
                          </div>
                        )}
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      </section>

      <LeadCaptureModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setPendingCopyId(null);
          setPendingContent("");
        }}
        onSubmit={handleLeadSubmit}
        isLoading={isLoading}
        toolName="Follow-up Sequences"
        locale="en"
      />

      <FooterGeneral />
    </div>
  );
}
