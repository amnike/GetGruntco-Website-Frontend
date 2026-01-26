import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, Check, Users, MessageSquare, BarChart3 } from "lucide-react";

export function SDRCommandMockup() {
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setStep(prev => (prev + 1) % 5);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const loadingSteps = [
    { text: "Loading campaign context...", done: step >= 1 },
    { text: "Studying your contact list...", done: step >= 2 },
    { text: "Analyzing your goal...", done: step >= 3 },
    { text: "Thinking critically about what's needed...", done: step >= 4 },
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden max-w-5xl mx-auto">
      <div className="grid md:grid-cols-5">
        {/* Left Panel - Chat */}
        <div className="md:col-span-2 border-r border-gray-100 p-4">
          <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-100">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
              <span className="text-emerald-700 text-xs font-bold">AI</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">AI Analyst</p>
              <p className="text-[10px] text-gray-500">Performs tasks at your command</p>
            </div>
          </div>
          
          {/* Command Message */}
          <div className="mb-4">
            <p className="text-[10px] text-gray-400 mb-2">12:46 AM</p>
            <div className="bg-emerald-600 text-white rounded-xl rounded-tr-sm p-3 text-xs leading-relaxed">
              Find dental practices ready to switch their software. Have real conversations to uncover pain points, buying timeline, and decision-makers. Prioritize frustrated practices or those with expiring contracts.
            </div>
            <p className="text-[10px] text-gray-400 mt-2 text-right">12:47 AM</p>
          </div>

          {/* Loading State */}
          <div className="bg-gray-50 rounded-xl p-3 mb-4">
            <div className="flex items-center gap-2 mb-2">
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
            <div className="space-y-1.5">
              {loadingSteps.map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-[10px] text-gray-500">
                  {item.done ? (
                    <Check className="w-3 h-3 text-emerald-500" />
                  ) : (
                    <div className="w-3 h-3 rounded-full border border-gray-300" />
                  )}
                  <span className={item.done ? "text-gray-700" : ""}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
            <input 
              type="text"
              placeholder="Talk to the Analyst..."
              className="flex-1 text-xs bg-transparent outline-none text-gray-700 placeholder-gray-400"
              readOnly
            />
            <div className="flex gap-1">
              <div className="w-5 h-5 rounded bg-emerald-100 flex items-center justify-center">
                <span className="text-emerald-600 text-[8px]">+</span>
              </div>
            </div>
          </div>
          <button className="w-full mt-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl py-2 text-xs font-medium flex items-center justify-center gap-2">
            <Send className="w-3 h-3" />
            Send
          </button>
        </div>

        {/* Right Panel - Contacts */}
        <div className="md:col-span-3 p-4 bg-gray-50">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2 bg-white rounded-lg px-3 py-1.5 border border-gray-200">
              <Users className="w-3 h-3 text-gray-500" />
              <span className="text-xs font-medium text-gray-700">Contacts (30)</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <MessageSquare className="w-3 h-3" />
              <span>Messages</span>
            </div>
            <div className="flex items-center gap-2 text-gray-400 text-xs">
              <BarChart3 className="w-3 h-3" />
              <span>Analytics</span>
            </div>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-2 text-[10px] text-gray-400 uppercase tracking-wider mb-2 px-2">
            <div className="col-span-1">#</div>
            <div className="col-span-4">Name</div>
            <div className="col-span-3">Phone</div>
            <div className="col-span-4">Company</div>
          </div>

          {/* Contact Rows */}
          <div className="space-y-1">
            {[
              { name: "Abraham Greenfeild", phone: "+1 718-924-2798", company: "Ahava Medical" },
              { name: "AJ Pearl", phone: "+1 718-260-4600", company: "ODA Primary Health" },
              { name: "Ben Adams", phone: "+1 844-830-0358", company: "InnovAge" },
              { name: "Brian Fellner", phone: "+1 866-946-4458", company: "Zing Health" },
              { name: "Brian Mackinnon", phone: "+1 815-637-2800", company: "Dental Dreams" },
              { name: "Caryl Hollinger", phone: "+1 888-411-2290", company: "Onsite Dental" },
            ].map((contact, i) => (
              <div key={i} className="grid grid-cols-12 gap-2 text-xs text-gray-700 bg-white rounded-lg px-2 py-2 items-center">
                <div className="col-span-1">
                  <div className="w-4 h-4 rounded border border-gray-200" />
                </div>
                <div className="col-span-4 font-medium truncate">{contact.name}</div>
                <div className="col-span-3 text-gray-500 truncate">{contact.phone}</div>
                <div className="col-span-4 text-gray-500 truncate">{contact.company}</div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-4 pt-3 border-t border-gray-200 text-xs text-gray-500">
            <span className="flex items-center gap-1">+ Add contact</span>
            <span className="flex items-center gap-1">↓ Export</span>
          </div>
        </div>
      </div>
    </div>
  );
}
