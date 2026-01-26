import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Check, Users, MessageSquare, BarChart3, Home, Zap, Lightbulb, Settings, ChevronLeft, Plus, Download } from "lucide-react";

type Contact = {
  name: string;
  phone: string;
  company: string;
};

const contacts: Contact[] = [
  { name: "Abraham Greenfeild", phone: "+1 718-924-2798", company: "Ahava Medical and Rehabilitation" },
  { name: "AJ Pearl", phone: "+1 718-260-4600", company: "ODA Primary Health Care Network" },
  { name: "Ben Adams", phone: "+1 844-830-0358", company: "InnovAge" },
  { name: "Brian Fellner", phone: "+1 866-946-4458", company: "Zing Health" },
  { name: "Brian Mackinnon", phone: "+1 815-637-2800", company: "Dental Dreams" },
  { name: "Caryl Hollinger", phone: "+1 888-411-2290", company: "Onsite Dental" },
  { name: "Center to Bowen Hea...", phone: "—", company: "—" },
  { name: "Dennis Smythe", phone: "+1 717-759-4375", company: "Blue Cloud Pediatric Surgery Cen..." },
  { name: "Dmitriy Lavrenkin", phone: "+1 844-295-6915", company: "Candid" },
  { name: "Douglas Colon", phone: "+1 718-716-4400", company: "Morris Heights Health Center" },
  { name: "friendly care team wi...", phone: "—", company: "—" },
];

const loadingSteps = [
  "Loading campaign context...",
  "Studying your contact list...",
  "Analyzing your goal...",
  "Thinking critically about what's needed...",
];

