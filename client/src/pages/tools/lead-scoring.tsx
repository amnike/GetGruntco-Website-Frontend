import { useState } from "react";
import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Target, CheckCircle2, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { LeadCaptureModal } from "@/components/lead-capture-modal";
import { apiRequest } from "@/lib/queryClient";

const scoringCriteria = [
  {
    category: "Demographics",
    items: [
      { id: "company-size", label: "Company size matches ICP", points: 15 },
      { id: "industry", label: "Industry matches target market", points: 15 },
      { id: "job-title", label: "Decision-maker job title", points: 20 },
      { id: "location", label: "Located in target geography", points: 10 },
    ],
  },
  {
    category: "Behavior",
    items: [
      { id: "website-visit", label: "Visited website multiple times", points: 10 },
      { id: "pricing-page", label: "Viewed pricing page", points: 15 },
      { id: "content-download", label: "Downloaded content/resources", points: 10 },
      { id: "email-open", label: "Opened emails (3+ times)", points: 5 },
      { id: "email-click", label: "Clicked links in emails", points: 10 },
    ],
  },
  {
    category: "Engagement",
    items: [
      { id: "demo-request", label: "Requested a demo", points: 25 },
      { id: "trial-signup", label: "Signed up for free trial", points: 25 },
      { id: "webinar", label: "Attended webinar/event", points: 15 },
      { id: "replied", label: "Replied to outreach", points: 20 },
      { id: "social", label: "Engaged on social media", points: 5 },
    ],
  },
  {
    category: "Timing",
    items: [
      { id: "budget", label: "Confirmed budget availability", points: 20 },
      { id: "timeline", label: "Active buying timeline (< 3 months)", points: 20 },
      { id: "pain", label: "Expressed specific pain point", points: 15 },
      { id: "competitor", label: "Evaluating competitors", points: 10 },
    ],
  },
];

export default function LeadScoringCalculator() {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnlocked, setHasUnlocked] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleCalculateClick = () => {
    if (!hasUnlocked) {
      setShowModal(true);
    } else {
      setShowResults(true);
    }
  };

  const handleLeadSubmit = async (name: string, email: string) => {
    setIsLoading(true);
    try {
      await apiRequest("POST", "/api/tools/capture-lead", {
        name,
        email,
        toolName: "lead-scoring",
        locale: "en",
      });
      setHasUnlocked(true);
      setShowModal(false);
      setShowResults(true);
    } catch (error) {
      console.error("Lead capture error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const totalScore = scoringCriteria
    .flatMap((c) => c.items)
    .filter((item) => selectedItems.includes(item.id))
    .reduce((sum, item) => sum + item.points, 0);

  const maxScore = scoringCriteria
    .flatMap((c) => c.items)
    .reduce((sum, item) => sum + item.points, 0);

  const getLeadGrade = () => {
    const percentage = (totalScore / maxScore) * 100;
    if (percentage >= 75) return { grade: "A", label: "Hot Lead", color: "text-emerald-600", bg: "bg-emerald-100" };
    if (percentage >= 50) return { grade: "B", label: "Warm Lead", color: "text-amber-600", bg: "bg-amber-100" };
    if (percentage >= 25) return { grade: "C", label: "Cool Lead", color: "text-blue-600", bg: "bg-blue-100" };
    return { grade: "D", label: "Cold Lead", color: "text-gray-600", bg: "bg-gray-100" };
  };

  const gradeInfo = getLeadGrade();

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
            <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
              <Target className="w-6 h-6 text-rose-600" />
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-3xl md:text-4xl text-gray-900">Lead Scoring Calculator</h1>
              <p className="text-gray-600">Score and prioritize leads based on key criteria</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {scoringCriteria.map((category) => (
                <div key={category.category} className="bg-white rounded-2xl p-6 border border-gray-100">
                  <h2 className="font-semibold text-lg mb-4">{category.category}</h2>
                  <div className="space-y-3">
                    {category.items.map((item) => {
                      const isSelected = selectedItems.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          onClick={() => toggleItem(item.id)}
                          className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                            isSelected
                              ? "border-emerald-300 bg-emerald-50"
                              : "border-gray-100 hover:border-gray-200 bg-gray-50"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                isSelected
                                  ? "border-emerald-500 bg-emerald-500"
                                  : "border-gray-300"
                              }`}
                            >
                              {isSelected && <CheckCircle2 className="w-3 h-3 text-white" />}
                            </div>
                            <span className={isSelected ? "text-gray-900" : "text-gray-700"}>
                              {item.label}
                            </span>
                          </div>
                          <span
                            className={`text-sm font-medium ${
                              isSelected ? "text-emerald-600" : "text-gray-400"
                            }`}
                          >
                            +{item.points} pts
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              <Button 
                onClick={handleCalculateClick} 
                className="w-full bg-gray-900 hover:bg-gray-800 py-6 text-lg"
                disabled={isLoading || selectedItems.length === 0}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Loading...
                  </>
                ) : (
                  <>
                    <Target className="w-5 h-5 mr-2" />
                    Calculate Lead Score
                  </>
                )}
              </Button>
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 border border-gray-100 sticky top-24">
                <h2 className="font-semibold text-lg mb-6">Lead Score</h2>
                
                {showResults && hasUnlocked ? (
                  <>
                    <div className="text-center mb-6">
                      <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${gradeInfo.bg} mb-4`}>
                        <span className={`text-4xl font-bold ${gradeInfo.color}`}>{gradeInfo.grade}</span>
                      </div>
                      <p className={`font-semibold ${gradeInfo.color}`}>{gradeInfo.label}</p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-600">Total Score</span>
                          <span className="font-semibold">{totalScore} / {maxScore}</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-3">
                          <div
                            className={`h-3 rounded-full transition-all ${
                              gradeInfo.grade === "A"
                                ? "bg-emerald-500"
                                : gradeInfo.grade === "B"
                                ? "bg-amber-500"
                                : gradeInfo.grade === "C"
                                ? "bg-blue-500"
                                : "bg-gray-400"
                            }`}
                            style={{ width: `${(totalScore / maxScore) * 100}%` }}
                          />
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-100">
                        <p className="text-sm text-gray-600 mb-4">
                          {gradeInfo.grade === "A" && "This lead is ready to buy. Prioritize immediate outreach!"}
                          {gradeInfo.grade === "B" && "Good potential. Schedule a discovery call soon."}
                          {gradeInfo.grade === "C" && "Needs nurturing. Add to drip campaign."}
                          {gradeInfo.grade === "D" && "Not qualified yet. Continue awareness campaigns."}
                        </p>
                      </div>

                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                          setSelectedItems([]);
                          setShowResults(false);
                        }}
                      >
                        Reset Score
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 mb-4">
                      <span className="text-4xl font-bold text-gray-300">?</span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      Select criteria and click "Calculate Lead Score" to see results
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <LeadCaptureModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleLeadSubmit}
        isLoading={isLoading}
        toolName="Lead Scoring Calculator"
        locale="en"
      />

      <FooterGeneral />
    </div>
  );
}
