import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Upload, MessageSquare, Users, Filter, Sparkles, ArrowRight, Check, Target, CheckCircle, XCircle, Clock } from "lucide-react";
import { SiHubspot, SiSalesforce, SiZoho, SiNotion, SiAirtable, SiShopify, SiMailchimp, SiZendesk } from "react-icons/si";

const crmLogos = [
  { name: "HubSpot", Icon: SiHubspot, color: "#FF7A59" },
  { name: "Salesforce", Icon: SiSalesforce, color: "#00A1E0" },
  { name: "Zoho", Icon: SiZoho, color: "#C8202B" },
  { name: "Zendesk", Icon: SiZendesk, color: "#03363D" },
  { name: "Notion", Icon: SiNotion, color: "#000000" },
  { name: "Airtable", Icon: SiAirtable, color: "#18BFFF" },
  { name: "Shopify", Icon: SiShopify, color: "#7AB55C" },
  { name: "Mailchimp", Icon: SiMailchimp, color: "#FFE01B" },
];

function StepCard({ step, icon: Icon, title, description, mockup }: { 
  step: number; 
  icon: any; 
  title: string; 
  description: string; 
  mockup: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: step * 0.1 }}
      viewport={{ once: true }}
      className="relative"
    >
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className={`order-2 ${step % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-lg">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-medium text-blue-600 mb-1">Step {step}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2" style={{ fontFamily: 'Georgia, serif' }}>{title}</h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
          </div>
        </div>
        <div className={`order-1 ${step % 2 === 0 ? 'md:order-2' : 'md:order-1'}`}>
          {mockup}
        </div>
      </div>
    </motion.div>
  );
}

function ImportProspectsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="border-2 border-dashed border-blue-200 rounded-xl p-8 text-center bg-blue-50/50">
          <Upload className="w-10 h-10 text-blue-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 mb-2">Upload your prospect list</p>
          <div className="flex justify-center gap-2">
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-500 border border-gray-200">prospects.csv</span>
            <span className="px-3 py-1 bg-blue-100 rounded-full text-xs text-blue-600 border border-blue-200">+ 5,000 contacts</span>
          </div>
        </div>
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full p-2 shadow-lg"
        >
          <Check className="w-4 h-4" />
        </motion.div>
      </div>
    </div>
  );
}

function SetCriteriaMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-indigo-100 to-blue-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Target className="w-4 h-4 text-blue-500" />
            <span>Qualification Criteria</span>
          </div>
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
            <p className="text-sm text-gray-700 italic">"Find businesses with 10+ employees, actively hiring, and looking to automate their customer service..."</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 bg-blue-100 rounded-full text-xs text-blue-700">Budget qualified</span>
            <span className="px-3 py-1 bg-indigo-100 rounded-full text-xs text-indigo-700">Decision maker</span>
            <span className="px-3 py-1 bg-purple-100 rounded-full text-xs text-purple-700">Timeline ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function QualifyAtScaleMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Qualification Progress</span>
            <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full">Qualifying...</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg border border-green-100">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">TechFlow Inc.</p>
                <p className="text-xs text-gray-500">15 employees, actively hiring, budget approved</p>
              </div>
              <span className="text-xs text-green-600 font-medium">Qualified</span>
            </div>
            <div className="flex items-center gap-3 p-2 bg-red-50 rounded-lg border border-red-100">
              <XCircle className="w-5 h-5 text-red-400" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">StartupXYZ</p>
                <p className="text-xs text-gray-500">3 employees, no budget this quarter</p>
              </div>
              <span className="text-xs text-red-500 font-medium">Not Ready</span>
            </div>
            <div className="flex items-center gap-3 p-2 bg-green-50 rounded-lg border border-green-100">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">Global Services Co.</p>
                <p className="text-xs text-gray-500">50+ employees, decision maker engaged</p>
              </div>
              <span className="text-xs text-green-600 font-medium">Qualified</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GetQualifiedLeadsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-blue-100 to-indigo-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Users className="w-4 h-4 text-blue-500" />
            <span>Qualified Leads Ready for Sales</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3 border border-blue-100 text-center"
            >
              <div className="text-2xl font-bold text-blue-700">847</div>
              <div className="text-xs text-blue-600">Qualified</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-3 border border-indigo-100 text-center"
            >
              <div className="text-2xl font-bold text-indigo-700">92%</div>
              <div className="text-xs text-indigo-600">Accuracy</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border border-green-100 text-center"
            >
              <div className="text-2xl font-bold text-green-700">10x</div>
              <div className="text-xs text-green-600">Faster</div>
            </motion.div>
          </div>
          <div className="text-xs text-gray-500 flex items-center gap-1 mt-2">
            <Clock className="w-3 h-3" />
            <span>All leads include qualification notes and conversation history</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ScrollingCRMLogos() {
  const duplicatedLogos = [...crmLogos, ...crmLogos, ...crmLogos];
  
  return (
    <div className="relative overflow-hidden py-8">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
      <motion.div
        animate={{ x: [0, -1200] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
        className="flex gap-12 items-center"
      >
        {duplicatedLogos.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex-shrink-0 flex items-center gap-3 px-6 py-3 bg-gray-50 rounded-xl border border-gray-100 opacity-60 hover:opacity-100 transition-opacity"
          >
            <logo.Icon className="w-8 h-8" style={{ color: logo.color }} />
            <span className="text-sm font-medium text-gray-600">{logo.name}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function ProductSDR() {
  const steps = [
    {
      step: 1,
      icon: Upload,
      title: "Import Your Prospects",
      description: "Upload thousands of prospects from any source. Connect your CRM, import a CSV, or sync with your lead generation tools.",
      mockup: <ImportProspectsMockup />
    },
    {
      step: 2,
      icon: Filter,
      title: "Define Your Criteria",
      description: "Tell Grunt what makes a lead qualified for your business. Budget, company size, decision-making authority, timeline — you decide what matters.",
      mockup: <SetCriteriaMockup />
    },
    {
      step: 3,
      icon: MessageSquare,
      title: "Qualify at Scale",
      description: "Grunt reaches out to every prospect, asks the right questions, and determines who's worth your time — all through natural conversation.",
      mockup: <QualifyAtScaleMockup />
    },
    {
      step: 4,
      icon: Users,
      title: "Get Qualified Leads",
      description: "Receive a list of sales-ready leads with full context on why they qualified. Your sales team only talks to prospects who are ready to buy.",
      mockup: <GetQualifiedLeadsMockup />
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <section className="pt-32 pb-20 px-4" style={{ backgroundColor: '#f8f6f1' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-600 mb-8 border border-gray-200"
          >
            <Sparkles className="w-4 h-4 text-blue-500" />
            <span>AI SDR Agents</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Qualify thousands.{" "}
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Talk to the right ones.
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Stop wasting time on unqualified leads. Grunt talks to all your prospects and delivers only the ones ready to buy — with full context on why.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Button size="lg" onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=signup'} className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-lg rounded-full">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Four simple steps to automate your lead qualification
            </p>
          </div>
          
          <div className="space-y-20">
            {steps.map((step) => (
              <StepCard
                key={step.step}
                step={step.step}
                icon={step.icon}
                title={step.title}
                description={step.description}
                mockup={step.mockup}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Works with your CRM
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
              className="text-lg text-gray-600 max-w-2xl mx-auto"
            >
              Qualified leads sync directly to your CRM with all the context your team needs.
            </motion.p>
          </div>
          
          <ScrollingCRMLogos />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Button variant="outline" size="lg" onClick={() => window.location.href = 'https://app.trygrunt.co/login?tab=signup'} className="rounded-full hover:bg-gray-100 hover:text-gray-900">
              Start Your Free Trial
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
