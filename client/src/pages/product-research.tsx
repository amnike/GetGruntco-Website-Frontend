import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Upload, MessageSquare, BarChart3, Lightbulb, Sparkles, ArrowRight, Check } from "lucide-react";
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

function StepCard({ step, icon: Icon, title, description, isActive, mockup }: { 
  step: number; 
  icon: any; 
  title: string; 
  description: string; 
  isActive: boolean;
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
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white shadow-lg">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-medium text-purple-600 mb-1">Step {step}</div>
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

function ImportContactsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="border-2 border-dashed border-purple-200 rounded-xl p-8 text-center bg-purple-50/50">
          <Upload className="w-10 h-10 text-purple-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 mb-2">Drop your CSV or connect your CRM</p>
          <div className="flex justify-center gap-2">
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-500 border border-gray-200">customers.csv</span>
            <span className="px-3 py-1 bg-purple-100 rounded-full text-xs text-purple-600 border border-purple-200">+ 2,847 contacts</span>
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

function PromptGruntMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span>Research Goal</span>
          </div>
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
            <p className="text-sm text-gray-700 italic">"Ask customers what new breakfast options they'd like to see on our menu and why..."</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 bg-purple-100 rounded-full text-xs text-purple-700">Friendly tone</span>
            <span className="px-3 py-1 bg-pink-100 rounded-full text-xs text-pink-700">2-3 questions</span>
            <span className="px-3 py-1 bg-amber-100 rounded-full text-xs text-amber-700">WhatsApp</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrackProgressMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-green-100 to-blue-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Campaign Progress</span>
            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">Live</span>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Contacted</span>
              <span className="font-medium text-gray-900">1,847 / 2,847</span>
            </div>
            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "65%" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
              />
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="bg-green-50 rounded-lg p-3 text-center">
                <div className="text-lg font-semibold text-green-700">847</div>
                <div className="text-xs text-green-600">Responded</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-3 text-center">
                <div className="text-lg font-semibold text-purple-700">423</div>
                <div className="text-xs text-purple-600">In Conversation</div>
              </div>
              <div className="bg-amber-50 rounded-lg p-3 text-center">
                <div className="text-lg font-semibold text-amber-700">577</div>
                <div className="text-xs text-amber-600">Pending</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SeeFindingsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-amber-100 to-orange-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Lightbulb className="w-4 h-4 text-amber-500" />
            <span>Key Insights</span>
          </div>
          <div className="space-y-2">
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-3 border border-amber-100"
            >
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-amber-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-800">73% want healthy breakfast bowls</p>
                  <p className="text-xs text-gray-500 mt-1">"Something quick but nutritious for busy mornings"</p>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-3 border border-purple-100"
            >
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-purple-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-gray-800">58% interested in meal subscriptions</p>
                  <p className="text-xs text-gray-500 mt-1">"Weekly delivery would be amazing"</p>
                </div>
              </div>
            </motion.div>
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

export default function Start() {
  const steps = [
    {
      step: 1,
      icon: Upload,
      title: "Import Contacts",
      description: "Upload a CSV or connect your existing CRM. Grunt works with your data wherever it lives — no migration needed.",
      mockup: <ImportContactsMockup />
    },
    {
      step: 2,
      icon: MessageSquare,
      title: "Prompt Grunt",
      description: "Tell Grunt what you want to learn. Set your research goals in plain English and let the AI craft the perfect conversation flow.",
      mockup: <PromptGruntMockup />
    },
    {
      step: 3,
      icon: BarChart3,
      title: "Track The Progress",
      description: "Watch conversations happen in real-time. See who's responding, what they're saying, and how your campaign is performing.",
      mockup: <TrackProgressMockup />
    },
    {
      step: 4,
      icon: Lightbulb,
      title: "See Your Findings",
      description: "Get actionable insights automatically extracted from every conversation. Know exactly what to build, sell, or improve next.",
      mockup: <SeeFindingsMockup />
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4" style={{ backgroundColor: '#f8f6f1' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-600 mb-8 border border-gray-200"
          >
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span>See Grunt in Action</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Stop guessing.{" "}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Start learning.
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            For entrepreneurs and product teams, we know how hard it is to find the next great service or product that customers will actually pay for. So we built Grunt.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/checkout">
              <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-lg rounded-full">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Four simple steps to unlock customer insights at scale
            </p>
          </div>
          
          <div className="space-y-20">
            {steps.map((step, index) => (
              <StepCard
                key={step.step}
                step={step.step}
                icon={step.icon}
                title={step.title}
                description={step.description}
                isActive={true}
                mockup={step.mockup}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CRM Integrations Section */}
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
              Grunt isn't another CRM. It connects to the tools you already use and makes them smarter.
            </motion.p>
          </div>
          
          <ScrollingCRMLogos />
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/checkout">
              <Button variant="outline" size="lg" className="rounded-full hover:bg-gray-100 hover:text-gray-900">
                Start Your Free Trial
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <FooterGeneral />
    </div>
  );
}
