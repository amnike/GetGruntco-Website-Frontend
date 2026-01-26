import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Package, ArrowRight, CheckCircle2, Clock, DollarSign } from "lucide-react";

type Lead = {
  name: string;
  company: string;
  intent: "hot" | "warm" | "exploring";
  timeline: string;
  budget: string;
};

type ProductList = {
  name: string;
  color: string;
  bgColor: string;
  borderColor: string;
  leads: Lead[];
};

const productLists: ProductList[] = [
  {
    name: "Product A — Basic CRM",
    color: "text-blue-700",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    leads: [
      { name: "John Miller", company: "StartupXYZ", intent: "hot", timeline: "This week", budget: "$500/mo" },
      { name: "Amy Chen", company: "GrowthCo", intent: "hot", timeline: "2 weeks", budget: "$800/mo" },
      { name: "Tom Bradley", company: "LocalBiz", intent: "warm", timeline: "1 month", budget: "$400/mo" },
    ]
  },
  {
    name: "Product B — Enterprise Suite",
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200",
    leads: [
      { name: "Sarah Wilson", company: "Acme Corp", intent: "hot", timeline: "6 weeks", budget: "$2k/mo" },
      { name: "Mike Johnson", company: "TechGiant", intent: "hot", timeline: "Q1", budget: "$5k/mo" },
      { name: "Sam Peters", company: "ScaleUp Inc", intent: "warm", timeline: "2 months", budget: "$3k/mo" },
    ]
  },
  {
    name: "Product C — API Platform",
    color: "text-purple-700",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    leads: [
      { name: "Mo Rahman", company: "DevShop", intent: "hot", timeline: "ASAP", budget: "$1.5k/mo" },
      { name: "Ken Tanaka", company: "BuildFast", intent: "warm", timeline: "1 month", budget: "$2k/mo" },
      { name: "Zaid Ahmed", company: "CodeCraft", intent: "exploring", timeline: "Q2", budget: "$1k/mo" },
    ]
  }
];

const intentColors = {
  hot: { bg: "bg-red-100", text: "text-red-700", label: "🔥 Hot" },
  warm: { bg: "bg-amber-100", text: "text-amber-700", label: "⚡ Warm" },
  exploring: { bg: "bg-gray-100", text: "text-gray-600", label: "👀 Exploring" },
};

export function SalesLeadOrganizer() {
  const [activeProduct, setActiveProduct] = useState(0);
  const [showLeads, setShowLeads] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowLeads(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProduct(prev => (prev + 1) % productLists.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      {/* Before - Raw list */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
          <span className="ml-2 text-xs text-gray-400">Your Lead List</span>
        </div>
        
        <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
            <Users className="w-5 h-5 text-gray-500" />
          </div>
          <div>
            <p className="font-medium text-gray-900">10,000 contacts</p>
            <p className="text-sm text-gray-500">Unsorted, unqualified</p>
          </div>
        </div>

        <div className="space-y-2">
          {["John Miller", "Sarah Wilson", "Mike Johnson", "Amy Chen", "Tom Bradley", "Sam Peters", "Mo Rahman", "Ken Tanaka", "Zaid Ahmed"].map((name, i) => (
            <div key={i} className="flex items-center gap-3 py-2 px-3 bg-gray-50 rounded-lg text-sm">
              <div className="w-6 h-6 rounded-full bg-gray-200"></div>
              <span className="text-gray-700">{name}</span>
              <span className="text-gray-400 text-xs ml-auto">???</span>
            </div>
          ))}
          <div className="text-center text-gray-400 text-sm py-2">
            + 9,991 more...
          </div>
        </div>
      </div>

      {/* After - Organized lists */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <ArrowRight className="w-4 h-4" />
          <span>After Grunt processes your list</span>
        </div>

        {productLists.map((product, idx) => (
          <motion.div
            key={product.name}
            className={`bg-white rounded-2xl p-5 border-2 transition-all cursor-pointer ${
              idx === activeProduct ? product.borderColor : "border-gray-100"
            }`}
            onClick={() => setActiveProduct(idx)}
            animate={{
              scale: idx === activeProduct ? 1.02 : 1,
            }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-8 h-8 rounded-lg ${product.bgColor} flex items-center justify-center`}>
                <Package className={`w-4 h-4 ${product.color}`} />
              </div>
              <div>
                <p className={`font-medium ${product.color}`}>{product.name}</p>
                <p className="text-xs text-gray-500">{product.leads.length} qualified leads</p>
              </div>
            </div>

            <AnimatePresence>
              {idx === activeProduct && showLeads && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 mt-3 pt-3 border-t border-gray-100"
                >
                  {product.leads.map((lead, i) => (
                    <motion.div
                      key={lead.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-3 py-2 px-3 bg-gray-50 rounded-lg"
                    >
                      <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs font-medium text-gray-600">
                        {lead.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{lead.name}</p>
                        <p className="text-xs text-gray-500 truncate">{lead.company}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full ${intentColors[lead.intent].bg} ${intentColors[lead.intent].text}`}>
                          {intentColors[lead.intent].label}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                  <div className="flex items-center gap-4 pt-2 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {product.leads[0].timeline}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" /> {product.leads[0].budget}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