export function SDRCommandMockup() {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isAnimating, setIsAnimating] = useState(true);
  const cancelRef = useRef(false);

  useEffect(() => {
    const runAnimation = async () => {
      while (!cancelRef.current) {
        setCompletedSteps([]);
        setIsAnimating(true);

        // Animate through loading steps
        for (let i = 0; i < loadingSteps.length; i++) {
          await new Promise(resolve => setTimeout(resolve, 1500));
          if (cancelRef.current) break;
          setCompletedSteps(prev => [...prev, i]);
        }

        // Wait before restarting
        await new Promise(resolve => setTimeout(resolve, 4000));
        
        // Reset and loop
        setCompletedSteps([]);
      }
    };

    runAnimation();

    return () => {
      cancelRef.current = true;
    };
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden max-w-5xl mx-auto">
      {/* Top Header Bar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-3">
          <ChevronLeft className="w-4 h-4 text-gray-400" />
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
            <Zap className="w-4 h-4 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">Dental PMS Campaign</p>
            <p className="text-[10px] text-gray-500">WhatsApp • Sales Research</p>
          </div>
        </div>
        <span className="ml-4 text-[10px] px-2.5 py-1 bg-emerald-500 text-white rounded font-medium">
          plan_ready
        </span>
        <span className="ml-auto text-sm text-gray-400">247</span>
      </div>

      <div className="flex">
        {/* Left Sidebar Icons */}
        <div className="w-12 bg-gray-50 border-r border-gray-100 py-4 flex flex-col items-center gap-4">
          <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <Home className="w-5 h-5 text-gray-400" />
          <BarChart3 className="w-5 h-5 text-gray-400" />
          <div className="flex-1" />
          <Lightbulb className="w-5 h-5 text-gray-400" />
          <Settings className="w-5 h-5 text-gray-400" />
        </div>

        {/* Left Panel - AI Analyst */}
        <div className="w-72 border-r border-gray-100 p-4 flex flex-col min-h-[450px] bg-white">
          {/* AI Analyst Header */}
          <div className="flex items-start gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
              <span className="text-lg">🤖</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">AI Analyst</p>
              <p className="text-[11px] text-gray-500 leading-tight">Your conversational AI Analyst that performs tasks at your command.</p>
            </div>
          </div>

          {/* Timestamp */}
          <p className="text-[10px] text-gray-400 mb-2">12:46 AM</p>

          {/* Command Message Bubble */}
          <div className="bg-emerald-500 text-white rounded-2xl rounded-tl-sm p-4 mb-2 relative">
            <p className="text-[13px] leading-relaxed">
              Find dental practices ready to switch their software. Have real conversations to uncover pain points, buying timeline, and decision-makers. Prioritize frustrated practices or those with expiring contracts
            </p>
            <div className="absolute top-3 right-3">
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-[10px]">👤</span>
              </div>
            </div>
          </div>

          {/* Timestamp */}
          <p className="text-[10px] text-gray-400 mb-4 text-right">12:47 AM</p>

          {/* Loading State */}
          <div className="bg-gray-50 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex gap-1">
                <motion.div 
                  className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                />
                <motion.div 
                  className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                />
                <motion.div 
                  className="w-1.5 h-1.5 rounded-full bg-emerald-500"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                />
              </div>
              <span className="text-xs font-medium text-gray-700">Generating response...</span>
            </div>
            <div className="space-y-2">
              {loadingSteps.map((text, i) => (
                <div 
                  key={i}
                  className="flex items-center gap-2 text-[11px]"
                >
                  {completedSteps.includes(i) ? (
                    <motion.div 
                      initial={{ scale: 0 }} 
                      animate={{ scale: 1 }}
                      className="text-emerald-500"
                    >
                      <Check className="w-3.5 h-3.5" />
                    </motion.div>
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border border-gray-300 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
                    </div>
                  )}
                  <span className={completedSteps.includes(i) ? "text-gray-700" : "text-gray-400"}>
                    {text}
                  </span>
                  {completedSteps.includes(i) && (
                    <Check className="w-3 h-3 text-emerald-500 ml-auto" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="mt-auto">
            <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 bg-white mb-2">
              <span className="text-xs text-gray-400 flex-1">Talk to the Analyst...</span>
              <div className="flex gap-1">
                <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                  <Plus className="w-3 h-3 text-white" />
                </div>
                <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">G</span>
                </div>
              </div>
            </div>
            <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl py-2.5 text-sm font-medium flex items-center justify-center gap-2">
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>
        </div>

        {/* Right Panel - Contacts Table */}
        <div className="flex-1 p-4 bg-white min-h-[450px]">
          {/* Tabs */}
          <div className="flex items-center gap-1 mb-4">
            <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-3 py-1.5">
              <Users className="w-3.5 h-3.5 text-gray-600" />
              <span className="text-xs font-medium text-gray-700">Contacts (30)</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 text-gray-400">
              <MessageSquare className="w-3.5 h-3.5" />
              <span className="text-xs">Messages</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 text-gray-400">
              <BarChart3 className="w-3.5 h-3.5" />
              <span className="text-xs">Analytics</span>
            </div>
          </div>

          {/* Table */}
          <div className="border border-gray-100 rounded-xl overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-2 text-[10px] text-gray-400 uppercase tracking-wider bg-gray-50 px-3 py-2 border-b border-gray-100">
              <div className="col-span-1 flex items-center justify-center">
                <div className="w-4 h-4 rounded border border-gray-300" />
              </div>
              <div className="col-span-1">#</div>
              <div className="col-span-3">Name</div>
              <div className="col-span-3">📞 Phone</div>
              <div className="col-span-4">🏢 Company</div>
            </div>

            {/* Contact Rows */}
            <div className="max-h-[320px] overflow-hidden">
              {contacts.map((contact, i) => (
                <div 
                  key={i}
                  className="grid grid-cols-12 gap-2 text-xs text-gray-700 px-3 py-2.5 border-b border-gray-50 hover:bg-gray-50 items-center"
                >
                  <div className="col-span-1 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full border border-gray-300" />
                  </div>
                  <div className="col-span-1 text-gray-400">{i + 1}</div>
                  <div className="col-span-3 font-medium truncate">{contact.name}</div>
                  <div className="col-span-3 text-gray-500 truncate">{contact.phone}</div>
                  <div className="col-span-4 text-gray-500 truncate">{contact.company}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex items-center gap-6 mt-3 text-xs text-gray-500">
            <button className="flex items-center gap-1.5 hover:text-gray-700">
              <Plus className="w-3.5 h-3.5" />
              Add contact
            </button>
            <button className="flex items-center gap-1.5 hover:text-gray-700">
              <Download className="w-3.5 h-3.5" />
              Export
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
