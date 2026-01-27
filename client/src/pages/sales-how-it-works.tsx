import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, ArrowRight, ArrowDown, Database, Zap, CheckCircle, XCircle, Filter, BarChart3, Settings, Mail, Calendar, Play, Sparkles } from "lucide-react";

function PlatformDataTable() {
  const [enrichingRow, setEnrichingRow] = useState(0);
  const [enrichedColumns, setEnrichedColumns] = useState<{[key: number]: string[]}>({});
  
  const leads = [
    { name: "Sarah Chen", company: "Meridian Health", title: "VP Operations", status: "enriching" },
    { name: "Marcus Johnson", company: "TechFlow Inc", title: "Director of IT", status: "pending" },
    { name: "Amanda Ross", company: "CloudScale", title: "Head of Procurement", status: "pending" },
    { name: "David Kim", company: "FinanceHub", title: "CFO", status: "pending" },
    { name: "Lisa Thompson", company: "RetailMax", title: "Operations Lead", status: "pending" },
  ];

  const enrichmentStages = ["Intent Score", "Pain Points", "Timeline", "Ready to Buy"];

  useEffect(() => {
    const timer = setInterval(() => {
      setEnrichingRow(prev => (prev + 1) % leads.length);
      setEnrichedColumns(prev => {
        const newState = { ...prev };
        const currentRow = enrichingRow;
        if (!newState[currentRow]) newState[currentRow] = [];
        if (newState[currentRow].length < enrichmentStages.length) {
          newState[currentRow] = [...enrichmentStages.slice(0, newState[currentRow].length + 1)];
        }
        return newState;
      });
    }, 800);
    return () => clearInterval(timer);
  }, [enrichingRow]);

  return (
    <div className="bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <span className="text-sm font-medium text-gray-700">Lead Enrichment Pipeline</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Processing 2,847 leads
          </span>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Name</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Company</th>
              <th className="text-left px-4 py-3 font-medium text-gray-600">Title</th>
              <th className="text-left px-4 py-3 font-medium text-blue-600 bg-blue-50">
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Intent Score
                </div>
              </th>
              <th className="text-left px-4 py-3 font-medium text-blue-600 bg-blue-50">
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Pain Points
                </div>
              </th>
              <th className="text-left px-4 py-3 font-medium text-blue-600 bg-blue-50">
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  Timeline
                </div>
              </th>
              <th className="text-left px-4 py-3 font-medium text-green-600 bg-green-50">
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" />
                  Ready
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead, i) => (
              <motion.tr 
                key={i} 
                className={`border-b border-gray-100 ${enrichingRow === i ? 'bg-blue-50/50' : ''}`}
                animate={{ backgroundColor: enrichingRow === i ? 'rgba(239, 246, 255, 0.5)' : 'rgba(255, 255, 255, 1)' }}
              >
                <td className="px-4 py-3 font-medium text-gray-900">{lead.name}</td>
                <td className="px-4 py-3 text-gray-600">{lead.company}</td>
                <td className="px-4 py-3 text-gray-600">{lead.title}</td>
                <td className="px-4 py-3">
                  {enrichedColumns[i]?.includes("Intent Score") ? (
                    <motion.span 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700"
                    >
                      {["High", "Medium", "Very High", "Medium", "High"][i]}
                    </motion.span>
                  ) : enrichingRow === i ? (
                    <span className="text-gray-400 text-xs animate-pulse">Analyzing...</span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {enrichedColumns[i]?.includes("Pain Points") ? (
                    <motion.span 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs text-gray-700"
                    >
                      {["High costs", "Slow processes", "Integration issues", "Compliance gaps", "Vendor lock-in"][i]}
                    </motion.span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {enrichedColumns[i]?.includes("Timeline") ? (
                    <motion.span 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-xs text-gray-700"
                    >
                      {["Q2 2026", "This month", "60 days", "Q3 2026", "Immediate"][i]}
                    </motion.span>
                  ) : (
                    <span className="text-gray-300">—</span>
                  )}
                </td>
                <td className="px-4 py-3">
                  {enrichedColumns[i]?.includes("Ready to Buy") ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      {[true, true, false, false, true][i] ? (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          <CheckCircle className="w-3 h-3" /> Yes
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-500">
                          Not yet
                        </span>
                      )}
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

function WorkflowPipeline() {
  const [activeStep, setActiveStep] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { icon: Database, label: "Your Lead List", sublabel: "2,847 contacts", color: "bg-gray-100 text-gray-600" },
    { icon: Zap, label: "Grunt AI Engine", sublabel: "Enriching & analyzing", color: "bg-blue-100 text-blue-600" },
    { icon: Filter, label: "Intent Filtering", sublabel: "143 high-intent found", color: "bg-purple-100 text-purple-600" },
    { icon: Calendar, label: "Your Calendar", sublabel: "Qualified meetings", color: "bg-green-100 text-green-600" },
  ];

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="w-5 h-5 text-gray-500" />
        <span className="font-medium text-gray-700">Automation Pipeline</span>
      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-4">
            <motion.div 
              className={`flex flex-col items-center ${activeStep === i ? 'scale-110' : ''}`}
              animate={{ scale: activeStep === i ? 1.05 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`w-16 h-16 rounded-xl ${step.color} flex items-center justify-center mb-2 ${activeStep === i ? 'ring-2 ring-blue-400 ring-offset-2' : ''}`}>
                <step.icon className="w-7 h-7" />
              </div>
              <p className="text-sm font-medium text-gray-900 text-center">{step.label}</p>
              <p className="text-xs text-gray-500 text-center">{step.sublabel}</p>
            </motion.div>
            {i < steps.length - 1 && (
              <div className="hidden md:block">
                <ArrowRight className={`w-6 h-6 ${activeStep > i ? 'text-blue-500' : 'text-gray-300'}`} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function EnrichmentCard({ icon: Icon, title, before, after, color }: { icon: any, title: string, before: string, after: string, color: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
      <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mb-4`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="space-y-2">
        <div className="flex items-start gap-2">
          <span className="text-xs text-gray-400 w-12 flex-shrink-0 mt-0.5">Before:</span>
          <span className="text-sm text-gray-500">{before}</span>
        </div>
        <div className="flex items-start gap-2">
          <span className="text-xs text-blue-500 w-12 flex-shrink-0 mt-0.5">After:</span>
          <span className="text-sm text-gray-900 font-medium">{after}</span>
        </div>
      </div>
    </div>
  );
}

export default function SalesHowItWorks() {
  return (
    <div className="min-h-screen bg-[#f8f6f1]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Users className="w-4 h-4" />
              For Sales Teams
            </div>
            <h1 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6 leading-tight">
              You have leads.<br />You just can't find the buyers.
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Somewhere in your CRM are people ready to buy. But you can't tell them apart from the ones who'll never convert. So your team wastes time on the wrong leads.
            </p>
          </section>

          <section className="mb-20">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl text-gray-900 mb-3">What if every lead came with context?</h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                Grunt enriches your entire database with buying intent, pain points, and timeline - so you know exactly who to prioritize.
              </p>
            </div>
            <PlatformDataTable />
          </section>

          <section className="mb-20">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl text-gray-900 mb-3">It works while you sleep</h2>
              <p className="text-gray-600 max-w-xl mx-auto">
                A continuous pipeline that processes your leads and surfaces the ones ready for your team.
              </p>
            </div>
            <WorkflowPipeline />
          </section>

          <section className="mb-20">
            <h2 className="font-serif text-2xl text-gray-900 mb-8 text-center">From raw data to actionable intelligence</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <EnrichmentCard 
                icon={Database}
                title="Lead Enrichment"
                before="Name, email, company"
                after="Role, seniority, tech stack, recent funding"
                color="bg-blue-100 text-blue-600"
              />
              <EnrichmentCard 
                icon={BarChart3}
                title="Intent Analysis"
                before="No idea if they're interested"
                after="High intent - evaluating vendors this quarter"
                color="bg-purple-100 text-purple-600"
              />
              <EnrichmentCard 
                icon={Filter}
                title="Priority Scoring"
                before="Same priority for everyone"
                after="Ranked by likelihood to close"
                color="bg-green-100 text-green-600"
              />
            </div>
          </section>

          <section className="mb-20 bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 md:p-12 text-white">
            <h2 className="font-serif text-3xl mb-6">We built this because we needed it</h2>
            <p className="text-blue-100 max-w-3xl mb-6 leading-relaxed">
              We had the same problem. Thousands of leads in our CRM. Some were ready to buy - we just couldn't find them fast enough. By the time we reached out, they'd already talked to someone else.
            </p>
            <p className="text-blue-100 max-w-3xl mb-6 leading-relaxed">
              We tried hiring more SDRs. We tried better outreach sequences. Nothing worked until we built a system that could process our entire database and tell us exactly who to focus on.
            </p>
            <p className="text-white font-medium">
              That's Grunt. Not another outreach tool. A system that finds the buyers hiding in your data.
            </p>
          </section>

          <section className="mb-20">
            <h2 className="font-serif text-2xl text-gray-900 mb-8 text-center">What changes when you use Grunt</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-100 rounded-2xl p-6 border border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                  <XCircle className="w-6 h-6 text-gray-400" />
                  <h3 className="font-semibold text-gray-700">Before</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Your team works through leads randomly</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Most outreach gets no response</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>You find out too late when someone was ready</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-600">
                    <span className="text-gray-400 mt-0.5">•</span>
                    <span>Deals slip to competitors with better timing</span>
                  </li>
                </ul>
              </div>
              <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <h3 className="font-semibold text-gray-900">After</h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Your team focuses on high-intent leads first</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Outreach lands when people are actually looking</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>You know who's ready before they tell you</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">•</span>
                    <span>Your timing becomes your competitive advantage</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="text-center">
            <h2 className="font-serif text-2xl text-gray-900 mb-4">See it in action</h2>
            <p className="text-gray-600 mb-8">Explore real scenarios where Grunt transforms raw leads into closed deals.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/sales/use-cases">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8">
                  See Use Cases
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/sales">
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
