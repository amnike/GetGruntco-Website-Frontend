import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, PenTool, Upload, Send, CheckCircle2, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

export default function SignDocument() {
  const [formData, setFormData] = useState({
    documentName: "",
    signerName: "",
    signerEmail: "",
  });
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmitClick = () => {
    if (!hasUnlocked) {
      setShowModal(true);
    } else {
      submitDocument();
    }
  };

  const handleLeadSubmit = async (name: string, email: string) => {
    setIsSubmitting(true);
    try {
      await apiRequest("POST", "/api/tools/capture-lead", {
        name,
        email,
        toolName: "sign-document",
        locale: "en",
      });
      setHasUnlocked(true);
      setShowModal(false);
      await submitDocument();
    } catch (error) {
      console.error("Lead capture error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitDocument = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  const isFormValid = formData.documentName && formData.signerName && formData.signerEmail;

  return (
    <div className="min-h-screen bg-[#f8f6f1]" dir="ltr">
      <Navbar />
      
      <main className="pt-32 pb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/tools" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Tools
          </Link>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-violet-100 rounded-xl flex items-center justify-center">
                <PenTool className="w-7 h-7 text-violet-600" />
              </div>
              <div>
                <h1 className="font-bold tracking-tight text-2xl text-gray-900">Sign Document</h1>
                <p className="text-gray-600">Send documents for electronic signatures</p>
              </div>
            </div>

            {!isSubmitted ? (
              <div className="space-y-6">
                <div>
                  <Label htmlFor="documentName" className="text-gray-700">Document Name</Label>
                  <Input
                    id="documentName"
                    placeholder="e.g., Service Agreement"
                    value={formData.documentName}
                    onChange={(e) => setFormData({ ...formData, documentName: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                  <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 mb-2">Upload your document</p>
                  <p className="text-sm text-gray-400">PDF, DOC, or DOCX (Coming soon)</p>
                </div>

                <div>
                  <Label htmlFor="signerName" className="text-gray-700">Signer's Name</Label>
                  <Input
                    id="signerName"
                    placeholder="John Smith"
                    value={formData.signerName}
                    onChange={(e) => setFormData({ ...formData, signerName: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="signerEmail" className="text-gray-700">Signer's Email</Label>
                  <Input
                    id="signerEmail"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.signerEmail}
                    onChange={(e) => setFormData({ ...formData, signerEmail: e.target.value })}
                    className="mt-1"
                  />
                </div>

                <Button
                  onClick={handleSubmitClick}
                  disabled={!isFormValid || isSubmitting}
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send for Signature
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="font-bold tracking-tight text-2xl text-gray-900 mb-2">Document Sent!</h2>
                <p className="text-gray-600 mb-6">
                  We've sent the document to {formData.signerEmail} for signature.
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  This is a demo. Full e-signature functionality coming soon!
                </p>
                <Button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({ documentName: "", signerName: "", signerEmail: "" });
                  }}
                  variant="outline"
                >
                  Send Another Document
                </Button>
              </div>
            )}
          </div>

          <div className="bg-violet-50 rounded-xl p-6 border border-violet-100">
            <h3 className="font-medium text-gray-900 mb-2">Why e-signatures?</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>• Close deals faster with instant signing</li>
              <li>• Legally binding in most countries</li>
              <li>• Track document status in real-time</li>
              <li>• Reduce paper waste and storage costs</li>
            </ul>
          </div>
        </div>
      </main>
      
      <FooterGeneral />
      
      <LeadCaptureModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleLeadSubmit}
        toolName="Sign Document"
        isLoading={isSubmitting}
      />
    </div>
  );
}
