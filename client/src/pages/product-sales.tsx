import { Navbar } from "@/components/navbar-general";
import { FooterGeneral } from "@/components/footer-general";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Upload, MessageSquare, DollarSign, TrendingUp, Sparkles, ArrowRight, Check, Target, Clock, ThumbsUp } from "lucide-react";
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
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-lg">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-medium text-emerald-600 mb-1">Step {step}</div>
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

function ImportLeadsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="border-2 border-dashed border-emerald-200 rounded-xl p-8 text-center bg-emerald-50/50">
          <Upload className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
          <p className="text-sm text-gray-600 mb-2">Import your warm leads</p>
          <div className="flex justify-center gap-2">
            <span className="px-3 py-1 bg-white rounded-full text-xs text-gray-500 border border-gray-200">leads.csv</span>
            <span className="px-3 py-1 bg-emerald-100 rounded-full text-xs text-emerald-600 border border-emerald-200">+ 1,234 leads</span>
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

function SetObjectiveMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-teal-100 to-emerald-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <Target className="w-4 h-4 text-emerald-500" />
            <span>Sales Objective</span>
          </div>
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-100">
            <p className="text-sm text-gray-700 italic">"Follow up with customers who showed interest but had price concerns. Offer our new payment plan option..."</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 bg-emerald-100 rounded-full text-xs text-emerald-700">Persuasive</span>
            <span className="px-3 py-1 bg-teal-100 rounded-full text-xs text-teal-700">Handle objections</span>
            <span className="px-3 py-1 bg-amber-100 rounded-full text-xs text-amber-700">WhatsApp</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function WatchConversationsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-green-100 to-emerald-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="bg-gray-800 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white text-xs">G</div>
              <span className="text-xs text-gray-300">Grunt AI</span>
            </div>
            <p className="text-sm text-white">"I understand the price is a concern. We now offer a 3-month payment plan — would that work better for your budget?"</p>
          </div>
          <div className="bg-emerald-600 rounded-lg p-3 ml-8">
            <p className="text-sm text-white">"Oh that changes things! Yes, I'd be interested in that option."</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-600">
            <ThumbsUp className="w-4 h-4" />
            <span>Objection handled successfully</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CloseMoreDealsMockup() {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-emerald-100 to-green-100 rounded-full blur-3xl opacity-50" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-400" />
          <div className="w-2 h-2 rounded-full bg-yellow-400" />
          <div className="w-2 h-2 rounded-full bg-green-400" />
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-500" />
            <span>Conversion Results</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-4 border border-emerald-100 text-center"
            >
              <div className="text-2xl font-bold text-emerald-700">47</div>
              <div className="text-xs text-emerald-600">Ready to Buy</div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-r from-teal-50 to-cyan-50 rounded-lg p-4 border border-teal-100 text-center"
            >
              <div className="text-2xl font-bold text-teal-700">$23K</div>
              <div className="text-xs text-teal-600">Pipeline Value</div>
            </motion.div>
          </div>
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>23 hot leads flagged for immediate follow-up</span>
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

export default function ProductSales() {
  const steps = [
    {
      step: 1,
      icon: Upload,
      title: "Import Your Leads",
      description: "Bring in your warm leads from any source. Connect your CRM or upload a list of prospects who showed interest but didn't convert.",
      mockup: <ImportLeadsMockup />
    },
    {
      step: 2,
      icon: Target,
      title: "Set Your Sales Objective",
      description: "Tell Grunt what you're trying to achieve. Whether it's handling objections, offering discounts, or scheduling demos — Grunt knows how to close.",
      mockup: <SetObjectiveMockup />
    },
    {
      step: 3,
      icon: MessageSquare,
      title: "Watch Conversations Happen",
      description: "Grunt engages your leads naturally, handles their concerns, and guides them toward a purchase — all while you focus on other priorities.",
      mockup: <WatchConversationsMockup />
    },
    {
      step: 4,
      icon: DollarSign,
      title: "Close More Deals",
      description: "See which leads are ready to buy, track your pipeline value, and get alerts when hot prospects need your personal touch.",
      mockup: <CloseMoreDealsMockup />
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
            <Sparkles className="w-4 h-4 text-emerald-500" />
            <span>AI-Powered Sales</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Turn objections into{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              opportunities.
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            When customers say "it's too expensive" or "I need to think about it," Grunt knows exactly how to respond. Let AI handle the follow-ups while you focus on closing.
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

      <section className="py-24 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Four simple steps to convert more leads into customers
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
              Grunt syncs with your existing sales tools to keep everything in one place.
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
