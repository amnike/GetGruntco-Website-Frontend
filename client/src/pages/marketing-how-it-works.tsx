import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Megaphone, ArrowRight, ArrowDown, Database, Zap, CheckCircle, XCircle, BarChart3, Settings, FileText, Lightbulb, Target, Users, Sparkles, TrendingUp } from "lucide-react";

function InsightsDataTable() {
  const [processingRow, setProcessingRow] = useState(0);
  const [analyzedRows, setAnalyzedRows] = useState<{[key: number]: string[]}>({});
  
  const responses = [
    { segment: "Power Users", count: "847", sentiment: "analyzing" },
    { segment: "New Customers", count: "1,203", sentiment: "pending" },
    { segment: "Churned Users", count: "312", sentiment: "pending" },
    { segment: "Enterprise", count: "89", sentiment: "pending" },
    { segment: "SMB", count: "1,567", sentiment: "pending" },
  ];

  const analysisStages = ["Sentiment", "Key Themes", "Pain Points", "Opportunities"];

  useEffect(() => {
    const timer = setInterval(() => {
      setProcessingRow(prev => (prev + 1) % responses.length);
      setAnalyzedRows(prev => {
        const newState = { ...prev };
        const currentRow = processingRow;
        if (!newState[currentRow]) newState[currentRow] = [];
        if (newState[currentRow].length < analysisStages.length) {
          newState[currentRow] = [...analysisStages.slice(0, newState[currentRow].length + 1)];
        }
        return newState;
      });
    }, 900);
    return () => clearInterval(timer);
  }, [processingRow]);

  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <span className="text-sm font-medium text-gray-700">Customer Insights Analysis</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
            Analyzing 4,018 responses
          </span>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Segment</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Responses</th>
              <th className="text-left px-4 py-3 font-medium text-purple-600 bg-purple-50">
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Sentiment
                </div>
              </th>
              <th className="text-left px-4 py-3 font-medium text-purple-600 bg-purple-50">
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Key Themes
                </div>
              </th>
              <th className="text-left px-4 py-3 font-medium text-purple-600 bg-purple-50">
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Pain Points
                </div>
              </th>
              <th className="text-left px-4 py-3 font-medium text-green-600 bg-green-50">
                <div className="flex items-center gap-1">
                  <Lightbulb className="w-3 h-3" />
                  Opportunities
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {responses.map((response, i) => (
              <motion.tr 
                key={i} 
                className={`border-b border-gray-100 ${processingRow === i ? 'bg-purple-50/50' : ''}`}
                animate={{ backgroundColor: processingRow === i ? 'rgba(250, 245, 255, 0.5)' : 'rgba(255, 255, 255, 1)' }}
              >
                <td className="px-4 py-3 font-medium text-gray-900">{response.segment}</td>
                <td className="px-4 py-3 text-gray-600">{response.count}</td>
                <td className="px-4 py-3">
                  {analyzedRows[i]?.includes("Sentiment") ? (
                    <motion.span 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        ["bg-green-100 text-green-700", "bg-yellow-100 text-yellow-700", "bg-red-100 text-red-700", "bg-green-100 text-green-700", "bg-yellow-100 text-yellow-700"][i]
                      }`}
                    >
                      {["Positive", "Mixed", "Frustrated", "Very Positive", "Neutral"][i]}
                    </motion.span>
                  ) : processingRow === i ? (
                    <span className="text-gray-400 text-xs animate-pulse">Analyzing...</span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {analyzedRows[i]?.includes("Key Themes") ? (
                    <motion.span 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs text-gray-700"
                    >
                      {["Speed, reliability", "Onboarding, support", "Pricing, billing", "Integration, scale", "Ease of use"][i]}
                    </motion.span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {analyzedRows[i]?.includes("Pain Points") ? (
                    <motion.span 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs text-gray-700"
                    >
                      {["Feature requests", "Learning curve", "No refund policy", "API limits", "Mobile app"][i]}
                    </motion.span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {analyzedRows[i]?.includes("Opportunities") ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                        <Lightbulb className="w-3 h-3" />
                        {["Upsell", "Tutorial series", "Win-back campaign", "Enterprise tier", "Mobile-first messaging"][i]}
                      </span>
                    </motion.div>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ResearchPipeline() {
  const [activeStep, setActiveStep] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { icon: Users, label: "Your Customers", sublabel: "4,018 in database", color: "bg-gray-100 text-gray-600" },
    { icon: Zap, label: "Grunt AI Research", sublabel: "Gathering insights", color: "bg-purple-100 text-purple-600" },
    { icon: Target, label: "Pattern Detection", sublabel: "12 themes identified", color: "bg-blue-100 text-blue-600" },
    { icon: FileText, label: "Strategic Insights", sublabel: "Actionable report", color: "bg-green-100 text-green-600" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="w-5 h-5 text-gray-500" />
        <span className="font-medium text-gray-700">Research Pipeline</span>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-4">
            <motion.div 
              className={`flex flex-col items-center ${activeStep === i ? 'scale-110' : ''}`}
              animate={{ scale: activeStep === i ? 1.05 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`w-16 h-16 rounded-xl ${step.color} flex items-center justify-center mb-2 ${activeStep === i ? 'ring-2 ring-purple-400 ring-offset-2' : ''}`}>
                <step.icon className="w-7 h-7" />
              </div>
              <p className="text-sm font-medium text-gray-900 text-center">{step.label}</p>
              <p className="text-xs text-gray-500 text-center">{step.sublabel}</p>
            </motion.div>
            {i < steps.length - 1 && (
              <div className="hidden md:block">
                <ArrowRight className={`w-6 h-6 ${activeStep > i ? 'text-purple-500' : 'text-gray-300'}`} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function InsightCard({ icon: Icon, title, description, insight, color }: { icon: any, title: string, description: string, insight: string, color: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mb-4`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600 mb-4">{description}</p>
      <div className="bg-purple-50 rounded-lg p-3 border border-purple-100">
        <p className="text-xs text-purple-600 font-medium mb-1">Insight discovered:</p>
        <p className="text-sm text-gray-800">"{insight}"</p>
      </div>
    </div>
  );
}

export default function MarketingHowItWorks() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Megaphone className="w-4 h-4" />
              For Marketing Teams
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              You have customers.<br />You just don't know what they think.
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              They bought from you. They use your product. But when it comes to why they chose you, what they really want, what would make them stay - you're guessing.
            </p>
          </section>

          <section className="mb-20">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl text-gray-900 mb-3">What if you could hear from thousands of customers at once?</h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Grunt analyzes your entire customer base and extracts the insights that drive real decisions.
              </p>
            </div>
            <InsightsDataTable />
          </section>

          <section className="mb-20">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl text-gray-900 mb-3">A continuous research engine</h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Not a one-time survey. An ongoing system that keeps you connected to what customers actually think.
              </p>
            </div>
            <ResearchPipeline />
          </section>

          <section className="mb-20">
            <h2 className="font-serif text-2xl text-gray-900 mb-8 text-center">The insights that change everything</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <InsightCard 
                icon={Target}
                title="Positioning Clarity"
                description="Understand how customers describe you - in their own words."
                insight="They don't say 'AI-powered' - they say 'finally something that works'"
                color="bg-purple-100 text-purple-600"
              />
              <InsightCard 
                icon={TrendingUp}
                title="Feature Priority"
                description="Know what they actually want, not what you assume they want."
                insight="Mobile app mentions 4x more than API - that's our next build"
                color="bg-blue-100 text-blue-600"
              />
              <InsightCard 
                icon={BarChart3}
                title="Churn Signals"
                description="Catch problems before they become cancellations."
                insight="Billing confusion is a theme in 67% of frustrated responses"
                color="bg-green-100 text-green-600"
              />
            </div>
          </section>

          <section className="mb-20 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12 text-white">
            <h2 className="font-serif text-3xl mb-6">We learned this building Grunt</h2>
            <p className="text-gray-300 max-w-3xl mb-6 leading-relaxed">
              We spent months building features nobody used. Writing copy that didn't resonate. We thought we understood our customers. We didn't.
            </p>
            <p className="text-gray-300 max-w-3xl mb-6 leading-relaxed">
              When we finally built a system to actually listen at scale - to process thousands of customer responses and find the patterns - everything changed. We stopped guessing. We started knowing.
            </p>
            <p className="text-white font-medium">
              That's why we're giving you the same capability. So you can skip the months of guessing and go straight to understanding.
            </p>
          </section>

          <section className="mb-20">
            <h2 className="font-serif text-2xl text-gray-900 mb-8 text-center">Before and after Grunt</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-100 rounded-2xl p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="w-6 h-6 text-gray-400" />
                  <h3 className="font-semibold text-gray-700">Before</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Rely on a handful of customer interviews</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Surveys with 3% response rates</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Weeks to synthesize qualitative data</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Product decisions based on gut feeling</span>
                  </li>
                </ul>
              </div>
              <div className="bg-purple-50 rounded-2xl p-6 border border-purple-200">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-6 h-6 text-purple-500" />
                  <h3 className="font-semibold text-gray-900">After</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-purple-500 mt-0.5">•</span>
                    <span>Insights from your entire customer base</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-purple-500 mt-0.5">•</span>
                    <span>Continuous feedback loop, not point-in-time</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-purple-500 mt-0.5">•</span>
                    <span>Patterns surfaced automatically in real-time</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-purple-500 mt-0.5">•</span>
                    <span>Decisions backed by customer evidence</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-serif text-2xl text-gray-900 mb-4">See it in action</h2>
            <p className="text-gray-600 mb-8">Explore real scenarios where Grunt transforms customer data into strategic insights.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/marketing/use-cases">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-8">
                  See Use Cases
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/marketing">
                <Button size="lg" variant="outline" className="rounded-xl px-8">
                  Back to Overview
                </Button>
              </Link>
            </div>
          </section>
        </div>
      </main>

      <FooterGeneral />
    </div>
  );
}
